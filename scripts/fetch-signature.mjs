#!/usr/bin/env node
/**
 * Copies the Kinetic UI Signature parts this site uses into client/src/signature,
 * at the commit pinned in signature.lock.json. Runs before `vite build` and `vite`.
 *
 * Signature is private and this repository is public, so nothing it copies is
 * ever committed: client/src/signature and .signature are in .gitignore, and
 * scripts/check-signature-untracked.mjs fails the build if either shows up in git.
 *
 * Where it reads Signature from, in order:
 *   SIGNATURE_DIR             a local clone, such as ~/code/kinetic-ui-signature
 *   KINETIC_SIGNATURE_TOKEN   a read-only GitHub token; the pinned commit is fetched into .signature/
 * With neither, the build stops. See docs/signature-token-setup.md.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lock = JSON.parse(
  fs.readFileSync(path.join(root, "signature.lock.json"), "utf8")
);
const out = path.join(root, "client/src/signature");
const cache = path.join(root, ".signature");
const SRC = "full/packages/react/src";
/** Signature's token sources, in the order they apply. */
const TOKENS = [
  "preview/src/core-tokens.css",
  "full/packages/react/src/tokens/colors.css",
  "full/packages/react/src/tokens/spacing.css",
  "full/packages/react/src/tokens/radius.css",
  "full/packages/react/src/tokens/typography.css",
  "full/packages/react/src/tokens/aliases.css",
  "preview/src/themes.css",
];

/** The Signature components the site uses. Adding one is a line here. */
const ENTRIES = [
  "components/ui/Button/Button.tsx",
  "components/ui/Card/Card.tsx",
  "components/ui/Input/Input.tsx",
  "components/ui/Textarea/Textarea.tsx",
  "components/ui/Label/Label.tsx",
  "components/ui/VisuallyHidden/VisuallyHidden.tsx",
  "components/molecules/Badge/Badge.tsx",
];

const SETUP =
  "Kinetic UI Signature is missing: set KINETIC_SIGNATURE_TOKEN (a read-only GitHub token for winzenburg/kinetic-ui-signature) or SIGNATURE_DIR (a local clone). See docs/signature-token-setup.md.";

function stop(message) {
  console.error(`fetch-signature: ${message}`);
  process.exit(1);
}

function git(dir, args, env) {
  return execFileSync("git", ["-C", dir, ...args], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0", ...env },
  });
}

function hasCommit(dir) {
  try {
    git(dir, ["cat-file", "-e", `${lock.commit}^{commit}`]);
    return true;
  } catch {
    return false;
  }
}

/** Asks GitHub's API what the token can see, so the error says what to fix first. */
async function diagnose(token) {
  const ask = url =>
    fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "fetch-signature",
      },
    }).then(r => r.status, () => 0);
  const repo = await ask(`https://api.github.com/repos/${lock.repo}`);
  if (repo === 401)
    return "KINETIC_SIGNATURE_TOKEN is not a working GitHub token: it is mistyped, expired or revoked.";
  if (repo === 404 || repo === 403)
    return `KINETIC_SIGNATURE_TOKEN works but cannot see ${lock.repo}: give it access to that repository, with Contents read-only.`;
  if (repo !== 200) return `GitHub did not answer a token check (status ${repo}).`;
  const commit = await ask(`https://api.github.com/repos/${lock.repo}/commits/${lock.commit}`);
  if (commit !== 200)
    return `KINETIC_SIGNATURE_TOKEN can see ${lock.repo} but not commit ${lock.commit.slice(0, 7)} (status ${commit}): give it Contents read-only.`;
  return "KINETIC_SIGNATURE_TOKEN can read the repository, so git itself failed on this machine.";
}

/** Finds a git checkout that holds the pinned commit. */
async function source() {
  const local = process.env.SIGNATURE_DIR?.trim();
  if (local) {
    const dir = path.resolve(local.replace(/^~(?=$|\/)/, process.env.HOME ?? "~"));
    if (!fs.existsSync(dir)) stop(`SIGNATURE_DIR ${dir} does not exist.`);
    if (!hasCommit(dir))
      stop(
        `SIGNATURE_DIR ${dir} does not have commit ${lock.commit.slice(0, 7)}. Run "git fetch origin" there, then try again.`
      );
    return { dir, from: `SIGNATURE_DIR (${dir})` };
  }

  const token = process.env.KINETIC_SIGNATURE_TOKEN?.trim();
  if (!token) stop(SETUP);

  const dir = path.join(cache, "repo");
  if (!fs.existsSync(path.join(dir, ".git"))) {
    fs.mkdirSync(dir, { recursive: true });
    git(dir, ["init", "-q"]);
  }
  if (!hasCommit(dir)) {
    // The token goes in a header passed through the environment, so it never
    // shows in a URL, in the process list or in git's own messages.
    const basic = Buffer.from(`x-access-token:${token}`).toString("base64");
    try {
      git(
        dir,
        [
          "fetch",
          "-q",
          "--depth",
          "1",
          `https://github.com/${lock.repo}.git`,
          lock.commit,
        ],
        {
          // Ignore the build machine's own git settings, which can add a second
          // login or rewrite github.com addresses and make GitHub refuse ours.
          GIT_CONFIG_GLOBAL: "/dev/null",
          GIT_CONFIG_NOSYSTEM: "1",
          GIT_CONFIG_COUNT: "1",
          GIT_CONFIG_KEY_0: "http.https://github.com/.extraheader",
          GIT_CONFIG_VALUE_0: `AUTHORIZATION: basic ${basic}`,
        }
      );
    } catch (error) {
      const said = String(error.stderr ?? error.message)
        .split(token)
        .join("***")
        .split(basic)
        .join("***")
        .trim()
        .split("\n")
        .pop();
      const why = await diagnose(token);
      stop(
        `${why} (could not fetch ${lock.repo} at ${lock.commit.slice(0, 7)}: ${said}) See docs/signature-token-setup.md.`
      );
    }
  }
  return { dir, from: "KINETIC_SIGNATURE_TOKEN" };
}

const { dir, from } = await source();
const files = new Set(
  git(dir, ["ls-tree", "-r", "--name-only", lock.commit, SRC, ...TOKENS])
    .split("\n")
    .filter(Boolean)
);
const show = file => git(dir, ["show", `${lock.commit}:${file}`]);

const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const deps = new Set(Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }));

// 1. Walk the imports from each entry, keeping the folder layout so relative
//    imports work unchanged. Stylesheets are gathered into one file instead.
const NOTE = `Copied from Kinetic UI Signature (${lock.repo}@${lock.commit.slice(0, 7)}) by scripts/fetch-signature.mjs. Private: never commit.`;
const code = new Map();
const css = [];
const missingPackages = new Set();
const IMPORT = /(?:^|\n)\s*(?:import|export)\s+(?:[^'";]*?\s+from\s+)?(['"])([^'"]+)\1/g;

function resolve(fromFile, spec) {
  const base = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), spec));
  for (const candidate of [base, `${base}.tsx`, `${base}.ts`, `${base}/index.ts`, `${base}/index.tsx`]) {
    if (files.has(candidate)) return candidate;
  }
  stop(`${fromFile} imports ${spec}, which is not in Signature at ${lock.commit.slice(0, 7)}.`);
}

function walk(file) {
  if (code.has(file)) return;
  let text = show(file);
  code.set(file, null);
  for (const [, , spec] of text.matchAll(IMPORT)) {
    if (!spec.startsWith(".")) {
      const name = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
      if (!deps.has(name)) missingPackages.add(name);
      continue;
    }
    const target = resolve(file, spec);
    if (target.endsWith(".css")) {
      if (!css.includes(target)) css.push(target);
    } else {
      walk(target);
    }
  }
  text = text
    .replace(/^\s*import\s+(['"])[^'"]+\.css\1;?[ \t]*\n/gm, "")
    .replace(/process\.env\.NODE_ENV === (['"])development\1/g, "import.meta.env.DEV")
    .replace(/process\.env\.NODE_ENV !== (['"])development\1/g, "!import.meta.env.DEV");
  code.set(file, text);
}

for (const entry of ENTRIES) walk(`${SRC}/${entry}`);
if (missingPackages.size)
  stop(`Signature needs packages this site does not have: ${[...missingPackages].join(", ")}.`);

fs.rmSync(out, { recursive: true, force: true });
for (const [file, text] of code) {
  const target = path.join(out, path.posix.relative(SRC, file));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, `// ${NOTE}\n${text}`);
}

const strip = text =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
const styles = css
  .map(file => `/* ---- ${path.posix.relative(SRC, file)} ---- */\n${strip(show(file))}`)
  .join("\n");
fs.writeFileSync(path.join(out, "components.css"), `/* ${NOTE} */\n${styles}\n`);

// 2. Tokens: only the ones Signature's styles read that the site doesn't
//    define already (kinetic/tokens.css, the brand file, index.css). Colors
//    stay the brand's, because every color role is defined by the site.
function blocks(text) {
  const list = [];
  let i = 0;
  while (i < text.length) {
    const open = text.indexOf("{", i);
    if (open < 0) break;
    let depth = 1;
    let end = open + 1;
    while (depth && end < text.length) {
      if (text[end] === "{") depth += 1;
      if (text[end] === "}") depth -= 1;
      end += 1;
    }
    list.push({ selector: text.slice(i, open).trim(), body: text.slice(open + 1, end - 1) });
    i = end;
  }
  return list;
}

const DECL = /(--ds-[\w-]+)\s*:\s*([^;]+);/g;
const REF = /var\(\s*(--ds-[\w-]+)/g;
const siteCss = ["kinetic/tokens.css", "kinetic/brand-winzenburg.css", "index.css"]
  .map(file => fs.readFileSync(path.join(root, "client/src", file), "utf8"))
  .join("\n");
// Names a component sets for itself, such as --ds-badge-tone, count as defined too.
const defined = new Set([...`${siteCss}\n${styles}`.matchAll(DECL)].map(m => m[1]));

const tokenBlocks = TOKENS.flatMap(file => blocks(strip(show(file)))).filter(
  ({ selector }) =>
    !selector.startsWith("@") &&
    !/data-product|data-density="|data-preset="|data-type-scale="|^\./.test(selector)
);
const values = new Map();
for (const { body } of tokenBlocks)
  for (const [, name, value] of body.matchAll(DECL))
    values.set(name, [...(values.get(name) ?? []), value]);

const needed = new Set();
const queue = [...styles.matchAll(REF)].map(m => m[1]);
while (queue.length) {
  const name = queue.pop();
  if (needed.has(name) || defined.has(name)) continue;
  needed.add(name);
  for (const value of values.get(name) ?? []) queue.push(...[...value.matchAll(REF)].map(m => m[1]));
}

const rendered = tokenBlocks
  .map(({ selector, body }) => {
    const kept = [...body.matchAll(DECL)]
      .filter(([, name]) => needed.has(name))
      .map(([, name, value]) => `  ${name}: ${value.trim()};`);
    return kept.length ? `${selector} {\n${kept.join("\n")}\n}` : "";
  })
  .filter(Boolean)
  .join("\n\n");
fs.writeFileSync(
  path.join(out, "tokens.css"),
  `/* ${NOTE}\n * Signature tokens its components read that the site does not define. */\n${rendered}\n`
);

const unknown = [...needed].filter(name => !values.has(name));
console.log(
  `fetch-signature: ${code.size} files, ${css.length} stylesheets and ${needed.size - unknown.length} tokens from ${lock.repo}@${lock.commit.slice(0, 7)} via ${from}.`
);
if (unknown.length) console.log(`fetch-signature: read with a fallback, not defined: ${unknown.join(", ")}`);

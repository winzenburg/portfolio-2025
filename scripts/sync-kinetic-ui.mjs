#!/usr/bin/env node
/**
 * Copies the free Kinetic UI pieces this site uses into client/src/kinetic.
 *
 *   node scripts/sync-kinetic-ui.mjs ../design-system
 *
 * Only the free Essential set belongs here, because this repository is public.
 * Nothing in client/src/kinetic/{components,messages,tokens.css,components.css}
 * is edited by hand: change it in the design-system repository, then run this again.
 * The site's own brand values live in client/src/kinetic/brand-winzenburg.css.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.resolve(process.argv[2] ?? "../design-system");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "client/src/kinetic");
const src = path.join(repo, "design-system/packages/react/src");
const built = path.join(repo, "apps/kinetic-ui/app");

/** Free components in use. Adding one is a line here. */
const COMPONENTS = [
  "ui/Button",
  "ui/Card",
  "ui/Input",
  "ui/Textarea",
  "ui/Label",
  "ui/VisuallyHidden",
  "molecules/Badge",
];

/** Shared helpers the components import from src/lib, copied next to them. */
const LIB = ["OptionalMark"];

if (!fs.existsSync(src)) {
  console.error(
    `No Kinetic UI at ${repo}. Pass the path to a design-system checkout.`
  );
  process.exit(1);
}

const NOTE =
  "Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.";
const read = file => fs.readFileSync(file, "utf8");

// 1. Components: same source, with this site's import paths and one stylesheet.
fs.rmSync(path.join(out, "components"), { recursive: true, force: true });
fs.rmSync(path.join(out, "messages"), { recursive: true, force: true });
fs.mkdirSync(path.join(out, "components"), { recursive: true });
fs.mkdirSync(path.join(out, "messages"), { recursive: true });

let css = read(path.join(src, "styles/icon-text.css"));
for (const entry of COMPONENTS) {
  const name = path.basename(entry);
  const dir = path.join(src, "components", entry);
  const code = read(path.join(dir, `${name}.tsx`))
    .replace(/^import ['"][^'"]+\.css['"];?\n/gm, "")
    .replace(
      /from (['"])(?:\.\.\/)+(?:lib\/utils|utils\/cn)\1/g,
      'from "@/lib/utils"'
    )
    .replace(/from (['"])(?:\.\.\/)+messages\1/g, 'from "../messages"')
    .replace(/from (['"])(?:\.\.\/)+lib\/(\w+)\1/g, 'from "./$2"')
    .replace(/from (['"])\.\.\/(?!messages\1)(\w+)\1/g, 'from "./$2"')
    .replace(
      /process\.env\.NODE_ENV === (['"])development\1/g,
      "import.meta.env.DEV"
    );
  fs.writeFileSync(
    path.join(out, "components", `${name}.tsx`),
    `// ${NOTE}\n${code}`
  );
  const types = path.join(dir, `${name}.types.ts`);
  if (code.includes(`./${name}.types`)) {
    fs.writeFileSync(
      path.join(out, "components", `${name}.types.ts`),
      `// ${NOTE}\n${read(types)}`
    );
  }
  css += `\n/* ---- ${name} ---- */\n${read(path.join(dir, `${name}.styles.css`))}`;
}
for (const name of LIB) {
  const code = read(path.join(src, "lib", `${name}.tsx`))
    .replace(/^import ['"][^'"]+\.css['"];?\n/gm, "")
    .replace(/from (['"])\.\.\/messages\1/g, 'from "../messages"');
  fs.writeFileSync(
    path.join(out, "components", `${name}.tsx`),
    `// ${NOTE}\n${code}`
  );
}
css += `\n/* ---- field ---- */\n${read(path.join(src, "styles/field.css"))}`;

for (const file of ["en.ts", "index.ts", "messages.tsx"]) {
  fs.writeFileSync(
    path.join(out, "messages", file),
    `// ${NOTE}\n${read(path.join(src, "messages", file))}`
  );
}

// The long research notes stay in the design-system repository.
const strip = text =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
css = strip(css);
fs.writeFileSync(path.join(out, "components.css"), `/* ${NOTE} */\n${css}\n`);

// 2. Tokens: the built Essential tokens, trimmed to the ones something here reads.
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
    list.push({
      selector: text.slice(i, open).trim(),
      body: text.slice(open + 1, end - 1),
    });
    i = end;
  }
  return list;
}

const keep = selector =>
  !/data-product=|data-preset="|data-density="|data-type-scale="marketing|^\.text-|^\.[a-z]/.test(
    selector
  );

const parsed = [
  "kinetic-tokens.css",
  "kinetic-aliases.css",
  "kinetic-themes.css",
].flatMap(file =>
  blocks(strip(read(path.join(built, file)))).filter(block =>
    keep(block.selector)
  )
);

const definitions = new Map();
const DECL = /(--ds-[\w-]+)\s*:\s*([^;]+);/g;
const collect = body => {
  for (const [, name, value] of body.matchAll(DECL)) {
    definitions.set(name, [...(definitions.get(name) ?? []), value]);
  }
};
for (const block of parsed) collect(block.body);

const siteCss = ["kinetic/brand-winzenburg.css", "index.css"]
  .map(file => path.join(root, "client/src", file))
  .filter(file => fs.existsSync(file))
  .map(read)
  .join("\n");
const used = new Set();
const queue = [...`${css}\n${siteCss}`.matchAll(/var\(\s*(--ds-[\w-]+)/g)].map(
  match => match[1]
);
for (const block of parsed) {
  // Plain properties set by a theme block, such as the dark reading weight.
  for (const line of block.body.split(";")) {
    if (!line.trim().startsWith("--"))
      queue.push(
        ...[...line.matchAll(/var\(\s*(--ds-[\w-]+)/g)].map(m => m[1])
      );
  }
}
while (queue.length) {
  const name = queue.pop();
  if (used.has(name)) continue;
  used.add(name);
  for (const value of definitions.get(name) ?? []) {
    queue.push(
      ...[...value.matchAll(/var\(\s*(--ds-[\w-]+)/g)].map(match => match[1])
    );
  }
}

const trim = body =>
  body
    .split(";")
    .map(line => line.trim())
    .filter(
      line =>
        line &&
        (!line.startsWith("--ds-") || used.has(line.split(":")[0].trim()))
    )
    .map(line => `  ${line};`)
    .join("\n");

const rendered = parsed
  .map(({ selector, body }) => {
    if (selector.startsWith("@")) {
      const inner = blocks(body)
        .filter(block => keep(block.selector))
        .map(block => ({ ...block, body: trim(block.body) }))
        .filter(block => block.body)
        .map(block => `${block.selector} {\n${block.body}\n}`)
        .join("\n");
      return inner ? `${selector} {\n${inner}\n}` : "";
    }
    const kept = trim(body);
    return kept ? `${selector} {\n${kept}\n}` : "";
  })
  .filter(Boolean)
  .join("\n\n");

fs.writeFileSync(
  path.join(out, "tokens.css"),
  `/* ${NOTE}\n * Kinetic UI Essential tokens, trimmed to the ones this site reads. */\n${rendered}\n`
);

const unknown = [...used].filter(
  name => !definitions.has(name) && !siteCss.includes(`${name}:`)
);
console.log(`Synced ${COMPONENTS.length} components and ${used.size} tokens.`);
if (unknown.length)
  console.log(`Read with a fallback, not defined: ${unknown.join(", ")}`);

#!/usr/bin/env node
/**
 * Fails if any Kinetic UI Signature source is tracked by git. Signature is
 * private and this repository is public, so its parts only ever live in the
 * ignored folders that scripts/fetch-signature.mjs fills at build time.
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const run = args => {
  try {
    return execFileSync("git", ["-C", root, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch (error) {
    // git grep exits 1 when nothing matches; no git (a bare download) means nothing is tracked.
    return error.status === 1 ? "" : null;
  }
};

const tracked = run(["ls-files", "--", "client/src/signature", ".signature"]);
if (tracked === null) process.exit(0);
// Every file the fetch writes starts with this line.
const marked = run(["grep", "-l", "Copied from Kinetic UI Signature (", "--", ".", ":!scripts/fetch-signature.mjs", ":!scripts/check-signature-untracked.mjs"]) ?? "";

const found = [...new Set([...tracked.split("\n"), ...marked.split("\n")].filter(Boolean))];
if (found.length) {
  console.error(
    `check-signature-untracked: Kinetic UI Signature source is tracked by git, and this repository is public. Remove it with "git rm --cached": ${found.join(", ")}`
  );
  process.exit(1);
}

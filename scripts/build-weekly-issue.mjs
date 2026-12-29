#!/usr/bin/env node
/**
 * Turns one week's issue into the email, in the site's look. It sends nothing.
 *
 *   pnpm build-weekly-issue emails/issues/2027-01-04.json
 *
 * Copy emails/issues/2026-12-28.json to start a new week. Both results go to
 * dist-emails/: use the .html as the Resend broadcast's HTML and the .txt as
 * its plain text.
 *
 * NEWSLETTER_ADDRESS (in .env or the shell) is the mailing address in the
 * footer. This repo is public, so never write the address in a file here.
 */
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { weeklyIssue } from "./lib/newsletter-emails.mjs";

const input = process.argv[2];
if (!input) {
  console.error("Usage: pnpm build-weekly-issue emails/issues/<date>.json");
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(root, ".env") });
const address = process.env.NEWSLETTER_ADDRESS?.trim();
if (!address) {
  console.error("Set NEWSLETTER_ADDRESS first: the footer needs it.");
  process.exit(1);
}

const out = path.join(root, "dist-emails");
const issue = JSON.parse(fs.readFileSync(input, "utf8"));
const { subject, html, text } = weeklyIssue(issue, { address });

fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, `${issue.date}.html`), html);
fs.writeFileSync(path.join(out, `${issue.date}.txt`), text);
console.log(`Subject: ${subject}`);
console.log(`Written: dist-emails/${issue.date}.html and .txt`);

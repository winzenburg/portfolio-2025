# Building winzenburg.com with Kinetic UI Signature

The site's buttons, cards, form fields, labels and badges come from Kinetic UI Signature, which lives in the private repository `winzenburg/kinetic-ui-signature`. This repository is public, so Signature's source is never committed here. Instead, every build copies the parts it needs at the commit pinned in `signature.lock.json`:

- `scripts/fetch-signature.mjs` runs first in `pnpm dev`, `pnpm check` and `pnpm build:web`.
- It writes into `client/src/signature/` (and `.signature/` when it downloads), both ignored by git.
- `scripts/check-signature-untracked.mjs` stops the build if any Signature file ever gets tracked.

Without access to Signature the build stops with this line, and nothing is deployed:

```
fetch-signature: Kinetic UI Signature is missing: set KINETIC_SIGNATURE_TOKEN (a read-only GitHub token for winzenburg/kinetic-ui-signature) or SIGNATURE_DIR (a local clone). See docs/signature-token-setup.md.
```

## 1. Make a read-only token on GitHub

1. On github.com, open your picture (top right) > **Settings** > **Developer settings** > **Personal access tokens** > **Fine-grained tokens** > **Generate new token**.
2. Token name: `winzenburg.com Netlify build`.
3. Resource owner: **winzenburg**.
4. Expiration: 1 year. Put a reminder in your calendar a week before it ends.
5. Repository access: **Only select repositories** > `winzenburg/kinetic-ui-signature`.
6. Repository permissions: **Contents: Read-only**. Metadata: Read-only is added by itself. Leave everything else at No access.
7. **Generate token** and copy it. GitHub shows it once.

Don't paste the token into a chat, an email or any file in this repository.

## 2. Add it in Netlify

1. In Netlify, open the winzenburg.com site > **Site configuration** > **Environment variables** > **Add a variable** > **Add a single variable**.
2. Key: `KINETIC_SIGNATURE_TOKEN`. Value: the token.
3. Tick **Contains secret values**.
4. Scopes: **Builds**. Deploy contexts: **All deploy contexts** (same value for all).
5. **Create variable**.

## 3. Deploy

**Deploys** > **Trigger deploy** > **Deploy site**. The log shows a line like `fetch-signature: 14 files, 10 stylesheets ... via KINETIC_SIGNATURE_TOKEN.` If the token is wrong or expired, the build stops and says so, and the live site stays as it was.

A deploy or deploy preview that failed before the token was added won't fix itself: retry it from **Deploys** (Retry deploy), or push a new commit.

When the token runs out, make a new one the same way and replace the value in Netlify.

## On your Mac

Point the build at your own clone of Signature instead of a token. Add this line to `~/.zshrc`, with the path to your clone:

```
export SIGNATURE_DIR="$HOME/code/kinetic-ui-signature"
```

Open a new terminal, then `pnpm dev` works as before. Your clone needs the pinned commit, so run `git fetch origin` in it if the build says the commit is missing. You don't need to check it out: the build reads that commit directly.

## Moving to a newer Signature

Change `commit` in `signature.lock.json` to the new commit on Signature's main, run `pnpm check` and look over the site, then commit the lock file. To use one more Signature component, add its path to `ENTRIES` in `scripts/fetch-signature.mjs`.

## What stays visible

The token keeps the source private, not the result. Anyone can still read the built CSS and JavaScript that the site sends to visitors' browsers, as with any website.

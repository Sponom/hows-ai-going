# Project Rules (How's AI Going?)

## Deployment
- Production deploys automatically from `main` via Cloudflare Workers Builds.
- Always deploy by committing and running `git push origin main`. Never run `wrangler deploy` locally.
- Run `pnpm build` before pushing code changes to verify TypeScript and Vite bundling.

## Cloudflare & SEO Architecture
- Keep `www.howsaigoing.org` -> `howsaigoing.org` 301 redirect as a Cloudflare Zone Redirect Rule (do not set `run_worker_first: true` in `wrangler.jsonc`, so static assets stay off Worker invocation quota).
- Keep share deep-links on canonical `/country/:cc` and `/area/:role` paths so Worker edge `HTMLRewriter` serves dynamic OG metadata.

## Analytics & Public Copy
- Both Cloudflare Web Analytics and Google Analytics 4 (`G-7WWPEED2PM`) are active in `index.html`.
- Do not claim "zero cookies" or "cookie-free" in README, docs, or launch copy. Use accurate wording like "no sign-up, no accounts, no personal data".

## Writing Style
- Never use em dashes or en dashes in replies, documentation, or social/marketing copy.
- Write in a natural, human style using regular hyphens `-`, commas, parentheses, or short sentences.

# AlgoGrove
A responsive weekly Java practice platform with 14 guided lessons, a Java scratchpad, mastery checks, one-time XP awards, badges and a shared leaderboard. Guests keep their practice on the current browser. Creating a profile imports guest completions. A private, randomly generated recovery key restores the profile on another device.

## Sites development
Use Node.js 22.13 or newer. Install the locked dependencies with npm ci. Run npm run dev to launch the Sites development server. Apply drizzle/0000_tiresome_komodo.sql to your local D1 database before testing profile and leaderboard features. Sites provisions its hosted DB and applies the tracked migration during deployment.

## GitHub and Vercel

This project has two deployment paths:

- Sites/Cloudflare uses the `vinext` and Wrangler setup described above.
- Vercel uses the standard Next.js runtime. The checked-in `vercel.json` forces Vercel to use `npx next build`, so it does not try to build the Cloudflare Worker entrypoint.

To deploy on Vercel:

1. Push this repository to GitHub and import it from **Vercel → Add New → Project**.
2. Keep the detected framework as **Next.js**. The repository root is the project root; leave the output directory at its default.
3. In **Settings → Environment Variables**, add these variables for **Production** (and Preview if you want working preview profiles):

   - `CF_ACCOUNT_ID` — your Cloudflare account ID.
   - `CF_DATABASE_ID` — the D1 database ID used by this deployment.
   - `CF_D1_TOKEN` — a server-only Cloudflare API token with the minimum D1 permissions needed to query and write this database.

4. Create the D1 database in Cloudflare and apply `drizzle/0000_tiresome_komodo.sql` to it. For example, with Wrangler: `npx wrangler d1 execute <database-name> --remote --file=drizzle/0000_tiresome_komodo.sql`.
5. Deploy. Vercel builds with `npx next build`; `/api/grove` automatically uses the D1 REST API through the three server-side variables.

Do not commit the API token or a `.env` file. A separate D1 database starts with an empty leaderboard. Vercel’s standard Next.js deployment is zero-configuration apart from these database variables; see [Vercel’s Next.js deployment guide](https://vercel.com/docs/frameworks/full-stack/nextjs) and [build configuration reference](https://vercel.com/docs/builds/configure-a-build).

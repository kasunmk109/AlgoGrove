# AlgoGrove
A responsive weekly Java practice platform with 14 guided lessons, a Java scratchpad, mastery checks, one-time XP awards, badges and a shared leaderboard. Guests keep their practice on the current browser. Creating a profile imports guest completions. A private, randomly generated recovery key restores the profile on another device.

## Sites development
Use Node.js 22.13 or newer. Install the locked dependencies with npm ci. Run npm run dev to launch the Sites development server. Apply drizzle/0000_tiresome_komodo.sql to your local D1 database before testing profile and leaderboard features. Sites provisions its hosted DB and applies the tracked migration during deployment.

## GitHub and Vercel
Push the project source to your GitHub repository, then import that repository into Vercel. The included vercel.json selects Next.js and builds with npx next build. Create a Cloudflare D1 database for your Vercel instance and apply the tracked SQL migration to it. Set CF_ACCOUNT_ID, CF_DATABASE_ID and CF_D1_TOKEN as server-side Vercel environment variables. Scope the API token to the account and D1 access required for queries and writes. Deploy after setting these values. Secrets do not belong in Git. A separate database starts with an empty leaderboard.

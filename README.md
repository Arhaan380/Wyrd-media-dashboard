# Wyrd Media • All work

React, Vite and Tailwind CSS. See [design decisions and AI use](NOTES.md). The supplied assignment is preserved in BRIEF.md.

Use Node 22.12+ or 24. From this directory run `npm ci`, then `npm run dev`. Open the URL printed by Vite. Run `npm test` for the data tests. Run `npm run build` and then `npm run preview` to check production.

Deploy the repository root with the Vite preset, build command `npm run build` and output folder `dist`. No secrets or API needed.

## Walkthrough

- Switch the header selector between Normal, Empty and Overloaded. The moon or sun remembers the chosen theme in this browser.
- Select Overdue to see 10 open jobs before 20 Nov 2026. Select it again to see all work. The other shortcuts show 5 due today and 4 blocked. WRD-128 is both late and blocked.
- Search by name or ID. Combine a client with production type, owner, status or priority. Reset clears all selections except the dataset and theme.
- Open a job to see its ID, exact deadline and owners' names and roles.
- In Overloaded, check the final page for jobs 241–250. The data is a static snapshot imported at build time. Rebuild after changing JSON.

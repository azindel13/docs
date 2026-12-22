# Documentation project instructions

## About this project

- This is the TruRisk User Guide, a documentation site built on [Mintlify](https://mintlify.com). It is published at docs.trurisk.io.
- Pages are MDX files with YAML frontmatter.
- Configuration lives in `docs.json`. Add every new page to the menu there.
- Run `mint dev` to preview locally.
- Run `mint broken-links` to check links.
- Screenshots sit in `images/guide/` and the logo in `logo/`.
- The CSV import templates sit in `snippets/import-templates.jsx`, not as `.csv` files. Mintlify serves `.csv` files only on Enterprise plans, so the bulk import pages download the templates from the page instead.
- Changes reach the live site when they merge to `main`.

## Writing rules

- Describe behaviour in general terms. Do not copy the exact labels, names or options that happen to show on screen. Content varies by survey type, user role and account configuration. For example, say "the classifications available depend on the survey type", not a list of names. If you are unsure whether something varies, ask before you write it.
- Write as if the feature is live on app.trurisk.io. Test on the test environment, but do not mention it in the guide.
- Do not document features the team has deferred. If you are unsure whether a feature is documented yet, ask before you write about it.
- Use the current name for a term. The filter on Positives and Observations is called Risk Category, not Claim Cause.
- In marketing copy, avoid AI-isms: tagline-style headings, stock AI phrasing and em dashes. Write plain, descriptive headings.

## Style preferences

- Use active voice and second person ("you").
- Keep sentences concise. One idea per sentence.
- Use sentence case for headings.
- Bold for UI elements: Click **Settings**.
- Code formatting for file names, commands, paths and code references.

## Content boundaries

- Do not document internal tooling, test environments or internal notes in the guide.
- Keep the placeholder client portal pages (`client-*.mdx`) out of the menu until the team says otherwise.

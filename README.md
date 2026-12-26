# Arizona Bankruptcy Advocates

Next.js Pages Router, JavaScript, and CSS Modules. From the repository root, run
`nvm use`, `npm ci`, then `npm run dev`. Open http://localhost:3000.
Run `npm run lint` and `npm run build` before merging. The starter lockfile has
ESLint 10 peer warnings from third-party plugins. No install override is needed.

## Editing

- Start in `content/Home.js` for the home introduction, guide summaries, process and FAQs.
- For a guide, copy `content/Chapter7.js` and `pages/chapter-7-bankruptcy/index.js`.
  Change the component name, imports, URL slug, title and search description. The slug
  should match the route folder. Edit the visible paragraphs and lists in the content file.
- Write each section heading directly inside ArticleLayout, for example
  `<h2 id="property">What can I keep?</h2>`. Unique, stable IDs create the section
  links automatically. Keep the heading text plain. The layout supplies the H1.
- Supply `faqs` once as question/answer strings. Both the accordion and JSON-LD use
  the same array. Omit it entirely for pages without FAQs.
- An optional `tool={<Calculator />}` on ArticleLayout places a tool directly
  under the introduction and review details, before the guide.
- Add reviewer, reviewed, published and updated fields to the page object only
  when verified. Use YYYY-MM-DD for dates.
- Manage navigation and featured routes in `config/navigation.js`. Shared business
  details are in `config/site.js`. Site-wide tokens are in `styles/variables.css`.
  Guide typography is in `styles/Content.module.css`.

## Before launch

This branch is a review foundation, not the full migration. Review the draft copy,
DBA disclosure, firm details and contact number. Reconcile legacy URLs and redirects.
The consultation page uses a telephone link. Local development and Vercel previews
also link to the current site's real form. Do not send test leads. For production
configure NEXT_PUBLIC_INTAKE_URL with a verified HTTPS form URL (public, no secrets)
or replace the link with the firm's intake integration. Without it production shows
phone scheduling only. No client details are stored by this project.

The desert scene is AI-generated. Source Sans 3 and Source Serif 4 Latin variable
fonts are self-hosted with their OFL licenses under public/fonts.

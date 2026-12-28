# Arizona Bankruptcy Advocates

Next.js Pages Router, JavaScript, and CSS Modules. From the repository root, run
`nvm use`, `npm ci`, then `npm run dev`. Open http://localhost:3000.
Run `npm run lint` and `npm run build` before merging. The starter lockfile has
ESLint 10 peer warnings from third-party plugins. No install override is needed.

## Editing

- Start in `content/Home.js` for the home introduction, process and FAQs.
- Edit `content/serviceGuides.js` to update the shared service links. Each `summary` appears on the homepage and each `guidance` appears on the services page. Update `href` once to point both cards to a new guide.
- Edit the services introduction and additional questions in `content/Services.js`. The page title and search description are in `pages/services/index.js`.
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

The consultation links point to `/consultation-request`. The route in
`pages/consultation-request/index.js` temporarily redirects to the shared Jotform
with `source=ABA` in all environments. Set the hidden field’s unique name in
Jotform to `source` so submissions record the site. Verify the shared form heading
and tracking field before launch. Do not send test leads.

The desert scene is AI-generated. Source Sans 3 and Source Serif 4 Latin variable
fonts are self-hosted with their OFL licenses under public/fonts.

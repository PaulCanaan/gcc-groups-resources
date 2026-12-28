# Golden City Groups Resources

A public resource library for Golden City Church, built with Astro, Sanity, and Vercel. It helps groups prepare, gather around Scripture, and follow Jesus together.

- **Live library:** [resources.goldencity.church](https://resources.goldencity.church/)
- **Church entry:** [goldencity.church/groups/resources](https://goldencity.church/groups/resources) redirects to the library. The original Vercel address remains available.
- **Source:** [PaulCanaan/gcc-groups-resources](https://github.com/PaulCanaan/gcc-groups-resources)
- **Build status:** application features shipped October 22, 2026 (`8850f24`); church-domain integration verified October 24, 2026.

## Current build

The landing page opens with three collapsed categories. Visitors unfold a category to browse its resources.

| Category | Published resources |
|---|---|
| City Groups Resources | Weekly Recaps: Love (October 4), Joy (October 11), Peace (October 18), Patience (October 25), Kindness (November 1, 2026), Goodness (November 8, 2026), Faithfulness (November 15, 2026), Gentleness and Self-Control (November 22, 2026), Family Traits (November 29, 2026), The Cry (December 6, 2026), The Promise (December 13, 2026), The Descent (December 20, 2026) |
| Collectives Resources | Galatians Sessions 1–5 in separate Men’s and Women’s Collective editions, plus the Men’s Session 6 handout |
| Other Resources | GCC Group Leader Agreement, public edition; City Group Guide; Collective Leader Guide; future approved Group Leader Collaboration resources belong here |

All twenty-six resources have a full reading page and an approved printable PDF. The Descent Weekly Recap (message of December 20, 2026, Week 3 of the Advent series Search and Rescue) was published on December 28, 2026; it follows the revised Weekly Recap format with the research step, with Read Together Philippians 2:5–11 and John 1:14. The Promise Weekly Recap (message of December 13, 2026, Week 2 of the Advent series Search and Rescue) was published on December 15, 2026; it follows the revised Weekly Recap format with the research step, with Read Together Ezekiel 34:11–16 and John 10:11–16. The Galatians 5 Women’s Collective handout (gathering December 15, 2026) and the Galatians 6 Men’s Collective handout (gathering December 22, 2026) were published on December 9, 2026. The Cry Weekly Recap (message of December 6, 2026, Week 1 of the Advent series Search and Rescue) was published on December 8, 2026; it follows the revised Weekly Recap format with the research step, with Read Together Isaiah 64:1–8 and Romans 8:22–25. The Family Traits Weekly Recap (message of November 29, 2026, a standalone message from a guest speaker) was published on December 1, 2026; it follows the revised Weekly Recap format with the research step, with Read Together Acts 4:29–33 and Deuteronomy 15:7–11. The Gentleness and Self-Control Weekly Recap (message of November 22, 2026, the Fruit of the Spirit series finale) was published on November 22, 2026; it is the first recap produced under the revised workflow's research step, with Read Together Galatians 5:22–26 and 2 Timothy 2:24–25. The Faithfulness Weekly Recap (message of November 15, 2026, a guest preacher) was published on November 16, 2026; it follows the revised Weekly Recap format, with Read Together Revelation 19:11 and Hebrews 11:11. The Goodness Weekly Recap (message of November 8, 2026) was published on November 8, 2026; it follows the revised Weekly Recap format, with Read Together Ezekiel 36:26. The Kindness Weekly Recap (message of November 1, 2026) was published on November 2, 2026; it is the first recap in the revised format set that day (series-and-week subtitle, the week's key passage only, four discussion questions, Pray as a numbered list, no closing line). The two leader guides were revised on October 30, 2026 with a new print layout (cover line and page furniture; web text unchanged) and republished the same day. The Galatians 4 Collective handouts (Men’s edition, November 17, 2026; Women’s edition, December 1, 2026) were published on November 14, 2026. The Galatians 3 Collective handouts (Men’s edition, November 3, 2026; Women’s edition, November 10, 2026) were published on November 1, 2026. Collective handout layout rule (set November 1, 2026): the two pages of a handout carry the same number of writing lines, and the Scripture credit sits at the bottom of the final page, directly above the footer. The Agreement public edition excludes private pastoral phone numbers; completed acknowledgements remain private. On November 14, 2026, the CSB Scripture credit was removed from the web body of all eight Galatians Collective handouts (Sessions 1–4, Men’s and Women’s editions) in Sanity: the credit already appears in the print handouts and their PDFs, so the reading pages no longer show it a second time. The library count is unchanged at seventeen resources. Design examples do not appear in production. Legacy `cojourner` category values normalize to Other Resources, rather than creating a fourth category.

Each card offers two actions:

- **View Full Resource:** a light, warm parchment button opening the reading page in the same tab.
- **Preview Printable PDF:** a small in-page dialog with Previous/Next page controls, close/Escape support, keyboard focus containment and return, a reading-page link, and a separate **Download Printable PDF** choice. Opening a preview does not open another tab or start a download.

The design retains Roboto, grayscale, restrained gold accents, the Groups wordmark, the official GCC skyline favicon, category icons, and a compact open Bible illustration. The illustration is hidden on phones to keep the opening compact. The footer reads: “Forge Your Faith. Find Freedom in Christ. Follow Him Fully.”

## Group finder (draft)

A draft group finder lives at `/groups/`. Visitors filter open groups by day, area, type, and life stage; each card links to the group's own Church Center page, where Planning Center handles the request to join.

- **Editing:** each card is an **Open group** document in Sanity `1consdwv` (`sanity/group.ts`). Publish it, then rebuild, the same way as a resource. Turn off **Show in the group finder** to hide a card without deleting it.
- **Public boundary:** rough areas only. The build rejects an area that looks like a street address and any join link outside Golden City Church Center.
- **Draft data:** until the first groups are published in Sanity, preview builds show a labeled copy of the December 1, 2026 Open Groups page (`src/lib/group-drafts.ts`). Production builds never use it.
- **Not yet decided:** the address (`opengroups.goldencity.church` or another), replacing `/groups/fall2026`, and the site navigation.

## Architecture and repository boundaries

```text
Approved public content in Sanity
              ↓ build-time fetch
Astro → static HTML + PDF copies → Vercel
              ↑
       GitHub main pushes
```

Astro generates the directory and full resource pages at build time. Markdown is rendered with `micromark`, with embedded HTML and unsafe URL protocols disabled. Category navigation and reading pages work without JavaScript; the PDF dialog uses JavaScript and loads PDF.js on demand. No visitor accounts, application database, or server runtime are required by the current build.

| Route | Purpose |
|---|---|
| `/` | Three-category resource library |
| `/resources/<slug>/` | Full approved resource text |
| `/pdfs/<slug>.pdf` | Static copy of the approved PDF for same-origin preview |
| `/404.html`, `/robots.txt` | Missing-page handling and indexing rules |

During a build, approved PDFs are copied byte-for-byte from their asset URLs to the static PDF routes. This lets the viewer read them from the website’s own origin. An unavailable asset or invalid PDF signature fails the build. PDFs are generated build output, not files committed to this repository. The explicit download action requests the Sanity asset with `dl=<slug>.pdf` for a readable attachment filename.

This checkout lives under `06 Resources/Resources Page/` in the Groups Ministry workspace, but has its own Git repository and remote. Groups OS ignores `/06 Resources/Resources Page/`. Commit and push website changes from this checkout; do not add its build files to the parent repository. Ministry governance, review evidence, source drafts, and private information remain outside this public repository.

## Local development

Use Node **22.23.4 or newer**, as required by `package.json`.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://127.0.0.1:4321`. The example configuration selects clearly labeled design samples. These are not approved ministry resources; sample pages carry `noindex`, and their robots file blocks indexing. Production builds reject demo content. To preview the actual library, configure the Sanity values below and set `CONTENT_SOURCE=sanity`.

```sh
npm test
npm run check
npm run build
npm run preview
```

The preview command serves the built `dist/` directory. Rebuild after making source or CMS changes when using this preview.

| Location | Responsibility |
|---|---|
| `src/pages/` | Library, resource pages, static PDF routes, 404, robots |
| `src/components/` | Resource cards, PDF preview button/dialog, shared graphics |
| `src/lib/` | CMS loading, publication validation, Markdown, download URLs, design samples |
| `src/styles/global.css` | Shared styles and responsive layouts |
| `sanity/resource.ts` | Resource editing schema |
| `public/` | Church graphics, Bible illustration, local Roboto font and license |
| `tests/resources.test.ts` | Publication boundaries, safe content, routes, and download URLs |
| `scripts/ai-gateway-stream.mjs` | Standalone Vercel AI Gateway streaming smoke test, not part of the site build; reads `AI_GATEWAY_API_KEY` from the shell, defaults to `openai/gpt-oss-20b` |

## Sanity and publication

The existing Sanity project is **`1consdwv`**, dataset **`production`**. A Studio is included here; run `npm run studio` at `http://localhost:3333`, or `npm run studio:build` to build it. A separate standalone Studio lives beside this checkout at `06 Resources/studio-gcc-groups-resources` (outside this repository) with a copy of the `resource` schema; its schema is deployed to `1consdwv/production`. Keep its category list in step with `src/lib/resource.ts`. A hosted editorial Studio is not part of the deployed Astro library. The Sanity plugin was unavailable during setup, so this build uses the official client and Studio.

| Environment variable | Configuration |
|---|---|
| `CONTENT_SOURCE` | `sanity` for live content; `demo` only for design previews |
| `SANITY_STUDIO_PROJECT_ID` | `1consdwv` |
| `SANITY_STUDIO_DATASET` | `production` |
| `SANITY_READ_TOKEN` | Only if a private dataset requires build-time read access |
| `SITE_URL` | `https://resources.goldencity.church` for the current production origin |

Keep tokens, environment files, provisioning records, CMS backups, and Deploy Hook URLs out of Git and browser code. The ignored `.sanity/` directory holds local provisioning/publication records. Project and dataset IDs are not secrets.

Only the published perspective and documents with `publicDistribution=true` enter a build. The loader rejects invalid content, duplicate slugs, and unsafe destinations; a CMS failure does not fall back to design samples. This filter is not access control: ordinary Sanity dataset attachments have public CDN URLs, including on a private dataset. Upload only public-safe editions. Confidential pastoral, safeguarding, screening, participant, and completed agreement records stay in existing controlled systems.

For each new or updated resource:

1. Review the source, audience, public edition, and any required pastoral or copyright clearance. Leadership training may be public, including Belonging–Beholding–Becoming; its availability does not change the Groups overview’s messaging.
2. Prepare matching web and PDF editions. Paste the complete approved Markdown into **Full resource (Markdown)**, starting section headings at `##`. Omit repeated titles, YAML frontmatter, print-layout comments, internal references, and private notes. Omit Scripture credits from the web edition when the credit already appears in the PDF edition (set November 14, 2026: the CSB credit stays in the printed Collective handouts and their PDFs, and does not appear again on the reading page).
3. Set the title, stable slug, summary, category, date, resource type, audience, and optional Scripture/series/session fields. Attach the approved PDF and confirm public-distribution clearance, then publish.
4. Trigger a deliberate Vercel production rebuild. CMS-only changes do not currently deploy automatically.
5. Check the public card, full text, PDF preview, page navigation, and explicit download. A Markdown edit does not regenerate the PDF; review both editions together.

Since October 25, 2026, Claude publishes resources Paul has reviewed through the Sanity and Vercel connectors (Sanity entry and publish, Vercel production redeploy), following these same steps; the agent shells cannot reach Sanity or Vercel directly. Since October 30, 2026, PDF asset uploads also run through Muse's custom Sanity connector; the production rebuild in step 4 still runs from Paul's checkout or a merge to `main`, because the Vercel connector cannot trigger one. On November 2, 2026, the Kindness Weekly Recap release proved the merge route end to end as the standard agent-run sequence: publish in Sanity first (mirroring the most recent published resource's document shape, and reading the new document back to verify), then open a README-only release-record PR, whose merge to `main` is the deliberate rebuild in step 4; verification after the merge checks the library card and counts, the reading page against the approved source record, and the same-origin PDF route. Each release is recorded in the ignored `.sanity/publication-<date>.json`. The ministry-side procedure lives in the Groups OS workflow *Weekly Recap Production*, step 5.

Unpublishing or deleting in Sanity requires a successful rebuild to remove the old HTML and static PDF routes. Previously public CDN attachments are not revoked by removing a card. A failed build leaves the previous successful deployment live and needs follow-up.

## Hosting and deployment

The Vercel project is **`gcc-groups-resources`** (`prj_Dmc1G3spqjZuE5co8WtVIguL6nYG`) in **PaulCanaan** (`paul-canaan`). `vercel.json` selects Astro, `npm run build`, and `dist`; no server adapter is needed. Configure the environment variables above in the intended deployment environments.

GitHub pushes to **`main` trigger production builds**. Other branches use Vercel previews. Use explicit team/project scope when linking or deploying. The production origin is `https://resources.goldencity.church`; the main church website continues on Squarespace. On October 24, 2026, the existing application was rebuilt with this canonical origin, without a design or content change.

Squarespace DNS has one resource-specific record: `CNAME resources → 9b57026cd5d86626.vercel-dns-017.com`, as supplied by Vercel. Its verified project domain and TLS certificate serve the existing library. Squarespace URL mappings preserve the existing `/Launch` rule and add:

```text
/groups/resources -> https://resources.goldencity.church/ 302
```

The Groups overview includes a native **Group Resources** entrance linking to `/groups/resources`. The empty Squarespace page occupying `/groups/resources` is disabled, retained for recovery. DNS cannot route a URL path; visitors’ address bars change to the resource subdomain. Individual reading pages use `resources.goldencity.church/resources/<slug>/`.

## Future development plan

The full roadmap, vision, and publishing improvements are in [docs/ROADMAP.md](docs/ROADMAP.md). Plain-language guides: [Managing content in Sanity](docs/guides/sanity-content.md) · [Deploying with Vercel](docs/guides/vercel-deploy.md).

The following work is pending or conditional, not shipped functionality or approval of new ministry content. No new delivery deadline is set.

| Priority | Work | Completion evidence |
|---|---|---|
| Next: publishing reliability | Configure a Sanity webhook to a Vercel Deploy Hook for published-content creation, updates, unpublishing, and deletion. Keep draft-only edits from triggering production and keep the hook URL private. Until configured and tested, continue deliberate rebuilds. | Prove both addition and removal reach the live library, and confirm a failed build leaves the last successful release available. |
| Ongoing: approved resources | Add later Weekly Recaps and Galatians sessions, then approved Group Leader Collaboration and other training resources under Other Resources. Preserve the compact three-category structure and review web/PDF editions together. | Resource-specific clearance, complete public text, matching printable edition, and verified live actions. |
| When editorial access needs it | Decide whether to host the existing Studio for editors; document the editor’s publish/rebuild/verify handoff. | Editors can maintain public-safe content without changing application code, with the publication boundary preserved. |
| Maintenance | Review dependency fixes, PDF viewer behavior, accessibility, and deployment recovery as part of normal maintenance. The last build review recorded unresolved Sanity CLI dependency advisories for `braces` and `uuid`; these remain follow-up work. | Relevant checks pass and changes are verified in the browser; avoid forced unrelated dependency downgrades. |

Paul selected the resource subdomain with a Squarespace redirect on October 24, superseding the earlier native landing-page plan. `goldencity.church/groups/resources/<slug>` is **not configured**. Keeping those exact paths would require a separate routing design and review of main-site compatibility.

Defer member accounts, private resource delivery, advanced search/filtering, training tracking, live editorial previews, and custom CI until a demonstrated need justifies them. Existing church identity and ministry approval boundaries govern future additions.

## Verification and recovery

The latest application release passed four automated tests, Astro/TypeScript checks across twenty-one files, and the static build. All eight generated PDFs matched their approved original hashes. Browser verification covered actual PDF rendering on library and reading pages, multi-page navigation, Escape and focus return, Tab wrapping, and 320/375px phone layouts without horizontal overflow. These are release evidence from October 22, 2026, not a substitute for verifying later changes.

On October 25, the Patience recap was added through Sanity and a production redeploy (`dpl_5tHEh9Xp3PkEaMuLdohffKiLyFty`). A headless-browser check of the live site at 1280 and 375px passed: library card, reading page sections, back link, in-page PDF rendering, Escape close, no page errors or horizontal overflow; the download is an attachment and both PDF copies match the approved file. Application source was unchanged.

On December 15, 2026, the Promise Weekly Recap was added through Sanity (published document weekly-recap-2026-12-13, created before this merge) and this merge to `main` is the rebuild that carries it. Application source was unchanged apart from the README release record.

On December 8, 2026, the Cry Weekly Recap was added through Sanity (published document weekly-recap-2026-12-06, created before this merge) and this merge to `main` is the rebuild that carries it. Application source was unchanged apart from the README release record.

A second correction the same day removed the CSB credit paragraph from the Galatians 5 Men's web body (the credit belongs in the print handout only, per the November 14 rule); this merge is the rebuild that carries it. Later on December 1, the Galatians 5 Men's web body was corrected in Sanity to remove print-layout directives (writing-lines, pagebreak, scripture-credit comments) that the first publish had carried over from the handout source; this merge is the rebuild that carries the correction. On December 1, the Galatians 5 Men's Collective handout was added through Sanity (gathering December 8, 2026) and the Galatians 4 Women's date was corrected to December 1, 2026; the PR #13 merge build ran before the Galatians 5 document landed in Sanity, so this follow-up merge is the rebuild that carries it. On November 2, the Kindness recap was added through Sanity and a merge to `main` (PR #5, `c3f71fb8`). Live checks passed: the library card is present (fourteen resources), the reading page matches the approved vault record section for section, and the same-origin PDF route serves the approved file. Application source was unchanged apart from the README release record. The recap is the first published in the revised Weekly Recap format set the same day in the Groups OS vault.

On October 24, domain verification covered HTTPS and the new canonical origin, apex/`www` and trailing-slash redirects, keyboard activation of the published Groups entrance, desktop/375px layouts without overflow, all eight reading pages and PDF hashes, and actual in-page PDF rendering. Application source and CMS content were unchanged.

For code changes, run the existing tests, type checks, and build, then inspect the affected visitor paths. Verify the actual public result after deployment. Resource removal and publication automation also need an end-to-end CMS/rebuild check.

Restore a known-good Git revision or Vercel deployment to recover application code. The release before the PDF preview was `ba01501`; CMS content has its own recovery records and is not rolled back by Git. Keep controlled backups outside this public repository. Check compatibility between restored code and current CMS content before rebuilding.

Domain recovery: remove only the resource URL mapping and new resource CNAME/project domain if reverting the integration; preserve the main site and email records. Restore `SITE_URL` and a known-good deployment together when reverting the canonical origin. The original Vercel address remains a fallback.

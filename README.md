# npsintentionaltech.org

The website for Norfolk Parents for Intentional Tech. It is a static site built with
[Astro](https://astro.build) and hosted free on GitHub Pages. It uses no cookies, trackers or
third-party scripts, and its fonts are served from the site itself.

## Changing the content

Most edits are to plain text files, and you can make them in GitHub's web editor (open the file,
click the pencil, commit). The site rebuilds itself a minute or two after each commit to `main`.

| To change…                                  | Edit…                                 |
| ------------------------------------------- | ------------------------------------- |
| The next meeting (past ones hide themselves) | `src/data/events.yaml`               |
| The five goals                              | `src/data/goals.yaml`                 |
| Everything on the Resources page            | `src/data/reading.yaml`               |
| Group name, email, Instagram, menu          | `src/site.ts`                         |
| Page wording                                | `src/pages/*.astro` (one file a page) |
| Colors and fonts                            | `src/styles/global.css` (top of file) |

## Previewing on your own computer

Requires [Node.js](https://nodejs.org) 22 or newer.

```sh
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # production build into dist/
```

## Publishing

GitHub Pages is set to build from **GitHub Actions** (Settings > Pages > Source). The workflow in
`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. The custom
domain is set under Settings > Pages, and `public/CNAME` names it too.

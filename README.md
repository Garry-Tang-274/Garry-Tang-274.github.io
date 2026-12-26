# Tang Zhi Personal Website

This repository contains the GitHub Pages source at https://garry-tang-274.github.io. Its default layout currently redirects visitors to the existing personal site configured by `migration_target` in `_config.yml`; that destination is maintained separately. Updating these sources does not update that separately hosted site.

**[Browse selected work](https://garry-tang-274.github.io/projects/) · [中文作品页](https://garry-tang-274.github.io/projects/?lang=zh)**

The [project index](projects/index.html) and [Toybox](toybox/index.html) are standalone pages. They do not use the redirecting layout. The project index is plain HTML, CSS and JavaScript. It defaults to English and keeps the Chinese selection in the URL.

## Site structure

- `/` — personal homepage and selected work
- `/projects/` — five featured projects, a selection of photographs, tools and worked examples
- `/ai-lightroom/` — AI Lightroom project page
- `/toybox/` — eighteen interactive browser experiments
- `/photography/` — photography gallery
- `/music/` — music interests
- `/games/` — game records
- `/notes/` — short notes and long-form writing
- `/cv/` — academic CV
- `/manage/` — self-service maintenance links and templates

## Add a homepage photo without editing page code

1. Upload the image to `assets/photography/home/`.
2. Edit `_data/home_gallery.yml`.
3. Copy an existing entry and update its preview, original, dimensions and alt text.
4. Commit the change. GitHub Pages will rebuild automatically.

## Photography quality rules

Do not use tiny thumbnail exports for full-width photographs. A file that looks acceptable in a card can become visibly soft when stretched across a desktop display.

For featured panoramas and other full-width work:

1. Keep a high-quality original web copy under `assets/photography/featured/`.
2. Preserve the photograph's native aspect ratio and do not enlarge it beyond its useful source resolution.
3. Link the displayed photograph to the original web copy so it can be opened directly.
4. Use a new filename or version query when replacing a previously cached image.
5. Remove EXIF/GPS metadata from public copies when location metadata should not be published.
6. Blur identifiable private contact details and license plates when they are not part of the intended public information.

The Qianjiang Century City panorama is maintained as a dedicated high-resolution featured asset rather than a generic gallery thumbnail. The same rule should be used for future panoramas.

## Add a note or article

Create a file under `_posts/` named `YYYY-MM-DD-title.md` with front matter:

```yaml
---
layout: post
title: Article title
category: Photography
---
```

The newest three posts appear on the homepage; all posts appear under `/notes/`.

## Public-content boundary

The site may link to public repositories and a public academic CV, but it should not expose private application records, unpublished research data, credentials, server details, private calendar identifiers, or raw personal contact information beyond addresses intentionally published for contact.

## Updating the project index

Keep each project in a self-contained article in [projects/index.html](projects/index.html). Its ID is a shareable link, e.g. [/projects/?lang=zh#frontline](https://garry-tang-274.github.io/projects/?lang=zh#frontline). Desktop tabs are built from the article headings. On narrow screens or without JavaScript, all five articles remain visible. Update the text and screenshot descriptions in both languages. Keep project links separate from the source links: each demo should open directly, without a sign-in or an automatic download.

The three local screenshots come from [Light Between](https://github.com/Garry-Tang-274/light-between-gallery/blob/main/media/preview.png), [AI Lightroom](https://github.com/Garry-Tang-274/AI-Lightroom/blob/main/docs/assets/application-shell.png) and [FieldSQL](https://github.com/Garry-Tang-274/FieldSQL-Android/blob/main/docs/screenshots/tablet-workbench.png). The game and task board serve their own screenshots from their GitHub Pages paths.

The opening diptychs reuse six of my published photographs. The first pair is in the HTML. Keep its filenames, aspect ratio and descriptions in sync with [projects/work.js](projects/work.js), which handles the other pairs and full-size links to [Light Between](https://light-between-photo-atelier.garrytang.chatgpt.site/).

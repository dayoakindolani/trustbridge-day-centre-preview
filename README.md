# TrustBridge Care Day Centre — client review

[View the website preview on GitHub Pages](https://dayoakindolani.github.io/trustbridge-day-centre-preview/)

[Review the changes and leave feedback](https://github.com/dayoakindolani/trustbridge-day-centre-preview/pull/1)

This is a standalone preview for client feedback. The live TrustBridge WordPress website has not been changed.

Please review the design, wording, photos and contact actions. Changes can be discussed on the review pull request before approval. The page source is on [feature/day-centre-client-preview](https://github.com/dayoakindolani/trustbridge-day-centre-preview/tree/feature/day-centre-client-preview); the pull request is left unmerged for review.

## Run locally

Requires Node.js 20 or newer. No packages need installing.

```sh
npm run check
npm run build
npm run preview
```

Open http://localhost:4198/our-services/trustbridge-day-centre/.

## Page and assets

- `our-services/trustbridge-day-centre/index.html`: the landing page.
- `assets/site.css`: responsive styling.
- `assets/day-centre-banner.jpg`: optimised supplied banner artwork.
- `assets/trustbridge-day-centre-logo.png`: the actual logo extracted from the approved brochure.
- `assets/day-centre-lounge.jpg`: a cropped, optimised image from the supplied photo collection.
- `index.html`: redirects the repository's website root to the day-centre route.
- `.nojekyll`: keeps the GitHub Pages deployment as a static website.

The review page retains `noindex, nofollow` and a canonical URL pointing to the existing TrustBridge day-centre route. These discourage search indexing; the preview is publicly viewable. Call and email links use the approved contact details. There is no non-functional enquiry form.

Original photo archives, unused photos, reference documents and hosting credentials are excluded from this repository.

## Future WordPress integration

After client approval and obtaining WordPress access, adapt the approved page into the existing page and preserve `/our-services/trustbridge-day-centre/`. Upload assets to the WordPress media library, reuse the site's enquiry form where available, and configure its SEO fields through the site's existing tooling. This preview does not publish anything to WordPress.

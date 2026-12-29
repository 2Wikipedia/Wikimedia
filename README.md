# Kashmir Winter Holidays: The Burden of Excessive Homework on Students

A fast, ad-free, Wikipedia-style educational article about excessive winter holiday homework in Kashmir and the case for short, meaningful assignments. It is a static site built for GitHub Pages.

## Project structure

```
index.html              Main page: SEO meta, Open Graph, Twitter, Schema.org, article
style.css               Wikipedia-inspired styles (responsive, print-friendly)
script.js               Optional enhancements (contents highlighting, mobile contents toggle)
public/                 Files copied unchanged to the site root on build
  assets/og-image.png     Open Graph / Twitter share image (1200×675)
  assets/banner-*.webp    Optimised article banner (640 / 1200 px) + JPEG fallback
  assets/favicon.svg, favicon-16/32.png, apple-touch-icon.png, icon-192/512.png
  favicon.ico
  robots.txt
  sitemap.xml
  manifest.webmanifest
  404.html
  .nojekyll
.github/workflows/deploy.yml   Builds and publishes to GitHub Pages
```

`npm run build` creates `dist/`, a complete site (the CSS and JS are inlined into `dist/index.html` for speed, and all other files are copied beside it).

## 1. Replace the banner image with your original illustration

The banner currently in `public/assets/` was recreated from the supplied illustration's description because the original file could not be copied into the project. To use your original artwork:

1. Save it as `public/assets/og-image.png`. Use 1200×675 px (16:9), ideally under 500 KB.
2. Create the page versions from the same file. With ImageMagick:
   ```bash
   cd public/assets
   convert og-image.png -resize 1200x675 -quality 82 banner-1200.webp
   convert og-image.png -resize 640x360  -quality 80 banner-640.webp
   convert og-image.png -resize 640x360  -quality 84 banner-640.jpg
   ```
3. If the dimensions differ, update the `width`/`height` values in `index.html` (the `<img>` and the `og:image:width/height` and schema `ImageObject` values).

## 2. Set your real site URL (required before publishing)

Every absolute URL uses the placeholder `https://YOUR-USERNAME.github.io/kashmir-winter-holidays-homework/`. Replace it everywhere (canonical, Open Graph, Twitter, schema, sitemap, robots, 404):

```bash
# Linux
grep -rl "YOUR-USERNAME.github.io/kashmir-winter-holidays-homework" index.html public \
  | xargs sed -i 's#https://YOUR-USERNAME.github.io/kashmir-winter-holidays-homework#https://REAL-USER.github.io/REAL-REPO#g'
```

macOS: use `sed -i ''`. For a custom domain, use e.g. `https://www.example.org`. If your site is at the domain root, there is no repo folder in the URL.

Also update `datePublished` / `dateModified` (in `index.html` and the `article:*_time` tags) and `<lastmod>` in `public/sitemap.xml` whenever you change the article. The site name "Kashmir Education Notes" is a neutral label that you can rename freely.

## 3. Deploy on GitHub Pages

**Option A – GitHub Actions (recommended)**

1. Create a repository and push this project to the `main` branch.
2. Go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The included workflow runs `npm install && npm run build` and publishes `dist/` on every push.

**Option B – Manual upload**

1. Run `npm install && npm run build` locally.
2. Publish the **contents of `dist/`** (for example to a `gh-pages` branch or to the root of a Pages repository) and set **Settings → Pages** to serve that branch/folder.

Local preview: `npm install`, then `npm run dev` (or `npm run build && npm run preview`).

## 4. Google Search Console

### Verify ownership

1. Open <https://search.google.com/search-console> and click **Add property**.
2. Choose **URL prefix** and enter your exact site URL, for example `https://REAL-USER.github.io/REAL-REPO/`.
3. Select the **HTML tag** verification method. Google shows a tag like:
   ```html
   <meta name="google-site-verification" content="abc123...">
   ```
4. In `index.html`, find the commented-out `google-site-verification` tag in `<head>`. Remove the comment markers and paste your own token into `content`.
5. Commit and deploy, and confirm the tag is visible in the live page source (View Source).
6. Return to Search Console and click **Verify**. Keep the tag in place permanently.

(Alternative: **HTML file** method. Put the downloaded `googleXXXX.html` file in `public/`, deploy, then verify.)

### Submit the sitemap

1. In Search Console, open **Sitemaps** in the left menu.
2. Under *Add a new sitemap*, enter `sitemap.xml` and click **Submit**.
3. The status should change to **Success**. If it says *Couldn't fetch*, check that the URL `…/sitemap.xml` opens in a browser and that the sitemap and `robots.txt` contain your real URL.

### Request indexing

1. Open **URL Inspection** and paste the full page URL.
2. Click **Test live URL** to confirm the page is reachable and indexable.
3. Click **Request indexing**. You can do this again after major edits.
4. Check **Pages** (Indexing) and **Performance** after a few days to see impressions, queries and clicks.

## 5. SEO notes

- **Target searches:** Kashmir winter holidays are a burden · winter homework in Kashmir · Kashmir students holiday assignments · burden of winter assignments on students.
- The title, meta description, H1/H2/H3 headings, image alt text, FAQ and structured data are written around these phrases in natural language.
- Included: SEO title and description, canonical URL, Open Graph, Twitter Card, Schema.org `Article`, `BreadcrumbList` and `FAQPage` JSON-LD, `sitemap.xml` with image entry, `robots.txt`, manifest, favicons, and a `noindex` 404 page.
- Performance: no frameworks on the page, no web fonts, no ads or trackers, a preloaded responsive WebP banner with explicit dimensions, and CSS/JS inlined at build time.
- No one can guarantee a particular ranking. Results depend on competition, how long the site has existed and links from other reputable sites. Practical next steps: share the page in relevant education communities, get genuine links, and keep the article accurate and updated.
- Content policy: the page has no invented statistics, sources or authors. Keep it that way. If you add references later, list real, verifiable ones in the "Notes on sources" section.

## Licence / content

The article text is an educational opinion piece. Add a licence of your choice if you want to permit reuse.

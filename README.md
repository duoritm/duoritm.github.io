# DuoRitm — static web application

HTML, CSS and vanilla JavaScript only. No build step, backend, dependencies or package manager. Open `index.html` in a browser, or upload the entire folder to any static web host. Browser local storage may behave differently when opening a local file; a normal HTTPS website is recommended for persistent session history.

## Folder structure

- `index.html`, `en/index.html`, `ru/index.html`: three localized pages.
- `data/positions.js`: stable IDs, categories and image paths.
- `data/positions.az.js`, `data/positions.en.js`, `data/positions.ru.js`: localized position names and descriptions.
- `assets/css/`: styling.
- `assets/js/`: game, catalog and public catalog rendering.
- `assets/images/positions/`: local non-graphic vector illustrations.
- `assets/icons/`, `assets/social/`: icons and sharing images.
- `LICENSE`: CC0 1.0 Universal.

## Catalog editing

Add or remove entries in `data/positions.js`. For a new ID, provide `name` and `description` in each of the three language files, and add an illustration under `assets/images/positions/`. Image paths are relative to `assets/`. Reload the page; the game and public catalog counts update automatically. No build step is required. Do not reuse an existing stable ID for an unrelated position.

Example shared entry:

```js
{"id":"p-new-001","category":"intimacy","type":"sit","variant":-1,"image":"images/positions/new-001.svg"}
```

Add the matching key to each language dictionary, and keep the array/object syntax valid:

```js
"p-new-001": {"name":"Localized name","description":"Localized neutral posture description"}
```

## GitHub Pages

Copy the **contents** of this folder into a repository root, then select Settings → Pages → Deploy from a branch → main / (root). No workflow or build tool is required. The included .nojekyll file keeps GitHub Pages from processing the source as a Jekyll site.

The site has descriptive static page titles and descriptions, Open Graph/X card metadata, images, a manifest, robots.txt, structured WebApplication data and a short llms.txt. The public catalog is rendered from the language data using JavaScript, so there is no duplicate catalog HTML. Search engines that do not run JavaScript may not index individual catalog entries.

The final public URL is not known yet. Before sharing the published link, replace the relative og:image and twitter:image values with real absolute HTTPS image URLs for each language. Add an absolute canonical URL, og:url and reciprocal hreflang links in the three HTML heads; create sitemap.xml with those three real page URLs and add its URL to robots.txt. Do not publish fictional or placeholder hostnames. Preview displays and indexing depend on the external platforms and their content policies.

No personal author, email or profile details are included. GitHub account and commit identity are separate from these files. This package contains no Git history. Review commit identity and account settings before publishing. The app records only local browser data and uses no external analytics; local storage is not app-encrypted.

CC0 1.0 Universal applies to original project materials to the extent the rights holder can dedicate them.

## Qısa təlimat (AZ)

ZIP-i aç və `index.html` faylını brauzerdə işə sal. GitHub Pages-də qovluğun içindəkiləri repozitoriyanın kökünə yüklə və Pages-də main / (root) seç. Python, npm, build və server tərəfdə kod tələb olunmur. Yeni mövqe üçün `data/positions.js` faylına unikal ID, üç dil faylına qarşılığı və şəkil qovluğuna illüstrasiyanı əlavə et; səhifəni yenilə. Real internet URL-i məlum olduqdan sonra sosial paylaşım və sitemap URL-lərini yuxarıdakı qaydada tamamla.

## Mobile layout

The interface is now mobile-first. The game occupies the browser's dynamic viewport, respects safe-area insets, has a lower navigation bar and a dedicated start action, larger touch targets, and a compact timer view. Informational website content remains accessible from the information dialog or below the app. The manifest supports a standalone-style launch where the browser permits it; this is not a compiled iOS/Android application, and there is no guaranteed offline installation. No data or game logic changes are required to edit the catalog.

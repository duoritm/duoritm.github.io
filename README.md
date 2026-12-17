<p align="center">
  <a href="https://duoritm.github.io/">
    <img src="assets/social/share-en.jpg" alt="DuoRitm — 18+ couples game" width="640">
  </a>
</p>

# DuoRitm

**A free, consent-based 18+ game for adult couples.** Spin a random illustrated position wheel, choose your own pace, use a manual or automatic timer, and review on-device session records.

**Play now:** [duoritm.github.io](https://duoritm.github.io/)

[🇦🇿 Azərbaycan dili](https://duoritm.github.io/) · [🇬🇧 English](https://duoritm.github.io/en/) · [🇷🇺 Русский](https://duoritm.github.io/ru/)

> Intended for adults aged 18 or older. Participation must be voluntary and mutual. Either partner can pause, skip or stop at any time.

## Features

- Mobile-first interface with a compact timer, lower navigation, safe-area support and a fullscreen toggle on compatible browsers.
- 101 illustrated choices at release, organized into four categories with individual selection controls.
- Random position wheel with an animated selection and a neutral pictogram preview.
- Manual count-up mode and automatic random-duration countdown mode (10–3600 seconds).
- Optional 60, 90 or 120 BPM metronome and separate manual event records for each partner.
- Local session history, duration, event timestamps and comparisons with the preceding completed session.
- Azerbaijani, English and Russian language versions.
- No account, external analytics integration, advertisements or payment required in the game.

The catalog is a collection of modern neutral posture and comfort variations, not an exact historical Kama Sutra list. Comparisons provide information, not medical advice or a measure of relationship quality.

## Technology

DuoRitm is a static web application built with **HTML5, CSS3 and vanilla JavaScript**. No Python, Node.js, npm packages, database, build step or backend is required to use or publish it.

- Browser localStorage for session records and preferences.
- Web Audio API for optional original metronome beats.
- CSS for the wheel animation and responsive interface.
- Local SVG illustrations and PNG/JPEG branding.
- Web App Manifest for standalone-style launching where supported by the browser.

This is a web application, not a compiled APK or IPA. Local files and browser environments may handle persistent storage and standalone launching differently. Fullscreen uses the browser Fullscreen API when supported. On browsers that do not permit page fullscreen, such as some iPhone Safari versions, the app offers Add to Home Screen guidance instead.

## Project structure

~~~text
├── index.html
├── en/index.html
├── ru/index.html
├── assets/
│   ├── css/
│   ├── js/
│   ├── icons/
│   ├── images/positions/
│   └── social/
├── data/
│   ├── positions.js
│   ├── positions.az.js
│   ├── positions.en.js
│   └── positions.ru.js
├── sitemap.xml
├── robots.txt
├── llms.txt
├── manifest.webmanifest
├── .nojekyll
├── LICENSE
└── README.md
~~~

## Run locally

Clone or download the repository:

~~~bash
git clone https://github.com/duoritm/duoritm.github.io.git
~~~

Open **index.html** in a modern browser. A normal HTTPS/static HTTP host provides more consistent local-storage behavior than the file protocol. There is no dependency installation or compilation step.

## Modify the catalog

The catalog is separate from the game code.

1. Add or remove an entry in **data/positions.js**.
2. Add the matching ID to **positions.az.js**, **positions.en.js** and **positions.ru.js** with localized names and descriptions.
3. Place its illustration in **assets/images/positions/**.
4. Reload the page. The game and catalog counts update without a build step.

Example shared entry:

~~~js
{
  "id": "p-new-001",
  "category": "intimacy",
  "type": "sit",
  "variant": -1,
  "image": "images/positions/new-001.svg"
}
~~~

Add the same key to each language dictionary:

~~~js
"p-new-001": {
  "name": "Localized name",
  "description": "Localized neutral posture description"
}
~~~

Use a stable unique ID, valid JSON-compatible object/array syntax, and existing local image paths. Do not reuse an ID for an unrelated entry. The four category IDs are vaginal, anal, oral and intimacy.

## Privacy

The game code stores session records, preferences and age confirmation in the browser's local storage. It does not implement sending those records to an external server, tracking or user accounts. Browser data can be cleared, and local storage is not application-encrypted. The hosting provider's and browser's privacy policies apply separately.

Use the in-game settings to delete the application's local data. No cloud backup or account sync is provided.

## Hosting and discovery

This repository is the GitHub Pages site for [https://duoritm.github.io/](https://duoritm.github.io/).

To publish changes, push the source files to the selected publishing branch in the repository. The existing static structure and .nojekyll need no custom build workflow.

The three localized pages include static titles and descriptions, canonical URLs, reciprocal hreflang links, Open Graph and X card metadata with hosted images, WebSite/WebPage/WebApplication structured data and an adult rating. The site also provides:

- [XML sitemap](https://duoritm.github.io/sitemap.xml)
- [Robots file](https://duoritm.github.io/robots.txt)
- [AI-readable project summary](https://duoritm.github.io/llms.txt)

Search engines may use the sitemap and public text; compatible AI systems may read the optional summary. Neither indexing, search rank nor AI inclusion is guaranteed, and individual catalog entries require JavaScript rendering. Adult-content filtering and each social platform's link-preview rules apply. No fabricated ratings, publisher identity or private user data are included in the metadata.

## License

Original project code and materials are dedicated to the public domain to the extent possible under [CC0 1.0 Universal](LICENSE). You can copy, modify and redistribute the original materials without attribution where the dedication is legally effective. Other rights, including third-party rights, are not granted by this license.

---

**AZ:** DuoRitm yetkin cütlüklər üçün pulsuz mobil veb oyunudur. [Oyuna başla](https://duoritm.github.io/).

**RU:** DuoRitm — бесплатная мобильная веб-игра для совершеннолетних пар. [Начать игру](https://duoritm.github.io/ru/).

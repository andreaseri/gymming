# Gymming website

Static pages for the App Store listing of Gymming, served at `https://andreaseri.github.io/gymming/`.

| Page | Used as |
|---|---|
| `support.html` | Support URL (version metadata) |
| `privacy.html` | Privacy Policy URL (App Privacy) |
| `index.html` | Marketing URL (optional) |
| `impressum.html` | Legal notice (German law), linked in every footer |

Before publishing, replace the placeholders:

```sh
sed -i '' \
  -e 's/{{NAME}}/First Last/g' \
  -e 's/{{STREET}}/Street 1/g' \
  -e 's/{{CITY}}/12345 City/g' \
  -e 's/{{EMAIL}}/support@example.com/g' \
  *.html
grep -n '{{' *.html   # must print nothing
```

Start page images: `img/iphone/01–09.webp` and `img/watch/w01–w06.webp` are the English App Store images (iPhone 6.9", watch), scaled to 600 px wide WebP. When the store images change, export them again. `img/app-store-badge.svg` is Apple's official badge; don't change it. App Store ID: 6844713575 (badge link and Smart App Banner in `index.html`).

Optional: a phone number in `impressum.html` under "Kontakt" (`<br>Telefon: …`).

Hosting: GitHub Pages from this folder as the public repo `andreaseri/gymming` (Settings › Pages › Deploy from branch `main`, folder `/`).

If the app's data handling changes (for example iCloud sync), update `privacy.html` and its date before that version ships.

# M K Dan: Badminton Coaching Website

A fast, minimal, mobile-first single-page website for **M K Dan**, an internationally certified badminton coach (BWF, IUSCA, NCCP, Athlete365). It covers the hero, about, certifications, courses, free content, benefits and contact sections.

Plain HTML, CSS and a little JavaScript. No frameworks and no build step, so it runs on GitHub Pages as-is.

```
index.html      the page
css/style.css   styles (brand colours are CSS variables at the top)
js/main.js      mobile menu + subtle scroll animations
images/         coach.jpg (your photo), og-image.jpg (share preview), favicon.svg
```

## Placeholders to replace

Open `index.html` and use your editor's **Find & Replace (all)** for each value below. Each one appears in several places, so replace all occurrences.

| Placeholder | Replace with | Notes |
|---|---|---|
| `YOUTUBE_LINK_HERE` | Your YouTube channel URL | e.g. `https://www.youtube.com/@yourchannel` |
| `INSTAGRAM_LINK_HERE` | Your Instagram profile URL | e.g. `https://www.instagram.com/yourhandle` |
| `WHATSAPP_CHANNEL_LINK_HERE` | Your WhatsApp Channel link | e.g. `https://whatsapp.com/channel/XXXXXXXX` (WhatsApp > Updates > your channel > Share > Copy link) |
| `EMAIL_HERE` | Your email address | Used for the mailto link and the text shown on the page |

## Payments (UPI)

Courses are paid by UPI. Each course card has an **Enroll Now** button that opens a tap-to-pay link, a copyable UPI ID and a QR code with the amount already filled in. The UPI ID is `mkdan59-1@okaxis`.

| Course | Price |
|---|---|
| Multi Drill | 799 |
| Mental (Sport Psychology) | 1,999 |
| Tactical | 1,999 |
| Drills + Mental or Tactical | 2,499 |
| Mental + Tactical | 3,499 |
| All courses | 3,999 |

International students (USA, Canada, UAE) choose their country under "Paying from the USA, Canada or UAE?" and email you to request bank details. No bank details are stored on the site; you reply with them and the amount in their currency. Rates for the amount shown are in `js/main.js` (`RATES`). USD prices: $9.99, $23.99, $23.99, $29.99, $41.99, $47.99 (same order). 

To change a price or the UPI ID, edit the `upi://pay?...am=` links in `index.html` and regenerate the matching `images/upi-<amount>.png` QR (any UPI QR generator that takes a `upi://pay` link works).

## Images to add

- **`images/coach.jpg`**: your photo (portrait, around 800x1000 px). Until it exists, a "Your photo here" placeholder shows. Keep the filename exactly `coach.jpg`.
- **`images/iusca.png`**: your IUSCA logo or certificate image (square or wide PNG, about 200 px tall). It replaces the icon in the IUSCA badge once the file exists.
- **`images/og-image.jpg`**: the preview picture shown when the link is shared on WhatsApp/Instagram (1200x630 px). After publishing, change the two `og:image` / `twitter:image` lines in `index.html` to the full URL, for example `https://YOUR-USERNAME.github.io/mani-badminton-site/images/og-image.jpg`. Social apps need the full address.
- Also set `<meta property="og:url">` if you use a custom domain (optional).

## Publish for free with GitHub Pages

1. Make sure your edits are committed and pushed to the `main` branch of this repository.
2. On GitHub, open the repository and click **Settings**.
3. In the left menu, click **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch **main** and folder **/ (root)**, then click **Save**.
6. Wait 1-2 minutes. The page shows your live address: `https://YOUR-USERNAME.github.io/mani-badminton-site/`.
7. Open that link on your phone, then share it on WhatsApp and Instagram.

Later changes: edit files, commit and push to `main`, and the site updates by itself within a minute or two.

**Optional custom domain:** in Settings > Pages, enter your domain under *Custom domain* and follow GitHub's DNS instructions.

## Customising

- **Colours:** edit the variables at the top of `css/style.css` (`--blue`, `--red`, `--yellow`, `--dark`, `--grey`).
- **Text:** all content is plain text in `index.html`.
- **Animations:** subtle fade-ins; they switch off automatically for visitors who prefer reduced motion.

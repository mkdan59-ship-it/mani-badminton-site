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

## Buying courses

This site is the brand page. Every **Enroll Now** button opens the course store at https://min10pro.com/#store, which handles checkout, payment checks and course delivery. This site has no payment code, QR codes, bank details or email address in it. Support is by Instagram DM (@m_k_dan_).

To point the buttons somewhere else, search `index.html` for `min10pro.com/#store` and replace it.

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

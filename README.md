# MISSO Studio

Website repository for MISSO, an artist-led creative agency by Loogart and Tavo.

Primary domain: **missostudio.com**. The responsive Collab 03 landing page is implemented in `index.html`, `styles.css`, and `script.js`.

## Add your website

1. Edit `index.html`, `styles.css`, and `script.js` to update the page.
2. Put images, fonts and other media in `assets/` and use relative links.
3. In GitHub Desktop, commit your changes and click **Push origin**.

No install or build step is needed. For a local preview, run `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

## Hosting and domain

Use GitHub Pages with **Deploy from a branch**, **main**, **/ (root)**. Set its custom domain to `missostudio.com` before changing DNS.

In Squarespace DNS, use these website records:

| Type | Host | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | loogart.github.io |

Replace conflicting website records; preserve email records. Enable HTTPS in GitHub Pages when available. Forward the second purchased domain to `https://missostudio.com` using Squarespace's permanent (301) forwarding.

DNS and second-domain forwarding are managed separately in Squarespace.

References: [GitHub custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [Squarespace forwarding](https://support.squarespace.com/hc/en-us/articles/214767107-Forwarding-a-domain).

## Contact form

Use your Formspree form endpoint as the form's POST action. Set up both studio recipients in Formspree. Add name, email and message fields, plus success and failure feedback. The form posts to `https://formspree.io/f/xljbqzpy`. Recipient routing is managed in Formspree. The implementation includes required fields, loading, success and error feedback. No live test inquiry has been sent.

## Artwork and interaction

Source: Figma “03 collab”, frame `1:886`. Artwork and logo are original vector exports; fonts are bundled with their licenses. The artwork is inline SVG. Continuous loops animate the heart, music, egg, and irregular, non-overlapping plane/bike trips inside the artwork. The plane runs behind the parking sign and egg; the bike runs behind the house, fox and tree. Only the extra right-hand egg lobe morphs. Hover or focus reveals parking-sign toggles, metro rotation, a shoulder-anchored donut wave, gently lifting buildings and house lights. Clicking the poutine bounces the fries and drips the sauce. Hovering or tapping the F1 drives it off the artwork to the right; leaving, blurring, or a second tap reverses it back without fading. All hover discoveries have tap controls. Mobile artist-name targets are 70 × 44 pixels with extra spacing. The train face turns neutral on hover/focus or tap. The missing right church wing is restored from the supplied screenshot. Desktop adds gentle pointer movement and an outlined cartoon cursor. Mobile leads with the full artwork and compact, centered studio information. Animations respect reduced-motion preferences.

Artist names reveal local copies of their public Instagram avatars (@antoinetava and @loogart); tapping the names reveals them on touch devices. The avatars link to https://antoinetava.com/ and https://loogart.com/.

## Preview checks

Checked desktop at 1440 × 1024 and 1280 × 720, mobile at 390 × 844, and narrow-screen overflow at 320 × 700. Contact dialog opens and closes with Escape, returns focus, and requires name, email and message. Form delivery has not been live-tested.

Plane and bicycle trips start automatically when the page is visible and never require hover, clicks or taps. Their scenery layers ignore pointer input. The moving building sits behind the static subway box, sign and foreground dot.

## Sharing and website icons

Open Graph and Twitter cards use `assets/og-image.png` (1200 × 630), composed from the original wordmark and cityscape. The M-on-black icon is available as SVG, 16/32px PNG, ICO, a 180px Apple touch icon, and a 512px web clip. `site.webmanifest` provides home-screen metadata. Sharing tags use the canonical missostudio.com domain.

## Confirmed contact leads

A successful Formspree response emits `generate_lead` into the existing GTM data layer with `form_id: misso_contact`, then redirects to `/thank-you/`. Validation errors, server errors and failed requests do not emit the event. The submit button remains disabled after success to prevent repeated clicks. Navigation waits for Google's event callback with a 1.2-second fallback, plus a brief 300ms dispatch grace period for the Pixel. No name, email or message is passed to analytics. Opening or refreshing the thank-you page does not emit a lead event.

Meta Pixel dataset **2585508851953948** is installed directly via `assets/meta-pixel.js` on the landing and thank-you pages, with the standard no-JavaScript PageView image fallback. It initializes once per page and records PageView. The successful form handler also sends Meta's `Lead` event, without contact-field data. Opening or refreshing `/thank-you/` sends only PageView, never Lead. GA4 receives `generate_lead` directly through `gtag`, targeted to `G-M4WKJD0VKL`; the GTM data-layer event remains available for other integrations. Do not add another GA4 `generate_lead` tag for the same submission. do not add another Meta Lead or base-Pixel tag in GTM for this installation, to avoid duplicates. Meta's Events Manager/Test Events is the final place to verify receipt. No additional consent interface is present in the existing site; this change retains the current tracking setup.

The traffic cone turns orange on hover/focus or tap, keeping its white stripes. Only the bus window panels turn orange. Clicking/tapping the tree dips it behind the tunnel opening and returns it automatically; repeat clicks during the animation are ignored. Reduced-motion users keep the tree stationary.

## Light and dark mode

The sun/moon SVG button beside “Operating internationally” switches instantly between dark and white backgrounds. The choice is stored locally as `misso-theme` and applied before rendering, including the contact form and thank-you page. Light is the default; blocked storage does not prevent switching. The original artwork palette is preserved. The control has a 44px target and keyboard support.

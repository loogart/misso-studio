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

A successful Formspree response emits `generate_lead` into the existing GTM data layer with `form_id: misso_contact`, then redirects to `/thank-you/`. Validation errors, server errors and failed requests do not emit the event. The submit button remains disabled after success to prevent repeated clicks. Navigation waits for GTM's event callback, with a 1.2-second fallback if tracking is blocked. No name, email or message is passed to analytics. Opening or refreshing the thank-you page does not emit a lead event.

To track Meta/Facebook leads, initialize your Meta Pixel in GTM, then add a Meta **Lead** event tag triggered by the custom event `generate_lead` (optionally filter `form_id` to `misso_contact`). Publish the container and verify in Meta Test Events. The website does not yet contain a Meta Pixel ID. Use this event as the conversion source; a thank-you page-view conversion can also count direct visits or reloads. Do not configure both for the same conversion unless deduplicated. A GA4 event tag can use the same trigger and event name.

# MISSO Studio

Website repository for MISSO, an artist-led creative agency by Loogart and Tavo.

Primary domain: **missostudio.com**. This setup intentionally leaves `index.html` for your own design.

## Add your website

1. Save your homepage as `index.html` beside this README.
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

Use your Formspree form endpoint as the form's POST action. Set up both studio recipients in Formspree. Add name, email and message fields, plus success and failure feedback. Formspree is not configured by this repository setup.

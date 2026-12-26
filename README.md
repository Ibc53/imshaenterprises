# IMSHA ENTERPRISES (PRIVATE) LIMITED

Static corporate site for https://imshaenterprises.com. Uses HTML5, CSS, and vanilla JavaScript with GitHub Pages. The custom domain remains configured by CNAME.

## Deployment
- Keep GitHub Pages publishing from main / root. Preserve Cloudflare DNS and existing custom domain settings. Do not disable HTTPS.
- Open Settings → Pages and confirm the latest deployment succeeds. Check the public domain and hard-refresh or purge Cloudflare cache if stale.
- Submit https://imshaenterprises.com/sitemap.xml in Google Search Console after verifying ownership (DNS TXT verification recommended).

## Contact form activation
The contact form posts over HTTPS to FormSubmit. On the deployed website, submit a non-sensitive test enquiry. Open the company mailbox, confirm the activation email, then submit a second test and confirm delivery and the thank-you redirect. CAPTCHA is left enabled by default; a honeypot and HTML validation are included. Review third-party privacy terms before use. No private keys are used. Direct email remains available.

## Product images and confidentiality
Use only public promotional artwork. Keep confidential files and personal contact details out of the repository. Existing PNG posters are retained as source assets and lazy-loaded. To generate smaller WebP versions locally, run the optional tools/optimize-images.py script after installing Pillow; review resulting images and HTML changes, commit the variants and updated references together. Do not publish private business documents. Older public Git history and caches may still contain previously removed material; history cleanup and cache invalidation are separate actions.

## QA checklist
Validate all links, image references, one H1 per page, metadata, catalogue filters, modal keyboard dismissal, mobile navigation, contact form activation and mailbox delivery, and deployment status. Test real devices and Lighthouse/PageSpeed after deployment; no measured performance score is claimed.

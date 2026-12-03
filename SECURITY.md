# Portfolio security

Reviewed and hardened on 9 November 2026. This describes the local source and
generated preview, not a verification of the production host or account settings.

## Photo privacy

The supplied portrait's EXIF/XMP/IPTC metadata was removed without decoding or
recompressing its image. Pixel equality with the original was verified. The private
original is outside this repository, in the workspace's ignored
`example/private-originals/` directory. Do not upload that directory.

`build.py` also strips optional metadata from every JPEG copied into `dist/assets`,
including future uploads. It retains ICC color profiles and color transform data.
New public PNG/WebP/SVG files still need a metadata/content review before publishing;
this JPEG safeguard does not inspect those formats. Already-published originals
may remain in browser/CDN caches or Git history; rebuilding cannot retract copies.

## Contact form

The contact page loads the hCaptcha SDK only when opened. It uses Web3Forms'
documented shared public site key and submits `h-captcha-response` to Web3Forms.
The handler refuses to send without a token, handles expiry, and resets the widget
after both successful and failed requests. The honeypot remains enabled. A blocked
or unavailable CAPTCHA never bypasses the check; direct email remains available.

**Required account step:** in <https://app.web3forms.com/>, open the form associated
with this portfolio's access key and enable **hCaptcha** under the form's **Block
Spam / CAPTCHA** settings. This makes Web3Forms require and validate tokens even
when a bot bypasses this website's JavaScript. Client validation alone is not
server enforcement. This account setting was not accessible from this workspace
and its activation has not been confirmed.

Do not add a CAPTCHA secret or private API credentials to this static site. The
Web3Forms access key and documented hCaptcha site key are public by design.
Domain restriction is an optional Web3Forms Pro feature and is not configured here.

Reference: <https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha>

## Content Security Policy

`index.html` sets a CSP before resources load. It restricts scripts to this origin
and hCaptcha, blocks inline event handlers and `eval`, disallows plugins and base
URL overrides, and limits form submissions to Web3Forms. API connections are
restricted to this origin, Web3Forms, and hCaptcha. Original font/logo origins are
temporarily allowed until the local asset importer succeeds.

The portable build includes an SHA-256 authorization for its exact bundled inline
script. Re-run `python build.py` after source changes; do not manually edit the
generated script without updating its CSP hash. Styles allow inline CSS because
the existing layouts and widgets use style attributes. This permission does not
allow inline JavaScript. Image failure handling now uses JavaScript event listeners.

The `no-referrer` policy suppresses referrer information on outbound requests.
The Caspia demo iframe is an explicit exception: it uses YouTube's privacy-enhanced `youtube-nocookie.com` embed and `strict-origin-when-cross-origin` so YouTube receives the embedding origin required for playback, rather than the page path. The CSP permits that exact frame origin. Third-party requests still disclose visitors' IP addresses to the recipient.

This meta-delivered CSP cannot enforce `frame-ancestors`, HSTS, or
`X-Content-Type-Options` response headers. Do not assume `_headers` files work on
GitHub Pages. If a proxy/host supporting response headers is added, configure
`frame-ancestors 'none'` in its CSP, `X-Content-Type-Options: nosniff`, and appropriate
HTTPS headers there. GitHub Pages' **Enforce HTTPS** and repository/account access
controls must be verified in GitHub settings.

## Local fonts and logos

This workspace denied outbound asset downloads, so original fonts and remote
logos are preserved to avoid changing the approved design. To finish bundling
them, run this from a network-connected terminal in the repository:

```powershell
python localize_assets.py
```

The importer downloads the existing six original logos, original Google Fonts,
and their SIL Open Font License files. It validates their formats, rejects active
or remote SVG content, removes JPEG metadata, and only changes the site's resource
references after all downloads succeed. It then removes obsolete external asset
origins from the CSP and rebuilds. Existing logo alpha filters remain in place.
The supplied FICS logo, portraits, slides, and framework diagrams already load
locally. The hCaptcha integration must continue to contact its provider.

## Validation

Browser checks passed for all 40 routes at desktop/mobile widths, including
attempted inline script injection and unauthorized connections blocked by the
actual CSP. Mocked form checks covered missing CAPTCHA, token forwarding, API
rejection, network errors, and token resets. No test emails were sent and no
live spam submissions were attempted. JPEG metadata removal, identical portrait
pixels, idempotent sanitization, and bundled-script CSP hashes were verified.

Production CAPTCHA verification and live email delivery remain unverified until
the account setting is enabled and a real human completes a challenge.

---
permalink: /terms/
title: "Privacy"
academic: true
author_profile: false
---

## Website visits

On zhentan-ai.github.io, this site stores a random identifier in your browser to estimate how many distinct browsers visit. A new visit begins after 30 minutes without a page load. Clearing site data or switching browsers can count you again.

The browser sends the identifier and your browser’s time zone to a counter hosted on ChatGPT Sites. The counter stores a hash of the identifier, the first known country, the last page load time and a visit count.

At the start of each visit, the counter adds one to a separate tally for the approximate country, region and city available from the network. When only the country is known, the tally may use a matching time zone in countries with several zones. These estimates can be affected by VPNs and device settings.

Only the site owner can see the detailed totals. The area tallies contain no browser identifiers or timestamps. The counter database does not store IP addresses, names, precise locations, browsing histories or referring pages.

After 100 distinct browsers, the homepage can show countries grouped by visitor range. Countries with fewer than three browsers are omitted. The map uses public-domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) boundaries.

## Your choices

The counter respects Global Privacy Control and Do Not Track. You can also turn off counting for this browser below. This removes the local visitor identifier and prevents future counting while the preference is saved. Past counts remain. Clearing site data also clears your preference. The light or dark theme preference is saved separately.

<button type="button" class="zt-btn" id="visit-preference" hidden>Stop counting this browser</button>

## Hosting

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) hosts this site and logs IP addresses for security. The counter’s hosting providers also process network requests. External sites linked here have their own privacy policies.

For questions, [email {{ site.author.name }}](mailto:{{ site.author.email }}).

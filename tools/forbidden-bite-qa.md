# Forbidden Bite maintenance

The permanent menu lives in `assets/forbidden_bite/menu.json`. Monthly specialties and limited-time dishes come from `monthly-menu.js`. The full menu, home page, hot pot pairings, and print view read these sources.

## Checks

Install Node.js 24 or newer, then run the following commands from the repository root.

```sh
npm ci
npm test
```

The tests cover menu search and saved dishes, customization and cart totals, the complimentary offer, hot pot ordering, the illustrated tour, print menu parity, and offline worker behavior. DOM tests use jsdom and do not replace visual testing on physical devices.

## Printable PDF

The downloadable PDF is a dated snapshot. The print page always uses the current monthly menu. To regenerate the snapshot, install Python with ReportLab and make Node.js available on the path, then run the following command.

```sh
python assets/forbidden_bite/build_print_menu.py
```

The image prompts for the dedicated seafood photos are recorded in `tools/forbidden-bite-photo-prompts.md`.

# Jianghao Wang · Portfolio

[Open the site](https://hunter23912.github.io/) · [中文主页](https://hunter23912.github.io/?lang=zh) · [GitHub profile](https://github.com/hunter23912)

Six projects spanning EEG decoding, tools for reading and studying, and visual explanations of mathematics. The opening animation draws a synthetic wave field on a canvas. The project illustrations are original diagrams, independent of any experimental data.

## Preview locally

Run this command from the repository root and open [localhost:8000](http://localhost:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Make changes

- Edit `index.html` to update the project list. Each card has a category in `data-group`, English text in the element and a translation in `data-zh`.
- Keep the SVG covers in `art/` at an aspect ratio of 9:5. The responsive grid and typography live in `site.css`.
- `site.js` handles language selection, category filters and the canvas. Use `?lang=zh` or `?lang=en` to share a specific language. The animation respects reduced motion preferences.
- The [campus timetable](https://hunter23912.github.io/schedule/) is published from its [own repository](https://github.com/hunter23912/schedule).

This is a static GitHub Pages site. The self-hosted fonts are [DM Sans](fonts/dm-sans-LICENSE.txt) and [IBM Plex Mono](fonts/ibm-plex-mono-LICENSE.txt), both under the SIL Open Font License.

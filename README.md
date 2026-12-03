# What's Behind a Prompt?

**Live site: https://adriankern2007.github.io/whats-behind-a-prompt/**

An interactive, scrolling website that follows one AI request down through six layers:
**the machine → power → water → earth → people → the ledger.** Each layer asks the same two
questions: *who benefits?* and *who pays?*

A tool that saves one person a few minutes can put costs on communities and creators who never
chose it. That's the paradox of development, and this site tries to make it visible.

Plain HTML, CSS and JavaScript. No build step and no libraries.

## The layers

| Layer | What you see |
| --- | --- |
| **00 Prompt** | Type or pick a prompt, get an instant answer, then drop into the descent |
| **01 Machine** | Server racks your prompt flashes through; a rack counted in houses (old rack = 7 homes, AI rack = 100) |
| **02 Power** | Per-prompt energy estimates on one scale, a slider that multiplies them into bulbs, phones and homes, and who pays for the grid |
| **03 Water** | Fill a bottle one prompt at a time; The Dalles, Uruguay, Chile and Phoenix |
| **04 Earth** | A clickable periodic table of a prompt (12 elements), Taiwan's 2021 drought, e-waste |
| **05 People** | Books3 as a bookshelf, LAION-5B as a mosaic, the lawsuits timeline, the "three Cs" |
| **06 Ledger** | A world map of where profit pools and where costs land, a scale you weigh yourself, and what could change |

A receipt prints a line item at every layer. The price to you stays $0.00.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure and most of the written copy |
| `css/style.css` | All styling. Each layer has its own colour palette at the top of the file |
| `js/data.js` | Content and numbers: receipt lines, who benefits / who pays, estimates, places, elements, timeline, map pins, sources |
| `js/main.js` | Interactions and drawings: icons, chat box, receipt, racks, pictograms, power lines, bottle, periodic table, bookshelf, mosaic, world map, scale |

## About the numbers

- Per-prompt energy and water figures are estimates. Companies don't publish full data, so the
  site shows ranges wherever sources disagree (0.24–2.9 Wh per text prompt).
- Every figure is cited in the Sources section at the bottom of the page, as of December 2026.
- The world map is hand-drawn at 5° resolution, so coastlines are approximate. Each pin marks a real place.
- Court cases are still moving. The timeline reflects where they stood in December 2026.

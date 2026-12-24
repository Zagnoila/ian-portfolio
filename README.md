# Ian Rosenthal — Portfolio

My portfolio started with three pages in Figma. It now includes my AgTech work, coding exercises and 3D projects. The portfolio pages use HTML and CSS. The JavaScript exercises have their own links.

## View
https://zagnoila.github.io/ian-portfolio/

## Run
Open `dist/index.html` in a browser. No package installation or build step is needed.
For a local server, run `python3 -m http.server 8773 --directory dist` from this folder.

## Deploy updates
The current portfolio is hosted on GitHub Pages for free. Pages publishes the root of the `gh-pages` branch. Keep the editable source in `main/dist`; publish its contents to the root of `gh-pages`, preserving `.nojekyll`. Updates to `gh-pages` trigger deployment; updates to `main` alone do not. The older Netlify site is unchanged because its team has exhausted deployment credits.

## Where to make changes
- `dist/index.html`: introduction, photo, skills, and contact
- `dist/projects.html`: four featured projects and an eleven-card project grid
- `dist/case-study.html` covers my kitchen microgreens design, SketchUp views, grow journal, materials, cost comparison and proposed test. The rack is still a design. The photos show my earlier tray.
- `dist/business-card-case-study.html` and `dist/plant-case-study.html` explain two early HTML and CSS projects.
- `dist/farm-plan.html` and `dist/sop.html` are notes from the earlier lettuce idea.
- `dist/styles.css` controls the shared layout. The class `.columns` uses Flexbox to place items side by side. On small screens, the same items stack vertically.
- `dist/microgreens.css` styles the lists, photos and tables on the kitchen page.
- `dist/assets/` contains the photos, project previews, icons, videos and fonts.

To update a photo on the case study, change both the image source (`src`) and its link (`href`) to the same file. Update the description (`alt`) and the caption too. Open the page and click the image to check the full-size view.

## Credits

Creative direction and portfolio content: Ian Rosenthal. Implementation developed with Codex assistance. The design’s SDS button styling is adapted to semantic HTML links because this project uses no React component library. Fonts: Inter and Playfair Display, distributed under the SIL Open Font License. Portrait and original project content retain their owners’ rights. No general reuse license is granted by publishing this repository.

## Contact icons and course-project grid
Every footer includes Email, Résumé, GitHub and LinkedIn links. External links request a new tab; mailto opens the visitor’s configured email handler. No email is sent automatically.

The Projects page has four featured projects and eleven smaller cards. The Figma tile links to the original design and this repository’s HTML/CSS implementation. Five earlier projects have source copies in `course-projects/`; their existing live URLs stay unchanged. Blackjack keeps its separate repository.

Icons: Bootstrap Icons v1.11.3 (MIT), https://icons.getbootstrap.com/. SVG files and the original license are in `dist/assets/icons/`.

Publication: `main` holds the source; `gh-pages` holds the current published site.


## Earlier work from November 8, 2026

Added Root Spa as the fourth featured project, its original-trial photo gallery and captioned 35-second video, extension case notes (Crop Library / Leads Ledger), SketchUp practice and kitchen-concept case notes, and the AI-assisted Midnight City Blender scene gallery. Existing project links are preserved.

Root Spa status confirmed by Ian: replacement arrived; seeds and journals have not started. The rectangular kitchen reservoir is a separate proposed design, not the physical Root Spa bucket. All model dimensions remain to be verified. No harvest, yield, or growth records are claimed.

Assets: Root Spa stills come from Ian's original October footage; compressed video preserves the earlier status card, explained on the page. Crop Library demo shows the installed extension in Brave. SketchUp lettuce asset: “lettuce” by sun O., 3D Warehouse. Midnight City renders come from the existing 3D project, which used AI-assisted modeling/rendering.

Publish the contents of `main/dist` to the root of `gh-pages` for GitHub Pages. Future journal entries belong in the `journal` section of `dist/rootspa-case-study.html`, with a real date, photograph, observation, and next action.

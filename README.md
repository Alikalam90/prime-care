# Prime Care website

Responsive company website for Prime Care Integrated Facility Services (Private) Limited. The design follows the supplied company profile with a burgundy, grey and white palette, geometric city artwork, and clearly numbered service sections.

The company profile describes Prime Care as a proposed business. Registration is pending, and the website keeps that status and the service commencement caveats visible.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm
- Internet connection to load the DM Sans and Manrope fonts from Google Fonts. System sans-serif fallbacks are included.

The project does not use Python. `requirements.txt` is included for tooling compatibility and intentionally contains no Python packages. JavaScript dependencies are managed through `package.json` and `package-lock.json`.

## Getting started

Install the JavaScript dependencies:

```sh
npm ci
```

Start the local development server:

```sh
npm run dev
```

Vite prints the local URL in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run preview` | Serve the production build locally. Run `npm run build` first. |
| `npm run lint` | Run Oxlint against the project. |

## Project structure

- `src/App.jsx` contains the page sections and content.
- `src/App.css` contains the layout, responsive styles and visual system.
- `src/index.css` contains global styles and design tokens.
- `public/` contains static public assets, including the Prime Care favicon.
- `index.html` contains the page title and metadata.

Animations use GSAP and ScrollTrigger. Decorative artwork is made with CSS and inline SVG; the site does not depend on generated image assets. Scroll reveals respect the device's reduced-motion preference.

## Production

Build the site with `npm run build`. Deploy the generated `dist/` directory to a static hosting provider. To check that build locally, run `npm run preview`.

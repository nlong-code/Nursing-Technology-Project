# The Evolution of Nursing Technology

**Student:** Norma Long  
**Course assignment:** Week 6 - Navigation  
**Date:** December 1, 2026

## Project overview

This React and TypeScript website explores how inventions and technology have influenced nursing and patient care. It includes three navigable pages: Home, Important Inventions, and The Future of Nursing Technology. The design uses a navy, teal, white, and gold color palette and original local vector illustrations of Black healthcare professionals.

## Requirements demonstrated

- React application created with Vite and TypeScript.
- Three pages connected with React Router.
- More than four components: `Navbar`, `Footer`, `WorkerIllustration`, `InventionCard`, `Home`, `Inventions`, and `Future`.
- A TypeScript function named `calculateYearsSince` in `src/pages/Inventions.tsx`.
- Responsive CSS styling.
- Comments describing the purpose of files, components, and the TypeScript function.

## Run the project

1. Install Node.js if it is not already installed.
2. Open this project folder in Visual Studio Code.
3. Open the VS Code terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local address shown in the terminal (usually `http://localhost:5173`).

To check the production build, run `npm run build`.

## Navigation and components

- `/` - Home page
- `/inventions` - Inventions page
- `/future` - Future page

The shared navigation bar and footer appear on all pages. The invention cards are created from a TypeScript data array and a reusable component.

## TypeScript function

`calculateYearsSince(inventionYear: number): number` accepts an invention year and returns the number of years between that year and the current year. The Inventions page uses it to calculate the stethoscope's age from 1816.

## Testing checklist

- [ ] Run `npm install` successfully.
- [ ] Run `npm run dev` and confirm the home page appears.
- [ ] Click Home, Inventions, and The Future in the navigation bar.
- [ ] Confirm each page displays its own content.
- [ ] Confirm the local illustrations load.
- [ ] Run `npm run build` and confirm there are no TypeScript or build errors.
- [ ] Capture screenshots of all three pages for the assignment submission.

## Notes

The healthcare worker illustrations are original SVG files stored in `public/images`, so they are included in the project and do not depend on an external image website. The invention descriptions are brief educational summaries; verify any additional historical details against course-approved sources if you expand the project.


Personalized update: the home page hero uses a locally stored portrait at `public/images/norma-nurse.png`. The image does not rely on an external website.

# BELLA.ZIP 2.0 — Final Project

**Bella Li · Introduction to Web Development · DM-UY 2193**

- **Live site:** [Open BELLA.ZIP 2.0](https://bella289483.github.io/webdev-fall-2026/FINAL/)
- **Source code:** [View the FINAL folder](https://github.com/Bella289483/webdev-fall-2026/tree/main/FINAL)
- **Documentation:** [Read this project documentation on GitHub](https://github.com/Bella289483/webdev-fall-2026/blob/main/FINAL/README.md)

## Project overview

BELLA.ZIP 2.0 turns my midterm portfolio into an interactive early-2000s desktop. I kept the original visual identity and project case studies, then added JavaScript-driven window controls, a searchable project archive, two saved themes, responsive behavior, and keyboard-friendly interactions.

## Final features

- Welcome, Projects, and Music windows can be minimized, closed, and restored from the taskbar.
- The project gallery is rendered from an array of JavaScript objects with Vue 3.
- Visitors can search by keyword and filter projects by category.
- Blue and pink desktop themes are saved with `localStorage` and shared between pages.
- The taskbar displays the visitor's current date and time.
- About, Contact, project media, and secret-note pop-ups remain available.
- The layout adapts to desktop, tablet, and phone screens.
- Controls have accessible labels, visible keyboard focus, Escape-to-close behavior, and reduced-motion support.

## Process

1. I copied the midterm into a separate final-project folder so the original submission stayed unchanged.
2. I changed the decorative window dots into real buttons and connected them to JavaScript event listeners and taskbar restore buttons.
3. I moved the home-page project information into `projectData`, an array of objects in `gallery.js`.
4. I used Vue computed values to create live keyword search, category filtering, and a result count.
5. I created blue and pink CSS-variable themes and used `localStorage` to remember the visitor's selection.
6. I refined the responsive layouts and keyboard behavior, then checked both pages and their media links.

## How the source code works

- `index.html` contains the desktop, taskbar, interactive windows, gallery controls, and pop-up content.
- `projects.html` contains the four complete project case studies and media previews.
- `style.css` controls the retro desktop design, window states, both themes, accessibility states, and responsive layouts.
- `script.js` handles the random note, window controls, theme memory, live clock, session boot animation, and keyboard behavior.
- `gallery.js` contains the project objects and the Vue logic for rendering, searching, and filtering the gallery.
- `assets/` contains the portrait and project images used by both pages.

The main gallery starts with `projectData`. Vue stores the search text and selected category, then a computed `filteredProjects` value checks each project's title, category, and keywords. When either input changes, Vue automatically renders the matching cards.

## Issues I encountered

- The midterm windows looked interactive but were mostly CSS-only, so I needed to add behavior without changing the visual style.
- A desktop interface can become too small on a phone. I changed the windows and project controls to stack vertically at smaller widths.
- Browser storage can be unavailable in private or restricted browsing modes, so the theme code uses a fallback and the site still works without saved preferences.
- Vue loads from a CDN. I added a plain HTML fallback link to the full project archive in case the library cannot load.

## What I learned

This project helped me connect the DOM topics from class: `querySelector`, event listeners, `classList`, arrays of objects, user input, and `localStorage`. I also learned how Vue computed values can keep a data-driven interface synchronized without manually rebuilding the gallery after every input.

## Scope decisions

The proposal included more project-content expansion. For the finished version, I kept the four complete projects already supported by real images and case-study material, and focused the final scope on reliable interaction, search, themes, responsive design, and accessibility.

## Next steps

- Add optional draggable and resizable desktop windows.
- Add more process images and detailed outcomes to each case study.
- Replace the CDN version of Vue with a local build if the project grows.
- Continue testing with more screen sizes and assistive technologies.

## Class connections

- Week 10–11: DOM events, toggling classes, user input, and local storage
- Week 12: JavaScript objects and arrays of objects
- Earlier lessons: semantic HTML, custom CSS, responsive design, forms, and GitHub Pages
- Framework experiment: Vue 3 for the project gallery

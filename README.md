# Developer portfolio

React portfolio built with Vite and CSS Modules.

## Commands

| Command | Use |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the site locally |
| `npm run check` | Run lint, tests and the production build |

## Where to edit

| To change | Open |
| --- | --- |
| Name, role, summary, education, contacts, experience | `src/data/profile.js` |
| Resume text and design | `resume/resume.html` and `resume/resume.css`; print to PDF, then save it as `public/resume.pdf` |
| Projects | `src/data/projects.js` |
| Skills | `src/data/skills.js` |
| Menu links | `src/data/navigation.js` |
| Colors, fonts, spacing | `src/styles/variables.css` |
| One section | Its folder in `src/sections/` |
| Project images | `src/assets/images/projects/` |

## Rules

- Each component has its own folder with a `.jsx` and, if styled, a `.module.css` file.
- No inline styles, `<style>` tags or gradients. `npm run lint` rejects them.
- Content belongs in `src/data/`, not in components.
- Do not publish screenshots that show real names, faces, contact details or IDs.

## Deployment

`vercel.json` contains the page routing and security headers for Vercel. Other hosts need the same settings.

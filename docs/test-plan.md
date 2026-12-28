# Test plan and results

Structured with reference to ISO/IEC/IEEE 29119. Results are from 28 December 2026.

| ID | Test | Method | Result |
| --- | --- | --- | --- |
| T1 | All sections and projects appear | `tests/pages.test.jsx` | Pass |
| T2 | A project page opens and its heading receives focus | `tests/pages.test.jsx` | Pass |
| T3 | Unknown addresses show the not found page | `tests/pages.test.jsx` | Pass |
| T4 | Theme changes and is saved | `tests/pages.test.jsx`, Chrome | Pass |
| T5 | Mobile menu opens and closes | `tests/pages.test.jsx`, Chrome | Pass |
| T6 | axe finds no violations on any page | `tests/accessibility.test.jsx`, Chrome | Pass |
| T7 | Theme colors meet contrast minimums | `tests/contrast.test.js` | Pass |
| T8 | No sideways scroll at 360 px and 1280 px | Chrome | Pass |
| T9 | Lighthouse on the local production build | Lighthouse | Accessibility, Best Practices and SEO: 100. Performance: 96 and 88 in two runs, so the target of 90 is **not yet consistently met**; repeat after deployment |
| T10 | Lint rejects gradients and inline styles | `npm run lint` | Pass |
| T11 | Production pages load under the content security policy | Chrome | Pass |
| T12 | Published screenshots contain no applicant or customer data | Manual review | Pass |
| T13 | Copy email button copies the address and confirms it | `tests/pages.test.jsx`, Chrome | Pass |
| T14 | Contact form reports missing fields, success and failure | `tests/contactForm.test.jsx` with a simulated form service; email app mode in Chrome | Pass. Real delivery not yet tested |

## Not yet tested

- Firefox, Safari and physical phones
- A complete session with a screen reader
- Keyboard-only use of every page by a person
- Usability with real users
- The deployed site

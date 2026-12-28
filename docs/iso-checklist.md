# ISO alignment checklist

This project uses these standards as guidance. It has not been audited and is **not ISO certified**.

| Standard | Topic | What the project does | Status |
| --- | --- | --- | --- |
| ISO/IEC 25010 | Software quality | Separate content, components and styles; automated checks; responsive layout; error page | Partly verified: more browsers needed |
| ISO/IEC 40500 (WCAG) | Accessibility | Skip link, labelled landmarks, alt text, visible focus, contrast tests, reduced motion | Partly verified: manual review needed |
| ISO 9241-110 | Interaction principles | Descriptive links, consistent navigation, a way back from errors, theme choice | Applied: user evaluation needed |
| ISO 9241-210 | Human-centred design | Intended visitors are identified in the requirements | Not complete: test with users |
| ISO/IEC/IEEE 29148 | Requirements | Numbered, testable requirements linked to tests | Applied |
| ISO/IEC/IEEE 29119 | Software testing | Recorded tests, methods, results and gaps | Applied |
| ISO/IEC 27001 | Information security | Content security policy, security headers on Vercel, no secrets in the code | Principles only: the standard covers organizations |
| ISO/IEC 27701 | Privacy | No tracking; the site stores no messages; the contact form opens the visitor's email app, or sends name, email and message to Formspree once `formEndpoint` is set, and says so beside the button; only the theme is stored, in the visitor's browser; screenshots reviewed | Principles only: the standard covers organizations |

## To finish

1. Ask at least five people to find a project and the contact details, and record any difficulty.
2. Test with a keyboard, a screen reader, Firefox and Safari.
3. Repeat Lighthouse after deployment.

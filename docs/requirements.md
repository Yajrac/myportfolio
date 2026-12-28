# Requirements

Structured with reference to ISO/IEC/IEEE 29148.

**Purpose:** present the developer's skills and projects to employers, clients and instructors.
**Out of scope:** user accounts, a database, analytics and storing messages.

## Functional

| ID | Requirement | Verified by |
| --- | --- | --- |
| F1 | The home page shall show About, Skills, Projects, Experience, Education and Contact sections. | T1 |
| F2 | Each project shall have its own page with problem, solution, features, technology and screenshots. | T2 |
| F3 | An unknown address shall show a page with a link to the home page. | T3 |
| F4 | Visitors shall be able to switch between light and dark mode, and the choice shall be remembered. | T4 |
| F5 | On small screens, navigation shall be available through a menu button. | T5 |
| F6 | Visitors shall be able to copy the email address with one button and see a confirmation. | T13 |
| F7 | The contact form shall send the message through the configured form service, or open the visitor's email app if none is set, and explain any missing field or failure. | T14 |

## Quality

| ID | Requirement | Verified by |
| --- | --- | --- |
| Q1 | Automated accessibility checks shall report no violations. | T6 |
| Q2 | Text contrast shall be at least 4.5:1 in both themes. | T7 |
| Q3 | Pages shall not scroll sideways at 360 px width. | T8 |
| Q4 | Lighthouse scores shall be 90 or higher. | T9 |

## Constraints

| ID | Requirement | Verified by |
| --- | --- | --- |
| C1 | The code shall contain no gradients or inline styles. | T10 |
| C2 | The production page shall block inline scripts and styles. | T11 |
| C3 | Screenshots shall not show applicant or customer personal data. | T12 |

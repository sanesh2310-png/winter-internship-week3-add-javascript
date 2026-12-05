# Week 3: Add JavaScript

**Web Development Winter Internship | Intern: Deeksha**

The portfolio page from Weeks 1 and 2, now interactive with JavaScript (`script.js`).

## MDN reference
[JavaScript first steps - MDN](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps)

- **Variable:** a named container for a value (`let`, `const`).
- **Function:** a reusable block of code that does one job when called.
- **Event:** something that happens on the page (click, scroll, submit); `addEventListener` runs a function when it happens.

## Features
| Feature | How it works |
|---|---|
| Dark / light mode button | Click toggles `data-theme` on `<html>`; CSS variables recolour the page; choice saved in `localStorage` |
| Contact form check | On submit, `preventDefault()` then `checkName`, `checkEmail` (empty or wrong format shows an error) and `checkMessage`; valid form shows a thank-you message |
| Back to top button | Scroll listener adds the class `show` after 300 px; click calls `window.scrollTo({top: 0, behavior: "smooth"})` |

## Also updated
- Skills grew from 7 to 14 (added Excel, Pandas, Scikit-learn, Machine Learning, Data Analysis, Data Visualization, Git and GitHub)
- Projects grew from 3 to 6 (added Network Intrusion Detector, Continuous Testing Framework, YouTube Statistics Dashboard)

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Styling, light theme, back-to-top and error styles |
| `script.js` | The 3 JavaScript features |
| `images/` | SVG images with alt text |
| `screenshots/` | Screenshots of each feature working |
| `Week3_Add_JavaScript_Report.docx` | 3-page report |

## Run locally
Open `index.html` in Chrome.

## Screenshots
| Dark | Light | Form error |
|---|---|---|
| ![Dark](screenshots/feature1-dark-mode.jpg) | ![Light](screenshots/feature1-light-mode.jpg) | ![Error](screenshots/feature2-email-error.jpg) |

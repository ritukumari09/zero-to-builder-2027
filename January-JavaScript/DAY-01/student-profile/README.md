# Day 01 — Student Profile Studio

A responsive, interactive Student Profile Generator built with **HTML, CSS and vanilla JavaScript**.

## Run the project

1. Download and extract the project folder.
2. Open `index.html` in a modern browser.
3. Edit the fields and watch the profile preview update.
4. Try **Generate profile**, **Reset**, **Copy profile text**, and the theme toggle.

No npm install, framework or build step is required. Google Fonts are loaded from the web; the project still works with fallback fonts if offline.

## Features

- Live profile preview as form values change
- Form validation for name, city and age
- Dynamic avatar initials
- Availability status
- Copy profile as plain text
- Light/dark profile-card theme toggle
- Responsive layout for mobile and desktop

## Day 1 concepts demonstrated

- `const` and `let`
- Strings, numbers and booleans
- `Number()` conversion
- Template literals
- Functions and return values
- Objects
- DOM selection and `textContent`
- Event listeners (`input`, `submit`, `click`)
- Conditional (ternary) operator
- `classList.toggle()`
- Basic validation and `try/catch`

## Suggested proof of work

Capture:
1. The initial profile card.
2. A changed profile after editing the form.
3. The validation message for an invalid age.
4. The copied profile text or clipboard success message.
5. The mobile responsive view.

Then commit the project to GitHub with:

```bash
git add .
git commit -m "Build Day 1 Student Profile Studio with vanilla JavaScript"
git push
```

## Explain your project

Be ready to explain:
- Why `const` is used for DOM element references.
- Why the age is converted with `Number()`.
- Why the submit handler calls `preventDefault()`.
- How `renderProfile()` updates the page.
- What happens when the user enters an invalid age.
- Why `textContent` is used to display user-provided text.

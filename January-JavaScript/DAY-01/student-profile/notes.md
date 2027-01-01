# Day 1 — Notes

## JavaScript
JavaScript is a programming language used to add behaviour and interactivity to applications. It runs in browsers and, through environments such as Node.js, outside browsers too.

## Engine and runtime
A JavaScript engine executes JavaScript. V8 is used by Chrome and Node.js; SpiderMonkey is used by Firefox; JavaScriptCore is used by Safari. A browser or Node.js is a runtime environment that provides APIs around the engine.

## Console
- `console.log()` — general output
- `console.warn()` — warning message
- `console.error()` — error message

## Variables
- `var`: function-scoped; can be redeclared and reassigned.
- `let`: block-scoped; can be reassigned, but not redeclared in the same scope.
- `const`: block-scoped; cannot be reassigned and must be initialized when declared.

Prefer `const` by default, and use `let` when reassignment is needed. Avoid `var` in modern code.

## Important details
- `typeof "hello"` is `"string"`.
- `typeof 42` is `"number"`.
- `typeof true` is `"boolean"`.
- `typeof undefined` is `"undefined"`.
- `typeof null` is `"object"` due to a long-standing language quirk.
- `var` declarations are hoisted and initialized to `undefined`.
- `let` and `const` declarations are hoisted but cannot be accessed before initialization (Temporal Dead Zone).

## Project flow
1. The browser loads `index.html`, `style.css`, and `script.js`.
2. JavaScript selects form and preview elements from the DOM.
3. `getProfileData()` reads the current input values and returns an object.
4. `isValidProfile()` checks required values.
5. `renderProfile()` writes valid values into the preview.
6. Event listeners react to typing, form submission and button clicks.

## Review questions
1. What is the difference between a JavaScript engine and a runtime?
2. Why is `const` used for most DOM references?
3. Why convert the age input with `Number()`?
4. What does `event.preventDefault()` prevent here?
5. What is the difference between `textContent` and `innerHTML`?
6. Why should user input be validated?

# Daily Challenge Generator (Frontend Only)

A lightweight, browser-based website where users can see a daily challenge and add their own. All data is stored locally in the browser using `localStorage` — no backend required.

## Features

- View the current list of challenges.
- Add your own challenges through a simple input form.
- Mark challenges as completed.
- Challenges persist across sessions via `localStorage`.

## Technologies Used

- HTML
- CSS
- JavaScript (Vanilla)
- Local Storage API

## How to Use

1. Clone or download this repository.
2. Open `index.html` in your browser.
3. Add a challenge using the input form.
4. Mark challenges as completed using the checkbox.
5. Challenges are saved automatically in your browser.

## File Structure

```shell
daily-challenge-generator/
├─ index.html    # Main HTML file
├─ style.css     # CSS styles
└─ script.js     # JavaScript for localStorage and interactivity
```

## Notes

- Since this project uses localStorage, challenges will only appear for the user on the same browser and device.
- You can customize the initial challenge list directly in `script.js`.
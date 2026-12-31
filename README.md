# Personal finance tracker

A simple income and expense tracker that runs in the browser. There is nothing to install and no build step.

## Features

- Add, edit and delete income and expenses with a date, amount, category and note
- Daily, weekly and monthly views with money in, money out and net balance
- Running balance across all entries
- Donut, bar and day-by-day spending charts, using colors and patterns chosen for color-blind readers
- Savings goal with progress and a suggested monthly amount
- CSV export, search, light and dark themes

## Use it

Open `index.html` in a browser, or host it with GitHub Pages:

1. In the repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.

## Your data

Entries are stored in your own browser (localStorage). They are not uploaded, and they do not sync between devices. Clearing the browser's site data deletes them, so export a CSV now and then as a record. The tracker cannot import a CSV.

## Files

- `index.html`: the page, styles and app code
- `browser-storage.js`: saving and CSV downloads

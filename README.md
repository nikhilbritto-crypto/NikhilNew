# TaskFlow — Simple Task Manager

A lightweight, responsive task manager built with plain HTML, CSS and JavaScript. It is designed to deploy directly to Vercel from a GitHub repository.

## Features

- Add tasks with high, medium or low priority
- Mark tasks complete or incomplete
- Filter all, to-do and completed tasks
- Sort by newest, oldest or priority
- Delete individual tasks or clear all completed tasks
- Task totals and completion summary
- Saves tasks in the browser using `localStorage`
- Responsive layout for desktop and mobile

## Project structure

All files are in the repository root. There are no code subdirectories.

```text
task-manager-app/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Run locally

No build tools or dependencies are required.

1. Download and unzip the project.
2. Open `index.html` in a modern browser.

For a local development server, you can also run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Deploy with GitHub and Vercel

1. Create a new repository on GitHub.
2. Upload the four files in this folder to the repository root (not inside another folder).
3. Sign in to [Vercel](https://vercel.com/) and choose **Add New → Project**.
4. Import your GitHub repository.
5. Keep the Framework Preset as **Other**.
6. Leave Build Command and Output Directory empty/default. This is a static site and has no build step.
7. Click **Deploy**.

Every push to the connected GitHub branch will trigger a new deployment.

## Important data note

This starter version stores tasks in the current browser's `localStorage`. Tasks are not synced between devices or users, and clearing browser data can remove them. For shared accounts, cross-device sync, authentication or team use, add a backend/database in a future version.

## Customization

- Edit page content in `index.html`.
- Change colors and layout in `styles.css`.
- Update task behavior in `app.js`.

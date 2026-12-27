# Department of English — Noakhali Government College

Responsive, classic academic website with separated HTML, CSS, JavaScript, and images — ready to open and edit in **VS Code**.

## Project Structure

- `index.html` — Page structure and layout (Home, About, Faculty, Students, Staff, Admin Panel)
- `style.css` — Classic academic theme colors, typography, responsive styling, and Ken Burns slideshow animations
- `script.js` — Interactive navigation, motion slideshow, search/filtering, student photo uploads, Admin Panel CRUD, and login gate
- `images/` — Default campus hero, library, and seminar hall images

## How to Open in VS Code

1. Extract this ZIP archive.
2. Open **VS Code** → **File** → **Open Folder...** → select `english-dept-ngc`.
3. Double-click `index.html` to open it in any browser, or use the **Live Server** extension in VS Code for automatic reload while editing.

## Default Admin Panel Login

- **Username:** `admin`
- **Password:** `ngcenglish2026`

You can change the username and password directly inside the **Admin Panel → Backup & Security** tab (or edit `adminAuth` inside `script.js`). Note that browser-side authentication uses `localStorage` / `sessionStorage` and is meant for local/demo use; connect a backend server for secure public production deployments.

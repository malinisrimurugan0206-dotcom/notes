# 📝 NoteNest – React Notes Management App

A modern, responsive notes manager built with **React** and **Vite**.
Create, edit, search and delete notes. Everything is saved in your browser's **Local Storage**, so your notes are still there after a refresh or when you reopen the browser.

---

## ✨ Features

- **Add notes** with a title, description and card colour. The date and time are added automatically.
- **Edit notes**. Changes appear immediately and the note gets an "Edited" badge.
- **Delete notes** with a confirmation dialog first.
- **Instant search** by title or description (not case-sensitive).
- **Sort** by newest, oldest or title (A–Z).
- **Local Storage**: notes and theme survive refreshes.
- **Dark / light mode**, remembered between visits.
- **Success messages** (toasts) after adding, editing or deleting.
- **Form validation** with clear error messages and character counters.
- **Dashboard** with stats (total, created today, edited, last activity) and recent notes.
- **Responsive** layout for mobile, tablet and desktop, with a mobile menu.
- **Empty states** when there are no notes or no search results.
- Keyboard friendly: `Esc` closes popups, all buttons have labels for screen readers.

## 🛠️ Built with

React 18 · Vite · React Router DOM · React Hooks (`useState`, `useEffect`, `useCallback`) · CSS3 · Local Storage

---

## 🚀 Run the project in VS Code

### 1. Install the requirements (one time only)

- **Node.js** (version 18 or newer): download the LTS version from <https://nodejs.org>
- **VS Code**: <https://code.visualstudio.com>

Check Node is installed by opening a terminal and running:

```bash
node -v
npm -v
```

### 2. Open the project

1. Unzip `react-notes-app.zip`.
2. Open VS Code → **File → Open Folder…** → choose the `react-notes-app` folder.
3. Open the terminal: **Terminal → New Terminal** (or press ``Ctrl + ` ``).

### 3. Install the packages

```bash
npm install
```

This creates the `node_modules` folder (it can take a minute).

### 4. Start the app

```bash
npm run dev
```

Open the link shown in the terminal, usually **http://localhost:5173**, in your browser.
Press `Ctrl + C` in the terminal to stop the server.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with live reload |
| `npm run build` | Creates an optimised production build in the `dist` folder |
| `npm run preview` | Previews the production build locally |

> **Windows tip:** if PowerShell says *"running scripts is disabled on this system"*, either switch the VS Code terminal to **Command Prompt** (click the ⌄ next to the + in the terminal panel), or run this once in PowerShell:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

---

## 📁 Project structure

```
react-notes-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/              # Logo and empty-state illustration
│   │   ├── logo.svg
│   │   └── empty-notes.svg
│   ├── components/          # Reusable building blocks
│   │   ├── ConfirmDialog.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Footer.jsx
│   │   ├── Icons.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── NoteCard.jsx
│   │   ├── NoteForm.jsx
│   │   ├── NotesGrid.jsx
│   │   ├── SearchBar.jsx
│   │   └── Toast.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js   # useState that also saves to Local Storage
│   ├── pages/               # One file per route
│   │   ├── Home.jsx         # "/"       dashboard
│   │   ├── AllNotes.jsx     # "/notes"  search, sort, all cards
│   │   ├── About.jsx        # "/about"
│   │   └── NotFound.jsx     # any other URL
│   ├── styles/              # One CSS file per component/page + global.css
│   ├── utils/
│   │   └── helpers.js       # date formatting, id generation
│   ├── App.jsx              # Routes + all note state and handlers
│   └── main.jsx             # Entry point
├── index.html
├── package.json
└── vite.config.js
```

### How the data flows

- `App.jsx` owns the list of notes (through `useLocalStorage`) and passes the notes plus `onCreate`, `onEdit` and `onDelete` down to the pages.
- `NoteForm` is used for **both** creating and editing. If it receives a note, it starts in edit mode.
- Deleting opens `ConfirmDialog`; the note is only removed after you click **Delete**.
- The search text on **All Notes** is kept in the URL (`/notes?q=react`), so the Quick search on the Home page can send you straight to the results.

Each note is stored like this:

```json
{
  "id": "a1b2c3...",
  "title": "Team meeting",
  "description": "Discuss sprint goals...",
  "color": "indigo",
  "createdAt": "2026-11-29T05:35:00.000Z",
  "updatedAt": null
}
```

---

## ☁️ Upload to GitHub

```bash
git init
git add .
git commit -m "Initial commit: React notes app"
git branch -M main
git remote add origin https://github.com/<your-username>/react-notes-app.git
git push -u origin main
```

(Create the empty repository on GitHub first. `node_modules` is ignored by `.gitignore`.)

## 🌐 Deploy (optional)

The easiest free options are **Vercel** or **Netlify**: import the GitHub repo, keep the build command `npm run build` and the output folder `dist`.

Because the app uses React Router, refreshing on a page like `/notes` needs a rewrite rule:

- **Netlify**: create `public/_redirects` containing `/*  /index.html  200`
- **Vercel**: create `vercel.json` containing `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`

---

## 📄 License

Free to use for learning and portfolio purposes.

# Mukhtar Emiabata Olakunbi — React Portfolio

A responsive developer portfolio built with React, Vite, Bootstrap 5, Bootstrap Icons, and custom CSS. The UI is split into reusable React components.

## Project structure

```text
mukhtar-portfolio/
├── public/
│   └── profile.png
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in VS Code.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Before publishing

- Replace the placeholder `hello@mukhtarem.dev` email address in `src/components/Navbar.jsx` and `src/components/Contact.jsx` with your professional email.
- Verify project descriptions, statuses, and GitHub links in `src/components/Projects.jsx`.
- Add project screenshots if desired.
- Deploy the project to Vercel or Netlify using the Vite preset.

## Tech stack

React, Vite, JavaScript, Bootstrap 5, Bootstrap Icons, and custom CSS.

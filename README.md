# Explorer Main – Micro-Frontend Shell

This project is a micro-frontend shell built with Vite + React, designed to host multiple Vite-based micro-frontends:

- **employee** (React + Vite)
- **employee_ui** (React + Vite)
- **explorer_ui** (Vue + Vite)

> **Note:** The `wordle_ui` (Next.js) micro-frontend is not included in this setup. See the bottom of this file for future integration tips.

---

## Prerequisites
- Node.js 18+
- All micro-frontends and the main app must be installed (`npm install` in each folder)

---

## 1. Start All Micro-Frontends

Open **four terminals** (or use background processes) and run the following in each project root:

### Terminal 1: `employee`
```sh
cd employee
npm run dev -- --port 5173
```

### Terminal 2: `employee_ui`
```sh
cd employee_ui
npm run dev -- --port 5174
```

### Terminal 3: `explorer/explorer_ui`
```sh
cd explorer/explorer_ui
npm run dev -- --port 5175
```

### Terminal 4: `explorer_main` (the shell)
```sh
cd explorer_main
npm run dev -- --port 5172
```

---

## 2. Access the Main App

Open [http://localhost:5172](http://localhost:5172) in your browser.

- You’ll see a dashboard with navigation for all micro-frontends.
- Click a card or use the navbar to load each micro-frontend live via module federation.

---

## 3. How It Works
- **Module Federation** is enabled via `@originjs/vite-plugin-federation` in all Vite projects.
- Each micro-frontend exposes its main App component as a remote module.
- The main app (`explorer_main`) loads and displays each remote on demand.

---

## 4. Adding a Next.js (Webpack) Micro-Frontend (e.g., `wordle_ui`)

If you want to add a Next.js (Webpack) micro-frontend in the future, you have two main options:

### Option 1: Module Federation (Advanced)
- Use [`@module-federation/nextjs-mf`](https://github.com/module-federation/universe/tree/main/packages/nextjs-mf) in your Next.js app.
- Expose your Next.js component as a remote.
- Update the `explorer_main` Vite config to consume the remote via Webpack federation.
- **Note:** This requires advanced configuration and is not as seamless as Vite-to-Vite federation.

### Option 2: iframe Integration (Simple)
- Add a new card/button in `explorer_main` that loads `wordle_ui` in an `<iframe>`.
- Example:
  ```tsx
  <iframe src="http://localhost:3000" style={{ width: '100%', height: '80vh', border: 'none' }} />
  ```
- This is the easiest way to integrate a Next.js app with a Vite-based shell.

---

## 5. Troubleshooting
- Make sure all apps are running on the correct ports (5172–5175).
- If you change the port, update the `remotes` section in `explorer_main/vite.config.ts`.
- If you add new remotes, update both the Vite config and the UI.

---

## 6. Useful Links
- [Vite Plugin Federation Docs](https://github.com/originjs/vite-plugin-federation)
- [Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Next.js Module Federation](https://github.com/module-federation/universe/tree/main/packages/nextjs-mf)

---

Happy coding! 🚀

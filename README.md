# Game Inventory Frontend

A React + TypeScript web app for finding and tracking video games. Search the IGDB catalogue, browse popular games by genre on the Explore page, and keep a personal library where you rate games and mark them as playing, finished or dropped.

> **Set up the backend first.** Search, Explore, sign-up and login all go through the [Game Inventory backend](https://github.com/Tsaleem123/game-inventory-backend). Follow its README until it shows `Now listening on: http://localhost:5202`, then come back here.

## Choose your setup guide

| **[Windows setup →](#windows-setup)** | **[macOS setup →](#macos-setup)** |
|:---:|:---:|
| PowerShell | Terminal |

Each guide is complete on its own and takes about 5 minutes. When you're done, continue with [Try it out](#try-it-out).

**Other sections:** [Troubleshooting](#troubleshooting) · [Scripts](#scripts) · [Routes](#routes) · [Project structure](#project-structure) · [Deploying](#deploying)

---

## Windows setup

Use **PowerShell** for every command (Start menu → type *PowerShell*).

### Step 1: Install Node.js and Git

1. **Node.js 20 or newer:** `winget install OpenJS.NodeJS.LTS`, or download the **LTS** `.msi` from [nodejs.org](https://nodejs.org/) and keep the defaults. npm comes with it.
2. **Git** (skip if you installed it for the backend): `winget install Git.Git`, or [git-scm.com/download/win](https://git-scm.com/download/win).

**Close and reopen PowerShell** so it finds `node` and `npm`.

✅ **Check:**
```powershell
node --version
```
It should print `v20` or higher.

> **If `npm` later says** `npm.ps1 cannot be loaded because running scripts is disabled on this system`, run this once, answer `Y`, and try again:
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
> ```

### Step 2: Clone and install

```powershell
git clone https://github.com/Tsaleem123/game-inventory-frontend.git
```
```powershell
cd game-inventory-frontend
```
```powershell
npm install
```

(With **GitHub Desktop**: *File → Clone Repository*, then *Repository → Open in Command Prompt*.)

`npm install` takes a minute or two. Warnings (`npm warn …`) are normal; only `npm error` lines mean something failed.

✅ **Check:** it ends with something like `added 300 packages`.

### Step 3: Create `.env`

```powershell
Copy-Item .env.example .env
```

That's it: the file already points at the backend's default address, `VITE_ENDPOINT=http://localhost:5202/`. Only edit it if you changed the backend's port, and keep the trailing `/`.

✅ **Check:** in File Explorer (with *View → Show → File name extensions* on), the file is named exactly `.env`, not `.env.txt`.

### Step 4: Start the app

With the backend running in another PowerShell window:
```powershell
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)**. **Ctrl + C** stops it.

**Next:** [Try it out](#try-it-out).

---

## macOS setup

Use **Terminal** for every command (Spotlight → type *Terminal*).

### Step 1: Install Node.js

**Node.js 20 or newer:** download the **LTS** installer from [nodejs.org](https://nodejs.org/), or with [Homebrew](https://brew.sh): `brew install node`. npm comes with it. Git is built into macOS.

✅ **Check:**
```bash
node --version
```
It should print `v20` or higher.

### Step 2: Clone and install

```bash
git clone https://github.com/Tsaleem123/game-inventory-frontend.git
```
```bash
cd game-inventory-frontend
```
```bash
npm install
```

(With **GitHub Desktop**: *File → Clone Repository*, then *Repository → Open in Terminal*.)

`npm install` takes a minute or two. Warnings (`npm warn …`) are normal; only `npm error` lines mean something failed.

✅ **Check:** it ends with something like `added 300 packages`.

### Step 3: Create `.env`

```bash
cp .env.example .env
```

That's it: the file already points at the backend's default address, `VITE_ENDPOINT=http://localhost:5202/`. Only edit it if you changed the backend's port (`open -e .env`), and keep the trailing `/`.

✅ **Check:** `ls -a` lists `.env` (Finder hides files starting with a dot).

### Step 4: Start the app

With the backend running in another Terminal window:
```bash
npm run dev
```

Open **[http://localhost:5173](http://localhost:5173)**. **Ctrl + C** stops it.

**Next:** [Try it out](#try-it-out).

---

## Try it out

*(Same on Windows and macOS.)*

✅ **Check the connection:** click **Continue as Guest**, then search for a game such as `zelda`. Results mean the frontend and backend are talking to each other.

**Create an account:**
1. Go back to the login page and click **Don't have an account? Sign up**.
2. Open the confirmation link **within 15 minutes**, and don't restart the backend before you do (pending sign-ups are kept in its memory).
   - If the backend has **no email set up** (the default for local development), the link is printed in the backend's window: search it for `Email not sent` and copy the link into your browser. Any made-up email address works.
   - If email is set up, click the link in the email.
3. Log in. You can now save games, rate them and set their status under **View My Games**.

> Keep the app on port **5173**. The backend only accepts requests from addresses in its `CORS_ORIGINS` setting, and its password-reset emails link back to `http://localhost:5173`.

---

## Troubleshooting

Most problems show up in the browser's developer console: press **F12** (Windows) or **Cmd + Option + I** (macOS) and open the **Console** tab.

| Problem | Fix |
|---|---|
| **Windows:** `npm.ps1 cannot be loaded because running scripts is disabled on this system` | Run once in PowerShell: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, answer `Y`, then try again. Or use **Command Prompt** instead. |
| `'npm' is not recognized` / `command not found: npm` | Node.js isn't installed, or the window was already open when you installed it. Close and reopen it. |
| Search, login or sign-up does nothing; console shows `ERR_CONNECTION_REFUSED` or `Failed to fetch` | The backend isn't running, or `VITE_ENDPOINT` has the wrong port. The backend window should say `Now listening on: http://localhost:5202`. |
| Console shows a **CORS** error | The backend doesn't allow this address. Make sure the app is on `http://localhost:5173` (not `127.0.0.1` or another port), and that `http://localhost:5173` is in `CORS_ORIGINS` in the **backend's** `.env`. Restart the backend after changing it. |
| Requests go to `…/undefined/api/…` or `…5202api/…` | `.env` is missing, misnamed (Windows: `.env.txt`) or missing its trailing slash. **Stop and restart `npm run dev`** after fixing it: Vite only reads `.env` at startup. |
| `Port 5173 is in use, trying another one…` | Another copy is already running in a different window. Close it and start again, so the app runs on 5173. |
| Sign-up succeeds but no email arrives / login says the email isn't confirmed | If the backend has no email set up, the link is in the backend's window (search for `Email not sent`). Otherwise see the backend README's troubleshooting section. |
| `Invalid or expired confirmation link` | More than 15 minutes passed, or the backend restarted. Sign up again. |
| Sent back to the login page when opening **View My Games** | You're browsing as a guest or your session expired. Log in again. |
| Errors after pulling new changes | Run `npm install` again. If that doesn't help, delete `node_modules` and run `npm install` once more. |
| `Unsupported engine` / syntax errors when starting | Your Node.js is too old. Install the current LTS (step 1). |

---

## Reference

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server at http://localhost:5173 |
| `npm run build` | Type-check and build for production (output in `dist/`) |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

### Routes

| Path | Page | Login required |
|---|---|---|
| `/` | Login (with *Continue as Guest*); redirects to `/app` if already logged in | No |
| `/signup` | Create an account | No |
| `/forgot-password` | Request a password-reset email | No |
| `/reset-password` | Set a new password (opened from the emailed link) | No |
| `/app` | Game search | No |
| `/explore` | Popular games and genre carousels | No |
| `/my-games` | Your saved games, ratings and status | Yes |

### Tech stack

| Tool | Purpose |
|---|---|
| [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | UI |
| [Vite](https://vitejs.dev/) | Dev server and build tool |
| [MUI (Material UI)](https://mui.com/) | Component library |
| [TanStack Router](https://tanstack.com/router) | Client-side routing |
| [Axios](https://axios-http.com/) / `fetch` | API calls |
| [jwt-decode](https://github.com/auth0/jwt-decode) | Reading the login token's expiry |

### Project structure

```
game-inventory-frontend/
├── public/                     # static assets (favicon)
├── src/
│   ├── api/                    # calls to the backend
│   │   ├── auth.ts             # sign-up, forgot/reset password
│   │   ├── explore.ts          # Explore page data
│   │   ├── searchGames.ts      # game search
│   │   ├── searchGameById.tsx  # single game lookup
│   │   └── userGames.ts        # save/fetch/update the user's library
│   ├── auth/session.ts         # reading and clearing the login session
│   ├── components/
│   │   ├── LoginForm.tsx, Signup.tsx, ForgotPassword.tsx, ResetPassword.tsx
│   │   ├── GameSearch.tsx, SearchBar.tsx, GameListItem.tsx, Pager.tsx
│   │   ├── ExplorePage.tsx, CategoryRow.tsx, CategoryPickerDialog.tsx,
│   │   │   GameCarousel.tsx, PosterCard.tsx
│   │   └── UserGameList.tsx, RatingDropdown.tsx, StatusDropdown.tsx
│   ├── types/Game.ts           # shared TypeScript types
│   ├── router.tsx              # route definitions
│   ├── App.tsx                 # search page shell
│   └── main.tsx                # entry point
├── .env.example                # template for your .env
├── vercel.json                 # Vercel deployment config
└── package.json
```

### Authentication

Logging in stores a JWT in the browser's `localStorage` under `token`. Guests get an `isGuest` flag instead. `/my-games` sends you back to the login page when there's no valid token; logging out clears it.

### Deploying

The app is set up for [Vercel](https://vercel.com/) (`vercel.json` routes every path to `index.html` so client-side routes work on refresh). Set `VITE_ENDPOINT` in the Vercel project's environment variables to the deployed backend's URL (with the trailing slash), and add the deployed frontend's address to the backend's `CORS_ORIGINS` and `FrontendBaseUrl`.

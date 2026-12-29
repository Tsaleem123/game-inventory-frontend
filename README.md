# Game Inventory Frontend

A web app for finding video games and tracking the ones you play. Search for games, explore what's popular, and keep a personal list with your own ratings and play status.

Built with React, TypeScript and Vite.

## Run it on your computer

**Set up the [backend](https://github.com/Tsaleem123/game-inventory-backend#readme) first** and leave it running. The app needs it for everything.

Then open a second window, using **Command Prompt** on Windows or **Terminal** on Mac.

### 1. Install Node.js

Download the **LTS** version from [nodejs.org](https://nodejs.org/) and install it with the default options. Open a new Command Prompt or Terminal window afterwards.

You already have Git from the backend setup.

### 2. Download the app

```
git clone https://github.com/Tsaleem123/game-inventory-frontend.git
cd game-inventory-frontend
npm install
```

### 3. Create the settings file

**Windows**
```bat
copy .env.example .env
```

**Mac**
```bash
cp .env.example .env
```

You don't need to edit it. It already points to the backend on your computer.

### 4. Start the app

```
npm run dev
```

Open [localhost:5173](http://localhost:5173) in your browser.

## Using the app

Click **Continue as Guest** to search and explore right away.

To save games, create an account:

1. Click **Sign up** on the login page. Any email address works, even a made-up one.
2. Find the confirmation link in the **window running the backend**, under `Email not sent`, and open it in your browser within 15 minutes.
3. Log in. Your saved games are under **View My Games**.

If you set up real email in the backend, the link goes to your inbox instead.

## Starting it again later

Start the backend, then run `npm run dev` in the `game-inventory-frontend` folder.

Press **Ctrl + C** to stop the app.

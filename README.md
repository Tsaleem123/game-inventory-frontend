# Game Inventory Frontend

A web app for finding video games and tracking the ones you play. Search for games, explore what's popular, and keep a personal list with your own ratings and play status.

Built with React, TypeScript and Vite.

**Jump to:** [Windows setup](#windows-setup) | [Mac setup](#mac-setup) | [Using the app](#using-the-app)

**Set up the [backend](https://github.com/Tsaleem123/game-inventory-backend#readme) first** and leave it running. The app needs it for everything.

## Windows setup

Type the commands into a new **Command Prompt** window.

### 1. Install Node.js

Download the **LTS** version from [nodejs.org](https://nodejs.org/) and install it with the default options. Open a new Command Prompt window afterwards.

### 2. Download the app

```bat
git clone https://github.com/Tsaleem123/game-inventory-frontend.git
cd game-inventory-frontend
npm install
copy .env.example .env
```

The last line creates your settings file. You don't need to edit it.

### 3. Start the app

```bat
npm run dev
```

Open [localhost:5173](http://localhost:5173) in your browser. Press **Ctrl + C** to stop the app.

**Next time:** start the backend, then run `npm run dev` in the `game-inventory-frontend` folder.

## Mac setup

Type the commands into a new **Terminal** window.

### 1. Install Node.js

Download the **LTS** version from [nodejs.org](https://nodejs.org/) and install it with the default options. Open a new Terminal window afterwards.

### 2. Download the app

```bash
git clone https://github.com/Tsaleem123/game-inventory-frontend.git
cd game-inventory-frontend
npm install
cp .env.example .env
```

The last line creates your settings file. You don't need to edit it.

### 3. Start the app

```bash
npm run dev
```

Open [localhost:5173](http://localhost:5173) in your browser. Press **Ctrl + C** to stop the app.

**Next time:** start the backend, then run `npm run dev` in the `game-inventory-frontend` folder.

## Using the app

Click **Continue as Guest** and search for `zelda`. If games show up, everything is working. If not, check your IGDB keys and that the backend is still running.

To save games, create an account:

1. Click **Sign up** on the login page. Any email address works, even a made-up one.
2. Find the confirmation link in the **window running the backend**, under `Email not sent`, and open it in your browser within 15 minutes.
3. Log in. Your saved games are under **View My Games**.

If you set up real email in the backend, the link goes to your inbox instead.

# Zerodha_Clone
Full-stack Zerodha Kite clone built with the MERN stack (MongoDB, Express.js, React, Node.js). Features a responsive landing page, JWT authentication, interactive trading dashboard, live watchlist, order execution, and portfolio tracking.



## Project Structure

```
Zerodha-Clone/
├── backend/     # Node.js + Express + MongoDB API (runs on port 3002)
├── frontend/    # React landing website (runs on port 3000)
└── dashboard/   # React trading dashboard (runs on port 3001)
```

## Tech Stack

- **Frontend / Dashboard:** React, React Router, Bootstrap
- **Backend:** Node.js, Express
- **Database:** MongoDB

## Prerequisites

Install these before you start:

1. **Node.js** (v18 or newer): https://nodejs.org
   Check with: `node -v` and `npm -v`
2. **MongoDB** (Community Edition, running locally): https://www.mongodb.com/try/download/community
   Alternatively, a free MongoDB Atlas cluster: https://www.mongodb.com/atlas
3. **Git**: https://git-scm.com

## Setup Instructions

### Step 1: Clone the repository

```bash
git clone https://github.com/prajwal2-pal2/Zerodha_Clone.git
cd Zerodha-Clone
```

### Step 2: Start MongoDB

Make sure MongoDB is running on your machine (default: `mongodb://127.0.0.1:27017`).

- **Windows:** MongoDB runs as a service after installation. You can check it in *Services*, or start it with `net start MongoDB`.
- **Mac/Linux:** run `mongod`.

### Step 3: Set up and run the Backend

```bash
cd backend
npm install
```

Create a file named `.env` inside the `backend` folder with:

```
MONGO_URL=mongodb://127.0.0.1:27017/zerodha
PORT=3002
```

If you use MongoDB Atlas, replace `MONGO_URL` with your Atlas connection string.

Start the server:

```bash
npm start
```

The backend runs at **http://localhost:3002**.

### Step 4: Set up and run the Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm install react-router-dom@6 bootstrap
npm start
```

The website opens at **http://localhost:3000**.

### Step 5: Set up and run the Dashboard

Open **another new terminal**:

```bash
cd dashboard
npm install
npm start
```

The dashboard runs at **http://localhost:3001**.
If the terminal asks *"Something is already running on port 3000. Would you like to run the app on another port?"*, type `y`.

## Running the Project Every Time

Keep **MongoDB running**, then open three terminals:

| Terminal | Folder | Command | URL |
|---|---|---|---|
| 1 | `backend` | `npm start` | http://localhost:3002 |
| 2 | `frontend` | `npm start` | http://localhost:3000 |
| 3 | `dashboard` | `npm start` | http://localhost:3001 |

Open **http://localhost:3000** for the website and **http://localhost:3001** for the dashboard.

## Sample Data

If the dashboard shows empty Holdings or Positions, the database has no data yet. Open `backend/index.js`, find the commented-out block that inserts sample holdings and positions, uncomment it, run the backend once, then comment it out again so data isn't duplicated.

## Troubleshooting

| Problem | Solution |
|---|---|
| `EADDRINUSE: address already in use :::3002` | Another process is using the port. On Windows run `netstat -ano \| findstr :3002`, then `taskkill /PID <PID> /F`. |
| `'react-scripts' is not recognized` | Run `npm install` inside that folder (each folder has its own dependencies). |
| `npm install` dependency conflicts | Use `npm install --legacy-peer-deps`. |
| `Can't resolve 'react-router-dom'` | Run `npm install react-router-dom@6` inside the `frontend` folder. |
| Page has no styling | Run `npm install bootstrap` and add `import "bootstrap/dist/css/bootstrap.min.css";` in `src/index.js`. |
| Navbar toggle button doesn't work | Add `import "bootstrap/dist/js/bootstrap.bundle.min.js";` in `src/index.js`. |
| Images or icons not showing | Check the image paths match the folders inside `public/media/`, then restart the server and hard refresh (Ctrl + Shift + R). |
| MongoDB connection error | Make sure MongoDB is running and `MONGO_URL` in `.env` is correct. |

## Author

Prajwal : [GitHub Profile](https://github.com/prajwal2-pal2)
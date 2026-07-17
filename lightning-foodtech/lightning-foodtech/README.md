# ⚡ Lightning FoodTech
### Thanjavur Food Shop Directory — Full Stack Web App

A complete, working website listing **10 food shops in Thanjavur, Tamil Nadu, India**, with their food details (dish name, description, price, category).

- **Frontend:** HTML, CSS, JavaScript (vanilla — no framework needed)
- **Backend:** Node.js + Express (REST API)
- **Database:** MySQL

Everything is connected end-to-end: the browser calls the Express API, the API queries MySQL, and the results come back and render live on the page.

---

## 📁 Project Structure

```
lightning-foodtech/
├── backend/
│   ├── routes/
│   │   ├── shops.js      → API endpoints for shops
│   │   └── foods.js      → API endpoints for food items
│   ├── db.js             → MySQL connection pool
│   ├── server.js         → Express app entry point
│   ├── package.json
│   └── .env.example      → copy this to .env and fill in your DB password
├── database/
│   └── schema.sql        → creates the database + tables + sample data
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js         → fetches data from the backend API
└── README.md             → you are here
```

---

## 🛠️ Requirements

Install these first if you don't already have them:

1. **Node.js** (v18 or newer) — https://nodejs.org
2. **MySQL Server** (v8 recommended) — https://dev.mysql.com/downloads/

---

## 🚀 Setup — Step by Step

### Step 1: Create the database

Open a terminal, log in to MySQL, and run the schema file:

```bash
mysql -u root -p < database/schema.sql
```

This creates a database called `lightning_foodtech` with two tables (`shops` and `foods`) and inserts 10 shops + 40 food items automatically. You don't need to type any data by hand.

### Step 2: Configure the backend

```bash
cd backend
cp .env.example .env
```

Open the new `.env` file in a text editor and set your own MySQL username/password:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=lightning_foodtech
DB_PORT=3306
PORT=5000
```

### Step 3: Install backend dependencies

Still inside the `backend` folder:

```bash
npm install
```

This downloads Express, MySQL2, CORS and dotenv (all listed in `package.json`).

### Step 4: Start the server

```bash
npm start
```

If everything is correct you'll see:

```
✅  Connected to MySQL database: lightning_foodtech
⚡ Lightning FoodTech server running at http://localhost:5000
```

### Step 5: Open the website

Go to **http://localhost:5000** in your browser.

> Important: open it through this backend URL (not by double-clicking `index.html`). The Express server serves the frontend files *and* the API from the same address, which is what lets the page load real data from MySQL without any extra setup (like proxies or a separate frontend server).

---

## 🔌 How the pieces connect (in plain terms)

```
Browser (frontend/js/app.js)
      │  fetch('/api/shops')
      ▼
Express server (backend/server.js)
      │  routes to backend/routes/shops.js
      ▼
MySQL connection pool (backend/db.js)
      │  SQL query
      ▼
MySQL database (lightning_foodtech)
      │  returns rows
      ▼
   ...back up the chain as JSON → rendered as shop cards on the page
```

This is exactly how a normal production website works: a database stores the real data, a backend server exposes that data safely through an API, and the frontend calls that API and displays it. Nothing is hardcoded in the HTML — every shop and every dish comes from MySQL.

---

## 📡 API Endpoints (for reference)

| Method | Endpoint                    | Description                          |
|--------|------------------------------|---------------------------------------|
| GET    | `/api/health`                | Check if the API is running           |
| GET    | `/api/shops`                 | List all shops (supports `?search=`)  |
| GET    | `/api/shops/:id`             | Get one shop's details                |
| GET    | `/api/shops/:id/foods`       | Get all food items for one shop       |
| GET    | `/api/foods`                 | List all food items across all shops  |
| GET    | `/api/foods/specials`        | List only "chef's special" dishes     |
| GET    | `/api/foods/:id`             | Get one food item's details           |

You can test any of these directly in your browser once the server is running, e.g. http://localhost:5000/api/shops

---

## ✨ Website Features

- Live search across shop names, taglines and specialities
- Veg / Non-Veg filter chips
- Click any shop card to open a modal with full menu, address, phone number and timings
- "Today's Specials" section pulling chef-special dishes from every shop
- Fully responsive layout (mobile, tablet, desktop)
- Thanjavur-themed design: temple maroon, mustard gold and kolam-dot dividers

---

## 🧩 Troubleshooting

- **"Could not connect to MySQL"** in the terminal → check your `.env` password and that MySQL is running (`mysql.server start` on Mac, or check Services on Windows).
- **Website loads but shows "Could not reach the backend API"** → make sure `npm start` is still running in the `backend` folder, and that you opened `http://localhost:5000` (not a `file://` path).
- **Port 5000 already in use** → change `PORT` in `.env` to something else, e.g. `5050`, then restart.

---

Built for **Lightning FoodTech** — a food shop directory for Thanjavur, Tamil Nadu, India. 🍛⚡

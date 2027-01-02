# Zerodha Clone

A full-stack clone of the Zerodha trading platform, with a landing page and a trading dashboard. Built for learning purposes; it is not affiliated with Zerodha and does no real trading.

**Live demo:** _add your Render link here_

## Features

- Signup, login and logout with session-based authentication (Passport.js)
- Sessions stored in MongoDB
- Protected API routes
- User-specific orders: each user sees only their own
- Dashboard with watchlist, holdings, positions and charts
- Buy order window

Holdings and positions are shared demo data.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, React Router, Axios, Bootstrap |
| Dashboard | React, Chart.js, Material UI |
| Backend | Node.js, Express, Passport.js |
| Database | MongoDB, Mongoose |

## Project Structure

```
backend/     Express API, also serves the React builds
frontend/    Landing page, signup and login
dashboard/   Trading dashboard (served at /dashboard)
```

## Run Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/02ARIF/Zerodha-clone.git
   cd Zerodha-clone
   ```
2. Create `backend/.env`:
   ```
   MONGO_URL=your_mongodb_connection_string
   SESSION_SECRET=a_long_random_string
   ```
3. Run `npm install` inside `backend`, `frontend` and `dashboard`.
4. Run `npm start` in each of the three folders, in separate terminals.

| App | URL |
|---|---|
| Landing page | http://localhost:3000 |
| Dashboard | http://localhost:3001/dashboard |
| API | http://localhost:3002 |

## API Routes

| Method | Route | Login required |
|---|---|---|
| POST | `/signup` | No |
| POST | `/login` | No |
| POST | `/logout` | No |
| GET | `/me` | Yes |
| GET | `/allHoldings` | Yes |
| GET | `/allPostions` | Yes |
| POST | `/newOrder` | Yes |
| GET | `/myOrders` | Yes |

## Author

Arif: [GitHub](https://github.com/02ARIF) | [LinkedIn](https://www.linkedin.com/in/mogalarifmohammed/)

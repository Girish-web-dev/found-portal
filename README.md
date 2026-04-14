# Campus Lost & Found Portal

A production-ready full-stack web application for campus lost-and-found workflows with secure roll-number authentication, smart matching, claims, notifications, and an admin dashboard.

## Stack

- Frontend: React + Vite + React Router + Axios
- Backend: Node.js + Express + MongoDB + Mongoose
- Auth: JWT + bcrypt
- Uploads: Cloudinary-ready multipart upload flow

## Project Structure

```text
client/   React frontend
server/   Express API and MongoDB models
```

## Features

- Roll-number based signup and login
- Lost and found item reporting
- Smart item matching
- Claim request workflow
- In-app notifications
- Admin moderation dashboard
- Seed data for demo/testing
- Responsive UI with dark mode toggle

## Getting Started

### 1. Install dependencies

```bash
npm install
npm --prefix server install
npm --prefix client install
```

### 2. Configure environment variables

Copy:

- `server/.env.example` to `server/.env`
- `client/.env.example` to `client/.env`

### 3. Seed the database

```bash
npm run seed
```

### 4. Run the app

In two terminals:

```bash
npm run dev:server
npm run dev:client
```

## Demo Accounts

After seeding:

- Admin: `2023000001` / `admin123`
- Student: `2023001233` / `student123`

## Deployment

- Frontend: Vercel or Netlify
- Backend: Render or Railway
- Database: MongoDB Atlas

Set the backend URL in `client/.env` and provide the MongoDB/JWT/Cloudinary settings in `server/.env`.

### Recommended Setup

- Deploy `client/` to Vercel
- Deploy `server/` to Render
- Use MongoDB Atlas for the production database

### Frontend on Vercel

Import the repository and set:

- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable: `VITE_API_URL=https://your-render-service.onrender.com/api`

The repo includes `client/vercel.json` so React Router routes are rewritten to `index.html`.

### Backend on Render

Import the repository and either:

- use the included `render.yaml`, or
- create a Web Service manually with:
  - Root Directory: `server`
  - Build Command: `npm install`
  - Start Command: `npm start`

Set these environment variables on Render:

- `CLIENT_URL=https://your-vercel-domain.vercel.app`
- `MONGODB_URI=your_atlas_connection_string`
- `JWT_SECRET=your_long_random_secret`
- `JWT_EXPIRES_IN=7d`
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` if using Cloudinary

### MongoDB Atlas

- Add your Render outbound IP or allow broader access temporarily during setup
- Keep using the `mongodb+srv://` connection string
- Create or confirm the database user used by the backend

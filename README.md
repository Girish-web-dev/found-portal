# Campus Lost & Found Portal

A MERN application for college communities to report lost or found belongings, search campus reports, view potential matches, and submit ownership claims for review.

## Features

- Student accounts validated against 10-digit `2023` or `2024` roll numbers
- JWT authentication and bcrypt password hashing
- Lost and found reports with category, date, location, notes, and optional image
- Search by title or description with category, status, date, location, and sort filters
- Match suggestions scored from text overlap, category, date proximity, and location overlap
- Claim requests with proof details, owner/admin review, and status notifications
- Dashboard for posted items, received claims, submitted claims, and notifications
- Admin overview for users, items, claims, verification, moderation, and activity logs
- Responsive interface and a light/dark theme toggle

## Technology

- MongoDB Atlas with Mongoose
- Express.js and Node.js REST API
- React 18 with Vite
- React Router and Axios
- JWT, bcryptjs, Multer, and optional Cloudinary uploads
- Render Static Site (frontend) and Render Web Service (backend)

## Architecture

```mermaid
flowchart LR
  Browser[React + Vite client] -->|HTTPS JSON / multipart requests| API[Express REST API]
  API -->|Mongoose models| DB[(MongoDB Atlas)]
  API -->|Optional image hosting| Cloudinary[Cloudinary]
  API --> Auth[JWT and bcrypt authentication]
  API --> Match[Matching service]
  Match --> DB
```

The client is in `client/`. The server is in `server/`, organized into routes, controllers, models, middleware, and services. The frontend never connects directly to MongoDB; it calls the backend API.

## Local Setup

Requirements: Node.js 20 or later and a MongoDB connection (Atlas or local MongoDB).

1. Clone the repository and open its root directory.

   ```bash
   git clone https://github.com/Girish-web-dev/found-portal.git
   cd found-portal
   ```

2. Install each application’s dependencies from the repository root:

   ```bash
   npm --prefix server install
   npm --prefix client install
   ```

3. Create local environment files by copying `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`.

4. Set `MONGODB_URI` and a private, random `JWT_SECRET` in `server/.env`. Keep `.env` files private; they are ignored by Git.

5. Set `VITE_API_URL=http://localhost:5000/api` in `client/.env`.

6. Start the API and frontend in separate terminals from the repository root:

   ```bash
   npm run dev:server
   npm run dev:client
   ```

7. Open `http://localhost:5173`. The API health endpoint is `http://localhost:5000/api/health`.

### Demo seed data

Run `npm run seed` only against a disposable development database. The seed script clears the existing users, items, claims, notifications, and activity logs in its target database before inserting 10 users, 20 reports, and 5 claims. Demo credentials are listed in `server/src/data/seed.js`; change them or avoid seeding any shared or production database.

## Tests and Checks

Run the backend unit tests and production frontend build from the repository root:

```bash
npm test
npm run build:client
```

The unit tests cover roll-number/date validation, safe literal search escaping, and match scoring. For a full manual workflow check, create two student accounts, report a lost item and a similar found item, inspect match suggestions, submit a claim from the second account, and approve or reject it as the finder. Also verify that a student cannot open `/admin` or review another user's claim.

The automated tests do not connect to a live MongoDB database. Database-backed signup, report, claim, notification, and admin workflows should be smoke-tested against a development Atlas database before a release.

## Deployment on Render

Deploy two Render services from this repository:

### Backend Web Service

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, and `CLIENT_URL` in the Render environment settings.
- Set Cloudinary credentials if using Cloudinary for image hosting.

The backend health check should respond at `https://YOUR-BACKEND.onrender.com/api/health`.

### Frontend Static Site

- Root directory: `client`
- Build command: `npm install && npm run build`
- Publish directory: `dist` (Render may display the `client/` prefix because the root directory is `client`)
- Add `VITE_API_URL=https://YOUR-BACKEND.onrender.com/api` as a build environment variable.
- Add a rewrite rule `/*` to `/index.html` with action `Rewrite` for React Router routes.

After the frontend has a URL, set the backend `CLIENT_URL` to that exact frontend origin and redeploy the backend. Configure Atlas Network Access to allow the backend to reach the cluster. Never commit connection strings or secrets.

## Screenshots and Demo

No screenshots or recorded demo are currently included in this repository. To create the requested evidence, capture the home/search page, a report form, an item page with possible matches, a dashboard claim review, and the admin overview. Add the image files under `docs/screenshots/` and link them here, or add a short screen recording link after publishing the app.

Backend health endpoint: https://campus-lost-found-2a4w.onrender.com/api/health (if this deployment is still active). Add the current frontend URL here after confirming its public deployment.

## Code0 AI Development Experience

The assignment requires using the Code0 VS Code extension (`frigga.code0`). Code0 was not installed in the VS Code extension list during this repository audit, so this README does not claim that Code0 was used. Complete real Code0 sessions and replace the activity records below with the prompts, changes, independent checks, and outcomes from those sessions before submitting the project.

Suggested Code0 activities to perform and document:

1. Ask Code0 to explain the Express route/controller/model structure; independently trace one item endpoint and confirm the explanation against the source.
2. Ask Code0 to review roll-number signup/login validation; independently test valid and invalid roll numbers and verify password hashing in the auth controller.
3. Ask Code0 to review item search filters and matching scoring; independently run `npm test` and inspect the match-score cases.
4. Ask Code0 to identify claim workflow edge cases; independently verify that approval updates the item and closes competing pending requests.

For each activity, record the actual Code0 prompt and response summary, the files changed (if any), how the result was independently verified, and the final outcome. Do not present these suggested activities as completed until you have performed them in Code0.

## Known Limitations

- Roll-number prefixes are currently hard-coded to batches `2023` and `2024`.
- Notifications are stored and displayed in-app; they are not pushed in real time and no email sender is configured.
- Cloudinary is optional. Without credentials, uploaded images are stored as base64 data URLs in MongoDB, which is suitable only for demos and small volumes.
- The matching algorithm is a deterministic heuristic, not an NLP model; suggestions require human verification.
- There is no automated end-to-end test against a running MongoDB instance in this repository.

## Repository and Submission Links

- GitHub repository: https://github.com/Girish-web-dev/found-portal
- Frontend demo: add the current Render Static Site URL after confirming it.
- Backend health check: https://campus-lost-found-2a4w.onrender.com/api/health

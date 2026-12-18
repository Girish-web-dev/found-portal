# Campus Lost & Found Portal

## Detailed Project Documentation

### Submitted By

CHELIKAM GIRISH

### Institution

GITAM University

### 1. Project Overview

Campus Lost & Found Portal is a full-stack web application designed for college campuses to digitize the traditional lost-and-found process. Instead of relying on paper registers, phone calls, or manual coordination through security offices, the system allows students to securely report lost items, report found items, search records, receive smart match suggestions, submit claim requests, and track the complete recovery workflow through a centralized portal.

The system is built around college roll-number authentication so that only verified campus users can participate. This improves trust, reduces spam, and makes the platform more practical for real institutional use.

### 2. Problem Statement

In many colleges, lost-and-found management is still manual. This creates several issues:

- Students do not know where to report a lost item.
- Found items are often kept in disconnected locations such as classrooms, libraries, hostels, or security offices.
- Matching a lost item with a found report depends entirely on human memory.
- Claim verification is weak and can lead to wrongful handovers.
- There is no centralized notification system or status tracking.

This project solves those problems through a secure, searchable, and scalable web platform.

### 3. Objectives

The main objectives of the project are:

- Provide a secure platform for students to report lost and found items.
- Validate users using college roll numbers.
- Enable quick search and filtering across all reports.
- Suggest possible matches between lost and found items automatically.
- Provide a structured claim and approval workflow.
- Maintain notifications and status tracking for better user experience.
- Offer administrative moderation tools for campus authorities.

### 4. Key Features

The application supports the following major features:

- Roll-number based signup and login
- Password hashing with bcrypt
- JWT-based authentication
- Report Lost Item module
- Report Found Item module
- Image upload support
- Search, filter, and sorting system
- Smart item matching based on keywords, category, date, and location
- Claim request submission
- Claim approval and rejection workflow
- Item status tracking with visual labels
- In-app notifications
- Admin dashboard
- Activity logging
- Responsive interface for desktop and mobile
- Dark mode toggle

### 5. Technology Stack

#### Frontend

- React
- Vite
- React Router DOM
- Axios
- Custom CSS

#### Backend

- Node.js
- Express.js
- Mongoose
- MongoDB Atlas
- JWT
- bcryptjs
- Multer
- Cloudinary-ready image upload flow
- Helmet
- Morgan
- CORS

#### Deployment

- Render Static Site for frontend
- Render Web Service for backend
- MongoDB Atlas for database

### 6. System Architecture

The project follows a client-server architecture.

#### Frontend Layer

The frontend is responsible for:

- displaying pages and forms
- handling navigation
- collecting user input
- sending API requests to the backend
- rendering items, claims, notifications, and dashboard data

#### Backend Layer

The backend is responsible for:

- user authentication
- validation of roll numbers and passwords
- item creation and retrieval
- claim processing
- notification generation
- smart matching calculations
- admin moderation
- database access and API responses

#### Database Layer

MongoDB stores persistent records for:

- users
- items
- claims
- notifications
- activity logs

### 7. Folder Structure

```text
campus-lost-found-portal/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   ├── index.html
│   ├── package.json
│   └── vercel.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── data/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── .env.example
├── docs/
├── README.md
└── render.yaml
```

### 8. Frontend Design and Modules

The frontend is implemented as a single-page application using React and React Router.

#### Main Pages

##### Home Page

The home page shows:

- a project introduction
- search and filter controls
- recent lost item reports
- recent found item reports
- all filtered results

##### Login Page

Allows students to log in using:

- roll number
- password

##### Signup Page

Allows new users to create an account using:

- full name
- roll number
- password
- confirm password

##### Dashboard Page

Displays:

- the current user's reports
- claims submitted on the user's found items
- claims submitted by the user
- notification feed

##### Report Lost Item Page

Allows authenticated users to report a lost item with:

- item title
- category
- description
- date lost
- location
- location detail
- image
- contact preference

##### Report Found Item Page

Allows authenticated users to report a found item with:

- item title
- category
- description
- date found
- location
- location detail
- storage location
- image

##### Item Detail Page

Displays:

- full item information
- uploaded image
- status label
- possible match suggestions
- claim activity
- claim button for eligible users

##### Admin Page

Provides:

- user listing
- item listing
- claim review tools
- verification actions
- activity logs
- moderation controls

### 9. Backend Modules

The backend is organized into modular layers.

#### Config

The config layer handles:

- environment variables
- MongoDB connection
- Cloudinary setup

#### Models

The data models include:

- User
- Item
- Claim
- Notification
- ActivityLog

#### Controllers

Controllers process business logic for:

- authentication
- item creation and search
- claim submission and review
- notifications
- admin actions
- dashboard aggregation

#### Routes

The route layer exposes REST APIs:

- `/api/auth`
- `/api/items`
- `/api/claims`
- `/api/notifications`
- `/api/admin`
- `/api/dashboard`

#### Middleware

Middleware handles:

- authentication protection
- optional authentication
- admin authorization
- error handling

#### Services

Services encapsulate:

- notification creation
- activity logging
- image upload processing
- smart match scoring

### 10. Database Design

#### User Collection

Fields:

- name
- rollNumber
- password
- role
- createdAt

Purpose:

- stores registered students and admins
- keeps roll numbers unique
- stores hashed passwords only

#### Item Collection

Fields:

- title
- description
- category
- status
- reportType
- date
- location
- locationDetail
- storageLocation
- imageUrl
- contactPreference
- user
- createdAt

Purpose:

- stores both lost and found reports
- tracks owner/finder relation
- supports search, filter, and matching

#### Claim Collection

Fields:

- item
- claimant
- proofDescription
- additionalNotes
- status
- reviewedBy
- reviewedAt
- createdAt

Purpose:

- records ownership requests on found items
- supports approval and rejection workflow

#### Notification Collection

Fields:

- user
- title
- message
- type
- read
- link
- createdAt

Purpose:

- stores in-app updates for the user

#### Activity Log Collection

Fields:

- actor
- action
- details
- createdAt

Purpose:

- records important system activities for admin visibility

### 11. Authentication and Security

The project uses multiple security measures:

- roll number validation with required batch prefixes `2023` and `2024`
- minimum password length validation
- bcrypt hashing for password storage
- JWT token generation after successful login
- protected routes for authorized access
- admin-only middleware for administrative actions
- Helmet for secure HTTP headers
- CORS configuration for frontend-backend communication
- input validation in controllers
- image type and image size checks with Multer

### 12. Roll Number Validation Logic

The system validates roll numbers using the following rules:

- only numeric values are allowed
- total length is fixed at 10 digits
- value must start with `2023` or `2024`

This ensures only approved academic batches can register with the current configuration.

### 13. Smart Matching System

One of the most important modules in the project is the smart matching system.

When a user reports a lost or found item, the system compares it with opposite-type records.

The match score is computed using:

- keyword similarity between title and description
- category match
- location similarity
- date closeness

This logic is implemented in the backend service layer. The resulting matches are displayed in the item detail page under the Possible Matches section. The system also generates notifications when a strong match is detected.

### 14. Claim Workflow

The claim process works as follows:

1. A user opens a found item detail page.
2. If the item is available, the user clicks the claim button.
3. The user submits proof details and optional notes.
4. The backend creates a pending claim.
5. The finder or admin reviews the claim.
6. The claim is approved or rejected.
7. Notifications are generated for the claimant.
8. When approved, the item status is updated to claimed.

This process provides a more reliable and auditable verification workflow than manual handovers.

### 15. Notification System

The notification system supports:

- possible match alerts
- claim request alerts
- claim approval alerts
- claim rejection alerts

Notifications are stored in the database and shown inside the dashboard. Users can mark them as read or mark all as read.

### 16. Admin Functions

The admin dashboard provides moderation and monitoring tools such as:

- viewing all users
- viewing all items
- reviewing all claims
- verifying items
- deleting inappropriate or spam reports
- monitoring recent activity logs

This makes the platform suitable for controlled campus deployment.

### 17. API Summary

Important API endpoints include:

#### Authentication

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`

#### Items

- `GET /api/items`
- `GET /api/items/mine`
- `GET /api/items/:id`
- `POST /api/items/lost`
- `POST /api/items/found`
- `PATCH /api/items/:id/status`
- `DELETE /api/items/:id`

#### Claims

- `GET /api/claims/mine`
- `GET /api/claims/requests`
- `POST /api/claims`
- `PATCH /api/claims/:id/review`

#### Notifications

- `GET /api/notifications`
- `PATCH /api/notifications/read-all`
- `PATCH /api/notifications/:id/read`

#### Admin

- `GET /api/admin/overview`
- `DELETE /api/admin/items/:id`
- `PATCH /api/admin/items/:id/verify`

#### Dashboard

- `GET /api/dashboard`

### 18. Environment Variables

#### Backend

- `PORT`
- `CLIENT_URL`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

#### Frontend

- `VITE_API_URL`

### 19. Sample Data

The project includes a seed script that inserts:

- 10 sample users
- 20 sample items
- 5 sample claims
- sample notifications
- sample activity logs

This helps with demonstration, testing, and evaluation.

### 20. Deployment Strategy

The project can be deployed using Render and MongoDB Atlas.

Recommended deployment structure:

- frontend as Render Static Site
- backend as Render Web Service
- MongoDB Atlas as cloud database

Frontend build details:

- root directory: `client`
- build command: `npm install && npm run build`
- publish directory: `dist`

Backend build details:

- root directory: `server`
- build command: `npm install`
- start command: `npm start`

### 21. Testing and Validation

The project can be tested through:

- API testing with Postman
- UI testing in the browser
- login and signup validation checks
- lost and found item form validation
- claims workflow testing
- role-based access testing
- admin moderation testing

The backend code has also been syntax-checked locally during development.

### 22. Strengths of the Project

The major strengths of the project are:

- practical real-world use case
- secure roll-number identity validation
- clean separation between frontend and backend
- modular backend structure
- smart matching feature
- proper claim workflow
- modern responsive UI
- deployment-ready project structure
- extensibility for future campus-wide use

### 23. Limitations

Current limitations include:

- roll number validation currently supports only configured batches
- notifications are stored in-app rather than live WebSocket updates
- image hosting is best when Cloudinary is configured
- chatbot and QR features are not fully implemented

### 24. Future Enhancements

Possible future improvements:

- real-time notifications using sockets
- email-based alerts
- richer NLP-based matching
- campus department-level access roles
- chat between finder and claimant
- QR tagging for campus property
- advanced reporting analytics
- mobile app version

### 25. Conclusion

Campus Lost & Found Portal is a complete full-stack solution that modernizes lost-and-found management for colleges. It combines secure authentication, searchable reporting, intelligent match suggestions, claim verification, notifications, and administrative monitoring in one unified system. The project is practical, scalable, and suitable both as an academic major project and as a deployable campus utility.


# NOVAFEST 2026

### One Festival. Infinite Possibilities.

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248)
![Express](https://img.shields.io/badge/Express-REST_API-black)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black)
![Status](https://img.shields.io/badge/Status-Live-brightgreen)

## Project Overview

NOVAFEST is a full-stack college festival event registration
and management system built using the MERN stack.

The platform combines an interactive retro-futuristic interface
with event discovery, student registration, team management,
simulated payments, QR event passes and administration tools.

The system simplifies college festival management by providing
a centralized digital platform for students and administrators.

## Live Deployment

| Service | URL |
|---|---|
| Live Website | https://novafest-teal.vercel.app |
| Backend API | https://novafest-backend.vercel.app |
| API Health | https://novafest-backend.vercel.app/api/health |
| GitHub | https://github.com/KrithiP06/NOVAFEST |

The frontend and backend are deployed as separate Vercel
projects connected to MongoDB Atlas.

## Project Objectives

- Digitize college festival registration.
- Simplify individual and team participation.
- Provide centralized event information.
- Automate registration capacity management.
- Generate digital QR event passes.
- Simplify attendance verification.
- Provide administrators with festival statistics.
- Deliver a responsive and interactive user experience.

## Features

### Student Portal

- Student account registration and authentication
- Event discovery with search and category filters
- Detailed event information and participation rules
- Individual and team registration
- Dynamic team member configuration
- Event capacity management
- Simulated registration payments
- Unique registration IDs
- Personal student dashboard
- Registration history
- Downloadable QR event passes
- Contact enquiry submission
- Frequently asked questions

### Administrator Portal

- Role-based administrator authentication
- Festival statistics and simulated revenue
- Student account overview
- Event registration status management
- Individual and team registration records
- Contact enquiry management
- QR token validation
- Attendance check-in
- Duplicate check-in prevention

### User Interface

- Retro-futuristic festival theme
- Animated planetary hero section
- Live festival countdown
- Animated event cards
- Interactive event details
- Responsive navigation
- Multi-step registration form
- Animated astronaut and satellite illustrations
- Responsive student and administrator dashboards
- Reduced-motion support in animated components

## Festival Information

- Festival: NOVAFEST 2026
- Date: 25 December 2026
- Launch Time: 10:00 AM IST
- Total Events: 12
- Event Categories: 5

## Festival Events

| Event | Category | Participation |
|---|---|---|
| Code Rush | Technical | Team |
| Hack the Orbit | Technical | Team |
| Robo Wars | Technical | Team |
| Rhythm Riot | Cultural | Individual |
| Battle of Bands | Cultural | Team |
| Vocal Nova | Cultural | Individual |
| Battle Arena | Gaming | Team |
| Velocity X | Gaming | Individual |
| Pixel Lab | Creative | Individual |
| Frame Shift | Creative | Individual |
| Street Strike | Sports | Team |
| Hoop Storm | Sports | Team |

Festival information and event details are demonstration
data created for this academic project.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Animations | Motion, GSAP |
| Icons | Lucide React |
| Typography | Anton, Space Grotesk, Space Mono |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| QR Generation | QRCode |
| Security | Helmet, CORS, Express Rate Limit |
| Version Control | Git, GitHub |
| Development Environment | Visual Studio Code |
| Deployment | Vercel (Frontend and Backend) |

## System Architecture

```text
                  STUDENT / ADMIN
                         |
                         v
              React Frontend (Vercel)
                         |
                  HTTPS / REST API
                    JSON / JWT
                         |
                         v
             Express Backend (Vercel)
                         |
                  Business Logic
                  Authentication
                  Input Validation
                         |
                      Mongoose
                         |
                         v
                   MongoDB Atlas
```

## Project Structure

```text
NOVAFEST/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   └── registration/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── vercel.json
│
├── .gitignore
└── README.md
```

## Local Installation

### Prerequisites

- Node.js 24.x
- npm
- Git
- MongoDB Atlas account

### Clone Repository

```bash
git clone https://github.com/KrithiP06/NOVAFEST.git
cd NOVAFEST
```

### Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm ci
```

Create a `.env` file inside the backend directory using
the following configuration:

```env
NODE_ENV=development
PORT=5000
HOST=127.0.0.1
CLIENT_URL=http://localhost:5173

MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
MONGODB_DB_NAME=novafest

JWT_SECRET=YOUR_STRONG_RANDOM_JWT_SECRET
JWT_EXPIRES_IN=2h
```

Replace the placeholder values with your own MongoDB
connection string and a strong randomly generated JWT secret.

Ensure your current IP address is permitted in the MongoDB
Atlas IP Access List.

Seed the demonstration events:

```bash
npm run seed:events
```

Start the backend:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

Health endpoint:

http://localhost:5000/api/health

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm ci
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## Administrator Setup

Navigate to the backend directory.

Add the following temporary variables to the local backend
environment file:

```env
ADMIN_EMAIL=YOUR_ADMIN_EMAIL
ADMIN_PASSWORD=YOUR_STRONG_ADMIN_PASSWORD
```

Create the administrator account:

```bash
npm run create:admin
```

Remove ADMIN_PASSWORD from the environment file after
successfully creating the administrator account.

Administrator accounts are created through the backend
script rather than public student registration.

Never commit administrator credentials or environment secrets.

## Application Workflow

### Student Registration

1. Create a student account.
2. Log in using registered credentials.
3. Browse available festival events.
4. Select an individual or team event.
5. Complete participant information.
6. Configure team members if required.
7. Review registration details.
8. Accept event rules.
9. Confirm registration using simulated payment.
10. Receive a unique registration ID.
11. Open the student dashboard.
12. Generate and download the QR event pass.

### Administrator Workflow

1. Log in using administrator credentials.
2. Open the administrator dashboard.
3. View festival statistics.
4. Review student and registration records.
5. Manage event registration status.
6. Review and resolve contact enquiries.
7. Validate participant QR tokens.
8. Record attendance through QR check-in.

## API Reference

### General

| Method | Endpoint | Access |
|---|---|---|
| GET | / | Public |
| GET | /api/health | Public |

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/signup | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Authenticated |

### Events

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/events | Public |
| GET | /api/events/:eventId | Public |
| POST | /api/events | Admin |
| PATCH | /api/events/:eventId/status | Admin |

### Registrations

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/registrations | Student |
| GET | /api/registrations/me | Student |

### QR Passes

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/passes/generate/:registrationId | Student |
| POST | /api/passes/check-in | Admin |

### Contact Enquiries

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/contact | Public |
| GET | /api/contact | Admin |
| PATCH | /api/contact/:enquiryId/status | Admin |

### Administration

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/admin/dashboard | Admin |
| GET | /api/admin/students | Admin |
| GET | /api/admin/events | Admin |
| GET | /api/admin/registrations | Admin |
| GET | /api/admin/passes | Admin |

Protected endpoints require a valid JWT bearer token.

## Database Design

NOVAFEST uses six primary MongoDB collections.

| Collection | Purpose |
|---|---|
| users | Student and administrator accounts |
| events | Festival event information |
| registrations | Individual and team registrations |
| teams | Team leaders and member details |
| passes | QR pass tokens and attendance records |
| contacts | Contact enquiries and resolution status |

### Database Relationships

- A user can have multiple registrations.
- An event can have multiple registrations.
- Each registration belongs to one user and one event.
- A team registration has one associated team.
- A registration can have one associated QR pass.
- An administrator can manage multiple contact enquiries.
- An administrator can validate multiple event passes.

## Security Features

- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control
- Server-side input validation using Zod
- Mongoose schema validation
- Helmet security headers
- CORS origin configuration
- API rate limiting
- Environment variable protection
- Atomic registration capacity updates
- MongoDB transactions for registration creation
- Duplicate registration prevention
- Hashed QR pass tokens
- QR pass expiration
- Duplicate check-in prevention

## QR Pass System

Eligible confirmed registrations can generate QR event passes.

Each QR pass contains a randomly generated token.
Only the SHA-256 hash of the token is stored in the database.

Administrators validate the decoded QR token using the
check-in interface.

The system checks pass eligibility, expiration and usage
status before recording attendance.

Generating a new QR code invalidates the previous code.
A successfully used pass cannot be checked in again.

## Payment System

NOVAFEST implements a simulated payment system for
academic demonstration purposes.

- Event registration fees are displayed before confirmation.
- Payment amounts are stored in paise.
- Successful paid-event registrations receive a simulated
  payment reference.
- Administrators can view simulated revenue statistics.
- No real financial transactions are performed.

## Testing

### Frontend Verification

Run from the frontend directory:

```bash
npm run lint
npm run build
npm audit
```

### Backend Verification

Run from the backend directory:

```bash
npm run check
npm run test:models
npm run verify:db
npm audit
```

Use a separate development database when performing
database tests.

### Verification Results

| Test | Result |
|---|---|
| Frontend lint | Passed |
| Frontend production build | Passed |
| Frontend dependency audit | Zero reported vulnerabilities |
| Backend syntax verification | Passed |
| Backend dependency audit | Zero reported vulnerabilities |
| Database model integration | Passed |
| MongoDB Atlas connectivity | Passed |
| Event data retrieval | Passed |
| Student authentication | Passed |
| Individual registration | Passed |
| Team registration | Passed |
| Duplicate registration prevention | Passed |
| Student dashboard | Passed |
| Administrator dashboard | Passed |
| QR pass generation | Passed |
| QR pass download | Passed |
| Contact enquiry submission | Passed |
| QR check-in | Passed |
| Duplicate check-in prevention | Passed |
| Production API health | Passed |
| Live frontend integration | Passed |

These results reflect the development and manual production
verification performed during project completion.

Dependency audit results reflect the packages and advisories
available at the time of testing.

## Deployment Architecture

```text
GitHub Repository
        |
        ├── Vercel Frontend Project
        |       |
        |       └── React + Vite
        |
        └── Vercel Backend Project
                |
                └── Express REST API
                        |
                        └── MongoDB Atlas
```

### Frontend Deployment

- Platform: Vercel
- Framework: Vite
- Root Directory: frontend
- Build Command: npm run build
- Output Directory: dist

Production environment variable:

```env
VITE_API_URL=https://novafest-backend.vercel.app/api
```

### Backend Deployment

- Platform: Vercel
- Framework: Express
- Root Directory: backend
- Runtime: Node.js
- Database: MongoDB Atlas

Required production environment variables:

```env
MONGODB_URI=YOUR_MONGODB_CONNECTION_STRING
MONGODB_DB_NAME=novafest
JWT_SECRET=YOUR_STRONG_RANDOM_JWT_SECRET
JWT_EXPIRES_IN=2h
CLIENT_URL=https://novafest-teal.vercel.app,http://localhost:5173
```

The backend reuses MongoDB connections within running
serverless instances.

All sensitive environment variables are configured through
the Vercel project settings and excluded from Git.

## Project Limitations

- Payments are simulated; no real money is collected.
- Festival events and schedules are demonstration data.
- QR check-in requires an external QR reader.
- Administrator event editing is limited to status
  management through the dashboard.
- Password recovery and email verification are not implemented.
- In-memory rate limiting is not distributed across
  serverless instances.
- Database network access is broadly configured for
  demonstration deployment and should be restricted
  for a production-grade system.
- The application is designed as an academic course project.

## Future Enhancements

- Real payment gateway integration
- Integrated camera-based QR scanner
- Email and SMS notifications
- Email verification
- Password recovery
- Complete event creation and editing interface
- Event scheduling conflict detection
- Registration cancellation and refund management
- Advanced attendance analytics
- Downloadable registration reports
- Distributed API rate limiting
- Enhanced production security

## References

- React: https://react.dev/
- Vite: https://vite.dev/
- Tailwind CSS: https://tailwindcss.com/
- Node.js: https://nodejs.org/
- Express.js: https://expressjs.com/
- MongoDB: https://www.mongodb.com/
- Mongoose: https://mongoosejs.com/
- Motion: https://motion.dev/
- GSAP: https://gsap.com/
- Zod: https://zod.dev/
- Lucide: https://lucide.dev/
- Vercel: https://vercel.com/

## Developer

**Krithi P**

Academic MERN Stack Course Project

GitHub: https://github.com/KrithiP06

## Project Status

- Frontend Development: Completed
- Backend Development: Completed
- Database Integration: Completed
- Functional Testing: Completed
- GitHub Integration: Completed
- Frontend Deployment: Completed
- Backend Deployment: Completed
- Production Verification: Completed

---

### NOVAFEST 2026

**ONE FESTIVAL. INFINITE POSSIBILITIES.**

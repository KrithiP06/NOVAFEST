
# NOVAFEST 2026

### One Festival. Infinite Possibilities.

NOVAFEST is a full-stack college festival event registration
and management system built using the MERN stack.

The platform combines an interactive retro-futuristic interface
with event discovery, student registration, team management,
simulated payments, QR event passes and administration tools.

## Features

### Student Portal

- Student account registration and authentication
- Event discovery with search and category filters
- Detailed event information and participation rules
- Individual and team registration
- Event capacity management
- Simulated registration payments
- Personal student dashboard
- Registration history
- Downloadable QR event passes
- Contact enquiry submission

### Administrator Portal

- Role-based administrator authentication
- Festival statistics and simulated revenue
- Student account management overview
- Event registration status management
- Individual and team registration records
- Contact enquiry management
- QR token validation and attendance check-in
- Duplicate check-in prevention

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Animations | Motion, GSAP |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| QR Generation | QRCode |
| Security | Helmet, CORS, Express Rate Limit |
| Version Control | Git, GitHub |
| Deployment | Vercel (planned) |

## Festival Categories

- Technical
- Cultural
- Gaming
- Creative
- Sports

The project includes 12 demonstration events across five categories.

## System Architecture

```text
React Frontend
      |
      | REST API / JSON / JWT
      |
Express.js Backend
      |
      | Mongoose
      |
MongoDB Atlas
```

## Project Structure

```text
NOVAFEST/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── scripts/
│   │   └── validators/
│   ├── tests/
│   ├── .env.example
│   └── package.json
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

```bash
cd backend
npm ci
```

Create a `.env` file using `.env.example` as a reference.

Configure the MongoDB connection string, database name,
JWT secret, server port and allowed frontend URL.

Seed the demonstration events:

```bash
npm run seed:events
```

Start the backend:

```bash
npm run dev
```

Backend URL: http://localhost:5000

### Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm ci
```

Create a `.env` file containing:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: http://localhost:5173

## Administrator Setup

Configure ADMIN_EMAIL and ADMIN_PASSWORD in the local
backend environment file.

Run:

```bash
npm run create:admin
```

Remove ADMIN_PASSWORD from the environment file after
successfully creating the administrator account.

Never commit administrator credentials or environment secrets.

## API Modules

| Endpoint | Purpose |
|---|---|
| /api/health | API and database health |
| /api/auth | Authentication |
| /api/events | Event discovery and management |
| /api/registrations | Event registration |
| /api/passes | QR passes and check-in |
| /api/contact | Contact enquiries |
| /api/admin | Administration |

## Database Collections

- Users
- Events
- Registrations
- Teams
- Passes
- Contacts

## Testing

Frontend:

```bash
npm run lint
npm run build
npm audit
```

Backend:

```bash
npm run check
npm run test:models
npm run verify:db
npm audit
```

Use a development database for testing.

## Security Features

- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control
- Server-side input validation
- Environment variable protection
- API rate limiting
- CORS configuration
- Atomic registration capacity updates
- Hashed QR pass tokens
- Duplicate registration and check-in prevention

## Project Limitations

- Payments are simulated; no real money is collected.
- Event information is demonstration data.
- QR check-in uses decoded tokens from an external QR reader.
- Administrator event editing is limited to status management
  through the dashboard.
- In-memory rate limiting is not distributed across
  serverless instances.
- The application is designed as an academic course project.

## Future Enhancements

- Real payment gateway integration
- Integrated camera-based QR scanner
- Email notifications
- Password recovery
- Complete event editing interface
- Distributed API rate limiting

## Developer

Krithi P

Academic MERN Stack Course Project

NOVAFEST 2026

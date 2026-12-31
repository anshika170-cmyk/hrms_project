# HRMS — Beginner-friendly MERN project

A learning-focused Human Resource Management System built with MongoDB, Express, React and Node.js. It follows the uploaded assignment: authentication, three roles, employee and department management, attendance, leave, payroll and dashboard.

## 1. What you need
- Node.js 20 or newer and npm
- MongoDB Community running locally, **or** a MongoDB Atlas connection string
- VS Code and a browser

## 2. Setup
Open this folder in VS Code. Open two terminals.

### Backend (terminal 1)
```bash
cd server
npm install
```
Copy `.env.example` to `.env`. Keep the local MongoDB URL or replace it with your Atlas URL. Change the JWT secret.
```bash
npm run seed
npm run dev
```
Backend runs at `http://localhost:5000`.

### Frontend (terminal 2)
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite (normally `http://localhost:5173`).

## 3. Demo accounts
The seed command creates these accounts (all use password `Pass@123`):
- Admin: `admin@hrms.com`
- Manager: `manager@hrms.com`
- Employee: `employee@hrms.com`

Run `npm run seed` again if you want to reset/recreate the demo records. Do not use these demo credentials in a real deployment.

## 4. Beginner learning order
1. Start with `server/src/server.js` and `server/src/app.js`.
2. Read `server/src/models` to understand MongoDB documents.
3. Read `server/src/middleware/auth.js` to understand JWT and roles.
4. Explore the routes in `server/src/routes`.
5. Start the React app and read `client/src/App.jsx`, then `pages`.
6. Try logging in as each role and compare the menu and permissions.

## 5. Features and permissions
- **Admin/HR:** employee and department CRUD, view attendance, manage leave decisions, create/view payroll, dashboard.
- **Manager:** view employees/departments, review leave requests, view dashboard.
- **Employee:** view own profile, check in/out, apply for leave, view own attendance/leave/payroll.
- JWT is stored in localStorage for this classroom demo. Passwords are hashed with bcrypt.

## 6. API overview
All endpoints are prefixed with `/api`.
- `POST /auth/login`, `POST /auth/register` (admin only)
- `/employees` GET/POST and `/:id` PUT/DELETE
- `/departments` GET/POST and `/:id` PUT/DELETE
- `/attendance` GET, `/attendance/checkin`, `/attendance/checkout`
- `/leaves` GET/POST and `/:id/status` PUT
- `/payroll` GET/POST
- `/dashboard` GET

The server validates key fields and checks roles. This is an educational starter, not a production HR/payroll system. Before real use, add stronger validation, audit logs, rate limiting, secure cookie-based token storage, password reset, tests, privacy controls and deployment secrets.

## 7. Common issues
- **MongoDB connection error:** make sure MongoDB is running and `MONGO_URI` is correct.
- **Port in use:** change `PORT` in `server/.env`.
- **CORS/network error:** run both apps using the commands above; frontend expects backend at port 5000.
- **No demo data:** run `npm run seed` from the `server` directory.

## 8. Suggested viva explanation
A React page calls an Axios API function. Express receives the request, authentication middleware verifies the JWT, role middleware checks permission, the route uses a Mongoose model to read/write MongoDB, and Express returns JSON. React then updates the screen.

# WedPlan BD — Wedding Planner & Organizer System

**Course:** CSE307 — System Analysis and Design  
**Institution:** Independent University, Bangladesh (IUB)  
**Department:** Department of Computer Science & Engineering  
**Faculty Instructor:** Md. Fahad Hossain  

## Team Members

| Name | Student ID |
| :--- | :--- |
| **Jerin Meharuba** | `2312069` |
| **Abu Salah Md Touhidur Rahman** | `2311133` |
| **Mahjabin Maisha** | `2221906` |
| **Ushain Marma Ishan** | `2322575` |

---

## Project Overview

**WedPlan BD** is a centralized, closed-loop full-stack web application designed to streamline wedding planning, vendor coordination, budget tracking, digital guest RSVPs, and real-time contingency management in Bangladesh. Built directly from our CSE307 System Analysis and Design (SAD) models, the system replaces fragmented spreadsheets and manual ledgers with an integrated, role-based platform.

### Core Subsystems (Aligned with CSE307 Models)
1. **Subsystem 1.0 — User Registration, Authentication & RBAC:** Authenticated Sign In / Sign Up portal (`Client`, `Wedding Planner`, `Service Vendor`, `Invited Guest`, `System Administrator`), strict role-based UI/feature access, and administrative vendor credential verification.
2. **Subsystem 2.0 — Wedding & Vendor Booking Management:** Multi-day ceremony scheduling, vendor discovery, cost estimation, planner assignment, and conflict-free booking enforcement (`UNIQUE(vendor_name, event_date)`).
3. **Subsystem 3.0 — Event & Task Management:** Milestone preparation checklists, schedule modification alerts, and post-event logging.
4. **Subsystem 4.0 — Budget & Payment Management:** Category-wise budget allocation, real-time utilization roll-ups, and verified payment receipts (`bKash`, `SSLCOMMERZ`, `Nagad`).
5. **Subsystem 5.0 — Vendor Feedback & Rating:** Post-event vendor reviews and dynamic average rating recalculation.
6. **Subsystem 6.0 — Emergency Contingency Management:** Rapid incident logging and backup vendor activation during unforeseen disruptions.
7. **Subsystem 7.0 — Guest & Digital RSVP Management:** Guest directory management, batch invitation dispatch, and live personal RSVP tracking.

---

## Folder Structure

```text
WeddingPlanner/
├── Public/
│   └── index.html          # Responsive single-page frontend with strict RBAC & Local Cache fallback
├── connection.js           # FreeDB MySQL connection pool (mysql2/promise)
├── crud.js                 # Parameterized SQL queries, login verification & conflict-prevention logic
├── server.js               # Express REST API server & /api/health endpoint
├── package.json            # Node.js dependencies and start script
├── .env                    # Environment configuration (excluded from version control)
├── .gitignore              # Ignores node_modules/ and .env
└── README.md               # Project documentation
```

---

## Technology Stack

* **Frontend:** HTML5, CSS3 (Responsive Grid/Flexbox), Vanilla JavaScript (`Fetch API` + `localStorage` resilience cache)
* **Backend:** Node.js, Express.js, CORS, Dotenv
* **Database:** MySQL hosted on FreeDB (`sql.freedb.tech`) using `mysql2/promise`
* **Deployment:** Render Web Service (`npm install` / `npm start`)

---

## Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/usxn/Wedding-Planner-Organizer.git
cd WeddingPlanner
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
DB_HOST=sql.freedb.tech
DB_PORT=3306
DB_USER=your_freedb_username
DB_PASSWORD=your_freedb_password
DB_NAME=your_freedb_database
```

### 4. Start the Server
```bash
npm start
```
Open `http://localhost:3000` in your browser.

---

## Demo Accounts & Role-Based Access (Password for all: `123456`)

| Actor Role | Demo Email | Permitted Features & Scope |
| :--- | :--- | :--- |
| **Client** | `client@wedplan.bd` | Full wedding dashboard, create/update wedding plans, assign planner, book vendors, make payments, manage guests & submit ratings |
| **Wedding Planner** | `planner@wedplan.bd` | Coordinate multi-day schedules, manage tasks, book vendors, view budget progress, manage guest list & trigger contingency plans |
| **Service Vendor** | `vendor@wedplan.bd` | View assigned service bookings, event schedules, verified payment receipts & incident alerts (read-only marketplace) |
| **Invited Guest** | `guest@wedplan.bd` | Personal digital wedding invitation card and live Accept/Decline RSVP submission only |
| **System Administrator** | `admin@wedplan.bd` | Approve/verify pending service vendors, monitor system-wide KPIs & oversee contingency incidents |

---

## REST API Endpoints

| Method | Endpoint | Subsystem | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | System | Verifies Express server and FreeDB MySQL connection status |
| `GET` | `/api/bootstrap` | System | Fetches initial vendors, bookings, tasks, budgets, payments, guests & incidents |
| `POST` | `/api/login` | 1.0 | Authenticates user credentials against `wedplan_users` |
| `POST` | `/api/users` | 1.0 | Registers a new user account |
| `PATCH` | `/api/vendors/:id/approve` | 1.0 | Approves a pending vendor for marketplace listing |
| `POST` | `/api/bookings` | 2.0 | Creates a vendor booking (`409 Conflict` if vendor is already booked on that date) |
| `PATCH` | `/api/tasks/:id/complete` | 3.0 | Marks a preparation milestone task as completed |
| `POST` | `/api/payments` | 4.0 | Records a verified payment receipt and updates category budget totals |
| `POST` | `/api/feedback` | 5.0 | Submits a vendor rating and recalculates vendor score |
| `POST` | `/api/incidents` | 6.0 | Logs an emergency contingency response plan |
| `POST` | `/api/guests` | 7.0 | Adds a guest to the wedding directory |
| `POST` | `/api/guests/send-invites` | 7.0 | Dispatches digital invitations to all guests |
| `PATCH` | `/api/guests/:id/rsvp` | 7.0 | Updates an invited guest's RSVP status |
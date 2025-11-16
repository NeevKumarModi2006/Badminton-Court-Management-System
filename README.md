# Badminton Court Management System (OOPS Project)

Course: Object Oriented Programming Systems  
Section: `A`  
Group: `11`

---

## 1. Project Description

In NITW, the badminton courts are in constant demand. The usual way of getting a turn is mostly based on physical presence and informal coordination: students wait near the courts, keep checking whether a court is free, and try to negotiate whose turn it is. This leads to long queuing, uncertainty, and the feeling that the process is neither efficient nor fully fair.

The Badminton Court Management System was developed to address this specific problem of long queuing and waiting for a turn at the court. Instead of physically standing in line, students can log in with their institute email, view available slots for the next few days, and book a suitable slot based on the number of players in their group. The system enforces booking rules such as duration per group size, cooldown between bookings for each user, and prevention of overlapping bookings. This reduces crowding near the courts and gives students a clear, transparent view of when they can play.

Administrators have a separate interface where they can monitor upcoming bookings, cancel bookings when necessary, and temporarily block courts for events, tournaments, or maintenance. By digitising the process and enforcing clear rules, the system reduces unnecessary waiting time at the courts in NITW and makes access to badminton facilities more organised and fair.

---

## 2. Problem Statement and Objectives

**Problem**

Students spend a lot of time physically waiting near badminton courts in NITW, without a clear, transparent system for turn allocation. This leads to long queues, wasted time, and conflicts about who should play next.

**Objectives**

- Replace physical queuing with a slot-based, online booking system.
- Enforce fair usage through cooldown between bookings and fixed duration per group size.
- Provide students a simple interface to see available courts and book them.
- Provide admins tools to manage bookings, handle conflicts, and block courts when required.
- Restrict normal access to institute email users (`@nitw.ac.in`), while allowing existing admins regardless of domain.

---

## 3. Tech Stack

- Frontend: React (Vite), Tailwind CSS  
- Backend: Node.js, Express  
- Database: PostgreSQL  
- Authentication: Google OAuth 2.0, JWT (HTTP-only cookies)  
- Security: Environment variables, security headers, CORS configuration

---

## 4. Key Features

### 4.1 User Features

- Login using Google OAuth with institute email.
- Only users with emails ending in `nitw.ac.in` are allowed as normal users.
- View and book badminton courts within a limited future window (for example, today, tomorrow, and day-after).
- Automatic mapping from participant count to booking duration:
  - 2 participants: 15 or 30 minutes
  - 3 participants: 45 minutes
  - 4–6 participants: 60 minutes
- Cooldown policy per user (for example, once every 3 days, configurable by admin).
- My Bookings page:
  - View upcoming and past bookings.
  - See status such as pending, confirmed, cancelled, or expired.
  - Cancel future bookings before the allowed cutoff (for example, at least one hour before start time).
- Recent cancellations banner near the slot start time, so users can see when a slot was cancelled and became free.

### 4.2 Admin Features

- Role-based admin access (`role = 'admin'` in `users` table).
- Existing admins can log in regardless of their email domain.
- Admin Bookings:
  - View bookings for today and the next two days.
  - Inspect booking details and participants.
  - Cancel bookings when needed.
- Admin Blocks:
  - Block specific courts for morning and/or evening lots.
  - Select date ranges (for example, up to 30 days).
  - Provide reasons (tournament, maintenance, events).
  - Automatically cancel overlapping bookings when a block is created.
- Optional user management:
  - Ban or unban users.
  - Adjust play frequency policy (once every 3 days, 2 days, or 1 day).
- Internal logging using a `recent_cancellations` table for cancellation and block events.

---

## 5. Project Structure

The project is organised into two main folders: `server/` for the backend and `app/` for the frontend.

```
root/
  ├── server/                        # Node.js + Express backend
  │   ├── src/
  │   │   ├── index.js              # Main server entry point
  │   │   ├── routes/
  │   │   │   ├── auth.js           # Google OAuth, JWT issuing, /me
  │   │   │   ├── bookings.js       # User booking creation, listing, cancellation, banners
  │   │   │   ├── admin.js          # Core admin endpoints (users, stats, etc.)
  │   │   │   ├── adminBlocks.js    # Court block management (create/list/delete blocks)
  │   │   │   ├── adminBookings.js  # Admin booking list and cancellations
  │   │   │   └── courts.js         # Courts listing and helpers
  │   │   ├── middleware/
  │   │   │   └── auth.js           # requireAuth and requireAdmin JWT middleware
  │   │   ├── services/
  │   │   │   ├── adminService.js   # Admin-related business logic
  │   │   │   ├── passport.js       # Passport.js Google OAuth configuration
  │   │   │   └── scheduler.js      # Automated jobs (TTL expiry, reminders, banners)
  │   │   ├── db/
  │   │   │   └── pool.js           # PostgreSQL connection pool
  │   │   └── sql/
  │   │       └── schema.sql        # Database schema and initial data
  │   ├── package.json
  │   └── package-lock.json
  │
  ├── app/                           # React + Vite frontend
  │   ├── src/
  │   │   ├── pages/
  │   │   │   ├── Home.jsx          # Landing/home page
  │   │   │   ├── Dashboard.jsx     # Main user dashboard
  │   │   │   ├── Book.jsx          # Court booking page
  │   │   │   ├── MyBookings.jsx    # User view of their own bookings
  │   │   │   ├── OAuthCallback.jsx # OAuth callback handler
  │   │   │   ├── Logout.jsx        # Logout page
  │   │   │   ├── AdminDashboard.jsx    # Admin dashboard
  │   │   │   ├── AdminBookings.jsx     # Admin UI to view and cancel bookings
  │   │   │   ├── AdminBlocks.jsx        # Admin UI to manage court blocks
  │   │   │   ├── AdminUsers.jsx        # Admin user management
  │   │   │   ├── AdminCourts.jsx       # Admin court management
  │   │   │   ├── AdminAudit.jsx        # Admin audit logs
  │   │   │   └── AdminList.jsx         # Admin list view
  │   │   ├── components/
  │   │   │   ├── NavbarAdmin.jsx   # Admin navigation bar
  │   │   │   ├── NavbarUser.jsx    # User navigation bar
  │   │   │   ├── Protected.jsx     # Protected route component
  │   │   │   └── Toast.jsx         # Toast notification component
  │   │   ├── assets/
  │   │   │   └── react.svg         # React logo and other assets
  │   │   ├── App.jsx                # Main App component
  │   │   ├── App.css                # App styles
  │   │   ├── main.jsx               # React entry point
  │   │   └── index.css              # Global styles
  │   ├── public/
  │   │   └── vite.svg               # Vite logo
  │   ├── index.html                 # HTML template
  │   ├── package.json
  │   ├── package-lock.json
  │   ├── vite.config.js             # Vite configuration
  │   ├── eslint.config.js           # ESLint configuration
  │   └── README.md                  # Frontend-specific README
  │
  ├── package.json                   # Root package.json (optional dependencies)
  ├── package-lock.json
  └── README.md                      # This README file
```

---

## 6. Prerequisites

- Node.js (version 18 or higher recommended)
- npm or yarn
- PostgreSQL installed locally or available remotely
- Google OAuth Client ID and Client Secret
- A `.env` file in `server/` for environment-specific configuration

**Important:** Never commit your `.env` file to version control. It contains sensitive information.

Example `server/.env` structure (create this file manually):

```env
# Core Server Configuration
PORT=8080
NODE_ENV=development

# PostgreSQL Database Settings
# Host where PostgreSQL is running
PGHOST=localhost
# Port for PostgreSQL (default: 5432)
PGPORT=5432
# Database name
PGDATABASE=badminton_db
# Database user
PGUSER=postgres
# Database password
PGPASSWORD=your_db_password_here

# JWT / Auth Tokens
# Strong random secrets (at least 32+ chars in real setup)
JWT_ACCESS_SECRET=change_this_access_secret_to_strong_random
JWT_REFRESH_SECRET=change_this_refresh_secret_to_strong_random
# Access token TTL (e.g., 900s = 15 minutes)
JWT_ACCESS_TTL=900s
# Refresh token TTL (e.g., 30d = 30 days)
JWT_REFRESH_TTL=30d

# Google OAuth Configuration
# From Google Cloud Console (OAuth 2.0 Client ID)
GOOGLE_CLIENT_ID=your_google_client_id_here
# From Google Cloud Console (OAuth 2.0 Client Secret)
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
# Must match the authorized redirect URI configured in Google Cloud
# Example for local dev:
#   http://localhost:8080/auth/google/callback
GOOGLE_CALLBACK_URL=http://localhost:8080/auth/google/callback

# Email / SMTP Settings
# SMTP host (for Gmail)
MAIL_HOST=smtp.gmail.com
# SMTP port (587 for STARTTLS)
MAIL_PORT=587
# SMTP username (usually your email)
MAIL_USER=your_email@gmail.com
# SMTP password or app-specific password
MAIL_PASS=your_email_app_password_here
# From header shown in emails
MAIL_FROM="Badminton Court Management System <your_email@gmail.com>"

# Application Origins
APP_ORIGIN=http://localhost:5173
# Backend API origin (Express server base URL)
API_ORIGIN=http://localhost:8080

# Signing Secret (Links, Tokens, etc.)
# Used for signing admin approval links, special tokens, etc.
APP_SIGNING_SECRET=change_this_signing_secret_to_strong_random
```

**How to get Google OAuth credentials:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Configure the OAuth consent screen
6. Add authorized redirect URI: `http://localhost:8080/auth/google/callback` (or your production URL)
7. Copy the Client ID and Client Secret to your `.env` file

**Email Configuration Notes:**
- For Gmail, you'll need to generate an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password
- Update `MAIL_HOST`, `MAIL_PORT` based on your email provider (Gmail uses smtp.gmail.com:587)
- `MAIL_FROM` should be in the format: `"Display Name <email@example.com>"`
- The email is used for booking confirmations, reminders, and cancellation notifications

**JWT Token Configuration:**
- `JWT_ACCESS_TTL`: Access token expiration time (default: 900s = 15 minutes)
- `JWT_REFRESH_TTL`: Refresh token expiration time (default: 30d = 30 days)
- These values control how long tokens remain valid before requiring re-authentication

---

## 7. Setup Instructions

Follow these steps to set up and run the Badminton Court Management System on your local machine.

### 7.1 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (version 18 or higher recommended) - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **PostgreSQL** (version 12 or higher) - [Download PostgreSQL](https://www.postgresql.org/download/)
- **Git** - [Download Git](https://git-scm.com/downloads)

### 7.2 Clone the Repository

Clone the repository to your local machine:

```bash
git clone https://github.com/NeevKumarModi2006/Badminton-Court-Management-System.git
cd Badminton-Court-Management-System
```

### 7.3 Database Setup

1. **Create PostgreSQL Database**

   Open your PostgreSQL client (psql, pgAdmin, or any PostgreSQL tool) and create a new database:

   ```sql
   CREATE DATABASE badminton_db;
   ```

2. **Run Database Schema**

   Apply the database schema using the provided SQL file:

   ```bash
   psql -d badminton_db -f server/src/sql/schema.sql
   ```

   Or if you're using a different PostgreSQL user:

   ```bash
   psql -U your_username -d badminton_db -f server/src/sql/schema.sql
   ```

   This will create all necessary tables, indexes, and initial data (including 3 courts).

### 7.4 Backend Setup (server)

1. **Navigate to the server directory:**

   ```bash
   cd server
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create environment file:**

   Create a `.env` file in the `server/` directory. You can copy the example structure from Section 6 (Prerequisites) above, or use the following template:

   ```env
   # Core Server Configuration
   PORT=8080
   NODE_ENV=development

   # PostgreSQL Database Settings
   PGHOST=localhost
   PGPORT=5432
   PGDATABASE=badminton_db
   PGUSER=postgres
   PGPASSWORD=your_db_password_here

   # JWT / Auth Tokens
   JWT_ACCESS_SECRET=change_this_access_secret_to_strong_random
   JWT_REFRESH_SECRET=change_this_refresh_secret_to_strong_random
   JWT_ACCESS_TTL=900s
   JWT_REFRESH_TTL=30d

   # Google OAuth Configuration
   GOOGLE_CLIENT_ID=your_google_client_id_here
   GOOGLE_CLIENT_SECRET=your_google_client_secret_here
   GOOGLE_CALLBACK_URL=http://localhost:8080/auth/google/callback

   # Email / SMTP Settings
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USER=your_email@gmail.com
   MAIL_PASS=your_email_app_password_here
   MAIL_FROM="Badminton Court Management System <your_email@gmail.com>"

   # Application Origins
   APP_ORIGIN=http://localhost:5173
   API_ORIGIN=http://localhost:8080

   # Signing Secret
   APP_SIGNING_SECRET=change_this_signing_secret_to_strong_random
   ```

   **Important Notes:**
   - Replace PostgreSQL credentials (`PGUSER`, `PGPASSWORD`, `PGDATABASE`) with your actual database credentials
   - Generate strong random strings (at least 32+ characters) for `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `APP_SIGNING_SECRET` (you can use `openssl rand -base64 32` or any random string generator)
   - JWT token TTLs: `JWT_ACCESS_TTL` (default: 900s = 15 minutes) and `JWT_REFRESH_TTL` (default: 30d = 30 days)
   - Get your Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/):
     - Create a new project or select an existing one
     - Enable Google+ API
     - Create OAuth 2.0 credentials
     - Add `http://localhost:8080/auth/google/callback` as an authorized redirect URI
   - For email functionality (booking confirmations, reminders):
     - For Gmail, use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password
     - `MAIL_FROM` should be in the format: `"Display Name <email@example.com>"`
   - The default port is `8080`. Change `PORT` if you need a different port

4. **Start the backend server:**

   For development (with auto-reload):

   ```bash
   npm run dev
   ```

   For production:

   ```bash
   npm start
   ```

   The backend server will be available at `http://localhost:8080` (or the port specified in `PORT`).

### 7.5 Frontend Setup (app)

1. **Open a new terminal window** and navigate to the app directory:

   ```bash
   cd app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:5173` by default.

### 7.6 Verify Installation

1. **Backend:** Check that the server is running by visiting `http://localhost:8080` (you should see "Badminton Court Management System API is running..." message).

2. **Frontend:** Open your browser and navigate to `http://localhost:5173`. You should see the application homepage.

3. **Database:** Verify that the database tables were created successfully by checking your PostgreSQL database.

4. **Environment Variables:** Ensure all required environment variables are set correctly. The server will fail to start if critical variables like database credentials or JWT secrets are missing.

---

## 8. Usage Instructions

### 8.1 Getting Started

1. **Start the Application:**
   - Ensure both the backend server (port 8080) and frontend (port 5173) are running
   - Open your web browser and navigate to `http://localhost:5173`

2. **First-Time Setup:**
   - The database schema includes an initial admin user: `neevamodi@gmail.com`
   - You can modify this in the `schema.sql` file or directly in the database

### 8.2 Login and Roles

**Normal Users:**
- Must log in using a Google account whose email ends with `@nitw.ac.in`
- New non-NIT emails are rejected and not inserted into the `users` table
- Can view available courts, book slots, and manage their own bookings

**Admin Users:**
- Users with `role = 'admin'` in the `users` table are treated as admins
- Existing admins are allowed to log in regardless of email domain
- Admins see additional navigation entries such as:
  - Admin Dashboard
  - Admin Bookings
  - Admin Blocks
  - Admin Users
  - Admin Courts
  - Admin Audit

### 8.3 User Workflow

**Step 1: Login**
- Click on the login button
- Sign in with your Google account (must be `@nitw.ac.in` email)
- You'll be redirected to the dashboard after successful authentication

**Step 2: View Available Courts**
- Navigate to the booking page
- Select a date within the allowed booking window (typically today, tomorrow, and day-after)
- Choose between morning or evening slots
- View available courts and time slots

**Step 3: Create a Booking**
- Select the number of participants (2, 3, or 4-6)
- The system automatically calculates booking duration:
  - 2 participants: 15 or 30 minutes
  - 3 participants: 45 minutes
  - 4-6 participants: 60 minutes
- Choose an available time slot
- Confirm the booking

**Step 4: Manage Bookings**
- Navigate to "My Bookings" page
- View all your bookings (upcoming and past)
- Check booking status: pending, confirmed, cancelled, or expired
- Cancel future bookings (must be at least one hour before start time)

**Step 5: View Cancellations**
- Check the recent cancellations banner to see slots that became available due to cancellations
- These appear near the slot start time

### 8.4 Admin Workflow

**Step 1: Admin Login**
- Log in as a user with admin role
- You'll see additional admin navigation options

**Step 2: Manage Bookings**
- Navigate to "Admin Bookings"
- View all bookings for today and the next two days
- View booking details including participants
- Cancel bookings when necessary (overlapping bookings are automatically cancelled)

**Step 3: Manage Court Blocks**
- Navigate to "Admin Blocks"
- Select one or more courts to block
- Choose morning and/or evening lots
- Select a date range (up to 30 days)
- Provide a reason (tournament, maintenance, events)
- Create the block (overlapping bookings are automatically cancelled)

**Step 4: User Management (if implemented)**
- Navigate to "Admin Users"
- View all registered users
- Ban or unban users
- Adjust play frequency policy (once every 3 days, 2 days, or 1 day)

**Step 5: Court Management**
- Navigate to "Admin Courts"
- View all courts
- Activate or deactivate courts

**Step 6: View Audit Logs**
- Navigate to "Admin Audit"
- View system activity and important events

---

## 9. Demo Video

A working demo video demonstrating the project functionality should be included in the submission ZIP file, for example:

    oops_badminton_demo.mp4

The video should demonstrate at least:

- Login with an institute email
- Creating a booking as a normal user
- Viewing and cancelling bookings in the My Bookings page
- Logging in as an admin
- Viewing and cancelling bookings as an admin
- Creating a court block and showing its effect on bookings

---

## 10. GitHub Repository

The project source code is hosted on GitHub at:

**https://github.com/NeevKumarModi2006/Badminton-Court-Management-System**

You can clone the repository using:

```bash
git clone https://github.com/NeevKumarModi2006/Badminton-Court-Management-System.git
```

---

## 11. Contributors

List your group members here:

- Update with your group member names and roll numbers

---

## 12. Submission Packaging

As per the submission instructions, all items must be compressed into a single ZIP file named:

    SECTION_GROUPNUMBER.zip

Example:

    CSE_A_03.zip

Suggested structure:

    CSE_A_03/
      ├── app/                      # Frontend project (without node_modules)
      ├── server/                   # Backend project (without node_modules)
      ├── README.md                 # This README file
      ├── oops_badminton_demo.mp4   # Working demo video
      └── docs/                     # Optional: diagrams, screenshots, SQL schema

Notes:

- Do not include `node_modules` folders to keep the ZIP size reasonable.
- Do not include real `.env` files; use `.env.example` instead.
- Only one submission is required from each group.

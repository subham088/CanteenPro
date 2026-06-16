# Canteen Management System

A beginner-friendly Canteen Management System built for a B.Tech internship project.

## Technology Stack
- **Frontend:** HTML5, CSS3, EJS
- **Backend:** Node.js, Express.js
- **Database:** MySQL

## Features Supported
- **Authentication:** Role-based access (admin, student)
- **Student Board:** Dashboard, Food Menu (Filtering/Searching), Place Orders, Order History, Profile
- **Admin Board:** Dashboard stats, Manage Menu (CRUD), Manage Orders, Sales Report

## Step-by-Step Installation Guide

1. **Install Node.js & MySQL**
   Download and install Node.js and a MySQL server (like XAMPP, WAMP, or MySQL Workbench).

2. **Configure Database**
   - Open your MySQL command line or Workbench.
   - Copy the contents from `database/canteen_management.sql`.
   - Execute the SQL script. This will create the database, tables, and insert sample data (including the default admin account).

3. **Install Dependencies**
   Open your terminal in the project directory and run:
   ```bash
   npm install
   ```

4. **Update Database Credentials**
   Open `db/connection.js` and update the `password` field specifically to match your local MySQL root password (if you set one). Default for XAMPP is an empty string `''`.

5. **Run Application**
   ```bash
   npm start
   ```

6. **Usage**
   Open your browser and navigate to `http://localhost:3000`.
   
   **Sample Accounts:**
   - Admin Login: `admin@canteen.com` / `admin123`
   - You can register a new Student from the login page!

## Project Architecture (MVC)
- **models/:** Handles database queries directly using mysql2.
- **views/:** Server-side HTML generation with embedded js via EJS. Custom CSS applied.
- **controllers/:** Bridges requests from routes, queries models, and renders appropriate EJS views.
- **routes/:** Maps URLs to corresponding controller functions.
- **middleware/:** Validates session and roles for protected routes.

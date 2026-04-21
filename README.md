# Vehicle Service Reminder System - AutoTracker OS

A modern, futuristic, scalable system that automates vehicle maintenance tracking and provides intelligent reminders, analytics, and predictive insights.

## Tech Stack
- **Backend**: Java 17, Spring Boot 3.x, Spring Security (JWT), Spring Data JPA, MySQL, OpenPDF.
- **Frontend**: React 18, Vite, React Router DOM, Recharts, Lucide-React.
- **Styling**: Pure CSS with CSS Variables (Glassmorphism, Neon/Dark Theme).

## Core Features
1. **JWT Authentication**: Secure user registration and login.
2. **Vehicle Management**: Add and manage a fleet of vehicles.
3. **Service Logging**: Track maintenance records and costs.
4. **Predictive Maintenance**: A heuristic AI-based service that analyzes usage patterns (average daily mileage and time since last service) to trigger smart alerts (Critical/Warning).
5. **Analytics Dashboard**: Visual charts tracking monthly expenditure.
6. **Report Generation**: Export comprehensive PDF service history reports.

## Setup Instructions

### Prerequisites
- Java Development Kit (JDK) 17+
- Maven
- MySQL Server (running on port 3306)
- Node.js (v18+) & npm

### 1. Database Setup
1. Open your MySQL client.
2. Create a new database:
   ```sql
   CREATE DATABASE vehicle_service_db;
   ```
3. The Spring Boot application is configured to connect to `localhost:3306` with username `root` and password `root`. If your credentials differ, update them in `backend/src/main/resources/application.properties`.

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Build and run the Spring Boot application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   *The server will start on `http://localhost:8080`.*

### 3. Frontend Setup
*(Note: Ensure Node.js is installed on your system)*
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The Vite app will be accessible at `http://localhost:5173`.*

## Cloud Readiness
- The frontend is built using Vite and can be deployed directly to Vercel, Netlify, or Render as a static site.
- The backend is a standard executable Spring Boot jar. It can be easily dockerized and deployed to AWS Elastic Beanstalk, EC2, or Heroku.
- Cross-Origin Resource Sharing (CORS) is configured globally in `WebSecurityConfig` to allow connections from the frontend.

## Futuristic UI Design
The frontend uses a custom "Tesla-inspired" dark theme:
- Deep dark backgrounds `#0f111a`.
- Neon accents (`#00f3ff` blue, `#b026ff` purple).
- Glassmorphism effects with `backdrop-filter: blur(16px)`.

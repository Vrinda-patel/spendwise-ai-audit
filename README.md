# Hospital Appointment System

A modern, production-ready full-stack MERN (PostgreSQL) application for managing hospital appointments, featuring role-based workflows for Patients and Doctors.

## Features Built
- **Authentication**: JWT-based secure user registration and login.
- **Role-based Dashboards**: distinct portals for `Doctors` and `Patients`.
- **Database**: PostgreSQL integration with **Prisma ORM**.
- **Frontend**: Sleek, responsive React.js (Vite) UI powered by **TailwindCSS v4**.
- **Deployment Ready**: Configured for Vercel Serverless Functions.

---

## 🚀 Setup & Local Development (WSL/Linux)

### 1. Prerequisites
- Node.js (v18+ recommended)
- PostgreSQL Database (running locally or a cloud DB like Neon.tech/Supabase)

### 2. Backend Setup
Open your terminal (WSL) and navigate to the backend directory:
```bash
cd backend
npm install
```

Configure your environment variables. Open `backend/.env` and update the `DATABASE_URL` with your actual Postgres connection URL:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/hospital_system?schema=public"
JWT_SECRET="supersafesecret_change_in_production"
PORT=5000
```

Initialize your database schema using Prisma:
```bash
npx prisma db push
```

Start the backend server:
```bash
# Starts development server with nodemon
npm run dev

# Or simply start it normally
node server.js
```
The server will be running on `http://localhost:5000`.

### 3. Frontend Setup
Open a new terminal window, navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The client will be running on `http://localhost:5173`. You can now navigate to this URL to test the app.

---

## 🌍 Deployment on Vercel

This app is structured to be seamlessly deployed onto Vercel. 

### Deploying the Backend API
1. Create a new project in Vercel and link your repository.
2. Select the **`backend`** directory as the Root Directory.
3. In Environment Variables, add your production `DATABASE_URL` and `JWT_SECRET`.
4. Deploy! Vercel will automatically read the `vercel.json` file in the backend directory and host your Express app as Serverless Functions (`/api/*`).

### Deploying the Frontend
1. Create a **second** project in Vercel and link the same repository.
2. Select the **`frontend`** directory as the Root Directory.
3. Set the Framework Preset to `Vite`.
4. Under Environment variables, add:
   `VITE_API_URL` = `https://your-deployed-backend-url.vercel.app/api`
5. Deploy! Vercel will automatically run `npm run build` and host the React bundle.

---

## 👩‍💻 Developed By
Created to fulfill the mxpertz assignment objectives, keeping a high code quality, security, and a beautiful UI. 

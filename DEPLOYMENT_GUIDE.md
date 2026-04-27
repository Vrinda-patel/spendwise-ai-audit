# Comprehensive Deployment Guide (Free Tools)

This guide provides line-by-line instructions to deploy your MERN (PostgreSQL) Hospital Appointment System entirely for free using **Neon.tech** (Database) and **Vercel** (Frontend & Backend).

---

## Step 1: Push Your Code to GitHub
Vercel deploys directly from your GitHub repository.
1. Go to github.com and create a new empty repository called `hospital-appointment-system`.
2. In your WSL terminal, run the following commands:
```bash
cd ~/mxpertz_assignment
git init
git add .
git commit -m "Initial commit of Hospital System"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/hospital-appointment-system.git
git push -u origin main
```

---

## Step 2: Set Up a Free PostgreSQL Database (Neon.tech)
Since your local WSL Postgres cannot be accessed by the internet, we need a free Cloud Database.
1. Go to [Neon.tech](https://neon.tech/) and sign up for a free account.
2. Click **Create Project**. Name it `hospital-system`.
3. neon will present you with a **Connection String**. It looks like this:
   `postgresql://neondb_owner:xxxxxx@ep-xxxx.neon.tech/neondb?sslmode=require`
4. Copy this string. This is your production `DATABASE_URL`.

---

## Step 3: Deploy the Backend API (Vercel)
Vercel will host our Express.js code as Serverless Functions using the `vercel.json` file we created.
1. Go to [Vercel.com](https://vercel.com/) and sign in with GitHub.
2. Click **Add New... -> Project**.
3. Import your `hospital-appointment-system` repository.
4. **IMPORTANT CRITICAL STEP**: In the "Configure Project" screen, under **"Root Directory"**, click _Edit_ and select **`backend`**.
5. Open the **"Environment Variables"** dropdown:
   - Add Name: `DATABASE_URL` -> Value: *(Paste your Neon.tech string here)*
   - Add Name: `JWT_SECRET` -> Value: `my-super-secret-production-key123`
6. Click **Deploy**.
7. Once finished, Vercel will give you a domain (e.g. `hospital-backend-xxxxx.vercel.app`). Copy this URL.

### Initialize the Production Database
Now that the backend is deployed, we must initialize your Neon database tables.
1. In your WSL terminal, temporarily replace your `.env` URL with the Neon URL:
```bash
cd ~/mxpertz_assignment/backend
# (Open your .env file and paste the Neon.tech DATABASE_URL temporarily)
```
2. Run Prisma push to create the tables natively on Neon:
```bash
npx prisma db push
```

---

## Step 4: Deploy the Frontend (Vercel)
1. Go back to the Vercel Dashboard and click **Add New... -> Project** again.
2. Import the exact same `hospital-appointment-system` repository.
3. In the "Configure Project" screen, under **"Root Directory"**, click _Edit_ and this time select **`frontend`**.
4. The Framework Preset should automatically detect **Vite**.
5. Open the **"Environment Variables"** dropdown:
   - Add Name: `VITE_API_URL` -> Value: `https://your-backend-url.vercel.app/api` *(Make sure to append /api text and use the URL you copied from Step 3!)*
6. Click **Deploy**.

---

## 🎉 You're Done!
Once the Frontend deployment finishes, click the link Vercel gives you. 
Your Hospital Appointment System is now fully live on the internet with a robust PostgreSQL database, completely for free! You can use this link for your demo/assignment submission.

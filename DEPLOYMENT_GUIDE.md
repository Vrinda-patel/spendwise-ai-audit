# SpendWise AI Deployment Guide

This guide outlines the steps to deploy the **SpendWise AI** application to production. We will use **MongoDB Atlas** for the database, **Render** (or Railway) for the Node.js backend, and **Vercel** for the Vite React frontend.

---

## Step 1: Database Setup (MongoDB Atlas)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) and create a free account.
2. Build a new cluster (the free M0 sandbox is perfect for starting).
3. Under **Database Access**, create a new database user with a secure password.
4. Under **Network Access**, add `0.0.0.0/0` to allow connections from anywhere (or whitelist your backend server IP if known).
5. Go back to your Cluster, click **Connect**, select "Connect your application", and copy the connection string.
6. Replace `<password>` in the connection string with the password you created in step 3. 

*Your connection string should look like this:*
`mongodb+srv://<username>:<password>@cluster0.mongodb.net/spendwise?retryWrites=true&w=majority`

---

## Step 2: Deploy the Backend (Render)

Render is excellent for hosting long-running Express.js servers.

1. Go to [Render.com](https://render.com/) and sign in with GitHub.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository containing the SpendWise AI project.
4. Configure the Web Service:
   - **Name**: `spendwise-ai-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Scroll down to **Environment Variables** and add:
   - `PORT`: `5000`
   - `MONGO_URI`: `(Paste your MongoDB connection string here)`
   - `OPENAI_API_KEY`: `(Optional: your OpenAI API key for AI summaries)`
6. Click **Create Web Service**.
7. Once deployed, Render will give you a backend URL (e.g., `https://spendwise-ai-backend.onrender.com`). **Copy this URL**.

*(Note: You can also deploy to Railway or Heroku following similar steps, ensuring the Root Directory is set to `backend`.)*

---

## Step 3: Deploy the Frontend (Vercel)

Vercel provides seamless deployments for Vite React applications.

1. Go to [Vercel.com](https://vercel.com/) and sign in with GitHub.
2. Click **Add New... -> Project**.
3. Import the exact same GitHub repository.
4. In the "Configure Project" screen, under **"Root Directory"**, click *Edit* and select **`frontend`**.
5. The Framework Preset should automatically detect **Vite**.
6. Open the **"Environment Variables"** dropdown and add:
   - Name: `VITE_API_URL` 
   - Value: `https://spendwise-ai-backend.onrender.com/api` *(Make sure to append /api text and use the URL you copied from Step 2!)*
7. Click **Deploy**.

---

## Step 4: Verification

1. Once Vercel finishes deploying, visit the frontend URL.
2. You should see the sleek SpendWise AI landing page.
3. Click "Start Free Audit", add a test tool, and click "Generate Audit".
4. If the results page loads correctly with the calculated savings, your deployment is successfully communicating with the MongoDB database via your deployed backend!

## Troubleshooting

- **CORS Errors**: If the frontend fails to communicate with the backend, ensure your frontend URL is allowed in the `backend/server.js` CORS configuration (currently set to `origin: '*'` for ease of deployment).
- **Environment Variables**: If the app fails to start, verify that the `MONGO_URI` is correctly set in Render and `VITE_API_URL` is correctly set in Vercel. 
- **OpenAI Summaries Not Working**: If the summary falls back to deterministic text, double-check your `OPENAI_API_KEY` in the Render environment variables.

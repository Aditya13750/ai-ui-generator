# 🚀 Deployment Guide

This guide explains how to deploy the AI UI Generator.

## 1. Backend Deployment (Render)

We will use **Render.com** for the backend (Node.js + Express).

1.  **Push your code to GitHub** (You already did this!).
2.  **Sign up/Login to [Render.com](https://render.com/)**.
3.  Click **New +** -> **Web Service**.
4.  Connect your GitHub repository (`ai-ui-generator`).
5.  **Configure the Service**:
    *   **Name**: `ai-ui-generator-backend` (or similar)
    *   **Root Directory**: `server` (Important!)
    *   **Environment**: `Node`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node index.js`
    *   **Plan**: Free
6.  **Environment Variables** (Scroll down to "Advanced"):
    *   `NODE_ENV`: `production`
    *   `AI_API_KEY`: (Your Groq API Key)
    *   `AI_API_URL`: `https://api.groq.com/openai/v1/chat/completions` (or your specific endpoint)
    *   `MONGO_URI`: (Your MongoDB Connection String - e.g. from MongoDB Atlas)
7.  Click **Create Web Service**.
8.  **Wait for deployment**. Once finished, copy the **Backend URL** (e.g., `https://ai-ui-generator-backend.onrender.com`).

---

## 2. Frontend Deployment (Vercel)

We will use **Vercel** for the frontend (React).

1.  **Sign up/Login to [Vercel.com](https://vercel.com/)**.
2.  Click **Add New...** -> **Project**.
3.  Import your GitHub repository (`ai-ui-generator`).
4.  **Configure the Project**:
    *   **Root Directory**: Click "Edit" and select `client`.
    *   **Framework Preset**: Create React App (should be auto-detected).
    *   **Build Command**: `npm run build` (default).
    *   **Output Directory**: `build` (default).
5.  **Environment Variables**:
    *   **Name**: `REACT_APP_API_URL`
    *   **Value**: Paste your **Render Backend URL** (e.g., `https://ai-ui-generator-backend.onrender.com`) - **IMPORTANT: Remove the trailing slash if present**.
6.  Click **Deploy**.

---

## 3. Database (MongoDB Atlas)

If you don't have a cloud database yet:

1.  Go to [MongoDB Atlas](https://www.mongodb.com/atlas).
2.  Create a free cluster.
3.  Go to **Database Access** -> Create a database user (username/password).
4.  Go to **Network Access** -> Allow access from anywhere (`0.0.0.0/0`) for simplicity, or whitelist Render's IP.
5.  Click **Connect** -> **Drivers** -> Copy the connection string.
6.  Replace `<password>` with your user password.
7.  Use this string as the `MONGO_URI` in Render.

---

## 🎉 Done!

Visit your Vercel URL to see your live application.

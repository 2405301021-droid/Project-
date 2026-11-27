# Deployment Guide — Masala Tapri

This guide walks through deploying:
1. **Database:** MongoDB Atlas
2. **Backend API (`/backend`):** Render (Web Service)
3. **Frontend (`/`, Vite + React):** Cloudflare Pages
4. **Connecting Frontend, Backend, and CORS**

---

## 1. Prepare MongoDB Atlas

1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user with read/write permissions and copy your connection string (`mongodb+srv://...`).
3. In **Network Access**, allow access from Render's IP addresses (or `0.0.0.0/0` if using dynamic Render outbound IPs, protected by strong database credentials).
4. Include a database name in the URI, for example:
   ```text
   mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/masala-tapri?retryWrites=true&w=majority
   ```

---

## 2. Deploy the Backend to Render

1. Push this repository to GitHub (make sure `.env` is **not** committed — `.gitignore` excludes it).
2. Sign in to [Render](https://render.com/) and click **New + -> Web Service**.
3. Connect your GitHub repository and configure the service:
   - **Name:** `masala-tapri-api`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add the following **Environment Variables** in Render:
   - `NODE_ENV` = `production`
   - `PORT` = `5000` (Render also injects `PORT` automatically; `env.js` reads `process.env.PORT`)
   - `MONGODB_URI` = `<your MongoDB Atlas connection string>`
   - `FRONTEND_URL` = `http://localhost:5173` *(temporary until Cloudflare Pages gives you your live URL; you will update this in Step 4)*
5. Click **Create Web Service**.
6. Once deployed, verify the health endpoint in your browser or terminal:
   ```text
   https://<your-render-service>.onrender.com/api/health
   ```
   You should receive HTTP `200` with `"database": "connected"`. On first connection, the backend automatically seeds the `MenuItem` and `Testimonial` collections if they are empty.

---

## 3. Deploy the Frontend to Cloudflare Pages

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages -> Create -> Pages -> Connect to Git**.
2. Select your GitHub repository and configure the build settings:
   - **Framework preset:** `Vite` (or `None`)
   - **Root directory:** `/` (leave blank / repo root)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Under **Environment variables** (for both **Production** and **Preview** if desired), add:
   - `VITE_API_URL` = `https://<your-render-service>.onrender.com`
   > **Important:** Do **not** include a trailing slash at the end of `VITE_API_URL`, and remember that Vite bakes `VITE_*` variables in at **build time**. If you change `VITE_API_URL` later, trigger a new Cloudflare Pages deployment.
4. Click **Save and Deploy**.
5. Note that `public/_redirects` (`/* /index.html 200`) is included in the repository so React Router routes (`/menu`, `/about`, `/contact`) work cleanly on direct page reloads.
6. Copy your deployed Cloudflare Pages URL, for example:
   ```text
   https://masala-tapri.pages.dev
   ```

---

## 4. Connect Frontend & Backend (CORS)

1. Go back to your **Render** dashboard -> `masala-tapri-api` -> **Environment**.
2. Update `FRONTEND_URL` to your exact Cloudflare Pages URL (no trailing slash):
   ```text
   FRONTEND_URL=https://masala-tapri.pages.dev
   ```
   *(If you also attach a custom domain such as `https://masalatapri.com`, you can list multiple comma-separated origins: `https://masala-tapri.pages.dev,https://masalatapri.com`.)*
3. Save changes in Render (Render will redeploy automatically with the updated CORS allowlist).

---

## 5. Post-Deployment Verification Checklist

1. Open `https://<your-render-service>.onrender.com/api/health` -> confirms `status: "ok"` and `database: "connected"`.
2. Open `https://<your-render-service>.onrender.com/api/menu` -> confirms all 13 seeded menu items are returned.
3. Open your Cloudflare Pages URL:
   - Check `/` Home page loads featured items and customer reviews.
   - Check `/menu` filters (`All`, `Chai`, `Cold drinks`, `Snacks`) and add an item with `+` -> submit a test Custom Order Enquiry in the tray.
   - Check `/about` renders the story, kulhad illustration, timeline, and team.
   - Check `/contact` submits a test message and shows the `"Message Received"` confirmation banner.
   - Visit `/unknown-page` to verify the React Router 404 page renders cleanly, and refresh `/menu` to verify Cloudflare `_redirects` SPA routing works.

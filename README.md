# Devika — Portfolio Website

A full-stack portfolio website with modern animations, a contact form backed by MongoDB Atlas, and ready for deployment on **Vercel** (frontend) and **Render** (backend).

## 🗂 Project Structure

```
Devika-portfolio/
├── Frontend/   ← React + Vite (deploy → Vercel)
│   ├── src/
│   │   ├── components/   (Navbar, Hero, About, Skills, Projects, Contact, Footer)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── vercel.json
│   └── package.json
│
├── Backend/    ← Node.js + Express (deploy → Render)
│   ├── config/db.js
│   ├── models/Contact.js
│   ├── routes/contact.js
│   ├── controllers/contactController.js
│   ├── render.yaml
│   └── server.js
│
├── .gitignore
└── README.md
```

## ⚡ Quick Start (Local Development)

### 1. Install dependencies

```bash
# Frontend
cd Frontend
npm install

# Backend
cd ../Backend
npm install
```

### 2. Set up environment variables

**Frontend** — create `Frontend/.env`:
```env
VITE_API_URL=http://localhost:5000
```

**Backend** — create `Backend/.env`:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
PORT=5000
ALLOWED_ORIGIN=http://localhost:5173
```

### 3. Run both servers

```bash
# Terminal 1 — backend
cd Backend && npm run dev

# Terminal 2 — frontend
cd Frontend && npm run dev
```

Visit `http://localhost:5173`

## 🚀 Deployment

### Frontend → Vercel

1. Push repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Set **Root Directory** to `Frontend`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com`
5. Deploy ✓

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo, set **Root Directory** to `Backend`
3. Build command: `npm install` | Start command: `npm start`
4. Add environment variables:
   - `MONGO_URI` — your MongoDB Atlas connection string
   - `ALLOWED_ORIGIN` — your Vercel frontend URL (e.g. `https://anusmaya.vercel.app`)
5. Deploy ✓

## 🍃 MongoDB Atlas Setup

1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a database user and whitelist `0.0.0.0/0` for IP access
3. Get your connection string and set it as `MONGO_URI`
4. Contact form submissions will appear in the `contacts` collection

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/contact` | Submit contact form |

**POST `/api/contact`** body:
```json
{
  "name": "John Doe",
  "age": 25,
  "subject": "Project Inquiry",
  "message": "Hello! I'd love to work together."
}
```

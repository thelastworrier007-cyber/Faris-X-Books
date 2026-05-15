# 🚀 NEXUS BOOKS — Futuristic AI-Powered Online Bookstore

A complete full-stack bookstore with Next.js 14, MongoDB, and Cloudinary.

---

## 📁 FOLDER STRUCTURE

```
nexus-books/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── books/
│   │   │   │   ├── route.ts           ← GET all books (search, filter, paginate)
│   │   │   │   └── [id]/route.ts      ← GET one book, PATCH (add review)
│   │   │   ├── orders/
│   │   │   │   └── route.ts           ← POST create order (with file uploads)
│   │   │   └── admin/
│   │   │       ├── auth/route.ts      ← POST login, DELETE logout
│   │   │       ├── books/
│   │   │       │   ├── route.ts       ← GET/POST books (admin)
│   │   │       │   └── [id]/route.ts  ← PUT/DELETE book
│   │   │       ├── orders/
│   │   │       │   ├── route.ts       ← GET orders (admin)
│   │   │       │   └── [id]/route.ts  ← PATCH status, DELETE
│   │   │       ├── analytics/route.ts ← GET dashboard stats
│   │   │       ├── banners/route.ts   ← GET/POST/DELETE banners
│   │   │       └── settings/route.ts  ← GET/PUT site settings
│   │   ├── page.tsx                   ← Homepage
│   │   ├── layout.tsx                 ← Root layout
│   │   ├── globals.css                ← Global styles + design system
│   │   ├── books/
│   │   │   ├── page.tsx               ← Books listing with filters
│   │   │   └── [id]/page.tsx          ← Book detail page
│   │   ├── order/page.tsx             ← Order form (multi-step)
│   │   └── admin/
│   │       ├── page.tsx               ← Admin login
│   │       ├── layout.tsx             ← Admin sidebar layout
│   │       ├── dashboard/page.tsx     ← Stats + charts
│   │       ├── books/page.tsx         ← Book CRUD
│   │       ├── orders/page.tsx        ← Order management
│   │       ├── analytics/page.tsx     ← Analytics charts
│   │       ├── banners/page.tsx       ← Banner management
│   │       └── settings/page.tsx      ← Site settings + password
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── BookSection.tsx
│   │   │   ├── CategoriesSection.tsx
│   │   │   ├── StatsSection.tsx
│   │   │   └── TestimonialsSection.tsx
│   │   ├── books/
│   │   │   └── BookCard.tsx
│   │   ├── cart/
│   │   │   └── CartSidebar.tsx
│   │   └── ui/
│   │       └── CustomCursor.tsx
│   ├── lib/
│   │   ├── mongodb.ts                 ← DB connection
│   │   ├── cloudinary.ts              ← Cloudinary upload/delete
│   │   ├── auth.ts                    ← JWT + bcrypt utilities
│   │   └── models/
│   │       ├── Book.ts                ← Book schema
│   │       ├── Order.ts               ← Order schema
│   │       └── Settings.ts            ← Settings + Banner schemas
│   ├── store/
│   │   └── cartStore.ts               ← Zustand cart store
│   └── types/
│       └── index.ts                   ← TypeScript types
├── public/
├── .env.local                         ← Your secrets (NOT committed)
├── .env.example                       ← Template (committed)
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## ⚙️ ENVIRONMENT VARIABLES

Create `.env.local` in the root with:

```env
# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/nexusbooks?retryWrites=true&w=majority

# Cloudinary (already configured with your credentials)
CLOUDINARY_CLOUD_NAME=faris
CLOUDINARY_API_KEY=322631548149663
CLOUDINARY_API_SECRET=3QQLgVlGYPp4C78Hm6YOaX-fYps

# JWT Secret — use a long random string
JWT_SECRET=nexusbooks_super_secret_change_me_in_production_2024

# App URL (change after deploying)
NEXT_PUBLIC_APP_URL=https://your-app.railway.app
NEXTAUTH_URL=https://your-app.railway.app

NEXT_PUBLIC_APP_NAME=NEXUS BOOKS
```

---

## 🏁 LOCAL SETUP & RUN

### Step 1 — Install dependencies
```bash
cd nexus-books
npm install
```

### Step 2 — Set up MongoDB Atlas (free)
1. Go to https://cloud.mongodb.com
2. Create a free account → Create a free cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `USERNAME` and `PASSWORD` in your `.env.local`

### Step 3 — Run locally
```bash
npm run dev
```

Open: http://localhost:3000
Admin panel: http://localhost:3000/admin
Default admin password: **@Faris@**

---

## 🐙 GITHUB SETUP

```bash
# Inside nexus-books folder:
git init
git add .
git commit -m "Initial commit: NEXUS BOOKS full-stack"

# Create a repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/nexus-books.git
git branch -M main
git push -u origin main
```

> ⚠️ `.env.local` is in `.gitignore` — it will NOT be pushed. Your secrets are safe.

---

## 🚂 RAILWAY DEPLOYMENT (Step by Step)

### Step 1 — Create Railway account
Go to https://railway.app → Sign up with GitHub

### Step 2 — New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `nexus-books` repo
4. Railway auto-detects Next.js

### Step 3 — Add Environment Variables
In Railway dashboard → Your Service → "Variables" tab, add:

```
MONGODB_URI          = mongodb+srv://...your Atlas URI...
CLOUDINARY_CLOUD_NAME = faris
CLOUDINARY_API_KEY    = 322631548149663
CLOUDINARY_API_SECRET = 3QQLgVlGYPp4C78Hm6YOaX-fYps
JWT_SECRET            = your_random_long_secret_string
NEXT_PUBLIC_APP_URL   = https://YOUR-APP-NAME.railway.app
NEXTAUTH_URL          = https://YOUR-APP-NAME.railway.app
NEXT_PUBLIC_APP_NAME  = NEXUS BOOKS
```

### Step 4 — Deploy
Railway auto-deploys on every push to `main`. Your site goes live at:
`https://your-app-name.railway.app`

### Step 5 — Update MongoDB Atlas Network Access
In MongoDB Atlas → Network Access → Add IP: `0.0.0.0/0` (allow all)
This lets Railway connect to your database.

---

## 🔒 ADMIN PANEL

- **URL:** `https://your-app.railway.app/admin`
- **Default Password:** `@Faris@`
- **Change Password:** Admin Panel → Settings → Change Admin Password

---

## ☁️ CLOUDINARY STORAGE

Your Cloudinary credentials are already embedded. Files are organized as:
```
nexus-books/
├── books/covers/      ← Book cover images
├── books/pdfs/        ← Book PDF files
├── banners/           ← Homepage banners
└── orders/
    ├── payments/      ← Payment screenshots
    ├── voice/         ← Voice notes
    └── references/    ← Reference files
```

All uploads are automatic — no manual setup needed.

---

## 🎨 CUSTOMIZING THE DESIGN

All design tokens are in `tailwind.config.js` and `src/app/globals.css`:

**Colors:** Edit `--neon-cyan`, `--neon-violet`, etc. in `globals.css`
**Fonts:** Change `Orbitron` / `Rajdhani` in the Google Fonts link in `layout.tsx`
**Card styles:** Edit `.glass-card`, `.book-card` classes in `globals.css`
**Animations:** Edit `@keyframes` in `globals.css`

---

## 📦 PRODUCTION BUILD TEST

```bash
npm run build
npm start
```

---

## 🔄 PUSHING UPDATES TO RAILWAY

```bash
git add .
git commit -m "Your update message"
git push origin main
# Railway auto-redeploys in ~2 minutes
```

---

## 🆘 TROUBLESHOOTING

| Issue | Fix |
|-------|-----|
| MongoDB connection error | Check MONGODB_URI in Railway variables + Atlas IP whitelist |
| Cloudinary upload fails | Verify API credentials in environment variables |
| Admin login fails | Default password is `@Faris@` — change in Settings |
| Build fails on Railway | Check Node version (should be 18+) in Railway settings |
| Images not loading | Add your domain to `next.config.js` → `images.domains` |

---

## 📚 API ENDPOINTS REFERENCE

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get books (search, filter, paginate) |
| GET | `/api/books/:id` | Get single book |
| PATCH | `/api/books/:id` | Add review to book |
| POST | `/api/orders` | Create order (multipart form) |
| POST | `/api/admin/auth` | Admin login |
| DELETE | `/api/admin/auth` | Admin logout |
| GET | `/api/admin/books` | List books (admin) |
| POST | `/api/admin/books` | Add book with uploads |
| PUT | `/api/admin/books/:id` | Update book |
| DELETE | `/api/admin/books/:id` | Delete book |
| GET | `/api/admin/orders` | List orders |
| PATCH | `/api/admin/orders/:id` | Update order status |
| GET | `/api/admin/analytics` | Dashboard stats |
| GET/POST/DELETE | `/api/admin/banners` | Banner management |
| GET/PUT | `/api/admin/settings` | Site settings |

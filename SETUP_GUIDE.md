# Portfolio Website — Complete Setup & Documentation Guide

**Project:** CA2 Design Thinking Project — Professional Portfolio Website  
**Tech Stack:** Next.js 14 (App Router) · Tailwind CSS · MongoDB  
**Subject:** Design Thinking (Semester VI, SIT Pune)

---

## 📁 Final Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   ├── contact/route.js       ← MongoDB contact form API
│   │   └── chatbot/route.js       ← Chatbot keyword-matching API
│   ├── globals.css                ← Theme variables, fonts, animations
│   ├── layout.js                  ← Root layout (Navbar + Footer + ChatBot)
│   └── page.js                    ← Main page (all sections assembled)
├── components/
│   ├── ThemeProvider.js           ← Dark/light mode + font size context
│   ├── Navbar.js                  ← Fixed navbar + accessibility panel
│   ├── ScrollReveal.js            ← Intersection observer for animations
│   ├── Hero.js                    ← Split hero with stats
│   ├── About.js                   ← Bio + credentials
│   ├── Expertise.js               ← 6 expertise cards
│   ├── Impact.js                  ← Metrics on orange gradient
│   ├── Research.js                ← Books + research papers
│   ├── Workshops.js               ← 6 workshop cards
│   ├── Mentorship.js              ← Testimonials + focus areas
│   ├── Insights.js                ← 6 blog post cards
│   ├── Contact.js                 ← Contact form (MongoDB)
│   ├── ChatBot.js                 ← Floating chatbot UI
│   └── Footer.js                  ← Links + disclaimer
├── data/
│   └── chatbot-knowledge.json     ← Chatbot knowledge base
├── lib/
│   ├── mongodb.js                 ← Mongoose connection utility
│   └── models/Contact.js          ← Contact schema
├── .env.local.example             ← Environment variable template
├── .gitignore
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Step 1: Local Setup

### Prerequisites
- Node.js 18.17 or later → Download from https://nodejs.org
- npm (comes with Node.js)
- A MongoDB Atlas account (free tier)

### Install & Run

```bash
# 1. Navigate to project folder
cd portfolio

# 2. Install all dependencies
npm install

# 3. Copy environment variable template
cp .env.local.example .env.local

# 4. Edit .env.local (see MongoDB setup below)
# Add your real MONGODB_URI

# 5. Start the development server
npm run dev
```

Open http://localhost:3000 in your browser. The site is live! ✅

---

## 🍃 Step 2: MongoDB Setup

### Create a Free Cluster

1. Go to https://cloud.mongodb.com and sign up / log in
2. Click **"Build a Database"**
3. Choose **"M0 Free"** tier
4. Select a cloud provider (AWS recommended) and nearest region
5. Click **"Create Cluster"**

### Create a Database User

1. In **Security → Database Access**, click **"Add New Database User"**
2. Authentication method: **Password**
3. Set a username (e.g., `portfoliouser`) and a strong password
4. Role: **"Read and write to any database"**
5. Click **"Add User"**

### Allow Network Access

1. In **Security → Network Access**, click **"Add IP Address"**
2. For development: click **"Allow Access From Anywhere"** (0.0.0.0/0)
3. For production: add only your Vercel deployment IP ranges

### Get the Connection String

1. Go to **Deployments → Database**
2. Click **"Connect"** on your cluster
3. Choose **"Drivers"**
4. Select **Driver: Node.js**, Version: 5.5 or later
5. Copy the connection string, which looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Configure .env.local

Open `.env.local` and update:

```env
MONGODB_URI=mongodb+srv://portfoliouser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

Replace:
- `portfoliouser` → your username
- `YOUR_PASSWORD` → your password  
- `cluster0.xxxxx` → your actual cluster address

**Important:** The database name `portfolio` at the end is created automatically on first contact submission.

### Verify It Works

1. Run `npm run dev`
2. Go to the Contact section
3. Submit a test message
4. In MongoDB Atlas → **Browse Collections** → you should see a `contacts` collection with your entry ✅

---

## ☁️ Step 3: Deploy on Vercel

### Deploy in 3 Steps

```bash
# Install Vercel CLI globally
npm install -g vercel

# From the portfolio folder, deploy
vercel

# Follow the prompts:
# - Link to your Vercel account
# - Project name: portfolio (or custom)
# - Framework detected: Next.js ✓
```

Or deploy via the Vercel website:
1. Push your code to GitHub
2. Go to https://vercel.com/new
3. Import your GitHub repository
4. Click **Deploy**

### Configure Environment Variables on Vercel

1. In your Vercel project dashboard → **Settings → Environment Variables**
2. Add the following:

| Name | Value | Environment |
|------|-------|-------------|
| `MONGODB_URI` | `mongodb+srv://...` | Production, Preview, Development |

3. Click **Save**
4. Go to **Deployments** → click **"Redeploy"** to apply the new env variable

Your site is now live at `https://your-project.vercel.app` 🎉

---

## 💬 How the Chatbot Works

### Architecture

The chatbot has **two parts**:

**1. Frontend (`components/ChatBot.js`)**
- Floating button (bottom-right corner) — click to open/close
- Chat window with message history and auto-scroll
- Input field supports Enter key or Send button
- Suggestion chips shown on first open
- "Clear" button to reset conversation
- Loading indicator (bouncing dots) while waiting for response

**2. Backend (`app/api/chatbot/route.js`)**
- Receives the user's message via POST request
- Loads `data/chatbot-knowledge.json` (the knowledge base)
- Runs keyword-matching NLP logic against all FAQ entries
- Returns the best-matching answer

### Keyword Matching Logic

```
User types: "What workshops do you offer?"

The algorithm:
1. Converts message to lowercase: "what workshops do you offer?"
2. Loops through every FAQ entry in chatbot-knowledge.json
3. For each FAQ, counts how many of its keywords appear in the message
   → "workshop" entry has keywords: ["workshop", "training", "session", "program"]
   → "workshop" matches → score = 1
4. Returns the FAQ with the highest score
5. If no match (score = 0) → returns fallback message
```

### Extending the Knowledge Base

To add new Q&A pairs, edit `data/chatbot-knowledge.json`:

```json
{
  "keywords": ["consulting", "hire", "services", "advisory"],
  "answer": "Prof. Bala offers consulting services for organizations wanting to embed Design Thinking culture. Contact via the form below."
}
```

Add the object to the `faqs` array. No code changes required.

---

## 🌙 How the Theme Toggle Works

### Architecture

**`components/ThemeProvider.js`** is a React Context that:
1. Reads saved preferences from `localStorage` on first load
2. Applies CSS class `dark` to `<html>` element for dark mode
3. Applies `font-sm/md/lg/xl` class to `<body>` for font scaling
4. Applies `reduce-motion` class to `<body>` for motion preferences
5. Persists all changes back to `localStorage`

### CSS Variables System

All colors are defined as CSS variables in `globals.css`:

```css
/* Light mode (default) */
:root {
  --bg-primary: #faf9f7;
  --text-primary: #1a1714;
  --accent: #ea580c;
  /* ... */
}

/* Dark/High Contrast mode */
.dark {
  --bg-primary: #0b0b0b;      /* Deep black background */
  --text-primary: #f5f0eb;    /* High contrast white text */
  --accent: #f97316;          /* Brighter orange for contrast */
  /* ... */
}
```

When the user clicks the moon/sun icon in the Navbar:
1. `toggleTheme()` flips `light` ↔ `dark`
2. The `dark` class is added/removed from `<html>`
3. All CSS variables instantly update everywhere
4. Choice is saved to `localStorage` so it persists on refresh

### Font Size Scaling

Four sizes available: `sm (14px)`, `md (16px)`, `lg (18px)`, `xl (20px)`  
Accessed via the **"Aa" button** in the Navbar accessibility panel.

---

## ♿ Accessibility Features Summary

| Feature | Implementation |
|---------|---------------|
| Dark / High Contrast mode | CSS variables + `dark` class on `<html>` |
| Font size scaling | `font-sm/md/lg/xl` class on `<body>` |
| Reduce motion | `reduce-motion` class disables all CSS animations |
| Focus rings | `:focus-visible` with accent color outline |
| ARIA labels | All icon-only buttons have `aria-label` |
| Semantic HTML | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` |
| Dialog role | Chat window has `role="dialog"` |
| Color contrast | WCAG AA compliant in both light and dark modes |

---

## 📝 How to Customize Content

| What to change | Where |
|---------------|-------|
| Hero stats | `components/Hero.js` — `stats` array |
| About bio | `components/About.js` — paragraph text |
| Expertise cards | `components/Expertise.js` — `expertise` array |
| Impact numbers | `components/Impact.js` — `metrics` array |
| Books & Papers | `components/Research.js` — `books` and `papers` arrays |
| Workshop programs | `components/Workshops.js` — `workshops` array |
| Testimonials | `components/Mentorship.js` — `stories` array |
| Blog posts | `components/Insights.js` — `posts` array |
| Chatbot answers | `data/chatbot-knowledge.json` — `faqs` array |
| Profile photo | `components/Hero.js` — replace `img src` with real photo |
| Accent color | `globals.css` and `tailwind.config.js` — change `#ea580c` |

---

## 🧰 Troubleshooting

**`MONGODB_URI` error on startup**  
→ Create `.env.local` file from `.env.local.example` and fill in your real URI.

**Contact form shows error**  
→ Check your MongoDB Atlas Network Access — allow your IP or 0.0.0.0/0 for dev.

**Dark mode flickers on page load**  
→ This is handled by `suppressHydrationWarning` on `<html>` in `layout.js`. If it persists, check browser extensions.

**Chatbot not responding**  
→ Check browser DevTools Network tab. The `/api/chatbot` POST should return 200. Verify `data/chatbot-knowledge.json` is valid JSON.

**Vercel build fails**  
→ Ensure `MONGODB_URI` is set in Vercel Environment Variables. Check build logs for missing dependency errors.

---

## 🔮 Future Scope

- Blog post detail pages with dynamic routing (`/insights/[slug]`)
- Admin panel to view contact submissions
- Email notifications using Nodemailer or Resend
- CMS integration (Sanity or Contentful) for easy content updates
- Authentication for Prof. Bala to publish new insights
- Multilingual support (English + regional languages)
- PWA support for offline access

---

*This documentation was prepared as part of CA2 Design Thinking Project, Semester VI, Department of Computer Science Engineering, Symbiosis Institute of Technology, Pune — Academic Year 2025–26.*

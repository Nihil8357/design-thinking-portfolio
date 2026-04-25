# Prof. Bala Ramadurai — Academic Portfolio Website

> **Academic Project** — Symbiosis Institute of Technology, Pune  
> CA2: Design Thinking Project | Problem Statement 2: Professional Portfolio Website  
> Batch 2023-27, Semester VI

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css              # Global styles, CSS variables, theme system
│   ├── layout.js                # Root layout with ThemeProvider, Navbar, Footer, ChatBot
│   ├── page.js                  # Home page — assembles all sections
│   └── api/
│       ├── contact/route.js     # POST /api/contact — saves to MongoDB
│       └── chatbot/route.js     # POST /api/chatbot — keyword-based NLP responses
├── components/
│   ├── ThemeProvider.js         # Context: theme toggle, font scaling, reduce motion
│   ├── Navbar.js                # Responsive navbar with theme + accessibility controls
│   ├── ScrollReveal.js          # IntersectionObserver-based scroll reveal
│   ├── Hero.js                  # Split layout hero with stats
│   ├── About.js                 # Biography and credentials
│   ├── Expertise.js             # 6 areas of expertise with tags
│   ├── Impact.js                # Metrics section (orange gradient bg)
│   ├── Research.js              # Books + research papers
│   ├── Workshops.js             # 6 workshop programs
│   ├── Mentorship.js            # Testimonials + mentorship areas
│   ├── Insights.js              # Blog posts grid
│   ├── Contact.js               # Contact form → MongoDB API
│   ├── ChatBot.js               # Floating AI chatbot (Ask Bala AI)
│   └── Footer.js                # Footer with disclaimer
├── lib/
│   ├── mongodb.js               # Mongoose connection with caching
│   └── models/
│       └── Contact.js           # Mongoose schema for contact submissions
├── data/
│   └── chatbot-knowledge.json   # Knowledge base for the chatbot
├── public/                      # Static assets (add profile image here)
├── .env.local.example           # Environment variable template
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.mjs
```

---

## ⚡ Quick Start

### Step 1 — Clone / Download the project

```bash
# If using git
git clone <your-repo-url>
cd portfolio

# Or just unzip the downloaded folder and cd into it
cd portfolio
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Set up environment variables

```bash
cp .env.local.example .env.local
```

Then open `.env.local` and replace the placeholder with your actual MongoDB URI:

```
MONGODB_URI=mongodb+srv://yourUser:yourPassword@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

### Step 4 — Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🍃 MongoDB Setup

### Create a Free Cluster (MongoDB Atlas)

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com) and sign up / log in.
2. Click **"Build a Database"** → Choose **Free (M0)** tier → Select a region close to you.
3. Create a **username and password** (save these — you'll need them in the URI).
4. Under **Network Access** → Click **"Add IP Address"** → Select **"Allow Access from Anywhere"** (for development) or add your specific IP.
5. Under **Database Access** → confirm your user has **Read and Write** permissions.

### Get the Connection String

1. In your cluster, click **"Connect"** → **"Connect your application"**
2. Select **Node.js** driver
3. Copy the connection string — it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
   ```
4. Replace `<username>` and `<password>` with your credentials.
5. Add your database name before the `?` — e.g.:
   ```
   mongodb+srv://admin:mypass123@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

### Environment Variable

Paste the final URI into `.env.local`:
```
MONGODB_URI=mongodb+srv://admin:mypass123@cluster0.abcde.mongodb.net/portfolio?retryWrites=true&w=majority
```

### Verify it works

After running `npm run dev`, submit the contact form on the site. Then in MongoDB Atlas → **Browse Collections** → you should see a `contacts` collection with your submission.

---

## 🚀 Deployment on Vercel

### Step 1 — Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

### Step 2 — Import to Vercel

1. Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"New Project"** → Import your repository.
3. Vercel auto-detects Next.js — click **Deploy**.

### Step 3 — Add Environment Variables on Vercel

1. In your Vercel project → **Settings** → **Environment Variables**
2. Add:
   - **Name:** `MONGODB_URI`
   - **Value:** your full MongoDB Atlas connection string
   - **Environment:** Production, Preview, Development (check all three)
3. Click **Save**.

### Step 4 — Redeploy

Go to **Deployments** → Click the three-dot menu on your latest deployment → **Redeploy**.

Your site is live at `https://your-project.vercel.app` 🎉

---

## 🤖 How the Chatbot Works

**Name:** Ask Bala AI  
**Location:** Floating button (bottom-right of every page)

### Architecture

```
User types message
       ↓
POST /api/chatbot  (route.js)
       ↓
getBotResponse() function
       ↓
Keyword scoring against chatbot-knowledge.json
       ↓
Returns best-matching answer
       ↓
Displayed in chat window
```

### Keyword Matching Logic

The file `data/chatbot-knowledge.json` contains a list of **FAQ objects**, each with:
- `keywords`: array of trigger words
- `answer`: the response to return

When a user sends a message, the system:
1. Lowercases and trims the input
2. Checks for **greetings** (hi, hello, namaste etc.) — returns a welcome message
3. Checks for **thanks** — returns a friendly acknowledgement
4. Loops through all FAQs, **counting how many keywords match** the input
5. Returns the FAQ with the **highest score** (≥ 1 match required)
6. If nothing matches, returns the **fallback message**

### Adding More Knowledge

Edit `data/chatbot-knowledge.json` and add entries to the `faqs` array:

```json
{
  "keywords": ["fee", "cost", "price", "charges"],
  "answer": "Workshop fees vary based on format and audience. Contact Prof. Bala for a custom quote."
}
```

---

## 🌙 How the Theme Toggle Works

**Default:** Light mode  
**Toggle:** Dark high-contrast mode

### Implementation

The `ThemeProvider` component (React Context) manages three settings:

| Setting | Options | Stored In |
|---|---|---|
| Theme | `light` / `dark` | `localStorage` |
| Font Size | `sm` / `md` / `lg` / `xl` | `localStorage` |
| Reduce Motion | `true` / `false` | `localStorage` |

### How it applies

1. On mount, reads saved preferences from `localStorage`
2. When theme = `dark`, adds `class="dark"` to `<html>` element
3. CSS variables in `globals.css` are defined under `:root` (light) and `.dark` (dark)
4. **Every component** uses `var(--bg-primary)`, `var(--text-primary)`, etc. — no hardcoded colors
5. `transition: background-color 0.3s ease` on `body` makes the switch smooth

### High Contrast Dark Mode Colors

```css
.dark {
  --bg-primary: #0b0b0b;       /* Near-black background */
  --bg-secondary: #141414;
  --bg-card: #1a1a1a;
  --text-primary: #f5f0eb;     /* High contrast off-white */
  --text-secondary: #c8bfb5;
  --accent: #f97316;           /* Slightly brighter orange */
}
```

WCAG AA contrast ratio is maintained between `--text-primary` and `--bg-primary` (>7:1).

---

## 🧪 Features Summary

| Feature | Status | Notes |
|---|---|---|
| Responsive Design | ✅ | Mobile-first, grid-based |
| Dark/Light Theme | ✅ | Persists in localStorage |
| Font Size Scaling | ✅ | SM / MD / LG / XL |
| Reduce Motion | ✅ | Disables animations |
| Scroll Reveal | ✅ | IntersectionObserver |
| AI Chatbot | ✅ | Keyword matching, no external API |
| Contact Form | ✅ | Saves to MongoDB |
| Accessibility | ✅ | ARIA labels, focus rings, WCAG contrast |
| SEO Metadata | ✅ | Title, description, keywords |

---

## 🖼️ Adding a Real Profile Photo

Replace the placeholder image in `components/Hero.js`:

```jsx
// Find this line in Hero.js:
<img
  src="https://ui-avatars.com/api/?name=Bala+Ramadurai&..."
  ...
/>

// Replace with:
<img
  src="/profile.jpg"    // Place profile.jpg in the /public folder
  alt="Prof. Bala Ramadurai"
  ...
/>
```

---

## 📝 Disclaimer

> This is an **academic project** built as part of the CA2 Design Thinking assignment at Symbiosis Institute of Technology, Pune (Batch 2023-27, Semester VI). It is **not** the official website of Bala Ramadurai.

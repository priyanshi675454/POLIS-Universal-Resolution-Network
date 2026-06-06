# 🏛️ POLIS — Universal Resolution Network

> AI-powered platform that routes any real-world problem to the right resolver — for citizens, employees, and companies.

---

## ⚡ Quick Setup (Windows 11 + VS Code)

### STEP 1 — Install Node.js
1. Go to **https://nodejs.org**
2. Download the **LTS version** (e.g. 20.x)
3. Run the installer → click Next → Next → Finish
4. Verify: open **Command Prompt** and type:
   ```
   node -v
   npm -v
   ```
   Both should show version numbers ✅

---

### STEP 2 — Open project in VS Code
1. Extract the downloaded **polis-app** folder to your Desktop (or anywhere you like)
2. Open **VS Code**
3. Click **File → Open Folder** → select the `polis-app` folder
4. Open the terminal: **View → Terminal** (or press `` Ctrl + ` ``)

---

### STEP 3 — Install dependencies
In the VS Code terminal, run:
```bash
npm install
```
Wait for it to finish (downloads all packages, takes 1–2 minutes).

---

### STEP 4 — Set up your Anthropic API Key
1. Go to **https://console.anthropic.com** → Sign up free
2. Click **API Keys** → **Create Key** → copy the key (starts with `sk-ant-...`)
3. In VS Code, open the file `.env.local`
4. Replace `your-anthropic-api-key-here` with your actual key:
   ```
   ANTHROPIC_API_KEY="sk-ant-api03-..."
   ```
5. Save the file (Ctrl + S)

---

### STEP 5 — Set up the database
Run these two commands in the VS Code terminal:
```bash
npx prisma generate
npx prisma db push
```
This creates a local SQLite database file (`dev.db`) — no extra software needed!

---

### STEP 6 — Run the app! 🚀
```bash
npm run dev
```
Open your browser and go to: **http://localhost:3000**

---

## 📁 Project Structure

```
polis-app/
├── prisma/
│   └── schema.prisma          ← Database schema
├── src/
│   ├── app/
│   │   ├── page.tsx            ← Homepage (landing)
│   │   ├── dashboard/          ← Stats dashboard
│   │   ├── problems/           ← Problem list + detail
│   │   │   ├── new/            ← Report new problem
│   │   │   └── [id]/           ← Problem detail page
│   │   └── api/                ← Backend API routes
│   │       ├── problems/       ← CRUD for problems
│   │       └── classify/       ← AI classification
│   ├── components/             ← Reusable UI pieces
│   │   ├── Navbar.tsx
│   │   └── Badges.tsx
│   ├── lib/
│   │   ├── prisma.ts           ← Database client
│   │   └── ai.ts               ← Claude AI helper
│   └── types/
│       └── index.ts            ← TypeScript types
├── .env.local                  ← YOUR API KEY GOES HERE
└── package.json
```

---

## 🛠️ Useful Commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start the app (development mode) |
| `npm run build` | Build for production |
| `npx prisma studio` | Visual database browser |
| `npx prisma db push` | Apply schema changes |

---

## 🌐 Pages

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/dashboard` | Stats & overview |
| `/problems` | All problems list |
| `/problems/new` | Report a new problem |
| `/problems/[id]` | Problem detail & update |

---

## 🔑 Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | SQLite file path (default: `file:./dev.db`) |
| `ANTHROPIC_API_KEY` | Your Claude AI key from console.anthropic.com |

---

## ❓ Troubleshooting

**`npm install` fails?**
→ Make sure Node.js is installed: `node -v`

**AI classification not working?**
→ Check your `ANTHROPIC_API_KEY` in `.env.local` — must start with `sk-ant-`

**Database error?**
→ Run `npx prisma db push` again

**Port 3000 already in use?**
→ Run `npm run dev -- -p 3001` to use port 3001

---

Built with: **Next.js 14** · **Prisma** · **SQLite** · **Tailwind CSS** · **Claude AI**

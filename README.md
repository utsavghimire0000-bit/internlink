# InternLink – A Smart Internship Platform

**Tagline:** Connecting Students with Opportunities
**Course:** NIT3274 Small IT Business

> This website is for a class assignment and not for commercial purposes.

InternLink is a demo e-business platform connecting students with internship opportunities and
companies looking for interns. Built with React, Vite, Tailwind CSS and React Router, using
`localStorage` for all demo data — no backend or real payment processing required.

---

## 1. Open the project in VS Code

1. Unzip the `internlink` folder (if you downloaded it as a zip).
2. Open **Visual Studio Code**.
3. Go to `File > Open Folder...` and select the `internlink` folder.

## 2. Install dependencies

Open the built-in VS Code terminal (`Terminal > New Terminal`) and run:

```bash
npm install
```

## 3. Start the development server

```bash
npm run dev
```

## 4. Open the site in your browser

The terminal will print a local URL, typically:

```
http://localhost:5173
```

Open that link in your browser (Chrome/Edge recommended).

---

## Demo Login Details

| Role | Email | Password |
|------|-------|----------|
| Student | student@internlink.com | student123 |
| Company | company@internlink.com | company123 |

You can also use the **"Login as Demo Student"** / **"Login as Demo Company"** buttons on the Login page.

---

## Feature Overview

- **Landing page** — hero, stats, how-it-works, featured internships, testimonials, CTA
- **Register / Login / Forgot Password** — role-based accounts stored in `localStorage`, 4-step demo password reset
- **Student Dashboard** — profile completion, recommended internships, application summary, recent activity
- **Student Profile** — editable profile used by the InternMatch engine
- **Browse Internships** — keyword search + category/location/work-type/paid filters
- **Internship Details** — full listing info + live InternMatch Score with explanation
- **InternMatch Score** — rule-based score (Skills 40%, Study Field 25%, Location 15%, Work Type 10%, Availability 10%) — no AI, plain JavaScript logic in `src/utils/matchScore.js`
- **AI-Powered Explanation & Cover Letter Feedback** *(optional, needs an API key)* — see "AI Features Setup" below
- **Apply flow** — modal application form, generates an `APP-YYYY-NNN` application ID
- **My Applications** — status timeline (Applied → Under Review → Shortlisted → Interview → Accepted/Rejected)
- **Company Dashboard / Profile** — company details and stats
- **Post Internship / Manage Internships** — full CRUD for listings
- **Applicants** — review applicants, update status (updates the student's tracker instantly since both read from the same `localStorage` data)
- **Pricing / Checkout / Invoice / Billing** — Basic (free), Featured ($49), Premium ($99) plans, demo card/PayPal checkout with GST calculation, printable tax invoice, billing history
- **About / Contact** — team, mission & vision, contact form, embedded Sydney CBD map, social links
- **Footer** — on every page: ABN placeholder, disclaimer, quick links, social links

All data (users, internships, applications, invoices, messages) is seeded once into `localStorage`
on first run — see `src/utils/seed.js` and `src/data/demoData.js`.

---

## 10-Minute Demonstration Script

**0–1 min** — Introduce InternLink and the problem it solves (students struggle to find relevant internships; companies struggle to find suitable candidates).

**1–2 min** — Show the homepage: navbar, hero, stats, services overview, and scroll to the footer to point out the ABN and required disclaimer.

**2–3 min** — Click **Login as Demo Student** and show the Student Dashboard (profile completion, recommended internships, application summary).

**3–4 min** — Go to **Browse Internships**, search "cybersecurity", and apply the Category filter.

**4–5 min** — Open the **Cybersecurity Intern** listing and explain the **InternMatch Score** and its reasons.

**5–6 min** — Click **Apply Now**, submit the application form, show the generated Application ID, then go to **My Applications** to show the status timeline.

**6–7 min** — Log out, then **Login as Demo Company** and show the Company Dashboard (active listings, applicants, shortlisted candidates).

**7–8 min** — Go to **Post Internship**, publish a new listing, then open **Applicants** and shortlist a candidate (status updates instantly).

**8–9 min** — Go to **Pricing**, choose **Featured Listing**, complete the demo checkout (Demo Credit Card), and show the generated **Invoice** (Print/Download).

**9–10 min** — Show the **Contact Us** page (form, map, social links), summarise the InternLink concept, and credit the team.

---

## Troubleshooting Tips (VS Code)

- **"npm: command not found"** — Install Node.js (v18+) from [nodejs.org](https://nodejs.org), then restart VS Code.
- **Port 5173 already in use** — Stop other running dev servers, or Vite will automatically offer the next free port (e.g. 5174) — just use the URL printed in the terminal.
- **Blank page / styling missing** — Make sure `npm install` completed without errors, then stop (`Ctrl+C`) and re-run `npm run dev`.
- **Changes not saving between sessions** — This app uses your browser's `localStorage`. Clearing your browser's site data will reset all demo data (it will simply re-seed on next load).
- **Demo data looks wrong / want a fresh start** — Open your browser DevTools (F12) → Application → Local Storage → right-click your `localhost:5173` entry → Clear, then refresh the page.
- **"'vite' is not recognized"** — Delete the `node_modules` folder and `package-lock.json`, then run `npm install` again.

---

## Folder Structure

```
internlink/
  package.json
  index.html
  vite.config.js
  tailwind.config.js
  postcss.config.js
  .env.example
  src/
    main.jsx
    App.jsx
    context/
      AuthContext.jsx
    data/
      demoData.js
    utils/
      storage.js
      matchScore.js
      invoice.js
      seed.js
      aiService.js
    components/
      Navbar.jsx
      Footer.jsx
      Button.jsx
      Card.jsx
      InternshipCard.jsx
      DashboardLayout.jsx
      MatchScoreBadge.jsx
      InvoiceTemplate.jsx
      ApplyModal.jsx
      AIMatchInsight.jsx
    pages/
      Home.jsx, Login.jsx, Register.jsx, ForgotPassword.jsx,
      StudentDashboard.jsx, StudentProfile.jsx, BrowseInternships.jsx,
      InternshipDetails.jsx, MyApplications.jsx, SavedInternships.jsx,
      CompanyDashboard.jsx, CompanyProfile.jsx, PostInternship.jsx,
      ManageInternships.jsx, Applicants.jsx, Pricing.jsx, Checkout.jsx,
      Invoice.jsx, Billing.jsx, About.jsx, Contact.jsx, Companies.jsx
    styles/
      index.css
```

## AI Features Setup (Optional)

InternLink includes two optional AI-powered features, built on top of (not replacing) the
rule-based InternMatch engine:

- **AI-Powered Explanation** on the internship details page — turns the rule-based match
  reasons into a natural-language paragraph
- **Improve with AI** on the application form — gives short, actionable feedback on a
  student's cover letter draft

These call the Anthropic Claude API **directly from the browser** (no backend needed, matching
this project's "no real backend" scope). Without an API key, the site still works completely
normally — these two buttons simply show a small "AI not set up" note instead.

### To enable them:
1. Get a free trial API key at [console.anthropic.com](https://console.anthropic.com)
2. In the `internlink` folder, copy `.env.example` to a new file named `.env`
3. Open `.env` and paste your key:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-your-real-key-here
   ```
4. Restart the dev server (`Ctrl+C`, then `npm run dev` again) — Vite only reads `.env` on startup

### Important security note
Because this is a frontend-only class project with no backend server, your API key is visible
in the browser's network requests (DevTools → Network tab) while the app is running locally.
That's an acceptable trade-off for a local demo or class presentation, but it is **not** how a
real production app should be built — a real app would keep the key on a backend server and
never send it to the browser. `.env` is already excluded via `.gitignore` so your key won't be
committed to GitHub, and it will not be included if you publish via `npm run deploy` /
GitHub Pages unless you specifically add it to your hosting provider's environment variables.

## Publishing to GitHub Pages

This project is already configured for GitHub Pages (see `vite.config.js` and the
`deploy` script in `package.json`). Follow these steps exactly:

### 1. Create a GitHub repository
- Go to [github.com](https://github.com) → **New repository**
- Name it exactly `internlink` (matches the `base: '/internlink/'` path already set in `vite.config.js`)
- Leave it empty (no README/license) → **Create repository**

### 2. Push your project to GitHub
In the VS Code terminal, inside the `internlink` folder:
```bash
git init
git add .
git commit -m "Initial commit - InternLink"
git branch -M main
git remote add origin https://github.com/<your-username>/internlink.git
git push -u origin main
```

### 3. Install the deploy tool and publish
```bash
npm install
npm run deploy
```
This builds the site and pushes it to a `gh-pages` branch automatically.

### 4. Turn on GitHub Pages
- On GitHub, go to your repo → **Settings** → **Pages**
- Under **Source**, select branch `gh-pages`, folder `/ (root)` → **Save**
- After a minute, your live site will be at:
  ```
  https://<your-username>.github.io/internlink/
  ```

### If you used a different repository name
Edit `vite.config.js` and change:
```js
base: '/internlink/',
```
to match your repo name exactly (e.g. `base: '/my-repo-name/'`), then run `npm run deploy` again.

### Notes on this deployment
- The app uses `HashRouter` (URLs look like `.../internlink/#/login`) instead of `BrowserRouter`, because GitHub Pages has no server to redirect unknown paths back to `index.html`. This is already set up for you — no action needed.
- Because all data lives in each visitor's own browser `localStorage` (see the Data & Architecture note below), every visitor sees their own separate copy of the demo data — this is expected behaviour for a localStorage-only app, not a bug.

## Disclaimer

This website is for a class assignment and not for commercial purposes.
ABN: 00 000 000 000 (Temporary Demonstration ABN)

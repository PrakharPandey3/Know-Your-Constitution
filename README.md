# ⚖️ Know Your Constitution

> **Indian laws, rights & legal procedures — explained in plain language for every citizen.**
> 
🔗 **Live Demo:** [know-your-constitution.netlify.app](https://know-your-constitution.netlify.app)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-green)
---
## 📖 About
**Know Your Constitution** is a citizen-first web app that demystifies Indian law. Most people don’t know what to do when stopped by the police, scammed online, or asked to sign a rental agreement. This app turns dense legal text — IPC sections, BNS provisions, consumer rights, cyber laws — into **simple words, real-life examples, and clear next steps**.
Built so an ordinary person can open it on their phone and instantly understand:
- *“What law applies to my situation?”*
- *“What are my rights right now?”*
- *“What should I do next?”*
---
## ✨ Features
| Feature | Description |
|---|---|
| 🔍 **Law Search** | Search IPC / BNS sections and rights in plain English. Each law shows a simple explanation, real-life example, do’s & don’ts, and punishment. |
| 🧭 **Situations Guide** | Step-by-step guidance for real scenarios — police stop, arrest, domestic violence, workplace harassment, landlord disputes. |
| 📝 **FIR Guide** | Walks you through filing an FIR — what to say, what to carry, and what to do if police refuse. |
| 🚨 **Scam Detector** | Paste a suspicious SMS, email, or call script — get an instant risk assessment and the exact laws that protect you. |
| 📑 **Legal Templates** | Ready-to-use templates: RTI applications, complaint letters, legal notices, consumer forum complaints. |
| 🧠 **Explain My Case** | Describe your situation in your own words and get the relevant sections, rights, and next steps. |
| 🎯 **Quiz** | Test your legal awareness with bite-sized questions. |
| 📰 **Feed** | Curated updates on rights, landmark judgments, and law changes. |
| 🔖 **Bookmarks & Dashboard** | Sign in to save laws, track searches, and build your personal legal handbook. |
| 📞 **Helpline Directory** | One-tap access to emergency, cyber-crime, women, and child helplines. |
---
## 🛠️ Tech Stack
- **Frontend:** React 18 + Vite 5 + JavaScript (JSX)
- **Styling:** Tailwind CSS v3 + shadcn/ui components
- **Routing:** React Router v6
- **Auth & Backend:** Firebase Authentication + Cloud Firestore
- **State / Data:** TanStack Query
- **Icons:** Lucide React
- **Notifications:** Sonner + shadcn toast
---
## 🚀 Getting Started
### Prerequisites
- Node.js **18+**
- npm / bun / pnpm
### Installation
```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/know-your-constitution.git
cd know-your-constitution
# 2. Install dependencies
npm install
# 3. Start the dev server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.
### Available Scripts
| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run test` | Run Vitest tests |
| `npm run lint` | Run ESLint |
---
## 🔑 Firebase Setup
This project uses Firebase for authentication (email/password) and Firestore (bookmarks + search history).
The web config in `src/services/firebase.js` is **publishable** and safe to commit. To use your own Firebase project:
1. Create a project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Email/Password**.
3. Create a **Cloud Firestore** database.
4. Copy your web config into `src/services/firebase.js`.
5. Add the following Firestore rules to protect user data:
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```
---
## 📁 Project Structure
```
src/
├── components/      # Reusable UI (Navbar, Footer, LawCard, shadcn/ui)
├── context/         # AuthContext (Firebase auth state)
├── data/            # Static datasets — laws, situations, templates, quiz, feed
├── hooks/           # Custom React hooks
├── lib/             # Utilities & legal logic
├── pages/           # Route pages (Home, LawSearch, ScamDetector, …)
├── services/        # Firebase + Firestore wrappers
└── main.jsx         # App entry
```
---
## 🌐 Deployment
The live demo is hosted on **Netlify**: [know-your-constitution.netlify.app](https://know-your-constitution.netlify.app)
To deploy your own copy:
```bash
npm run build
# then drag the `dist/` folder to Netlify, or connect the repo for CI deploys
```
Build settings for Netlify:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA redirect:** add `/*  /index.html  200` in `public/_redirects`
---
## ⚠️ Disclaimer
This app is an **educational tool**, not legal advice. Laws change and every situation is different. For serious legal matters, consult a qualified lawyer or contact the appropriate authority.
---
```bash
# Fork → create a branch → commit → push → open PR
git checkout -b feat/add-bns-section-103
```
Ideas to contribute:
- More IPC / BNS sections
- Hindi & regional language translations
- Additional real-life situations
- Improved scam-detection patterns
- Accessibility improvements
---
<p align="center">
  <strong>Know your rights. Know your law. Know your Constitution. 🇮🇳</strong><br/>
  <a href="https://know-your-constitution.netlify.app">🔗 Try the live app →</a>
</p>

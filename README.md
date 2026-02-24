# 🐛 Debug Master — Hackathon Platform

A web-based mini-hackathon platform for a **3-hour Python & Java Debugging Challenge**. Built with **Next.js 15**, **Firebase**, and **Tailwind CSS**.

Students register, log in, and complete 3 timed rounds (Aptitude → Debugging → Logic Debugging). Admins manage questions, view participants, and review submissions.

---

## 📑 Table of Contents

- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [How the App Works (Flow)](#-how-the-app-works-flow)
- [File-by-File Explanation](#-file-by-file-explanation)
  - [Root Config Files](#1-root-config-files)
  - [Firebase Layer](#2-firebase-layer-srcfirebase)
  - [Pages (App Router)](#3-pages-srcapp)
  - [Components](#4-components-srccomponents)
  - [Utilities & Data](#5-utilities--data-srclib)
  - [UI Components](#6-ui-components-srccomponentsui)
- [Key Concepts Explained](#-key-concepts-explained)
- [Getting Started](#-getting-started)

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | React framework — handles routing, server rendering, pages |
| **Firebase Auth** | User registration & login (email/password) |
| **Cloud Firestore** | NoSQL database storing participants, submissions, questions |
| **Tailwind CSS** | Utility-first CSS styling |
| **shadcn/ui** | Pre-built UI components (Button, Card, Table, Sidebar, etc.) |
| **React Hook Form + Zod** | Form handling + input validation |
| **Lucide React** | Icon library |
| **TypeScript** | Type safety across the entire codebase |

---

## 📁 Project Structure

```
myproject/
├── src/
│   ├── app/                    ← PAGES (Next.js App Router)
│   │   ├── layout.tsx          ← Root layout (wraps EVERYTHING)
│   │   ├── page.tsx            ← Landing/home page
│   │   ├── globals.css         ← Theme colors & Tailwind setup
│   │   ├── login/page.tsx      ← Login page
│   │   ├── register/page.tsx   ← Registration page
│   │   ├── leaderboard/page.tsx← Public leaderboard
│   │   ├── dashboard/          ← PARTICIPANT AREA (protected)
│   │   │   ├── layout.tsx      ← Dashboard shell (sidebar, auth guard)
│   │   │   ├── page.tsx        ← Dashboard home (rounds overview, timer)
│   │   │   ├── round/[id]/page.tsx ← Individual round page (1, 2, or 3)
│   │   │   └── results/page.tsx    ← Participant's score & rank
│   │   └── admin/              ← ADMIN AREA (protected)
│   │       ├── layout.tsx      ← Admin shell (sidebar, auth guard)
│   │       ├── page.tsx        ← Admin dashboard (stats, quick actions)
│   │       ├── participants/page.tsx ← View all participants
│   │       ├── questions/page.tsx   ← Manage/upload questions
│   │       └── submissions/page.tsx ← Review submissions & scores
│   │
│   ├── firebase/               ← FIREBASE LOGIC (auth, database, errors)
│   │   ├── config.ts           ← Firebase project credentials
│   │   ├── index.ts            ← Initialize Firebase + re-export everything
│   │   ├── provider.tsx        ← React Context for Firebase services
│   │   ├── client-provider.tsx ← Wrapper that initializes & provides Firebase
│   │   ├── errors.ts           ← Custom error classes for Firestore
│   │   ├── error-emitter.ts    ← Pub/sub event system for errors
│   │   ├── non-blocking-updates.tsx ← Fire-and-forget Firestore writes
│   │   ├── non-blocking-login.tsx   ← Fire-and-forget auth calls
│   │   └── firestore/
│   │       ├── use-doc.tsx     ← Hook: subscribe to a single document
│   │       └── use-collection.tsx ← Hook: subscribe to a collection/query
│   │
│   ├── components/
│   │   ├── FirebaseErrorListener.tsx ← Global error catcher for Firebase
│   │   ├── layout/
│   │   │   ├── header.tsx      ← Top navigation bar
│   │   │   └── footer.tsx      ← Page footer
│   │   ├── dashboard/
│   │   │   ├── aptitude-round.tsx    ← Round 1: MCQ quiz component
│   │   │   ├── debugging-round.tsx   ← Round 2 & 3: Code editor component
│   │   │   └── countdown-timer.tsx   ← 3-hour countdown display
│   │   └── ui/                 ← shadcn/ui components (Button, Card, etc.)
│   │
│   ├── hooks/
│   │   ├── use-toast.ts        ← Toast notification hook
│   │   └── use-mobile.tsx      ← Mobile screen detection hook
│   │
│   └── lib/
│       ├── utils.ts            ← cn() helper for merging CSS classes
│       ├── mock-data.ts        ← Fake questions, participants, results
│       ├── placeholder-images.ts   ← Image loader
│       └── placeholder-images.json ← Image URLs and metadata
│
├── firestore.rules             ← Firestore security rules
├── apphosting.yaml             ← Firebase App Hosting config
├── tailwind.config.ts          ← Tailwind CSS configuration
├── next.config.ts              ← Next.js configuration
├── tsconfig.json               ← TypeScript configuration
└── package.json                ← Dependencies and scripts
```

---

## 🔄 How the App Works (Flow)

### The Big Picture

```
User visits site → Home Page → Register → Login → Dashboard → Round 1/2/3 → Results
                                                          ↓
                                               Admin Panel (separate area)
```

### Step-by-step Flow

#### 1. App Starts (`layout.tsx`)
```
Browser loads the app
  → layout.tsx wraps everything in <FirebaseClientProvider>
  → Firebase is initialized (Auth + Firestore)
  → Auth state listener starts watching for login/logout
  → Header + Footer are rendered around every page
```

#### 2. Home Page (`page.tsx`)
- A **landing page** with hero section, round descriptions, and CTA buttons
- Links to `/register` and `/login`

#### 3. Registration (`register/page.tsx`)
```
User fills form (name, email, password, college, department, phone)
  → Zod validates all fields
  → Firebase Auth creates user account (createUserWithEmailAndPassword)
  → User profile saved to Firestore collection: /participants/{uid}
  → Redirect to /dashboard
```

#### 4. Login (`login/page.tsx`)
```
User enters email + password
  → Firebase Auth verifies credentials (signInWithEmailAndPassword)
  → Auth state changes → useUser() hook detects the logged-in user
  → Redirect to /dashboard
```

#### 5. Dashboard (`dashboard/layout.tsx` + `dashboard/page.tsx`)
```
Dashboard layout:
  → Auth guard: if not logged in → redirect to /login
  → Fetches participant data from Firestore using useDoc()
  → Renders sidebar (navigation) + header (progress bar + fullscreen toggle)
  → Disables right-click (anti-cheat)

Dashboard home:
  → Shows 3-hour countdown timer
  → Shows 3 round cards (completed / active / locked)
  → "Start Round" buttons link to /dashboard/round/1, /2, /3
```

#### 6. Rounds (`dashboard/round/[id]/page.tsx`)
```
[id] = 1 → Renders <AptitudeRound />    (25 MCQs)
[id] = 2 → Renders <DebuggingRound />   (Python + Java code editor)
[id] = 3 → Renders <DebuggingRound />   (Logic debugging)
```

**Round 1 (Aptitude):**
- Shows questions one at a time with radio button options
- Progress bar updates as you navigate
- Previous/Next buttons, "Finish Round" on last question

**Round 2 & 3 (Debugging):**
- Two tabs: Python and Java
- Code is shown in a `<Textarea>` (editable)
- Copy/paste is **disabled** (anti-cheat)
- Tab switching triggers a **warning toast** (anti-cheat)
- "Run Code" and "Submit Code" buttons

#### 7. Results (`dashboard/results/page.tsx`)
- Shows rank, total marks, and round-wise breakdown in a table

#### 8. Leaderboard (`leaderboard/page.tsx`)
- Public page showing ranked participant list with avatars, college, and marks

#### 9. Admin Panel (`admin/`)
- **Same auth guard pattern** as dashboard
- **Admin Dashboard**: Stats cards (total participants, submissions, average score)
- **Participants**: Searchable table of all registered users
- **Questions**: View questions, upload new ones (JSON/CSV)
- **Submissions**: Ranked submissions table with "View Answers" option

---

## 📄 File-by-File Explanation

### 1. Root Config Files

| File | What it does |
|---|---|
| `package.json` | Lists all npm dependencies, defines `dev`/`build`/`start` scripts |
| `tsconfig.json` | TypeScript config — enables `@/` path alias pointing to `src/` |
| `tailwind.config.ts` | Tailwind CSS setup — custom fonts (`Space Grotesk`, `Inter`) |
| `next.config.ts` | Next.js settings (image domains, etc.) |
| `globals.css` | CSS variables for the color theme (primary = blue, accent = lavender) |
| `firestore.rules` | Security rules for Firestore — who can read/write what data |
| `apphosting.yaml` | Config for deploying to Firebase App Hosting |
| `components.json` | Config for shadcn/ui CLI (component generator) |

### 2. Firebase Layer (`src/firebase/`)

This is the most complex part. Here's how the pieces connect:

```
config.ts           → Raw Firebase credentials (API keys)
       ↓
index.ts            → initializeFirebase() creates the app, auth, firestore instances
       ↓
client-provider.tsx → Calls initializeFirebase() once, passes to FirebaseProvider
       ↓
provider.tsx        → React Context that holds firebase services + user auth state
       ↓               Uses onAuthStateChanged() to track login/logout
    Exports hooks:
    ├── useAuth()      → Returns the Auth instance
    ├── useFirestore() → Returns the Firestore instance
    ├── useUser()      → Returns { user, isUserLoading, userError }
    └── useFirebase()  → Returns everything combined
```

**`provider.tsx`** — The heart of Firebase integration:
- Creates a React Context (`FirebaseContext`)
- Listens to `onAuthStateChanged` — this is how the app knows if someone is logged in
- Every component in the app can call `useUser()` to get the current user
- `useMemoFirebase()` — helper to safely memoize Firestore references

**`firestore/use-doc.tsx`** — Real-time document listener:
- Uses Firestore's `onSnapshot()` to subscribe to a single document
- Auto-updates the UI whenever the document changes in the database
- Returns `{ data, isLoading, error }`

**`firestore/use-collection.tsx`** — Real-time collection listener:
- Same as `use-doc` but for entire collections or queries
- Returns an array of documents with their IDs

**`non-blocking-updates.tsx`** — Fire-and-forget database writes:
- `setDocumentNonBlocking()` — writes a document without awaiting the result
- `addDocumentNonBlocking()` — adds to a collection without blocking
- `updateDocumentNonBlocking()` — updates a doc without blocking
- `deleteDocumentNonBlocking()` — deletes a doc without blocking
- All errors are caught and emitted via the error emitter

**`error-emitter.ts`** — A simple pub/sub event system:
- Components can `emit('permission-error', error)` when Firestore operations fail
- `FirebaseErrorListener` subscribes to these events and throws them
- This creates a **centralized error handling** pattern

**`errors.ts`** — Custom `FirestorePermissionError` class:
- Builds a detailed error message when Firestore security rules block an operation
- Includes the operation type, path, and current user's auth state

### 3. Pages (`src/app/`)

Next.js **App Router** uses the filesystem for routing:

| File Path | URL | What it renders |
|---|---|---|
| `app/page.tsx` | `/` | Landing page with hero, round cards, CTA |
| `app/login/page.tsx` | `/login` | Email/password login form |
| `app/register/page.tsx` | `/register` | 6-field registration form |
| `app/leaderboard/page.tsx` | `/leaderboard` | Ranked participants table |
| `app/dashboard/page.tsx` | `/dashboard` | Timer + round cards + submit button |
| `app/dashboard/round/[id]/page.tsx` | `/dashboard/round/1` | Round 1, 2, or 3 |
| `app/dashboard/results/page.tsx` | `/dashboard/results` | Score breakdown |
| `app/admin/page.tsx` | `/admin` | Admin stats + quick actions |
| `app/admin/participants/page.tsx` | `/admin/participants` | All participants table |
| `app/admin/questions/page.tsx` | `/admin/questions` | Question management |
| `app/admin/submissions/page.tsx` | `/admin/submissions` | Submission review |

**Layout files** (`layout.tsx`) wrap child pages:
- `app/layout.tsx` → Root: Firebase provider + Header/Footer
- `app/dashboard/layout.tsx` → Sidebar + auth guard + progress bar
- `app/admin/layout.tsx` → Admin sidebar + auth guard

### 4. Components (`src/components/`)

**`layout/header.tsx`** — Top navigation bar:
- Shows links: Home, Login, Register, Leaderboard, Dashboard, Admin
- Highlights the current page using `usePathname()`
- Mobile hamburger menu using `<Sheet>` (slide-out panel)

**`layout/footer.tsx`** — Simple footer with branding and links.

**`dashboard/countdown-timer.tsx`** — 3-hour countdown:
- Takes `duration` in seconds (3 × 60 × 60 = 10800)
- Uses `setInterval` to tick every second
- Displays HH:MM:SS in styled boxes

**`dashboard/aptitude-round.tsx`** — Round 1 quiz:
- Loads 25 MCQs from `mock-data.ts`
- Tracks `currentQuestionIndex` and `answers` (a map of questionId → selected option)
- Previous/Next navigation, progress bar
- Shows completion alert when done

**`dashboard/debugging-round.tsx`** — Round 2 & 3 code editor:
- Receives `roundId` (2 or 3) as prop
- Loads Python and Java code snippets from `mock-data.ts`
- Uses `<Tabs>` to switch between Python/Java
- **Anti-cheat measures:**
  - `copy`/`paste` events are blocked via `preventDefault()`
  - `visibilitychange` event fires a warning toast when user switches tabs
- Code is editable in a `<Textarea>`

**`FirebaseErrorListener.tsx`** — Invisible component:
- Subscribes to the error emitter
- When a Firestore permission error occurs, it throws the error
- This triggers Next.js's error boundary

### 5. Utilities & Data (`src/lib/`)

**`utils.ts`** — Single helper function:
```ts
cn(...classes) → merges Tailwind classes intelligently
// Example: cn("px-4 py-2", conditional && "bg-blue-500") → "px-4 py-2 bg-blue-500"
```

**`mock-data.ts`** — All fake data for the app:
- `aptitudeQuestions` — 25 MCQs (Python, Java, algorithms)
- `debuggingProblems` — Code snippets with bugs for rounds 2 & 3
- `participants` — 5 fake participants with ranks/marks
- `userResults` — Sample result data (rank, round-wise marks)

**`placeholder-images.ts`** — Loads image URLs from `placeholder-images.json`:
- Hero image for homepage
- Python/Java logos for debugging round tabs
- Avatar images for leaderboard

### 6. UI Components (`src/components/ui/`)

These are **shadcn/ui** components — pre-built, customizable React components:

| Component | Where it's used |
|---|---|
| `button.tsx` | Everywhere — CTAs, navigation, form submits |
| `card.tsx` | Dashboard cards, round cards, stats cards |
| `table.tsx` | Leaderboard, results, admin tables |
| `form.tsx` + `input.tsx` + `label.tsx` | Login & registration forms |
| `tabs.tsx` + `textarea.tsx` | Debugging round (Python/Java tabs + code editor) |
| `sidebar.tsx` | Dashboard & admin navigation sidebars |
| `dropdown-menu.tsx` | User menu in sidebar footer |
| `avatar.tsx` + `badge.tsx` | Leaderboard, participant lists |
| `progress.tsx` | Dashboard header bar, aptitude round |
| `radio-group.tsx` | MCQ answer selection in aptitude round |
| `alert.tsx` | Round completion message |
| `sheet.tsx` | Mobile navigation menu |
| `toast.tsx` + `toaster.tsx` | Success/error notification popups |
| `separator.tsx` | Visual dividers (used by sidebar) |
| `skeleton.tsx` + `tooltip.tsx` | Loading states & hover tips (used by sidebar) |

---

## 💡 Key Concepts Explained

### What is `"use client"`?
Next.js 15 renders components on the **server** by default. Adding `"use client"` at the top makes it a **client component** — it runs in the browser. You need this when using:
- `useState`, `useEffect` (React hooks)
- Browser APIs (`document`, `window`)
- Event handlers (`onClick`, `onChange`)

### What is React Context? (Firebase Provider)
Context lets you **share data** across the entire component tree without passing props through every level. The Firebase provider:
1. Creates a Context with Firebase services + user auth state
2. Wraps the entire app in `<FirebaseContext.Provider value={...}>`
3. Any child component calls `useAuth()`, `useUser()`, etc. to access the data

### What is `onAuthStateChanged`?
A Firebase listener that fires whenever the user's login state changes:
- User logs in → callback receives the `User` object
- User logs out → callback receives `null`
- On page refresh → re-checks if there's a stored session

### What is `onSnapshot`?
A Firestore real-time listener. Instead of fetching data once, it keeps a **live connection**:
- When data changes in the database → your UI updates automatically
- Used in `useDoc()` and `useCollection()` hooks

### What is Zod?
A TypeScript validation library. In the register/login forms:
```ts
const formSchema = z.object({
  email: z.string().email(),           // Must be a valid email
  password: z.string().min(8),         // At least 8 characters
  name: z.string().min(2),             // At least 2 characters
})
```
The `zodResolver` connects Zod to React Hook Form so validation errors show automatically.

### What are `[id]` folders?
In Next.js App Router, `[id]` creates a **dynamic route**:
- `app/dashboard/round/[id]/page.tsx` handles URLs like `/dashboard/round/1`, `/dashboard/round/2`, `/dashboard/round/3`
- The `id` value is available via `params.id`

### What is the `cn()` utility?
A helper that merges Tailwind CSS classes:
```ts
cn("px-4 bg-red-500", isActive && "bg-blue-500")
// If isActive=true → "px-4 bg-blue-500" (blue wins over red)
```
It uses `clsx` (handles conditional classes) + `tailwind-merge` (resolves conflicts).

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Firebase project (with Auth and Firestore enabled)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

The app starts at **http://localhost:9002**

### Available Scripts

| Script | Command | What it does |
|---|---|---|
| `npm run dev` | `next dev --turbopack -p 9002` | Start dev server with Turbopack on port 9002 |
| `npm run build` | `next build` | Create production build |
| `npm run start` | `next start` | Run production server |
| `npm run lint` | `next lint` | Check code for lint errors |
| `npm run typecheck` | `tsc --noEmit` | Check TypeScript types without building |

### Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project (or use the existing one in `config.ts`)
3. Enable **Authentication** → Email/Password provider
4. Enable **Cloud Firestore** database
5. Deploy Firestore security rules from `firestore.rules`

---

## 📌 Current Limitations

- **Mock Data**: The app currently uses hardcoded fake data in `src/lib/mock-data.ts`. In a production version, this would come from Firestore.
- **Admin Role**: There's no admin role check implemented yet — the comment in `admin/layout.tsx` says "In a real app, you'd also check for admin role here."
- **Code Execution**: The "Run Code" button in debugging rounds is a UI placeholder — it doesn't actually execute code.
- **Round Locking**: Round statuses (locked/active/completed) are hardcoded in `dashboard/page.tsx`, not driven by Firestore.

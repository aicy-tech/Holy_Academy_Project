# NoorHub Academy — Premium Online Quran & Islamic Platform

A premium, conversion-focused, and fully responsive website for an online Quran Academy named **"NoorHub Academy"**, serving students across the USA, UK, Asia, and Europe. Built with Next.js 15, MongoDB, Nodemailer, and GSAP.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database:** MongoDB via Mongoose (Singleton Pattern)
- **Styling:** Tailwind CSS (Poppins Google Font loading)
- **Animations:** GSAP (Scroll Reveals & entrance triggers)
- **Email Gateway:** Nodemailer (Encrypted secure alerts)

---

## Design System

- **Primary Colors:** Pristine White background, Charcoal `#1c1c1c` body text, with premium brand Orange `#f97316` and `#ea6c00` warm focal accents.
- **Typography:** Google Poppins loaded globally.

---

## Setup & Running Locally

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### 1. Installation

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file at the root of the project modeled after `.env.example`:

```bash
cp .env.example .env.local
```

Fill in your secure credentials:

- `MONGODB_URI`: Your MongoDB database connection string
- `SMTP_USER` & `SMTP_PASS`: Your SMTP transporter account
- `ACADEMY_EMAIL`: Receiver email address for new admission inquiries

### 3. Running Locally

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview.

---

## Code Quality & Architecture

- **Singleton Pattern:** Handles MongoDB connections seamlessly without opening multiple concurrent pool resources.
- **Input Sanitization:** Cleans `<` and `>` structures server-side before persisting or sending email alerts to prevent XSS.
- **Isomorphic GSAP:** Dynamic rendering prevents hydration mismatches.

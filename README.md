# BAMBI2027 — Traditional Wedding Invitation Experience

**Bamidele Opeyemi Adedeji & Abiola Unekwuojo Ajayi**  
**Saturday, 13 March 2027 • 10:00 AM prompt**  
**Ajayi Compound, Owode Yewa, Ogun State, Nigeria**

---

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS + Custom CSS 3D paper transforms
- **Animation:** GSAP, GSAP ScrollTrigger, Lenis smooth scrolling
- **3D Scene:** Three.js, React Three Fiber (`CalabashScene`)
- **Backend & Auth:** Supabase (PostgreSQL, Row Level Security, Supabase Auth)
- **Deployment:** Vercel

---

## 1. Local Development Setup

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your Google Forms links (and optional Supabase credentials if using `/admin`):

```env
NEXT_PUBLIC_RSVP_GOOGLE_FORM_URL=https://docs.google.com/forms/d/e/YOUR_RSVP_FORM_ID/viewform
NEXT_PUBLIC_WISHES_GOOGLE_FORM_URL=https://docs.google.com/forms/d/e/YOUR_WISHES_FORM_ID/viewform
NEXT_PUBLIC_VENUE_MAPS_URL=https://www.google.com/maps/search/?api=1&query=Ajayi+Compound+Owode+Yewa+Ogun+State+Nigeria
```

Start the development server:

```bash
npm run dev
```

---

## 2. Supabase Database & Admin Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run the full script in:
   - `supabase/migrations/001_initial_schema.sql`
3. This creates:
   - `public.rsvps` with Row Level Security (public guests can only `INSERT`; they cannot read other guests' phone numbers or personal details).
   - `public.guest_wishes` with Row Level Security (public guests can `INSERT` with `is_approved = false` and read only approved wishes).
4. **Create Couple Admin Account:**
   - Go to **Authentication → Users → Add User** in your Supabase dashboard.
   - Create an email & password for Bamidele & Abiola.
   - Sign in at `/admin/login` to access the private dashboard at `/admin`.

---

## 3. Adding Photographs & Audio

### Couple Photographs
Place new or updated photographs inside `public/images/couple/` and update the `COUPLE_PHOTOS` array in `src/lib/constants/wedding.ts`.

### Wedding Soundtrack (Optional)
Place your audio file at:
`public/audio/wedding-theme.mp3`

The floating soundtrack player will automatically appear and will **never** autoplay without explicit user interaction.

### Venue Google Maps Pin
Update `NEXT_PUBLIC_VENUE_MAPS_URL` in `.env.local` or Vercel Environment Variables with the exact Google Maps pin URL when ready.

---

## 4. Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add the environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy.

# Skin Clinic Appointment System

A dermatology clinic website with an appointment request form and a
secure admin dashboard for managing appointments.

## Features
- Public website: Home, About, Treatments, Contact
- Appointment request form (patients send a request, no slot picking)
- Admin dashboard: manage requests, assign date and time, send
  confirmations via WhatsApp, SMS or email
- Doctor availability and leave management
- Treatments management (changes appear on the website)
- Responsive design

## Tech Stack
React, TypeScript, Vite, Tailwind CSS, Supabase (PostgreSQL, Auth)

## Run Locally
1. `npm install`
2. Create a `.env.local` file with:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. `npm run dev`

> Demo project. All data shown is fictional.

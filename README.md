# Ekbag

A blood donation app for Bangladesh. People who need blood post a request, and donors nearby answer it. "Ek bag" (এক ব্যাগ) means one bag, the words people use to ask for blood.

- **Live site:** https://ekbag-client.vercel.app
- **Server code:** https://github.com/ifahimhasan/ekbag-server

## Try it

The login page has one button each for a sample donor, volunteer and admin, so every role can be opened with one click. Payments run in Stripe test mode, so no real money moves.

## Features

**For everyone**
- Search donors by blood group, district and upazila, and save the result as a PDF
- See open donation requests, filtered by the blood group you can give and by district
- Interactive blood match diagram and a quick "can I donate?" check
- AI assistant that answers questions about giving blood

**For donors**
- Register with a live donor card, photo, blood group and area
- Post, edit, delete and follow donation requests
- Accept a request. The patient's side then sees the donor's name and email
- Give funds by card with Stripe
- Edit the profile

**For volunteers and admins**
- Totals and a daily, weekly and monthly chart
- Volunteers see all requests and update their status
- Admins manage every request, block users and change roles

**Good to know**
- Private pages stay open after a reload, and login brings people back to the page they wanted
- Works on phones, tablets and computers, with a keyboard, and with reduced motion
- Secret keys never reach the browser

## Built with

Next.js (App Router), TypeScript and Tailwind CSS, with shadcn style components.

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | The website |
| `better-auth` | Login and registration |
| `@tanstack/react-query` | Loads and refreshes data |
| `react-hook-form`, `@hookform/resolvers`, `zod` | Forms and their checks |
| `radix-ui`, `class-variance-authority`, `clsx`, `tailwind-merge` | Components (shadcn style) |
| `framer-motion` | Animation |
| `@stripe/react-stripe-js`, `@stripe/stripe-js` | Card payments |
| `jspdf` | PDF of a donor search |
| `lucide-react` | Icons |
| `sonner` | Short messages |

## Run it on your computer

You need Node.js 22 and [the server](https://github.com/ifahimhasan/ekbag-server) running on port 5000.

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the website |
| `npm run build` and `npm start` | Builds it and runs the finished version |
| `npm run lint` | Looks for mistakes |
| `npm run typecheck` | Checks the types |

## Folders

```
src/
  app/          pages. (site) has the public pages, dashboard the private ones
  components/   parts of the pages, one folder per subject
  lib/          API calls, login, blood matching, dates and places
  proxy.ts      sends visitors to the login page before a private page
```

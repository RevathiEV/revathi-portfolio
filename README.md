# Revathi's Portfolio

This portfolio is built with Next.js, React, TypeScript, Tailwind CSS, Motion, and EmailJS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. To create a production build, run `npm run build`, then `npm start`.

## Contact form

The contact form reads `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`. Copy `.env.example` to `.env.local` and set the values from your EmailJS account. The form falls back to opening a prefilled Gmail message if EmailJS is unavailable.

## Deploy

The project is ready to deploy on Vercel. Import the repository and add the three EmailJS environment variables in the project settings.

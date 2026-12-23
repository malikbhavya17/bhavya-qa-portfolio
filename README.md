# Bhavya Malik — QA Automation Engineer Portfolio

A responsive, dark-themed portfolio built with Next.js App Router and React. Includes project filters, interactive case-study modals, responsive navigation and contact links.

## Before publishing — personalize these details

Open `app/page.jsx` and update the `profile` object near the top:

- `email`: replace `YOUR_EMAIL@example.com` with your professional email.
- `linkedin`: replace the placeholder with your LinkedIn profile URL.
- `github`: replace the placeholder with your GitHub profile URL.

Also review the experience period and all portfolio statements for accuracy. The case studies are generalized examples, not claims about publicly released client projects. Add a resume PDF under `public/` and a download link if you want to make your CV available publicly.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check a production build:

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in to Vercel with GitHub.
3. Select **Add New → Project**, import the repository and deploy using the detected Next.js settings.
4. Vercel will provide a free `*.vercel.app` address. Choose a project slug such as `bhavya-qa-portfolio` if it is available.

No environment variables are required for this starter.

# Prescripto Frontend

The patient-facing Prescripto web app. Patients can browse doctors, manage their profile, book appointments, and make payments.

## Requirements

- Node.js and npm
- The Prescripto backend running locally or at a reachable URL

## Setup

From this directory, install dependencies:

```bash
npm install
```

Create a `.env` file in this directory:

```dotenv
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
VITE_ADMIN_URL=http://localhost:5174
```

`VITE_ADMIN_URL` is optional and defaults to `http://localhost:5174`. The Razorpay key ID is a client-side key; never put payment secrets in a `VITE_` variable.

## Commands

```bash
npm run dev      # Start the Vite development server at http://localhost:5173
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

The app reads its backend URL from `VITE_BACKEND_URL`. Ensure that URL points to a running API; see [the backend README](../backend/README.md).

## Project layout

- `src/pages/` — routes for the home page, doctor listings, appointments, profile, and account flows
- `src/components/` — shared page sections and navigation
- `src/context/` — shared app state and backend requests
- `src/assets/` — images and icons
- `public/` — static public assets

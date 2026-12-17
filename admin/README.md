# Prescripto Admin Portal

The staff-facing dashboard for managing doctors and appointments. It also provides a doctor portal for viewing appointments, updating availability, and managing a profile.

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
VITE_FRONTEND_URL=http://localhost:5173
VITE_CURRENCY=₹
```

`VITE_FRONTEND_URL` is optional and defaults to `http://localhost:5173`. `VITE_CURRENCY` controls the currency symbol displayed in the dashboard. Do not put backend secrets in this file or in any `VITE_` variable; Vite exposes these values to the browser.

## Commands

```bash
npm run dev      # Start the Vite development server at http://localhost:5174
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build
npm run lint     # Run ESLint
```

The portal uses `VITE_BACKEND_URL` to contact the API. Configure and start the API as described in [the backend README](../backend/README.md).

## Project layout

- `src/pages/Admin/` — administrator dashboard, doctor management, and appointments
- `src/pages/Doctor/` — doctor dashboard, appointments, and profile
- `src/components/` — shared navigation and sidebar
- `src/context/` — admin, doctor, and shared app state
- `src/assets/` — icons and images

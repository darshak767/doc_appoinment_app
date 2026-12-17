# Prescripto

Prescripto is a doctor appointment booking application with a patient-facing website, an admin and doctor portal, and a REST API.

## Project structure

- [`backend/`](backend/README.md) — Express API, MongoDB data, authentication, image uploads, and payment integrations
- [`frontend/`](frontend/README.md) — patient website built with React and Vite
- [`admin/`](admin/README.md) — administrator and doctor dashboards built with React and Vite

Each folder has its own README with setup details and environment variables.

## Requirements

- Node.js and npm
- MongoDB connection
- Cloudinary credentials for image uploads
- Payment provider credentials for payment features

## Run locally

Install dependencies and configure a `.env` file in each app folder as described in its README. Start each application from its own directory in a separate terminal.

Start the backend:

```bash
cd backend
npm install
npm run server
```

Start the patient website:

```bash
cd frontend
npm install
npm run dev
```

Start the admin and doctor portal:

```bash
cd admin
npm install
npm run dev
```

By default, the backend runs at `http://localhost:4000`, the patient website at `http://localhost:5173`, and the admin portal at `http://localhost:5174`. Configure the frontend apps' `VITE_BACKEND_URL` to point to the backend.

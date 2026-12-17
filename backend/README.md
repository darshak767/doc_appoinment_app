# Prescripto Backend

The Prescripto HTTP API, built with Express and MongoDB/Mongoose. It handles patient, doctor, and administrator accounts; appointment management; image uploads; and payment integration.

## Requirements

- Node.js and npm
- A MongoDB database
- Cloudinary credentials for image uploads
- Payment provider credentials for the payment methods you intend to use

## Setup

From this directory, install dependencies:

```bash
npm install
```

Create a `.env` file in this directory with the values for your environment:

```dotenv
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net
JWT_SECRET=replace_with_a_long_random_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_strong_password
CURRENCY=INR

CLOUDINARY_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_SECRET_KEY=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
STRIPE_SECRET_KEY=
```

The backend appends `/prescripto` to `MONGODB_URI`, so provide the MongoDB connection URI without a database name at the end. Use real credentials in your local `.env`, keep that file private, and never commit it. The Razorpay and Stripe values are backend secrets; only use the Razorpay key ID in the frontend.

## Commands

```bash
npm run server  # Start the API with Nodemon for development
npm start       # Start the API with Node.js
```

The API listens on port `4000` by default (or the value of `PORT`). Open `http://localhost:4000/` to check that the server responds.

## API groups

- `/api/user` — registration, login, profile, appointments, and payments
- `/api/doctor` — doctor login, public doctor listing, appointments, availability, and profile
- `/api/admin` — administrator login, doctor management, appointments, and dashboard data

## Project layout

- `config/` — MongoDB and Cloudinary setup
- `controllers/` — request handlers
- `middleware/` — authentication and upload middleware
- `models/` — MongoDB models
- `routes/` — API route definitions
- `server.js` — Express application entry point

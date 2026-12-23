# Grocery Delivery Prototype

A mobile shopping interface paired with an early product API.

**React Native · Express · MongoDB**

## How it works

The mobile entry point delegates to `AppNavigator`. The Express service exposes the product routes under `/api/products` and expects a MongoDB connection.

## Run locally

Use Node.js and an isolated MongoDB database. Configure `MONGO_URI` in the backend environment. The development API defaults to port 5000.

```powershell
cd backend
npm ci
npm start
```

In a second terminal, start at the repository root.

```powershell
cd frontend
npm ci
npm start
```

## What to check

Inspect the product routes and navigation before attempting a device build. The mobile workspace also needs a compatible React Native toolchain.

## Scope and limitations

Authentication, payment and mobile configuration files include placeholders. Treat the checkout path as unfinished and keep real payment details out of the demo.

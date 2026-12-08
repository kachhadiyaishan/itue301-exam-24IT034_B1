# SwiftParcel – Courier Booking & Tracking System

A beginner-friendly full-stack implementation for the ITUE301 Advanced Web Development Frameworks Set A practical.

## Stack
- React + Vite frontend
- Node.js + Express REST API
- MongoDB + Mongoose
- JWT authentication and bcrypt password hashing
- Node-cache for hub caching
- EventEmitter for asynchronous parcel notifications

## Requirements
Node.js 18+ and a MongoDB Atlas connection string.

## Setup
1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Copy `frontend/.env.example` to `frontend/.env`.
3. In `backend`, run `npm install` then `npm run dev`.
4. In `frontend`, run `npm install` then `npm run dev`.
5. Open http://localhost:5173.

See the project sections below for API routes, demo flow, caching, events, and performance notes.

## API
- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- GET `/api/v1/hubs`
- PATCH `/api/v1/hubs/:id`
- POST `/api/v1/parcels`
- GET `/api/v1/parcels/my`
- PATCH `/api/v1/parcels/:id/cancel`
- PATCH `/api/v1/parcels/:id/status`

## Roles
New registrations default to `customer`. To create an agent for local testing, change a user's `role` to `agent` in MongoDB Atlas.

## Notes
The parcel charge is calculated on the server from weight and service type. Hub reads use an in-memory cache. Parcel events are emitted after successful booking/status updates; notification listeners run asynchronously and do not delay the HTTP response.

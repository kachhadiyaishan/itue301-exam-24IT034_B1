# SwiftParcel – Courier Booking & Tracking System

A beginner-friendly full-stack project for the ITUE301 Advanced Web Development Frameworks Set A practical.

## Technology
- React + Vite frontend with React Router and lazy-loaded pages
- Node.js + Express REST API
- MongoDB + Mongoose schemas and validation
- JWT authentication, bcrypt password hashing and role-based authorization
- Node-cache for hub caching
- EventEmitter for asynchronous parcel notifications

## Requirements
Install Node.js 18+ and create a free MongoDB Atlas database.

## Quick setup (Windows / VS Code)
1. Clone this repository and open the folder in VS Code.
2. Run `npm run install:all` in the project root.
3. Copy `backend/.env.example` to `backend/.env`.
4. In `backend/.env`, add your MongoDB Atlas connection string to `MONGO_URI` and replace `JWT_SECRET` with a long private value.
5. Copy `frontend/.env.example` to `frontend/.env`.
6. Run `npm run seed --prefix backend` once to create three sample pickup hubs.
7. Open two terminals:
   - Terminal 1: `npm run dev:backend`
   - Terminal 2: `npm run dev:frontend`
8. Open http://localhost:5173.

The backend runs on port 5000. The frontend runs on port 5173.

## Demo flow
1. Register a customer account.
2. Log in and open Book Parcel.
3. Select a pickup hub, enter receiver details and weight, and book the parcel.
4. Open My Parcels to view or cancel eligible shipments.
5. To test the agent role, open the MongoDB Atlas customers collection and change one account's role from customer to agent. Log out and log in again. The Agent Panel will appear and allow status updates.

## API endpoints
| Method | Endpoint | Access |
|---|---|---|
| POST | /api/v1/auth/register | Public |
| POST | /api/v1/auth/login | Public |
| GET | /api/v1/hubs | Logged-in |
| PATCH | /api/v1/hubs/:id | Agent |
| POST | /api/v1/parcels | Logged-in customer |
| GET | /api/v1/parcels/my | Logged-in |
| PATCH | /api/v1/parcels/:id/cancel | Parcel owner |
| PATCH | /api/v1/parcels/:id/status | Agent |

## Business rules
- Parcel weight must be between 0.1 and 100 kg.
- Service type is standard or express.
- Server-side charge = 50 + (weight × 20) + 100 for express service.
- Customers can cancel only their own parcels, and cannot cancel delivered or already-cancelled parcels.
- Only agents can update parcel status or hub information.
- New registrations always receive the customer role.

## Caching
The GET hubs endpoint uses NodeCache with a 60-second time-to-live. Its response contains `source: "MISS"` when hubs are read from MongoDB and `source: "HIT"` when served from cache. Updating a hub clears the cache.

## Events and performance
Parcel booking and status updates emit EventEmitter events. The listener simulates notification processing with a 2-second timer. The HTTP response is sent immediately and does not wait for the notification timer.

The in-memory cache avoids repeated database reads on subsequent hub requests. For production deployments with multiple server instances, use Redis for shared caching and a durable job queue such as BullMQ for reliable background notifications.

## Environment files
Never commit real `.env` files. The repository includes only `.env.example` templates. Keep database credentials and JWT secrets private.

## Project structure
- `frontend/src/pages`: login, registration, booking, parcel list and agent panel
- `frontend/src/components`: navigation, protected routes and parcel card
- `backend/models`: Customer, Hub and Parcel schemas
- `backend/routes`: authentication, hub and parcel APIs
- `backend/middleware`: authentication, authorization, validation, logging and error handling
- `backend/events` and `backend/listeners`: asynchronous parcel notifications

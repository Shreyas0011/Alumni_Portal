# Start Smart · Alumni Portal (prototype)

React (Vite) frontend + Express API with **MongoDB** as the main database.

## Run it

1. Install dependencies: `npm install`
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`
   - Local MongoDB: `mongodb://127.0.0.1:27017/overall360`
   - MongoDB Atlas: your `mongodb+srv://…` connection string
   - No MongoDB installed yet? Set `USE_MEMORY_DB=true` for a throwaway in-memory database.
3. Start API + web together: `npm run dev:all` (or `npm run server` and `npm run dev` in two terminals)
4. Open http://localhost:5173/login

On first start, an empty database is seeded with the portal content and demo accounts.
The password comes from `SEED_DEMO_PASSWORD` in `server/.env`. To wipe the data and seed it again, run `npm run reseed`.

## Roles and access (RBAC)

The sign-in page is the first page. Each role has its own email, and the server decides the role from the account:

| Email | Role | Lands on |
|---|---|---|
| `superadmin@startsmart.edu` | Super Admin | Admin portal (`/admin`) |
| `admin@startsmart.edu` | Admin | Admin portal (`/admin`) |
| `professor@startsmart.edu` | Professor | Faculty portal (`/professor/dashboard`) |
| `student@startsmart.edu` | Student | Student portal (profile completion first) |
| Seeded alumni emails, e.g. `priya@goldman.com` | Alumni | Alumni portal (`/alumni/dashboard`) |

Sign-in returns a session token (JWT, signed with `JWT_SECRET`). Every API call checks it:
admins can change everything; other roles can only register for events, submit posts and
their own profile. Pages are guarded the same way in the browser (`src/lib/roles.js`).

## How data flows

| Collection | Contents |
|---|---|
| `users` | Every account that can sign in, with its role (bcrypt-hashed passwords) |
| `alumni`, `pending_profiles` | Approved alumni and access requests waiting for review |
| `events`, `posts`, `achievements`, `broadcasts`, `notifications`, `birthday_logs` | Portal content |
| `settings` | Birthday automation settings and the birthday wish ledger |

- `GET /api/data` loads everything; `PUT /api/data/:collection` saves one collection.
- `POST /api/auth/login`, `POST /api/auth/register` and `POST /api/auth/profile` handle sign-in, access requests and profile submissions.
- The frontend (`src/context/DataContext.jsx`) loads from MongoDB on startup and saves changes back to it automatically.
  localStorage is kept only as an offline cache.

## Deploying

The frontend on Vercel needs the API hosted separately (Render, Railway, etc.).
Set `VITE_API_URL` to the API's address when building the frontend, and set `CLIENT_ORIGIN` on the API.

## Deploy (Render + MongoDB Atlas, free tiers)

The Express server also serves the built site (`npm run build` → `dist/`), so the
portal deploys as **one web service** with one link.

1. **MongoDB Atlas** – create a free cluster, a database user, allow network
   access from anywhere (`0.0.0.0/0`), and copy the connection string
   (`mongodb+srv://USER:PASSWORD@CLUSTER/overall360?retryWrites=true&w=majority`).
2. **Render** – *New → Blueprint*, choose this repository and branch. Render reads
   `render.yaml` and asks for:
   - `MONGODB_URI` – the Atlas connection string
   - `SEED_DEMO_PASSWORD` – password for the demo accounts created on first start
   (`JWT_SECRET` is generated automatically.)
3. Open the `https://<service>.onrender.com` link. The first start seeds the demo
   accounts and sample content.

Free Render services sleep after ~15 minutes without visitors; the next visit
takes about a minute to wake the server.

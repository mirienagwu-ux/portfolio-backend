# Portfolio Backend — COMP229 Assignment 2

REST API backend for the Portfolio application, built with **Node.js, Express, Mongoose, and MongoDB Atlas**.
Implements full CRUD for `references`, `projects`, `services`, and `users`.

## Tech stack
- Node.js + Express (server on port 3000)
- MongoDB Atlas + Mongoose (database: `portfolio`)
- Middleware: `cors`, `morgan`, `http-errors`, global error handler

## Project structure
```
portfolio-backend/
├── server.js                # entry point + middleware + global error handler
├── config/db.js             # MongoDB Atlas connection
├── models/                  # Mongoose schemas (reference, project, service, user)
├── controllers/             # CRUD logic (returns id, not _id)
├── routes/                  # API endpoints
├── postman/                 # Postman collection for testing
├── .env.example             # copy to .env and add your Atlas URI
└── package.json
```

## Setup & run locally
1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env` file (copy from `.env.example`) and paste your MongoDB Atlas URI.
   The database name in the URI must be `portfolio`:
   ```
   MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority
   PORT=3000
   ```
3. Start the server:
   ```
   npm start        # or: npm run dev  (auto-reload via nodemon)
   ```
   Console should print: `Connected to MongoDB Atlas (database: portfolio)`

## API endpoints
Base URL: `http://localhost:3000`

| Method | Endpoint                | Action            |
|--------|-------------------------|-------------------|
| GET    | /api/{resource}         | get all           |
| GET    | /api/{resource}/:id     | get one by id     |
| POST   | /api/{resource}         | add new           |
| PUT    | /api/{resource}/:id     | update by id      |
| DELETE | /api/{resource}/:id     | delete by id      |

`{resource}` = `references` | `projects` | `services` | `users`

### Response shapes
- **add / getById** → `{ success, message, data: { ...fields, id } }`
- **getAll** → `{ success, message, data: [ { ...fields, id }, ... ] }`
- **update / delete** → `{ success, message }`

(All responses return `id` rather than `_id`.)

## Testing
Import `postman/COMP229 - Assignment 2.postman_collection.json` into Postman,
then run each folder (three-dot menu → Run). The collection auto-captures the
created `id` into environment variables for the get/update/delete requests.

## Deployment (Render)
1. Push to GitHub.
2. On render.com → New → Web Service → connect the repo.
3. Build command: `npm install`   ·   Start command: `npm start`
4. Add environment variable `MONGODB_URI` (your Atlas string ending in `/portfolio`).
5. Deploy. Render assigns the port automatically (`process.env.PORT`).

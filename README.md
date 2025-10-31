# Event Management (MERN)

An event management mini-project built with the MERN stack. It provides a simple React frontend with sections like Hero, Services, About, Contact and a Node/Express backend API to store contact messages in MongoDB.

## Tech Stack
- Frontend: `React` (Vite, react-router-dom, react-hot-toast, react-scroll)
- Backend: `Node.js`, `Express`, `Mongoose`, `cors`, `dotenv`, `validator`
- Database: `MongoDB`

## Features
- Responsive landing page with Services, About, and Contact sections
- Contact form submits messages to the backend API
- MongoDB persistence for messages with basic validation

## Monorepo Structure
- `backend/` — Express server, DB connection, message model and routes
- `frontend/` — Vite React app and UI components

## Prerequisites
- `Node.js` v18+ and `npm`
- A running `MongoDB` instance (local or cloud)

## Environment Variables
Create `backend/config/config.env` with the following keys:

```
PORT=4000
MONGO_URI=mongodb://localhost:27017
FRONTEND_URL=http://localhost:5173
```

Notes:
- `PORT` is used by the backend server (default shown as 4000).
- `FRONTEND_URL` must match the frontend dev server URL for CORS.

## Backend Setup
1. Open a terminal at the repo root and navigate to `backend/`.
2. Install dependencies: `npm install`
3. Create the env file: `backend/config/config.env` (see above).
4. Start the server: `npm start` or `node server.js`.
   - The API mounts at `http://localhost:4000/api/v1/message`.

### API Endpoints
- `POST /api/v1/message/send`
  - Body (JSON):
    ```json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "subject": "Inquiry",
      "message": "Hello, I'd like to know more."
    }
    ```
  - Responses:
    - `200 OK` on success: `{ success: true, message: "Message sent successfully" }`
    - `400 Bad Request` if any field is missing: `{ success: false, message: "All fields are required!" }`
    - `500 Server Error` for unexpected failures: `{ success: false, message: "unknown error" }`

## Frontend Setup
1. In another terminal, navigate to `frontend/`.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Visit `http://localhost:5173`

### Frontend Behavior
- Contact form (`frontend/src/components/Contact.jsx`) posts to `http://localhost:4000/api/v1/message/send` with `withCredentials` and JSON headers.
- Success and error notifications are shown using `react-hot-toast`.

## Common Scripts
- Backend: `npm start` (or `node server.js`)
- Frontend: `npm run dev`

## Development Tips
- Ensure `FRONTEND_URL` in the backend env matches the address where Vite serves the frontend (default `http://localhost:5173`).
- If using a non-default port or a reverse proxy, update both the frontend request URL and backend CORS settings accordingly.

## License
This project is for educational purposes. Add a license if you intend to distribute.

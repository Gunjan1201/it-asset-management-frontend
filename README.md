# IT Asset Management Frontend

React + Vite frontend for the existing IT Asset Management FastAPI backend.

## Run locally

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to your deployed API URL. Restart Vite after changing environment variables.

## Production build

```powershell
npm run build
```

The build output is `dist/`. Netlify settings: build command `npm run build`, publish directory `dist`. The `public/_redirects` file supports React Router page refreshes.

## Frontend functionality mapped to existing API

- Health: `GET /health`
- Assets: `GET/POST /api/v1/assets/`, `GET/PUT/DELETE /api/v1/assets/{asset_id}`
- Employees: `GET/POST /api/v1/employees/`, `GET/PATCH /api/v1/employees/{employee_id}`
- Assignments: `GET/POST /api/v1/assignments/`, `POST /api/v1/assignments/{assignment_id}/return`
- Users: `POST /api/v1/users/register`, `POST /api/v1/users/login`
- External API: `GET /api/v1/external/users/{user_id}`

The backend does not expose list/get/update/delete endpoints for application users, so the frontend does not pretend those operations exist. Dashboard counts are calculated from the first 100 records returned by the existing list endpoints; the backend has no aggregate statistics endpoint.

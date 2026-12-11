# IT Asset Management System – Frontend

A responsive web application built with **React and Vite** for managing IT assets, employees, and asset assignments. The frontend communicates with an existing **FastAPI REST API** and uses JWT authentication to access protected resources.

**Live API:** https://it-asset-management-api-zxv9.onrender.com

**API Documentation:** https://it-asset-management-api-zxv9.onrender.com/docs

**GitHub Repository:** https://github.com/Gunjan1201/it-asset-management

**GitHub Repository:** https://github.com/Gunjan1201/it-asset-management-frontend

**Frontend URL:** https://it-asset-management-frontend.netlify.app/
## Overview

The IT Asset Management frontend provides an interface for IT teams to manage company hardware, maintain employee records, track asset assignments, and process asset returns.

It connects to the existing backend API, which handles business logic, authentication, validation, and PostgreSQL database operations.

## Features

### Dashboard
- Overview of total assets, employees, and assignments.
- Asset and employee statistics.
- Backend API health status.

### Asset Management
- View and search assets.
- Filter assets by category and status.
- View individual asset details.
- Add new assets.
- Update existing asset information.
- Delete assets.

### Employee Management
- View employee records.
- Search employees.
- Filter by department and active status.
- View individual employee details.
- Add new employees.
- Update employee information.

### Assignment Management
- View asset assignment history.
- Assign available assets to active employees.
- Filter assignments by employee and asset.
- Filter active and returned assignments.
- Record asset returns.

### User Authentication
- User registration.
- User login.
- JWT-based authentication.
- Protected application routes.
- Automatic Bearer token attachment to API requests.
- Logout and authentication handling.

### External API Integration
- Retrieve external user information by ID through the backend's JSONPlaceholder integration.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | User interface |
| Vite 6 | Frontend development and build tool |
| JavaScript | Application logic |
| React Router | Client-side routing |
| Axios | HTTP requests and API communication |
| Tailwind CSS 4 | Styling |
| Lucide React | Icons |
| FastAPI | Backend REST API |
| PostgreSQL (Neon) | Database |
| JWT | Authentication |
| Render | Backend hosting |
| Netlify | Frontend hosting |

## Application Architecture

```text
User / Browser
      |
      v
React + Vite Frontend
      |
      | HTTPS / Axios
      | JWT Bearer Token
      v
FastAPI REST API
      |
      | SQLAlchemy
      v
Neon PostgreSQL
```

The frontend does not connect directly to the database. All data operations are handled through the existing FastAPI backend.

## Backend API Integration

The frontend uses the following existing API endpoints:

| Module | HTTP Method | Endpoint |
|---|---|---|
| Health | GET | `/health` |
| Login | POST | `/api/v1/users/login` |
| Registration | POST | `/api/v1/users/register` |
| Assets | GET, POST | `/api/v1/assets/` |
| Asset details | GET, PUT, DELETE | `/api/v1/assets/{asset_id}` |
| Employees | GET, POST | `/api/v1/employees/` |
| Employee details | GET, PATCH | `/api/v1/employees/{employee_id}` |
| Assignments | GET, POST | `/api/v1/assignments/` |
| Return asset | POST | `/api/v1/assignments/{assignment_id}/return` |
| External user | GET | `/api/v1/external/users/{user_id}` |

All protected endpoints require JWT authentication.

**Note:** The backend does not currently expose endpoints for listing, viewing, updating, or deleting application users. The frontend only implements the available user registration and login operations.

## Project Structure

```text
it-asset-management-frontend/
│
├── public/
│   └── _redirects
│
├── src/
│   ├── components/
│   │   ├── AppLayout.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatusBadge.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── AddAsset.jsx
│   │   ├── AddEmployee.jsx
│   │   ├── AssetDetails.jsx
│   │   ├── Assignments.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EmployeeDetails.jsx
│   │   ├── Employees.jsx
│   │   ├── ExternalUserLookup.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Assets.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- Access to the IT Asset Management FastAPI backend

### 1. Clone the repository

```bash
git clone https://github.com/Gunjan1201/it-asset-management-frontend.git
cd it-asset-management-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
VITE_API_BASE_URL=URL
```

For local backend development, the URL can be changed to:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Restart the Vite development server after changing environment variables.

### 4. Start the development server

```bash
npm run dev
```

Open the local application:

`http://localhost:5173`

### 5. Build for production

```bash
npm run build
```

The production-ready files are generated in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Deployment

### Frontend – Netlify

The frontend can be deployed using a GitHub repository connected to Netlify.

| Configuration | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Environment variable | `VITE_API_BASE_URL` |
| Environment value | Your deployed FastAPI URL |

The `public/_redirects` file supports client-side React Router navigation and page refreshes.

### Backend – Render

The frontend communicates with the deployed FastAPI backend:

`https://it-asset-management-api-zxv9.onrender.com`

The backend CORS configuration must allow the deployed Netlify website origin.

### Database – Neon

PostgreSQL is hosted on Neon and accessed exclusively through the backend API.

## Authentication and Security

- JWT access tokens are stored in browser localStorage.
- Axios request interceptors attach the Bearer token to API requests.
- Protected routes restrict access to authenticated users.
- The backend validates authentication for protected endpoints.
- API communication uses HTTPS in production.

Never store database credentials, JWT signing secrets, or other backend secrets in frontend environment variables. Vite variables prefixed with `VITE_` are exposed to the browser.

## Current Scope

This frontend implements the functionality exposed by the existing FastAPI backend. It does not introduce new backend endpoints, database models, or business logic.

Dashboard statistics are calculated using records retrieved from existing list endpoints, with up to 100 records requested per endpoint.

## License

This project is developed for learning, portfolio demonstration, and practical IT asset management application development.

# Robobite — Robot Message Delivery System

## Project Overview

Robobite is a collaborative software engineering project developed by a two-person team at Minnesota State University, Mankato. The project aims to facilitate message delivery between classrooms and offices through a web-based management portal and a robotic delivery system.

The system combines frontend development, backend services, database management, cloud deployment, and robotics. Our objective is to establish a maintainable software foundation that can support automated delivery operations and future robotic integration.

## Live Demonstration

- **Web Application:** https://robot-delivery-frontend.onrender.com
- **Backend API:** https://robot-delivery-backend-fs8n.onrender.com
- **Interactive API Documentation:** https://robot-delivery-backend-fs8n.onrender.com/docs

The web application, backend API, and database are hosted on Render.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Client-side routing | Wouter |
| Backend | Python, FastAPI |
| Application server | Uvicorn |
| Database | PostgreSQL |
| Database ORM | SQLAlchemy |
| Database driver | Psycopg2 |
| Local database environment | Docker Compose |
| Cloud hosting | Render |
| Robotics | ROS 2 |
| Version control | Git and GitHub |

AWS was part of the project's earlier cloud architecture. The current web application deployment uses Render.

## System Architecture

The deployed system consists of three primary components:

```text
User
  |
  v
React / TypeScript Frontend
(Render Static Site)
  |
  | HTTPS / REST API
  v
FastAPI Backend
(Render Web Service)
  |
  | SQLAlchemy / Psycopg2
  v
PostgreSQL Database
(Render PostgreSQL)
```

The frontend provides the user interface, while the backend handles API requests and database communication. PostgreSQL provides persistent relational storage.

The embedded ROS 2 component represents the robotic portion of the system. Communication between the deployed web application and the physical robot requires additional integration and verification.

## Repository Structure

```text
robot-message-delivery-system/
│
├── BlackLotus/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── state/
│   │   ├── App.tsx
│   │   └── Routes.tsx
│   ├── package.json
│   ├── tsconfig.app.json
│   └── vite.config.ts
│
├── backend/
│   ├── api/
│   │   ├── dependencies/
│   │   │   └── database/
│   │   │       ├── configs.py
│   │   │       ├── database.py
│   │   │       └── dbSchemas.py
│   │   ├── routes/
│   │   └── main.py
│   ├── requirements.txt
│   ├── docker-compose.yml
│   └── Makefile
│
├── embedded/
├── LICENSE
└── README.md
```

### Component Responsibilities

| Location | Responsibility |
|---|---|
| `BlackLotus/` | Frontend interface and client-side application logic |
| `backend/api/main.py` | FastAPI entry point, middleware, and router registration |
| `backend/api/routes/` | API endpoint implementation |
| `configs.py` | Database connection configuration |
| `database.py` | Database session management |
| `dbSchemas.py` | Database schema definitions and table initialization |
| `docker-compose.yml` | Local database infrastructure |
| `embedded/` | Robotics-related source code |

## Getting Started

### Prerequisites

Install the following before running the project locally:

- Git
- Python 3
- Node.js 22.12 or newer
- npm
- Docker and Docker Compose, or an existing PostgreSQL instance
- ROS 2 for robotics-related development

### 1. Clone the repository

```bash
git clone https://github.com/kebronaron/robot-message-delivery-system.git
cd robot-message-delivery-system
```

### 2. Configure the local database

The repository includes Docker Compose configuration for PostgreSQL and Adminer.

Create a `.env` file inside the `backend` directory with local development credentials:

```env
POSTGRES_PORT=5432
POSTGRES_PASSWORD=your_local_password
DATABASE_URL=postgresql://postgres:your_local_password@localhost:5432/postgres
```

Replace the example password with your own local development password. URL-encode special characters in the password when constructing the database URL.

Start the database:

```bash
cd backend
docker compose up -d
```

Check container status:

```bash
docker compose ps
```

Do not commit `.env` files or database credentials to GitHub.

### 3. Run the backend

From the `backend` directory:

```bash
python -m venv .venv
```

Activate the virtual environment.

Linux/macOS/Codespaces:

```bash
source .venv/bin/activate
```

Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn api.main:app --host 0.0.0.0 --port 8000 --reload
```

Alternatively, use:

```bash
make run
```

The backend is accessible at:

- API: http://localhost:8000
- Swagger documentation: http://localhost:8000/docs

Database tables are initialized when the backend starts.

### 4. Run the frontend

Open a second terminal from the repository root:

```bash
cd BlackLotus
npm ci
npm start
```

Open the development URL displayed in the terminal, normally:

```text
http://localhost:5173
```

The frontend uses the local backend by default when `VITE_API_URL` is not configured.

### 5. Stop the local environment

Stop the frontend and backend processes using `Ctrl+C`.

From the backend directory, stop the database containers:

```bash
docker compose down
```

## Environment Variables

| Variable | Component | Purpose |
|---|---|---|
| `DATABASE_URL` | Backend | PostgreSQL connection URL |
| `SECRET_PW` | Backend | Password for the legacy database configuration |
| `POSTGRES_PASSWORD` | Docker Compose | Local PostgreSQL password |
| `POSTGRES_PORT` | Docker Compose | Local PostgreSQL port |
| `VITE_API_URL` | Frontend | Backend API base URL |

The database configuration supports both a complete PostgreSQL connection URL and the original connection-string format.

Production database credentials must be stored in Render's environment variable settings rather than in source code.

The frontend must never contain database credentials.

## API Documentation

The backend provides interactive Swagger documentation at `/docs` and an OpenAPI specification at `/openapi.json`.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Basic application connectivity check |
| GET | `/users` | Retrieve users from the database |
| GET | `/users/{user_id}` | Retrieve an individual user by ID |
| GET | `/docs` | Interactive API documentation |
| GET | `/openapi.json` | OpenAPI specification |

### Example Request

```bash
curl https://robot-delivery-backend-fs8n.onrender.com/users
```

### Verified Response

```json
[]
```

Status code: `200 OK`

An empty array is expected when the database does not contain any user records.

### User Response Structure

```json
{
  "id": 1,
  "name": "Demo User",
  "email": "demo@example.com",
  "location": "Classroom 101"
}
```

The example above illustrates the response structure using fictional data.

## Cloud Deployment

The current web application deployment was completed using Render.

### Backend Service

| Setting | Configuration |
|---|---|
| Service name | robot-delivery-backend |
| Service type | Web Service |
| Runtime | Python |
| Region | Ohio (US East) |
| Branch | main |
| Root directory | backend |
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn api.main:app --host 0.0.0.0 --port $PORT` |

Configure `DATABASE_URL` using the Internal Database URL provided by Render PostgreSQL.

### Frontend Service

| Setting | Configuration |
|---|---|
| Service name | robot-delivery-frontend |
| Service type | Static Site |
| Branch | main |
| Root directory | BlackLotus |
| Build command | `npm ci && npm run build` |
| Publish directory | dist |

Configure the frontend environment variable:

```env
VITE_API_URL=https://robot-delivery-backend-fs8n.onrender.com
```

### Client-Side Routing

The following rewrite rule is configured on the frontend service:

| Source | Destination | Action |
|---|---|---|
| `/*` | `/index.html` | Rewrite |

This allows the frontend routing library to handle navigation when users access or refresh application routes.

### PostgreSQL Database

The deployed database uses PostgreSQL 18 in the Ohio region. The backend connects using Render's internal database connection.

### CORS Configuration

The backend's CORS configuration is maintained in `backend/api/main.py`.

When changing the frontend domain, update the backend's allowed origins accordingly.

CORS does not replace authentication or authorization.

## Testing and Validation

The following deployment checks have been completed:

| Test | Result |
|---|---|
| Backend production deployment | Passed |
| PostgreSQL connection during startup | Passed |
| Swagger documentation accessibility | Passed |
| GET /users endpoint | Passed — HTTP 200 |
| Frontend production build | Passed |
| Frontend production deployment | Passed |
| Public website accessibility | Passed |
| Frontend-to-backend HTTP request | Passed — HTTP 200 |
| Client-side rewrite rule | Configured |
| Production CORS configuration | Updated; final regression test required |
| Physical robot integration | Requires verification |

### Build Verification

From the frontend directory:

```bash
npm run build
```

The verified production build generated the `dist` directory successfully.

### Backend Testing

From the backend directory:

```bash
make test
```

The Makefile also provides commands for linting, formatting, and running the development server.

The complete automated test coverage has not yet been verified.

## Troubleshooting

| Problem | Suggested Resolution |
|---|---|
| Database authentication failure | Verify the complete database URL and confirm the correct GitHub repository is deployed. |
| Backend fails during startup | Confirm PostgreSQL is available and environment variables are configured. |
| Frontend cannot reach backend | Check `VITE_API_URL`, browser Network logs, and CORS settings. |
| Refreshing a frontend page returns 404 | Verify the static site rewrite rule. |
| TypeScript dependencies are missing | Run `npm ci` inside `BlackLotus`. |
| Build fails due to unused declarations | Review TypeScript compiler settings and remove unused code when appropriate. |
| Backend responds slowly after inactivity | Allow the free Render instance to complete its cold start. |
| Database becomes unavailable | Check the Render database status and expiration date. |

## Known Limitations

The project establishes a working deployed web application and database connection. However, deployment does not mean that all intended features are complete.

- The deployed API currently exposes read-only user endpoints.
- Authentication and authorization require additional implementation or verification.
- Message submission and delivery management require further development and testing.
- Physical robot communication with the deployed application has not been verified.
- Missing-user error handling should be improved and tested.
- Two unused-variable TypeScript checks were disabled to permit the production build. Unused declarations should be cleaned up in future development.
- Free Render services have resource and availability limitations.
- The free PostgreSQL database has a limited lifetime and must be migrated or upgraded for long-term use.

## Team Collaboration and Handoff

This project was developed collaboratively by a two-person team. GitHub serves as the source of truth for application code and project documentation.

The handoff should include the following responsibilities:

### Repository Maintenance

- Review the repository structure before making changes.
- Create feature branches for new development.
- Use descriptive commit messages.
- Review changes before merging into the main branch.
- Update documentation whenever configuration or application behavior changes.

### Deployment Maintenance

- Maintain appropriate access to the Render workspace.
- Ensure both authorized maintainers can access deployment settings and logs.
- Confirm that Render is connected to the correct GitHub repository.
- Verify environment variables after configuration changes.
- Test the application after every production deployment.

### Database Maintenance

- Monitor database availability and expiration.
- Back up important data before modifying the schema.
- Use fictional data in the public demonstration environment.
- Transfer credentials securely rather than through GitHub or shared documentation.

### Robotics Handoff

Future developers working on the embedded system should review the source code in `embedded/` and confirm the hardware requirements, ROS 2 environment, communication interfaces, and robot startup procedures with the original team.

These procedures require further verification before the robotics component can be considered independently reproducible.

## Future Development

Recommended next steps:

1. Complete user authentication and authorization.
2. Implement user creation and delivery request endpoints.
3. Improve API error handling and validation.
4. Add database migration and backup procedures.
5. Establish communication between the backend and ROS 2.
6. Expand automated testing and continuous integration.
7. Restore strict unused-variable checks after cleaning up the frontend.
8. Establish a long-term cloud hosting and database strategy.

## Contributors

Developed as a two-person software engineering team at Minnesota State University, Mankato.

Individual contributions and development history are available through the GitHub repository's commit history.

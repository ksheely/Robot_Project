
# Robobite

### Better communication. A more connected campus.

Robobite is a campus messaging project developed by a 
two-person Software Engineering team at Minnesota State 
University, Mankato.

Our goal is to simplify communication between classrooms, 
offices, and university teams through a centralized 
messaging platform, with future robotic delivery integration.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?logo=render&logoColor=white)

## Explore Robobite

- [Live Application](https://robot-delivery-frontend.onrender.com)
- [Backend API](https://robot-delivery-backend-fs8n.onrender.com)
- [API Documentation](https://robot-delivery-backend-fs8n.onrender.com/docs)

## What We Built

- Responsive, university-branded web application
- Interactive messaging dashboard prototype
- Login and account registration interfaces
- REST API with PostgreSQL connectivity
- Cloud-hosted frontend, backend, and database
- GitHub-based development and deployment workflow

## Architecture

```mermaid
flowchart LR
    A[React Frontend] <-->|REST API| B[FastAPI Backend]
    B <-->|SQLAlchemy| C[(PostgreSQL)]
    B -. Future Integration .-> D[ROS 2 Robot]
```

The current semester focuses on web development, 
backend services, database connectivity, and cloud 
deployment. Physical robot integration remains future work.

## Repository Structure

```text
Robobite/
├── BlackLotus/    # React and TypeScript frontend
├── backend/       # FastAPI and PostgreSQL
├── embedded/      # Robotics and ROS 2
└── README.md
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/kebronaron/robot-message-delivery-system.git
cd robot-message-delivery-system
```

### Frontend

```bash
cd BlackLotus
npm ci
npm run dev
```

### Backend

From the repository root:

```bash
cd backend
pip install -r requirements.txt
uvicorn api.main:app --reload
```

Configure `DATABASE_URL` with your PostgreSQL connection 
string before starting the backend.

Set `VITE_API_URL` in the frontend environment when 
connecting to a different backend.

Never commit database credentials or secrets.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Connectivity check |
| GET | `/users` | Retrieve users |
| GET | `/users/{user_id}` | Retrieve a specific user |

## Development Status

- [x] Frontend design and navigation
- [x] Backend API deployment
- [x] PostgreSQL connectivity
- [x] Cloud deployment
- [x] Production build verification
- [ ] User authentication and registration
- [ ] Persistent messaging
- [ ] Comprehensive end-to-end testing
- [ ] Physical robot integration

## Contributors

Developed collaboratively at Minnesota State University, 
Mankato as part of the Software Engineering program.

---

**Robobite** · Minnesota State University, Mankato

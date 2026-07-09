# AI-Based College Admission Dropout Prediction & Counseling System

A comprehensive web application designed to predict student academic dropout risks and provide automated counseling recommendations. The application uses a hybrid tech stack:
- **Frontend:** React, Vite, Axios, Tailwind CSS/Vanilla CSS
- **Backend:** Java Spring Boot, Hibernate/JPA, Spring Security (JWT)
- **ML Service:** Python FastAPI, Scikit-Learn (Random Forest Classifier), Pandas, NumPy
- **Database:** MySQL

---

## Architecture Overview

```mermaid
graph TD
    A[React Frontend] -->|API Requests| B[Spring Boot Backend]
    B -->|MySQL Queries| C[(MySQL Database)]
    B -->|REST HTTP /predict| D[FastAPI ML Service]
    D -->|Trains / Predicts| E[Random Forest Classifier]
```

The system is compiled using a unified monolithic structure. During production build:
1. The React frontend is compiled into static assets (`dist`).
2. These static assets are copied to `backend/src/main/resources/static`.
3. The Spring Boot backend serves both the React application (at `/`) and the backend REST API (at `/api/*`).
4. The backend interacts with the standalone Python FastAPI service (at port `8000`) to fetch dropout risk predictions.

---

## 1. Local Development (Without Docker)

### Prerequisites
- Node.js (v20+)
- Java JDK 17
- Maven
- Python 3.10+
- MySQL Server 8.0+

### Database Setup
Create a MySQL database named `student_admission_dropout_db_v2` and ensure your database user credentials match `backend/src/main/resources/application.properties` (or set the override environment variables).

### One-Click Execution (Windows)
1. Double-click `compile.bat` to build the frontend and compile backend resources.
2. Double-click `run-merged.bat` to spin up both the FastAPI microservice and the Spring Boot server.
3. Access the application at: `http://localhost:8080`

---

## 2. Running Locally with Docker Compose

Running via Docker is the simplest way to run all components (Frontend, Backend, FastAPI, and MySQL Database) automatically without local runtime installations.

### Command
From the root directory of the project, run:
```bash
docker compose up --build
```

This will automatically:
1. Initialize a MySQL 8.0 container and create the database schema.
2. Build and launch the Python FastAPI service.
3. Build the frontend, copy it to the backend build folder, package the Spring Boot application, and start the unified server.
4. Mount a local volume `./uploads` for student document storage and `mysql_data` for database persistence.

### Access Endpoints
- **Unified App (Frontend + Backend):** `http://localhost:8080`
- **FastAPI ML Docs:** `http://localhost:8000/docs`
- **MySQL Database:** `localhost:3306`

---

## 3. Configuration & Environment Variables

All configuration properties are parameterized to support cloud deployments. You can override them using environment variables:

| Environment Variable | Description | Default Local Value |
| --- | --- | --- |
| `SPRING_DATASOURCE_URL` | MySQL Connection URL | `jdbc:mysql://localhost:3306/student_admission_dropout_db_v2...` |
| `DB_HOST` | MySQL Server Hostname (for Docker) | `localhost` |
| `DB_PORT` | MySQL Server Port | `3306` |
| `DB_NAME` | MySQL Database Name | `student_admission_dropout_db_v2` |
| `DB_USERNAME` | MySQL Username | `root` |
| `DB_PASSWORD` | MySQL Password | `1234` |
| `ML_SERVICE_URL` | Endpoint URL of the Python ML Service | `http://localhost:8000` |
| `APP_CORS_ALLOWED_ORIGINS` | Allowed CORS URLs (comma-separated) | `http://localhost:5173,http://localhost:8080...` |

---

## 4. Cloud Deployment Guide

To deploy this project to production, you need to host the Database, ML Service, and Spring Boot Backend.

### Option A: Railway / Render (Recommended for simplicity)

1. **Deploy MySQL Database:**
   - Create a new MySQL instance on your cloud provider.
   - Note down the connection URL, username, and password.

2. **Deploy ML FastAPI Service:**
   - Connect your GitHub repository to Railway or Render.
   - Point the root directory of the service to `ml-service/`.
   - Set the start command to `uvicorn main:app --host 0.0.0.0 --port $PORT`.
   - Note down the generated service URL (e.g., `https://ml-service.up.railway.app`).

3. **Deploy Unified Backend & Frontend:**
   - Create a new Web Service linked to the root of your GitHub repository.
   - The platform will auto-detect the root `Dockerfile` and build it.
   - Add the following environment variables:
     - `SPRING_DATASOURCE_URL`: Your cloud MySQL connection URL (e.g., `jdbc:mysql://<host>:<port>/<db_name>`).
     - `DB_USERNAME`: Cloud MySQL username.
     - `DB_PASSWORD`: Cloud MySQL password.
     - `ML_SERVICE_URL`: URL of the deployed FastAPI service (from Step 2).
     - `APP_CORS_ALLOWED_ORIGINS`: Comma-separated list of origins (e.g., your custom domain name).
   - Once successfully deployed, your app will be online at the generated URL.

### Option B: AWS (EC2 / ECS / RDS)

For enterprise-grade deployments on AWS:
1. Spin up an **Amazon RDS (MySQL)** instance.
2. Set up an **ECS (Elastic Container Service)** cluster.
3. Build and push your Docker images to **Amazon ECR (Elastic Container Registry)**:
   - Root Docker image for the Spring Boot backend.
   - `ml-service` Docker image for the FastAPI service.
4. Run task definitions on **Fargate** or **EC2** with the appropriate environment variables mapped.

---

## 5. Publishing the Code to GitHub

Since the project is already structured as a Git repository, you can push changes to your GitHub remote.

1. Check current status:
   ```bash
   git status
   ```
2. Stage modified files:
   ```bash
   git add .
   ```
3. Commit changes:
   ```bash
   git commit -m "Configure production environment overrides and Docker setup"
   ```
4. Push to remote:
   ```bash
   git push origin main
   ```

# ==========================================================
# Stage 1: Build the React Frontend
# ==========================================================
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

# Copy package config and install dependencies
COPY frontend/package*.json ./
RUN npm ci --legacy-peer-deps

# Copy frontend source and build static assets
COPY frontend/ ./
RUN npm run build

# ==========================================================
# Stage 2: Build the Spring Boot Backend
# ==========================================================
FROM maven:3.8.5-openjdk-17 AS backend-builder
WORKDIR /app

# Pre-cache Maven dependencies
COPY backend/pom.xml ./backend/
RUN mvn -f backend/pom.xml dependency:go-offline -B

# Copy backend source code
COPY backend ./backend

# Clean up local static files and copy compiled React assets
RUN rm -rf backend/src/main/resources/static/*
COPY --from=frontend-builder /app/frontend/dist /app/backend/src/main/resources/static/

# Package backend jar without running tests
RUN mvn -f backend/pom.xml clean package -DskipTests

# ==========================================================
# Stage 3: Lightweight Runtime Runner
# ==========================================================
FROM openjdk:17-jdk-slim
WORKDIR /app

# Ensure uploads directory is present
RUN mkdir -p uploads

# Copy packaged jar from build stage
COPY --from=backend-builder /app/backend/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]

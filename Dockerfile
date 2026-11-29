# Stage 1: Build the React + Vite frontend bundle
FROM node:22-alpine AS frontend-builder
WORKDIR /app

# Copy package manifests
COPY package.json bun.lock* package-lock.json* ./
RUN npm install --legacy-peer-deps

# Copy frontend source and root config files (including server.ts if referenced by tsconfig)
COPY index.html tsconfig.json vite.config.ts ./
COPY metadata.json* server.ts* ./
COPY public ./public
COPY src ./src

# Build the frontend bundle
RUN npm run build

# Stage 2: Python FastAPI production runtime
FROM python:3.11-slim
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Install system build tools in case Python packages need compilation
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY backend ./backend
COPY --from=frontend-builder /app/dist ./dist

RUN adduser --disabled-password --gecos "" appuser && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000

CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]

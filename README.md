# Time Application — Docker Course Project

This project was built as part of the **"Docker — Full Docker Course"** and serves as a hands-on practice ground for core Docker concepts. The application itself (a simple time-tracking app with a Vue.js frontend, Node.js/Express API, and MySQL database) is intentionally kept simple — the focus is entirely on the Docker workflow around it.

---

## What Was Covered

### 1. Writing Dockerfiles

Both the `frontend` and `api` services have their own `Dockerfile`. Key practices applied:

- Using a lightweight base image: `node:alpine`
- Setting a working directory with `WORKDIR`
- Copying only `package*.json` first and running `npm install` **before** copying the rest of the source — this leverages Docker's layer caching so dependencies are not reinstalled on every code change
- Exposing the correct port with `EXPOSE`
- Setting the container startup command with `CMD`

### 2. Docker Compose — Local Development (`docker-compose.yml`)

A multi-service Compose file that builds all images locally and wires everything together:

- **`build`** — builds images from local `Dockerfile`s
- **Bind mounts** — `./frontend:/app` and `./api:/app` mount the source code into the container so changes are reflected immediately (hot reload) without rebuilding the image
- **Anonymous volume trick** — `/app/node_modules` is declared as a separate volume to prevent the host directory from overwriting the `node_modules` installed inside the container during the build
- **Port mapping** — exposes services on host ports (`3000`, `5555`, `8888`)
- **`restart: always`** — containers automatically restart on failure or system reboot

### 3. Docker Compose — Publishing (`docker-compose.pub.yml`)

A second Compose file designed for deploying from pre-built images hosted on Docker Hub:

- Uses `image:` references (`stan2719/time-app-frontend-dev`, `stan2719/time-app-api-dev`) instead of `build:`
- No bind mounts — runs the baked-in code from the image
- Demonstrates the separation between **development** and **distribution** workflows

### 4. Named Volumes for Data Persistence

MySQL data is stored in a named volume (`mysql_data` / `mysql_data_pub`), declared under the top-level `volumes:` key. This ensures database data survives container restarts and recreations.

### 5. Health Checks and Service Dependencies

- The `mysql` service has a `healthcheck` using `mysqladmin ping` with configurable `interval`, `timeout`, and `retries`
- The `api` service uses `depends_on` with `condition: service_healthy`, meaning it only starts after MySQL has passed its health check — preventing connection errors on startup

### 6. Environment Variables

Database connection parameters (host, port, user, password, database name) are passed to the `api` container via `environment:` instead of being hardcoded, following the 12-factor app principle.

### 7. Third-Party Images

- **`mysql`** — official MySQL image used as-is, configured entirely through environment variables
- **`adminer`** — lightweight database UI, added as a convenience service with a single line, accessible at `http://localhost:8888`

### 8. Pushing Images to Docker Hub

Images were tagged and pushed to a personal Docker Hub registry (`stan2719/`), covering the full image lifecycle: `docker build` → `docker tag` → `docker push` → `docker pull`.

---

## Project Structure

```
time-app/
├── api/
│   ├── Dockerfile
│   └── ...
├── frontend/
│   ├── Dockerfile
│   └── ...
├── docker-compose.yml        # local dev (builds from source + bind mounts)
└── docker-compose.pub.yml    # run from pre-built Docker Hub images
```

---

## Running Locally

```bash
# Build and start all services from source
docker compose up --build

# Or run using pre-built images from Docker Hub
docker compose -f docker-compose.pub.yml up
```

| Service  | URL                      |
|----------|--------------------------|
| Frontend | http://localhost:3000    |
| API      | http://localhost:5555    |
| Adminer  | http://localhost:8888    |

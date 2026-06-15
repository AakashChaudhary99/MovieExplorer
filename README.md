# MovieExplorer

**MovieExplorer** is a full-stack movie directory application. It features a fast **FastAPI** backend database server with structured SQLite data storage and an interactive **React** SPA frontend dashboard that enables deep filtering, browsing, and cast profiling.

---

## Architecture

- **Frontend (`/movie-frontend`)**: Built with React, Vite, Lucide Icons, and Vanilla CSS. Serves a responsive, dark-mode single-page application.
- **Backend (`/movie-backend`)**: Built with FastAPI, SQLModel (SQLAlchemy + Pydantic), and SQLite. Provides documented REST API endpoints, automated migrations, and seed data.
- **Containerization**: Orchestrated using Docker and Docker Compose for seamless environment provisioning.

---

## Quick Start with Docker Compose

Running the entire stack with Docker Compose is the recommended way to get the app running quickly. It will automatically build both services, set up the network, mount volumes to persist the database, and map the ports.

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### 1. Launch the Application

From the project root directory (`MovieExplorer`), run the following command in your terminal:

```bash
docker compose up --build -d
```

- `--build` ensures that any local updates to code are compiled into the images.
- `-d` runs the stack in detached mode (in the background).

### 2. Access the Services

Once the containers are up and running, you can access the following services in your browser:

- **Frontend Client**: [http://localhost:8080](http://localhost:8080)
- **Backend REST API**: [http://localhost:8000](http://localhost:8000)
- **Interactive Swagger Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

### 3. Stop the Application

To shut down and clean up the containers, run:

```bash
docker compose down
```

---

## Data Persistence

The backend persists the SQLite database file (`movies.db`) and uploaded movie covers locally on your host machine under the `/movie-backend` folder via volume mounts. This ensures your seeded database and dynamic additions are not lost when the Docker containers are stopped or removed.

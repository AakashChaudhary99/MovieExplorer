# MovieExplorer Frontend

This is the web client interface for the **MovieExplorer** platform, built as a single-page application (SPA) using **React**, **Vite**, and **Vanilla CSS**. It communicates with the FastAPI backend to retrieve movies, cast details, director information, and support complex filtering behaviors.

---

## Features

- **Dynamic Movie Catalog**: Interactive grid display of movies complete with titles, release years, cover artwork, and director associations.
- **Advanced Filtering**:
  - Filter by Genre (dynamically loaded from the database).
  - Search by Director's name.
  - Filter by release year.
  - Filter by specific Actors.
  - Universal full-text search matching titles, actors, directors, and genres.
- **Detailed Actor Profiles**: View date of birth and all movies starred in by the selected actor.
- **Detailed Director Profiles**: View movies directed by the selected director.
- **Resilient Image Fallback**: Automatically provides high-quality fallback visual placeholders when movie poster images fail to load or are missing.
- **Premium Design Aesthetics**: Features a modern, sleek dark-themed workspace layout with smooth transitions, customized card components, and clean typography.

---

## Local Setup

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (v9 or higher)

### 1. Install Dependencies

Navigate to the `movie-frontend` directory and install the required npm packages:

```bash
cd movie-frontend
npm install
```

### 2. Run the Development Server

Start the Vite local development server:

```bash
npm run dev
```

The application will run locally on [http://localhost:5173](http://localhost:5173) by default.

### 3. Build for Production

Compile and bundle the frontend into optimized static files:

```bash
npm run build
```

This generates a `/dist` folder containing HTML, CSS, and JS assets which can be statically served by any web server (like Nginx).

---

## Running with Docker

### 1. Build the Docker Image
To build the Docker image, pass the backend URL as a build argument so Vite embeds it during compilation:

```bash
# If running command from inside 'movie-frontend' directory
docker build --build-arg VITE_BACKEND_URL=http://localhost:8000 -t movie-frontend .
```

### 2. Run the Docker Container
Map the container's Nginx port `80` to your host machine's port `8080`:

```bash
docker run -d -p 8080:80 --name movie-frontend movie-frontend
```

The app will then be accessible at [http://localhost:8080](http://localhost:8080).

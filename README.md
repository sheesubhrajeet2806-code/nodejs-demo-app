# Node.js Demo App – DevOps CI/CD Pipeline

## Project Overview

This project demonstrates an automated CI/CD pipeline using GitHub Actions and Docker.

Whenever new code is pushed to the `main` branch, GitHub Actions automatically runs application tests, builds a Docker image, and pushes the image to DockerHub.

## Technologies Used

- Node.js
- Express.js
- Docker
- DockerHub
- GitHub
- GitHub Actions

## Project Structure

```text
nodejs-demo-app/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── test/
│   └── app.test.js
│
├── app.js
├── server.js
├── package.json
├── Dockerfile
└── README.md
```

## Application Features

- Node.js application using Express.js.
- Homepage API displaying application information.
- Health check API endpoint.
- Automated application testing.
- Docker image creation.
- Automatic DockerHub image deployment using GitHub Actions.

## API Endpoints

| Endpoint | Description |
|---|---|
| `/` | Displays application information |
| `/health` | Checks application health |

## Run Application Locally

### 1. Clone the repository

```bash
git clone https://github.com/sheesubhrajeet2806-code/nodejs-demo-app.git
```

### 2. Navigate to the project

```bash
cd nodejs-demo-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npm start
```

The application will run at:

```text
http://localhost:3000
```

## Run Tests

Execute the following command:

```bash
npm test
```

## Docker Configuration

The project uses a Dockerfile to create a container image of the Node.js application.

### DockerHub Repository

https://hub.docker.com/r/subhrosapple/nodejs-demo-app

### Pull Docker Image

```bash
docker pull subhrosapple/nodejs-demo-app:latest
```

### Run Docker Container

```bash
docker run -d -p 3000:3000 --name nodejs-demo-app subhrosapple/nodejs-demo-app:latest
```

Access the application:

```text
http://localhost:3000
```

## CI/CD Pipeline – GitHub Actions

The workflow is configured in:

`.github/workflows/main.yml`

The pipeline performs the following steps:

1. Detects code changes pushed to the `main` branch.
2. Checks out the source code.
3. Sets up Node.js 20.
4. Installs application dependencies.
5. Runs automated tests.
6. Builds the Docker image.
7. Logs in to DockerHub securely.
8. Pushes the Docker image to DockerHub with the `latest` tag.

The Docker build and push job runs only after the test job succeeds.

## GitHub Secrets Configuration

The following repository secrets are configured for secure DockerHub authentication:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

Sensitive credentials are stored in GitHub Actions Secrets and are not exposed in the workflow file.

## Pipeline Execution Result

The GitHub Actions workflow was executed successfully.

- Node.js application tests: Passed
- Docker image build: Passed
- DockerHub authentication: Successful
- Docker image push: Successful

DockerHub image:

`subhrosapple/nodejs-demo-app:latest`

## Project Repository

GitHub:

https://github.com/sheesubhrajeet2806-code/nodejs-demo-app

DockerHub:

https://hub.docker.com/r/subhrosapple/nodejs-demo-app

---

**Project:** DevOps Internship Task 1  
**Task:** Automate Code Deployment Using CI/CD Pipeline  
**Status:** Successfully Completed

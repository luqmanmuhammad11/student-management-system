# Student Management System

A beginner-friendly containerized Student Management System:
- Frontend: HTML/CSS/JavaScript served by Nginx
- Backend: Node.js + Express REST API
- Database: MySQL 8

## Requirements
Ubuntu, Git, Docker Engine, and Docker Compose plugin.

## Run locally
```bash
docker compose up --build -d
docker compose ps
```
Open http://localhost:8080

Add, view, and delete students in the browser.

## Useful commands
```bash
docker compose logs -f
docker compose logs -f backend
docker compose down
# Stop containers and remove the database volume (WARNING: deletes stored student data)
docker compose down -v
```

## Images
```bash
docker image ls
```
Compose builds:
- `student-management-frontend:local`
- `student-management-backend:local`

MySQL uses the official `mysql:8.0` image.

## Push source code to GitHub
Create an empty GitHub repository, then from this folder:
```bash
git init
git add .
git commit -m "Initial Student Management System"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## GitHub Actions -> Amazon ECR
The workflow `.github/workflows/build-and-push-ecr.yml` builds and pushes the frontend and backend images to two ECR repositories whenever code is pushed to `main`.

Before enabling it:
1. Create two ECR repositories: `student-management-frontend` and `student-management-backend`.
2. Configure AWS IAM GitHub OIDC trust for your GitHub repository.
3. Add GitHub repository variables:
   - `AWS_REGION` (for example `us-east-1`)
   - `AWS_ROLE_TO_ASSUME` (the IAM role ARN trusted by GitHub OIDC)
4. Ensure that IAM role has permission to authenticate to ECR and push images to those two repositories.

The workflow uses GitHub OIDC; do not put long-lived AWS access keys in the repository.

## Notes
This is a learning/demo application. Before production use, add authentication, input validation, secrets management, database backups, and HTTPS. Change the demo database password before deployment.

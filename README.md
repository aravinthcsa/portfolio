# Aravinthraj S — DevOps portfolio

Responsive static portfolio based on the supplied resume. Professional project summaries are not public source-code repositories. Kubernetes/EKS is listed as working knowledge. No external frontend dependencies.

## Privacy before publishing
The included original resume PDF contains your phone number, email and certification ID. Replace `resume/resume.pdf` with a public-safe version if desired. The website displays your professional email but not your phone or certification ID. Do not publish employer source code or credentials.

## Local preview
From this directory run `python -m http.server 8000` and open http://localhost:8000. Or run `docker compose up --build -d` and open http://localhost:8080. Stop with `docker compose down`.

## Publish on GitHub Pages
Create a public repository named `devops-portfolio`. In Git Bash from this directory:

```sh
git init
git branch -M main
git add .
git commit -m "Create DevOps portfolio"
git remote add origin https://github.com/aravinthcsa/devops-portfolio.git
git push -u origin main
```

In GitHub repository Settings > Pages > Build and deployment, choose GitHub Actions. In Actions, run the Validate and deploy portfolio workflow if the first run failed before Pages was enabled. Expected URL: https://aravinthcsa.github.io/devops-portfolio/ (not live until deployed). The workflow builds and smoke-tests the Docker image, then publishes static files on main. Pull requests validate only.

## Customize
Edit index.html for content, assets/style.css for theme, assets/main.js for interactions. Update the certification validity and experience as needed. The Nginx configuration serves HTTP; use an HTTPS reverse proxy or managed TLS for public container hosting. AWS, EKS and Jenkins deployment are not implemented in this starter.

## Profile photo
Replace `assets/profile.jpeg` to update the homepage portrait. The image is included in Docker and GitHub Pages deployments.

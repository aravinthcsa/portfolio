# Aravinthraj S — DevOps portfolio

Responsive static portfolio based on the supplied resume. Professional project summaries are not public source-code repositories. The interactive GitOps simulation illustrates the target architecture. Six tools are hands-on projects. Nexus integration is in progress and SonarQube is planned. Fonts, scripts and icons are served locally.

## Privacy before publishing
The included original resume PDF contains your phone number, email and certification ID. Replace `resume/resume.pdf` with a public-safe version if desired. The website displays your professional email but not your phone or certification ID. Do not publish employer source code or credentials.

## Local preview
From this directory run `python -m http.server 8000` and open http://localhost:8000. Or run `docker compose up --build -d` and open http://localhost:8080. Stop with `docker compose down`.

## Publish on GitHub Pages
In GitHub repository Settings > Pages > Build and deployment, choose GitHub Actions. In Actions, run the Validate and deploy portfolio workflow if the first run failed before Pages was enabled. Expected URL: https://aravinthcsa.github.io/portfolio/ (not live until deployed). The workflow builds and smoke-tests the Docker image, then publishes static files on main. Pull requests validate only.

## Customize
Edit index.html for content, assets/style.css for theme, assets/main.js for interactions. Update the certification validity and experience as needed. The Nginx configuration serves HTTP; use an HTTPS reverse proxy or managed TLS for public container hosting. AWS, EKS and Jenkins deployment are not implemented in this starter.

## Profile photo
Replace `assets/profile.jpeg` to update the homepage portrait. The image is included in Docker and GitHub Pages deployments.

## Assets

Manrope and IBM Plex Mono are distributed with their licenses in assets. Technology marks come from [Devicon](https://github.com/devicons/devicon), [Iconify](https://iconify.design/) (Logos and MDI), [kOps](https://github.com/kubernetes/kops/tree/master/docs/img), [Image Updater](https://github.com/argoproj-labs/argocd-image-updater/tree/master/docs/assets) and [selfh.st/icons](https://github.com/selfhst/icons) (Sonatype Nexus Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). AWS lettering uses white for the dark background.

# LLM Cloud Deployment with Terraform

I packaged a Flask app with Docker and deployed it to Google Cloud Run. The service is defined in Terraform. The version that is live now was built in Google Cloud Shell and deployed with the `gcloud` command.

I’m Ibrahim Alborno. I completed this cloud computing coursework at the University of Missouri–Kansas City in July 2025.

## What I did

I set up IAM access, stored the image in Artifact Registry and deployed the service in us-central1. I also worked on monitoring, alerts and cost review. I added a service dashboard and a Flask health check to the repository. The app contains no model inference code.

[Visit the live app](https://llm-service-658946204211.us-central1.run.app)

## Repository guide

- In `app/`, I used `Dockerfile` to install dependencies from `requirements.txt` and run `app.py` on port 8080.
- In `terraform/`, I defined the Google provider and Cloud Run service in `main.tf`, inputs in `variables.tf` and the URL output in `outputs.tf`.
- I documented the [deployment steps](docs/deployment-steps.md) and [costs](docs/costs.md).
- The [project website](site/index.html) uses `site/styles.css` and `site/script.js`.

## Access and monitoring

I used service accounts for Cloud Build and Compute and enabled public access for the demo. Both accounts have broad roles, including Cloud Run Admin and Storage Admin, so this is not least privilege. I used Cloud Monitoring dashboards, Cloud Logging and a CPU alert policy. The CPU alert watches virtual machines, not this app, and it notifies no one. A $5 monthly budget sends email alerts. I added it after the class. The Terraform files here cover the service configuration. They omit IAM, build and monitoring resources.

## Tools

Python, Flask, Docker, Docker Desktop, Terraform, Google Cloud, Cloud Build, Artifact Registry, Cloud Run, GCP IAM, Cloud Monitoring, Cloud Logging, Billing Overview, FinOps Hub, AWS

I studied AWS networking, compute, storage, databases and load balancing separately during the coursework.

## What I learned

- I learned how much deployment depends on identities and permissions.
- I learned to use Terraform outputs to make deployments repeatable.
- I learned to set up monitoring and billing from the start.

## Future improvements

I would use Secret Manager for API keys, add a VPC connector for private resources and automate builds and deployments from commits.

[My other projects](https://github.com/ibrahimalborno)

## Dashboard

I serve the dashboard from `app/templates/index.html` with CSS and JavaScript in `app/static/`. I check Flask once on page load and again when I select **Run health check**. I use the GitHub README as the project overview unless I set `PROJECT_URL` to my published site URL. This dashboard is what the live app shows. A later change to `app/` needs a new image and a new Cloud Run revision before it appears there.

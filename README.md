# LLM Cloud Deployment with Terraform

I packaged a Flask app with Docker and deployed it to Google Cloud Run with Terraform.

I’m Ibrahim Alborno. I completed this cloud computing coursework at the University of Missouri–Kansas City in July 2025.

## What I did

I set up IAM access, pushed the image to Artifact Registry and deployed the service in us-central1. I also worked on monitoring, alerts and cost review. The Flask code here returns a status message. It contains no model inference code.

[Visit the live app](https://llm-service-658946204211.us-central1.run.app)

## Repository guide

- In `app/`, I used `Dockerfile` to install dependencies from `requirements.txt` and run `app.py` on port 8080.
- In `terraform/`, I defined the Google provider and Cloud Run service in `main.tf`, inputs in `variables.tf` and the URL output in `outputs.tf`.
- I documented the [deployment steps](docs/deployment-steps.md) and [costs](docs/costs.md).
- The [project website](site/index.html) uses `site/styles.css` and `site/script.js`.

## Access and monitoring

I scoped permissions for the Cloud Build and Compute service accounts and enabled public access for the demo. I used Cloud Monitoring dashboards, Cloud Logging and a CPU alert policy. The Terraform files here cover the service configuration. They omit IAM, build and monitoring resources.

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

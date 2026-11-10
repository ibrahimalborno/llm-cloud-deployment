# LLM Cloud Deployment with Terraform

Containerized LLM web app deployed to Google Cloud Run with Terraform, with supporting AWS infrastructure, IAM access controls, and cloud monitoring.

> **Author:** Ibrahim Alborno, Computer Science student, University of
> Missouri–Kansas City (BS Computer Science, Dec 2025; MS Computer Science
> in progress).
>
> **Purpose:** Coursework project for a cloud computing class. This
> repository holds the application code and the Terraform configuration
> used to deploy an LLM-powered web service to Google Cloud, covering
> infrastructure as code, container deployment, identity and access
> management, monitoring, and cost control.

---

## Status

Completed coursework project (July 2025). The application container was
built with Docker, pushed to Google Artifact Registry, and deployed to
Cloud Run in us-central1 using Terraform. The deployed service is live at
https://llm-service-658946204211.us-central1.run.app.

---

## Overview

This project deploys a small LLM-powered web application to the cloud
using infrastructure as code. Terraform provisions the Google Cloud side:
a Cloud Run service running a container image stored in Artifact
Registry, deployed through Cloud Build. The coursework also covered AWS
fundamentals (VPC, EC2, EBS, RDS, and load balancing) alongside the GCP
deployment.

The work was done in weekly stages: IAM and VPC setup first, then
building and pushing the Docker image, then deploying the container to
Cloud Run, and finally monitoring, alerting, and cost review.

## Objectives

1. Provision cloud infrastructure with Terraform instead of manual
   console work.
2. Build a Docker image of the application and push it to Artifact
   Registry.
3. Deploy the container to Cloud Run and verify the service is healthy.
4. Apply IAM least privilege with scoped service accounts.
5. Set up monitoring dashboards, logging, and a CPU alert policy.
6. Track cloud spend with billing dashboards and budget alerts.

## Tools & Technologies

| Category | Tools / Technologies |
| -------- | -------------------- |
| Cloud platforms | Google Cloud (Cloud Run, Cloud Build, Artifact Registry, Cloud Monitoring, Cloud Logging), AWS (VPC, EC2, EBS, RDS, Load Balancer) |
| Infrastructure as code | Terraform (google provider) |
| Containers | Docker, Docker Desktop |
| Identity & security | GCP IAM, service accounts, HTTPS by default on Cloud Run |
| Monitoring & cost | Cloud Monitoring dashboards, Cloud Logging, alert policies, Billing Overview, FinOps Hub, budget alerts |

## Architecture

Deployment flow: Terraform provisions the infrastructure, Cloud Build
builds the container, the image is stored in Artifact Registry, and
Cloud Run serves the application to users.

```text
Terraform ──► Cloud Build ──► Artifact Registry ──► Cloud Run ──► User
```

- `terraform/` holds the provider configuration, the Cloud Run service
  resource, and an output returning the deployed app's public URL.
- The Cloud Run service name is `llm-service`, deployed in us-central1.
- The container image path is
  `us-central1-docker.pkg.dev/llm-iac-project/llm-repo/llm-service`.

## Security Considerations

- **Least privilege IAM:** service accounts were given only the roles
  the deployment needed (Cloud Build and Compute service accounts).
- **No hardcoded secrets:** no credentials or secrets are stored in the
  Terraform files; authentication comes from pre-authenticated service
  accounts in the CLI session. Secret Manager integration was noted as
  a future improvement.
- **HTTPS by default:** Cloud Run enforces HTTPS, protecting data in
  transit.
- **Public access was for demo purposes:** unauthenticated access was
  enabled to demonstrate the service and can be revoked.

## Challenges & Lessons Learned

The project ran across four weeks of lab work. The main lessons were
practical ones: how much of a cloud deployment is identity and
permissions rather than the application itself, how Terraform outputs
make a deployment repeatable, and how monitoring and billing need to be
set up from the start rather than added at the end. Total spend for July
1–24, 2025 was $70.78, tracked in the Billing Overview with budget
alerts enabled.

## Future Improvements

- Integrate Google Secret Manager for API keys and tokens.
- Add a VPC connector so Cloud Run can reach private resources.
- Add CI/CD so image builds and deployments run from commits instead of
  manual steps.

## Repository Structure

```text
llm-cloud-deployment/
├── app/          (application code and requirements)
├── terraform/    (Terraform configuration for the Cloud Run deployment)
└── README.md
```

## Related Project

My other projects are on my main GitHub account:
https://github.com/ibrahimalborno

- **Enterprise Hybrid Cloud Security Engineering Lab:** hybrid AWS and
  Azure security lab built with Terraform, Ansible, and security
  monitoring.
- **Cyber Defense & SOC Detection Engineering Platform:** SIEM
  monitoring, IDS detection, and incident response lab.
- **Secure Multi-Site Enterprise Network:** multi-site network design
  with VLANs, OSPF, BGP, and IPsec VPNs.

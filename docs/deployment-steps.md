# Deployment steps

1. **Package** (Docker and Cloud Build) — I planned to build the Docker image with Cloud Build. It shows 14 runs: 13 failed and one was cancelled. At least one failed because it was not allowed to save its image. The live image did not come from any of those runs, and how it was made is not recorded. The Dockerfile installs Flask from `requirements.txt` and starts `app.py`.
2. **Store** (Artifact Registry) — The image is stored in a repository named `llm-repo` in `us-central1`. Cloud Run pulls it from there.
3. **Deploy** (Terraform and Cloud Run) — `llm-service` runs in `us-central1`. The version that is live now was deployed with the `gcloud` command. The Terraform files define the same service, direct 100% of traffic to the latest revision and define the service URL as the output `cloud_run_url`.
4. **Environment and scaling** (Terraform) — I configured `project_id`, `region` and `image_url` as Terraform inputs. The configuration sets no container environment variables or explicit scaling limits. [To add if used outside Terraform: environment variable names and scaling settings.]
5. **Test** (Flask) — I can check the service by opening the service URL. In the repository version, I can select Run health check to request `/health` and measure the round trip.
6. **Track costs** (Billing Overview) — I tracked spending in Billing Overview. No budget alerts are set now. Whether any were set during the class is not recorded.

[Visit the live app](https://llm-service-658946204211.us-central1.run.app)

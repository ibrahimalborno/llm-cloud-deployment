# Deployment steps

1. **Package** (Docker and Cloud Build) — I used Cloud Build to build the Docker image. The Dockerfile installs Flask from `requirements.txt` and starts `app.py`.
2. **Push** (Artifact Registry) — I pushed the image to `us-central1-docker.pkg.dev/llm-iac-project/llm-repo/llm-service`.
3. **Deploy** (Terraform and Cloud Run) — I deployed `llm-service` in `us-central1`. Terraform directs 100% of traffic to the latest revision and returns the service URL as `cloud_run_url`.
4. **Environment and scaling** (Terraform) — I configured `project_id`, `region` and `image_url` as Terraform inputs. The configuration sets no container environment variables or explicit scaling limits. [To add if used outside Terraform: environment variable names and scaling settings.]
5. **Test** (Flask) — I can check the service by opening the service URL. In the repository version, I can select Run health check to request `/health` and measure the round trip.
6. **Track costs** (Billing Overview) — I tracked spending in Billing Overview with budget alerts enabled.

[Visit the live app](https://llm-service-658946204211.us-central1.run.app)

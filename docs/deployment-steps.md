# Deployment steps

1. **Package** (Docker and Cloud Build) — I planned to build the Docker image with Cloud Build. It shows 14 runs: 13 failed and one was cancelled. At least one failed because it was not allowed to save its image. The live image did not come from any of those runs. It was built with Docker in Google Cloud Shell from the `app/` folder. The Dockerfile installs Flask from `requirements.txt` and starts `app.py`.
2. **Store** (Artifact Registry) — The image was pushed to Artifact Registry. It is stored in a repository named `llm-repo` in `us-central1`. Cloud Run pulls it from there.
3. **Deploy** (Terraform and Cloud Run) — `llm-service` runs in `us-central1`. The version that is live now was deployed with `gcloud run deploy`. The Terraform files define the same service, direct 100% of traffic to the latest revision and define the service URL as the output `cloud_run_url`.
4. **Environment and scaling** (Terraform and Cloud Run) — I configured `project_id`, `region` and `image_url` as Terraform inputs. The configuration sets no container environment variables or explicit scaling limits. The live service, deployed outside Terraform, also has no environment variables set. It runs 0 to 20 instances with up to 80 requests at a time on each. Each instance has 1 CPU and 512 MiB of memory, listens on port 8080 and has startup CPU boost on. Requests time out after 300 seconds. The service uses the default Compute service account.
5. **Test** (Flask) — I can check the service by opening the service URL. On the dashboard, I can select Run health check to request `/health` and measure the round trip.
6. **Track costs** (Billing Overview) — I tracked spending in Billing Overview. A $5 monthly budget sends email alerts. I added it after the class. Whether any budget alerts were set during the class is not recorded.

[Visit the live app](https://llm-service-658946204211.us-central1.run.app)

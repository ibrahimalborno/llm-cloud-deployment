import os

from flask import Flask, jsonify, render_template

app = Flask(__name__)


@app.get("/")
def home():
    return render_template(
        "index.html",
        project_url=os.getenv("PROJECT_URL") or
        "https://github.com/ibrahimalborno/llm-cloud-deployment#readme",
    )


@app.get("/health")
def health():
    response = jsonify(status="ok")
    response.headers["Cache-Control"] = "no-store"
    return response


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "8080")))

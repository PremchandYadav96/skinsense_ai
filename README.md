# SkinSense AI

SkinSense AI is a web application that allows users to analyze their skin by uploading a photo. It provides a simulated analysis of skin health, including skin type, hydration, evenness, and more.

## Features

*   **User Authentication:** A simple login system to access the dashboard.
*   **Image Upload:** Upload a photo of your skin for analysis.
*   **Simulated Analysis:** Get a simulated analysis of your skin's health.
*   **Dashboard:** View your analysis results on a user-friendly dashboard.

## Local Development

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Create a virtual environment and activate it:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install the dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Run the Flask application:**
    ```bash
    python app.py
    ```

5.  Open your browser and navigate to `http://127.0.0.1:5000`.

## 🚀 Deployment Guide

### Backend (Flask)
Deploy the backend to [Render](https://render.com) or [Railway](https://railway.app).

**Example Render command:**
```bash
gunicorn app:app --bind 0.0.0.0:$PORT
```

### Frontend (Vercel)
Push the repository to GitHub, import it in Vercel, and deploy. Make sure the `vercel.json` file is present. You will also need to update the `fetch` URLs in `static/js/script.js` to point to your deployed backend URL.

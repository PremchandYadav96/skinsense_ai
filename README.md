# SkinSense AI

SkinSense AI is a web application that allows users to analyze their skin by uploading a photo. The application provides a simulated analysis of skin health, including metrics like hydration, evenness, and smoothness.

## Features

*   **User Authentication:** A dummy login system to access the dashboard.
*   **Image Upload:** Upload a skin image for analysis.
*   **Simulated Analysis:** Get a simulated skin analysis report.
*   **Responsive Design:** The application is designed to work on different screen sizes.

## Local Development

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/skinsense-ai.git
    cd skinsense-ai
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

4.  **Run the application:**
    ```bash
    flask run
    ```
    The application will be available at `http://127.0.0.1:5000`.

## Deployment on Render

This application is ready to be deployed on Render.

1.  **Create a new Web Service on Render.**
2.  **Connect your GitHub repository.**
3.  **Configure the build and start commands:**
    *   **Build Command:** `pip install -r requirements.txt`
    *   **Start Command:** `gunicorn --config gunicorn_config.py app:app`
4.  **Set the Environment Variables (if any).** This project does not require any environment variables.
5.  **Deploy the service.**

Render will automatically install the dependencies and start the application using the Gunicorn server.

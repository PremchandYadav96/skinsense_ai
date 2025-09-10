document.addEventListener("DOMContentLoaded", () => {
    // --- Page Elements ---
    const loginPage = document.getElementById("loginPage");
    const dashboardPage = document.getElementById("dashboardPage");

    // --- Login Elements ---
    const loginForm = document.getElementById("loginForm"); // Make sure your login <form> has this ID
    const emailInput = document.getElementById("email"); // Make sure your email <input> has this ID
    const passwordInput = document.getElementById("password"); // Make sure your password <input> has this ID

    // --- Dashboard Elements ---
    const imageInput = document.createElement('input');
    imageInput.type = 'file';
    imageInput.accept = 'image/*';
    imageInput.style.display = 'none'; // Hide the actual input

    const uploadArea = document.querySelector(".upload-area");
    const previewImage = document.querySelector(".upload-preview");
    const uploadBtn = document.querySelector(".upload-btn");
    const loadingSection = document.querySelector(".loading");
    const resultsSection = document.querySelector(".results-section");

    // Append the file input to the body
    document.body.appendChild(imageInput);

    // --- 1. Login Logic ---
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevent the form from submitting the traditional way
            const username = emailInput.value; // Using the email field as username
            const password = passwordInput.value;

            // Simple validation
            if (!username || !password) {
                alert("Please enter both username and password.");
                return;
            }

            // Fetch request to the backend
            fetch("http://127.0.0.1:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password
                }),
            })
            .then(res => {
                if (!res.ok) {
                    throw new Error('Network response was not ok');
                }
                return res.json();
            })
            .then(data => {
                if (data.status === "success") {
                    // Hide login and show dashboard with a smooth transition
                    loginPage.style.opacity = '0';
                    setTimeout(() => {
                        loginPage.style.display = "none";
                        dashboardPage.style.display = "block";
                        setTimeout(() => {
                            dashboardPage.style.opacity = '1';
                        }, 50); // Small delay to trigger transition
                    }, 500);
                } else {
                    alert(data.message); // Show error message from the server
                }
            })
            .catch(err => {
                console.error("Login failed:", err);
                alert("Login failed. Please check the console for more details.");
            });
        });
    }

    // --- 2. Image Upload & Preview Logic ---
    if (uploadArea) {
        uploadArea.addEventListener("click", () => {
            imageInput.click(); // Trigger the hidden file input
        });
    }

    imageInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                previewImage.src = event.target.result;
                previewImage.style.display = "block";
                uploadBtn.disabled = false; // Enable the analyze button
                // Hide the upload icon and text
                uploadArea.querySelector('i').style.display = 'none';
                uploadArea.querySelector('.upload-text').style.display = 'none';
                uploadArea.querySelector('.upload-subtext').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });

    // --- 3. Image Analysis Logic ---
    if (uploadBtn) {
        uploadBtn.addEventListener("click", () => {
            const file = imageInput.files[0];
            if (!file) {
                alert("Please select an image first!");
                return;
            }

            const formData = new FormData();
            formData.append("file", file);

            // Show loading animation and hide previous results
            loadingSection.style.display = "block";
            resultsSection.style.display = "none";

            fetch("http://127.0.0.1:5000/analyze", {
                    method: "POST",
                    body: formData,
                })
                .then(res => {
                    if (!res.ok) {
                        throw new Error(`HTTP error! status: ${res.status}`);
                    }
                    return res.json();
                })
                .then(data => {
                    loadingSection.style.display = "none";
                    if (data.error) {
                        alert(`Analysis failed: ${data.error}`);
                    } else {
                        displayResults(data);
                    }
                })
                .catch(err => {
                    console.error("Analysis failed:", err);
                    loadingSection.style.display = "none";
                    alert("An error occurred during analysis. Please try again.");
                });
        });
    }

    // --- 4. Display Results Function ---
    function displayResults(data) {
        // Ensure all result elements exist before trying to update them
        const resultImage = document.querySelector(".skin-image-result img");
        const skinType = document.querySelector(".skin-type");
        const scoreCircle = document.querySelector(".score-circle");

        if (resultImage) resultImage.src = data.imageUrl;
        if (skinType) skinType.textContent = data.skinType;
        if (scoreCircle) scoreCircle.textContent = data.overallScore;

        // Update all properties
        // Ensure you add these IDs to the corresponding ".property-value" divs in your HTML
        const propertyMap = {
            hydration: data.hydration,
            evenness: data.evenness,
            pores: data.pores,
            smoothness: data.smoothness,
            redness: data.redness,
            spots: data.spots,
        };

        for (const key in propertyMap) {
            const element = document.getElementById(`${key}-value`); // e.g., id="hydration-value"
            if (element) {
                element.textContent = propertyMap[key];
            }
        }

        resultsSection.style.display = "block";
    }
});
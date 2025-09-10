from playwright.sync_api import sync_playwright, expect

def run_verification(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    # 1. Navigate to the application
    page.goto("http://127.0.0.1:5000")

    # 2. Log in
    page.get_by_placeholder("Username (use 'admin')").fill("admin")
    page.get_by_placeholder("Password (use '1234')").fill("1234")
    page.get_by_role("button", name="Login").click()

    # 3. Wait for the dashboard to be visible
    dashboard = page.locator("#dashboardPage")
    expect(dashboard).to_be_visible()

    # 4. Upload an image
    upload_area = page.locator(".upload-area")

    # Set input files
    with page.expect_file_chooser() as fc_info:
        upload_area.click()
    file_chooser = fc_info.value
    file_chooser.set_files("jules-scratch/verification/dummy_image.jpg")

    # 5. Click the analyze button
    analyze_button = page.get_by_role("button", name="Analyze Skin")
    expect(analyze_button).to_be_enabled()
    analyze_button.click()

    # 6. Wait for the results to be visible
    results_section = page.locator(".results-section")
    expect(results_section).to_be_visible(timeout=10000)

    # 7. Take a screenshot
    page.screenshot(path="jules-scratch/verification/verification.png")

    browser.close()

with sync_playwright() as playwright:
    run_verification(playwright)

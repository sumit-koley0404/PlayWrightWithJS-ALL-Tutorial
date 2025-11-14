const { test, expect } = require('@playwright/test');

test('Broken links using page.on(response)', async ({ page }) => {

    const brokenLinks = [];

    // Listen for all responses
    page.on('response', async (response) => {
        const url = response.url();
        const status = response.status();

        console.log(`URL: ${url} --> Status: ${status}`);

        if (status >= 400) {
            brokenLinks.push({ url, status });
        }
    });

    // Visit the page
    await page.goto("https://testautomationpractice.blogspot.com/");

    console.log("\n❌ Broken Links Found:");
    console.log(brokenLinks);

    // Assertion
    expect(brokenLinks.length).toBe(0);
});

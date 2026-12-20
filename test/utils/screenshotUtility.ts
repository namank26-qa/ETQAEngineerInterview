
import fs from 'node:fs';
import path from 'node:path';
import { browser } from '@wdio/globals';
import allure from '@wdio/allure-reporter';

class ScreenshotUtility {

    private static readonly screenshotDirectory = path.resolve(
        process.cwd(),
        'screenshots'
    );

    public static async captureScreenshot(
        screenshotName: string
    ): Promise<void> {

        try {
            // Create screenshot directory if it doesn't exist
            if (!fs.existsSync(this.screenshotDirectory)) {
                fs.mkdirSync(this.screenshotDirectory, { recursive: true });
            }

            // Generate a timestamp for unique filenames
            const timestamp = new Date()
                .toISOString()
                .replace(/[:.]/g, '-');

            // Sanitize screenshot name
            const sanitizedName = screenshotName.replace(/[^a-zA-Z0-9-_]/g, '_');

            const fileName = `${sanitizedName}_${timestamp}.png`;

            const filePath = path.join(
                this.screenshotDirectory,
                fileName
            );

            // Capture browser screenshot as Base64
            const screenshotBase64 = await browser.takeScreenshot();

            // Convert Base64 into Buffer
            const screenshotBuffer = Buffer.from(
                screenshotBase64,
                'base64'
            );

            // Save screenshot locally
            fs.writeFileSync(filePath, screenshotBuffer);

            // Attach screenshot to Allure report
            allure.addAttachment(
                screenshotName,
                screenshotBuffer,
                'image/png'
            );

            console.log(`Screenshot saved: ${filePath}`);

        } catch (error) {
            console.error(
                `Unable to capture screenshot: ${screenshotName}`,
                error
            );

            // Don't hide the original test failure if screenshot capture fails
        }
    }
}

export default ScreenshotUtility;


import { ChainablePromiseElement } from 'webdriverio';
import ExceptionUtility from './exceptionUtility.utils.ts';

class ElementUtility {
    public static async setInputValue(
        element: ChainablePromiseElement,
        value: string | number,
        fieldName: string
    ): Promise<void> {
        try {
            await element.waitForDisplayed();
            await element.waitForEnabled();

            await element.click();
            await element.clearValue();
            await element.setValue(String(value));
        } catch (error) {
            ExceptionUtility.handleException(
                error,
                `Setting value in ${fieldName}`
            );
        }
    }
}

export default ElementUtility;

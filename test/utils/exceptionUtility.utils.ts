import {$} from '@wdio/globals';
import {ChainablePromiseElement} from 'webdriverio';

class ExceptionUtility{
    public static handleException(
        error:unknown,
        methodName: string
    ): never {
        const errorMessage = error instanceof Error
            ? error.message
            : String(error);

        const message = `Exception occurred in ${methodName}: ${errorMessage}`;

        console.error(message);

        throw new Error(message, { cause: error });
    }
}

export default ExceptionUtility;
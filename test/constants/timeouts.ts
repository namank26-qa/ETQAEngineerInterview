
/**
 * Centralized timeout configuration.
 * All values are specified in milliseconds.
 */
const TIMEOUTS = {
    // General WebDriver element wait
    ELEMENT_WAIT: 10000,

    // Cookie consent popup
    COOKIE_POPUP_WAIT: 5000,

    // Jasmine test execution timeout
    TEST_EXECUTION: 60000,

    // WebDriver connection retry timeout
    CONNECTION_RETRY: 120000
} as const;

export default TIMEOUTS;

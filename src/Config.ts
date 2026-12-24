/**
 * @file This file contains the global configuration read from the environment
 */

/** User-facing URL to expose */
export const URL_POLICY = process.env.URL_POLICY || "https://inform.everyone.wtf";

/** Use "we" and "our" in text as opposed to "I" and "my" */
export const USE_WE_INSTEAD_OF_I = !!process.env.USE_WE_INSTEAD_OF_I;

declare const process: {
    env: {
        URL_POLICY: string | undefined,
        USE_WE_INSTEAD_OF_I: string | undefined,
    }
}

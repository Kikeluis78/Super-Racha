/** Error capture and handling utilities */

let lastCapturedError: Error | null = null;

/**
 * Capture errors during server-side rendering or execution
 */
export function captureError(error: Error, context?: Record<string, unknown>): void {
  lastCapturedError = error;
  console.error("[Error Capture]", { error, context });
}

/**
 * Consume the last captured error (clears it after retrieval)
 */
export function consumeLastCapturedError(): Error | null {
  const error = lastCapturedError;
  lastCapturedError = null;
  return error;
}

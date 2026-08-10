/** Error reporting utility for the app */

interface ErrorContext {
  boundary?: string;
  [key: string]: unknown;
}

/**
 * Report errors to monitoring service
 * @param error The error object to report
 * @param context Additional context about the error
 */
export function reportLovableError(error: Error, context: ErrorContext = {}): void {
  // TODO: Integrate with error tracking service (Sentry, LogRocket, etc.)
  console.error("[Lovable Error Report]", {
    message: error.message,
    stack: error.stack,
    context,
  });
}

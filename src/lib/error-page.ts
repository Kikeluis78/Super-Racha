/** Error page component and utilities */

export function renderErrorPage(error?: Error): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Error</title>
        <style>
          body {
            font-family: system-ui, -apple-system, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            background: #f1f5f9;
          }
          .error-container {
            background: white;
            border-radius: 8px;
            padding: 32px;
            max-width: 500px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          }
          h1 { color: #1e293b; margin-top: 0; }
          p { color: #64748b; }
        </style>
      </head>
      <body>
        <div class="error-container">
          <h1>An error occurred</h1>
          ${error ? `<p>${error.message}</p>` : "<p>Something went wrong. Please try again later.</p>"}
        </div>
      </body>
    </html>
  `;
}

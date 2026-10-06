/**
 * Central configuration for the LeetVari frontend.
 *
 * We use the /api proxy (handled by next.config.ts rewrites) to route
 * requests to the backend. This avoids CORS and Mixed Content issues
 * when accessing an HTTP backend from an HTTPS Vercel deployment.
 */
export const API_URL = "/api";

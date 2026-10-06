/**
 * Central configuration for the LeetVari frontend.
 *
 * NEXT_PUBLIC_API_URL must be set in Vercel's environment variables
 * (e.g. "http://20.215.190.250") so the frontend knows where the
 * backend lives.  During local development it falls back to the
 * /api proxy (handled by next.config.ts rewrites).
 */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "/api";

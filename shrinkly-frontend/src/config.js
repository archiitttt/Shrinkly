// Centralized config — reads from Vite environment variables
// To override, edit .env (dev) or .env.production (prod)

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

/**
 * Build the public-facing short URL for a given short code.
 * Uses the frontend origin so users share links like:
 *   http://localhost:5173/OTrK7GfRse
 * The frontend catches this route and redirects via the backend.
 */
export const buildShortUrl = (shortCode) => `${window.location.origin}/${shortCode}`;

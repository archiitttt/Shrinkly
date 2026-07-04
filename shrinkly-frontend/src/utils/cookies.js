// Cookie helpers for JWT token storage
// Note: true HttpOnly cookies must be set by the server via Set-Cookie header.
// This utility sets Secure + SameSite=Strict cookies from the client side.
// For full HttpOnly support, configure your backend to set the cookie on login
// and the frontend will automatically send it via withCredentials: true.

const TOKEN_NAME = 'shrinkly_token';

export function setTokenCookie(token) {
  const isSecure = window.location.protocol === 'https:';
  let cookie = `${TOKEN_NAME}=${encodeURIComponent(token)}; path=/; SameSite=Strict; max-age=${60 * 60 * 24 * 7}`; // 7 days
  if (isSecure) {
    cookie += '; Secure';
  }
  document.cookie = cookie;
}

export function getTokenCookie() {
  const match = document.cookie.match(new RegExp(`(?:^|; )${TOKEN_NAME}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function removeTokenCookie() {
  document.cookie = `${TOKEN_NAME}=; path=/; max-age=0; SameSite=Strict`;
}

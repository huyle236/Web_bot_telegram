export const ADMIN_AUTH_SESSION_KEY = "dudos.admin.authenticated";

export function isAdminAuthenticated() {
  return typeof window !== "undefined" && window.sessionStorage.getItem(ADMIN_AUTH_SESSION_KEY) === "true";
}

export function setAdminAuthenticated() {
  window.sessionStorage.setItem(ADMIN_AUTH_SESSION_KEY, "true");
}

export function clearAdminAuthenticated() {
  window.sessionStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
}

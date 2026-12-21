const ADMIN_AUTH_KEY = "sanacare-admin-auth";
const ADMIN_AUTH_EVENT = "sanacare-admin-auth-changed";

const ADMIN_ID = "Manojrath";
const ADMIN_PASSWORD = "admin#6202";

export function isAdminAuthenticated() {
  return sessionStorage.getItem(ADMIN_AUTH_KEY) === "true";
}

export function loginAdmin(adminId, password) {
  const isValid =
    adminId.trim() === ADMIN_ID && password === ADMIN_PASSWORD;

  if (!isValid) {
    return false;
  }

  sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
  window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  return true;
}

export function logoutAdmin() {
  sessionStorage.removeItem(ADMIN_AUTH_KEY);
  window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
}

export function subscribeToAdminAuth(onChange) {
  window.addEventListener(ADMIN_AUTH_EVENT, onChange);
  return () => window.removeEventListener(ADMIN_AUTH_EVENT, onChange);
}

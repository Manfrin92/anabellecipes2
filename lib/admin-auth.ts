const ADMIN_AUTH_KEY = "admin-authenticated";

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.sessionStorage.getItem(ADMIN_AUTH_KEY) === "1";
}

export function setAdminAuthenticated(value: boolean): void {
  if (typeof window === "undefined") {
    return;
  }

  if (value) {
    window.sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
    return;
  }

  window.sessionStorage.removeItem(ADMIN_AUTH_KEY);
}

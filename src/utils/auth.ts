export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null; 
  return localStorage.getItem("nanushka_accessToken"); 
}

export function requireAuth(): boolean {
  const token = getAccessToken();
  return !!token; 
}

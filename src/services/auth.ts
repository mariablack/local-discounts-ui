import type {
  AuthResponse,
  LoginPayload,
  LoginResponse,
  SignupPayload,
} from "../types/auth";

const SIGNUP_URL = "http://kitrofresh.localhost:8080/api/auth/signup";
const LOGIN_URL = "http://kitrofresh.localhost:8080/api/auth/login";

const postJson = async <T>(url: string, payload: unknown): Promise<T> => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-ID": "1",
    },
    body: JSON.stringify(payload),
  });

  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const message =
      (data && typeof data === "object" && "message" in data && data.message) ||
      `Request failed with status ${response.status}`;
    return {
      message,
      success: false,
    } as T;
  }

  return data as T;
};

export const signup = async (payload: SignupPayload): Promise<AuthResponse> =>
  postJson<AuthResponse>(SIGNUP_URL, payload);

export const login = async (payload: LoginPayload): Promise<LoginResponse> =>
  postJson<LoginResponse>(LOGIN_URL, payload);

export const authEndpoints = {
  signup: SIGNUP_URL,
  login: LOGIN_URL,
};

import type {
  AuthResponse,
  LoginPayload,
  LoginResponse,
  SignupPayload,
} from "../types/auth";

const SIGNUP_URL = "http://kitrofresh.localhost:8080/api/auth/signup";
const LOGIN_URL = "http://kitrofresh.localhost:8080/api/auth/login";
const VERIFY_EMAIL_URL = "http://kitrofresh.localhost:8080/api/auth/verify-email";
const FORGOT_PASSWORD_URL =
  "http://kitrofresh.localhost:8080/api/auth/forgot-password";
const RESET_PASSWORD_URL =
  "http://kitrofresh.localhost:8080/api/auth/reset-password";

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

export const verifyEmail = async (token: string): Promise<AuthResponse> => {
  const url = `${VERIFY_EMAIL_URL}?token=${encodeURIComponent(token)}`;
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "X-Tenant-ID": "1",
    },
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
    };
  }

  return (data as AuthResponse) ?? { message: "Email verified", success: true };
};

export const forgotPassword = async (email: string): Promise<AuthResponse> =>
  postJson<AuthResponse>(FORGOT_PASSWORD_URL, { email });

export const resetPassword = async (
  token: string,
  newPassword: string
): Promise<AuthResponse> => {
  const url = `${RESET_PASSWORD_URL}?token=${encodeURIComponent(token)}`;
  return postJson<AuthResponse>(url, { newPassword });
};

export const authEndpoints = {
  signup: SIGNUP_URL,
  login: LOGIN_URL,
  verifyEmail: VERIFY_EMAIL_URL,
  forgotPassword: FORGOT_PASSWORD_URL,
  resetPassword: RESET_PASSWORD_URL,
};

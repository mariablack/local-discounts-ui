import type {
  AuthResponse,
  LoginPayload,
  LoginResponse,
  SignupPayload,
  TenantRegisterPayload,
  TenantRegisterResponse,
} from "../types/auth";
import { API_BASE_URL } from "../utils/constants";

const AUTH_BASE = `${API_BASE_URL}/auth`;

const SIGNUP_URL = `${AUTH_BASE}/register`;
const LOGIN_URL = `${AUTH_BASE}/login`;
const VERIFY_EMAIL_URL = `${AUTH_BASE}/verify-email`;
const RESEND_VERIFICATION_URL = `${AUTH_BASE}/resend-verification`;
const FORGOT_PASSWORD_URL = `${AUTH_BASE}/forgot-password`;
const RESET_PASSWORD_URL = `${AUTH_BASE}/reset-password`;
const REFRESH_TOKEN_URL = `${AUTH_BASE}/refresh-token`;

const postJson = async <T>(url: string, payload: unknown): Promise<T> => {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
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

const TENANT_REGISTER_URL = `${API_BASE_URL}/tenants/register`;

export const registerTenant = async (
  payload: TenantRegisterPayload
): Promise<TenantRegisterResponse> =>
  postJson<TenantRegisterResponse>(TENANT_REGISTER_URL, payload);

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

export const resendVerificationMail = async (
  email: string
): Promise<AuthResponse> => {
  const body = new URLSearchParams({ email });
  const response = await fetch(RESEND_VERIFICATION_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      "X-Tenant-ID": "1",
    },
    body: body.toString(),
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

  return (
    (data as AuthResponse) ?? {
      message: "Verification mail sent.",
      success: true,
    }
  );
};

export const resetPassword = async (
  token: string,
  newPassword: string
): Promise<AuthResponse> => {
  const url = `${RESET_PASSWORD_URL}?token=${encodeURIComponent(token)}`;
  return postJson<AuthResponse>(url, { newPassword });
};

export const refreshToken = async (token: string): Promise<LoginResponse> => {
  const response = await fetch(REFRESH_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-ID": "1",
    },
    credentials: "include",
    body: JSON.stringify({ token }),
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

  return (
    (data as LoginResponse) ?? {
      message: "Token refreshed.",
      success: true,
      token,
    }
  );
};

export const authEndpoints = {
  signup: SIGNUP_URL,
  login: LOGIN_URL,
  verifyEmail: VERIFY_EMAIL_URL,
  resendVerification: RESEND_VERIFICATION_URL,
  forgotPassword: FORGOT_PASSWORD_URL,
  resetPassword: RESET_PASSWORD_URL,
  refreshToken: REFRESH_TOKEN_URL,
};

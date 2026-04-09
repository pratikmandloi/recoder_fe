import axios, { AxiosError } from "axios";
import {
  LoginCredentials,
  LoginResponse,
  ForgotPasswordCredentials,
  ForgotPasswordResponse,
  VerifyOtpCredentials,
  VerifyOtpResponse,
  ResetPasswordCredentials,
  ResetPasswordResponse,
} from "../types/auth";
import { DashboardSummary } from "@mrp/shared-types";
import {
  Meeting,
  Job,
  JobLog,
  Recording,
  Client,
  ApiResponse,
} from "../types/api";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("mrp_token="))
      ?.split("=")[1];

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear cookie
      document.cookie =
        "mrp_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
      // Clear localStorage if any user data exists
      localStorage.removeItem("mrp_user");
      // Redirect to login
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

/** Helper to handle API errors in the standard way **/
const handleApiError = (err: unknown) => {
  const error = err as AxiosError<{ message?: string }>;
  if (error.response) {
    throw new Error(
      error.response.data?.message || "An error occurred on the server.",
    );
  } else if (error.request) {
    throw new Error(
      "No response from the server. Please check your internet connection.",
    );
  } else {
    throw new Error(error.message || "An unexpected error occurred.");
  }
};

export default api;

/** Auth Services **/

export const loginUser = async (
  credentials: LoginCredentials,
): Promise<LoginResponse> => {
  try {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const requestPasswordReset = async (
  credentials: ForgotPasswordCredentials,
): Promise<ForgotPasswordResponse> => {
  try {
    const response = await api.post("/auth/forgot-password", credentials);
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const verifyOtp = async (
  credentials: VerifyOtpCredentials,
): Promise<VerifyOtpResponse> => {
  try {
    const response = await api.post("/auth/verify-otp", credentials);
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const resetPassword = async (
  credentials: ResetPasswordCredentials,
): Promise<ResetPasswordResponse> => {
  try {
    const response = await api.post("/auth/reset-password", credentials);
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const logoutUser = () => {
  // Clear cookie
  document.cookie = "mrp_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  // Clear localStorage if any user data exists
  localStorage.removeItem("mrp_user");
  // Redirect to login
  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
};

/** Data Services **/

export const getDashboardSummary = async (): Promise<
  ApiResponse<DashboardSummary>
> => {
  try {
    const response = await api.get("/dashboard/summary");
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const getMeetings = async (): Promise<ApiResponse<Meeting[]>> => {
  try {
    const response = await api.get("/meetings");
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const createMeeting = async (
  data: Partial<Meeting>,
): Promise<ApiResponse<Meeting>> => {
  try {
    const response = await api.post("/meetings", data);
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const getJobs = async (): Promise<ApiResponse<Job[]>> => {
  try {
    const response = await api.get("/jobs");
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const getJobLogs = async (
  jobId: string,
): Promise<ApiResponse<JobLog[]>> => {
  try {
    const response = await api.get(`/logs/${jobId}`);
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const getRecordings = async (): Promise<ApiResponse<Recording[]>> => {
  try {
    const response = await api.get("/recordings");
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

export const getClients = async (): Promise<ApiResponse<Client[]>> => {
  try {
    const response = await api.get("/clients");
    return response.data;
  } catch (err) {
    throw handleApiError(err);
  }
};

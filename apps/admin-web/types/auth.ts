export interface LoginCredentials {
  email: string;
  password?: string;
}

export interface LoginResponse {
  data: {
    token: string;
    user?: {
      id: string;
      email: string;
      name?: string;
    };
  };
  message?: string;
}

export interface ForgotPasswordCredentials {
  email: string;
}

export interface ForgotPasswordResponse {
  data?: any;
  message: string;
}

export interface VerifyOtpCredentials {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  data?: any;
  message: string;
}

export interface ResetPasswordCredentials {
  email: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface ResetPasswordResponse {
  data?: any;
  message: string;
}

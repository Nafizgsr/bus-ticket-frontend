export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
}

export interface AuthResponse {
  accessToken: string;
  expiresAt: string;
  userId: string;
  fullName: string;
  email: string;
  roles: string[];
}

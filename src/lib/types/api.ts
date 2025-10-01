export interface ApiResponse<T> {
    data?: T;
    message: string;
    statusCode: number;
  }
  
  export interface LoginResponse {
    access_token: string;
    user: {
      id: string;
      email: string;
      name: string;
      role: 'CUSTOMER' | 'VENDOR';
    };
  }
  
  export interface AuthUser {
    id: string;
    email: string;
    name: string;
    role: 'CUSTOMER' | 'VENDOR';
    username?: string;
  }
  
  export interface LoginRequest {
    email: string;
    password: string;
  }
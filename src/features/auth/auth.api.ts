import { http } from "../../lib/http";
import type { LoginResponse, SignupResponse, AccessTokenResponse } from "./auth.types";

export const authApi = {
  signup(email: string, password: string) {
    return http<SignupResponse>("/api/auth/signup", {
      method: "POST",
      body: { email, password },
    });
  },

  login(email: string, password: string) {
    return http<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
  },

  refresh() {
    return http<AccessTokenResponse>("/api/auth/refresh", {
      method: "POST",
    });
  },

  logout() {
    return http<{ message: string }>("/api/auth/logout", {
      method: "POST",
    });
  },
};

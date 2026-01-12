export type Role = "admin" | "user";

export type UserDTO = {
  id: string;
  email: string;
  role: Role;
};

export type LoginResponse = {
  accessToken: string;
  user: UserDTO;
};

export type SignupResponse = {
  message: string;
  userId: string;
};

export type AccessTokenResponse = {
  accessToken: string;
};

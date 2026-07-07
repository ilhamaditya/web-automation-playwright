export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface CreateUserRequest {
  name: string;
  job: string;
}

export interface CreateUserResponse {
  id: number;
  name: string;
  job: string;
}

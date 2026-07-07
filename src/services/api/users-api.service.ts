import { ApiClient } from '@services/api/api-client';
import { validateAgainstSchema } from '@validators/schema-validator';
import { CreateUserResponseSchema, GetUserResponseSchema } from '@schemas/api-user.schema';
import type { ApiUser, CreateUserRequest, CreateUserResponse } from '@shared/types/api.types';

/**
 * Domain-specific service on top of ApiClient. Step definitions call this,
 * never ApiClient directly, so the raw HTTP surface and response-shape
 * validation stay out of steps/*.ts.
 */
export class UsersApiService {
  constructor(private readonly client: ApiClient) {}

  async getUser(id: number): Promise<ApiUser> {
    const response = await this.client.get(`/users/${id}`);
    await this.client.expectStatus(response, 200);
    const json = await response.json();
    return validateAgainstSchema(GetUserResponseSchema, json, `GET /users/${id}`);
  }

  async createUser(request: CreateUserRequest): Promise<CreateUserResponse> {
    const response = await this.client.post('/users', request);
    await this.client.expectStatus(response, 201);
    const json = await response.json();
    return validateAgainstSchema(CreateUserResponseSchema, json, 'POST /users');
  }
}

import type {
  CreateSessionRequest,
  SessionResponse,
  SessionIntrospectResponse,
  ApiKeyIntrospectResponse,
  QuilttApiError,
} from './types';

const AUTH_BASE_URL = 'https://auth.quiltt.io/v1';

class QuilttApiClient {
  private apiKey: string;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Quiltt API key is required');
    }
    this.apiKey = apiKey;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${AUTH_BASE_URL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      let errorMessage = `Request failed with status ${response.status}`;
      try {
        const errorBody = await response.json();
        errorMessage = errorBody.message || errorBody.error || errorMessage;
      } catch {
        // Use default error message
      }

      const error: QuilttApiError = {
        message: errorMessage,
        status: response.status,
      };
      throw error;
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return {} as T;
    }

    return response.json();
  }

  /**
   * Creates a new profile and returns a session token.
   * Use this when you need to create a brand new user profile.
   */
  async createProfile(
    profileData?: Omit<CreateSessionRequest, 'userId'>
  ): Promise<SessionResponse> {
    return this.request<SessionResponse>('/users/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(profileData || {}),
    });
  }

  /**
   * Issues a session token for an existing profile.
   * Use this when the user already has a profile and needs a new session.
   */
  async createSession(userId: string): Promise<SessionResponse> {
    if (!userId) {
      throw new Error('userId is required for creating a session');
    }

    return this.request<SessionResponse>('/users/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({ userId }),
    });
  }

  /**
   * Creates a session for an existing profile, or creates a new profile if it doesn't exist.
   * This is a convenience method that combines createProfile and createSession.
   */
  async getOrCreateSession(
    request: CreateSessionRequest
  ): Promise<SessionResponse> {
    return this.request<SessionResponse>('/users/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify(request),
    });
  }

  /**
   * Validates a session token and returns profile information.
   */
  async introspectSession(
    sessionToken: string
  ): Promise<SessionIntrospectResponse> {
    return this.request<SessionIntrospectResponse>('/introspect/session_token', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${sessionToken}`,
      },
    });
  }

  /**
   * Revokes the current session token (logout).
   */
  async revokeSession(sessionToken: string): Promise<void> {
    await this.request<void>('/users/session', {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${sessionToken}`,
      },
    });
  }

  /**
   * Validates the API key and returns environment information.
   */
  async introspectApiKey(): Promise<ApiKeyIntrospectResponse> {
    return this.request<ApiKeyIntrospectResponse>('/introspect/api_key', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
    });
  }
}

export { QuilttApiClient };
export type { QuilttApiError };

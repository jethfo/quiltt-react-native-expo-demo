// Request types
export interface CreateSessionRequest {
  /** Existing Profile ID (e.g., "p_...") or UUID. Omit to create a new profile. */
  userId?: string;
  /** Custom UUID for the profile (optional, used when creating new profiles) */
  uuid?: string;
  /** Profile email address */
  email?: string;
  /** Profile phone number */
  phone?: string;
  /** Profile display name */
  name?: string;
  /** Structured name fields */
  names?: {
    first?: string;
    middle?: string;
    last?: string;
    suffix?: string;
  };
  /** Date of birth in YYYY-MM-DD format */
  dateOfBirth?: string;
  /** Profile address */
  address?: {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    countryCode?: string;
  };
  /** Custom metadata object */
  metadata?: Record<string, unknown>;
}

// Response types
export interface SessionResponse {
  /** JWT session token */
  token: string;
  /** Profile ID (e.g., "p_...") */
  userId: string;
  /** Profile UUID */
  userUuid: string;
  /** Environment ID */
  environmentId: string;
  /** Token expiration as Unix timestamp */
  expiration: number;
  /** Token expiration as ISO 8601 string */
  expiresAt: string;
}

export interface SessionIntrospectResponse {
  /** Whether the token is valid */
  active: boolean;
  /** Profile ID */
  userId?: string;
  /** Profile UUID */
  userUuid?: string;
  /** Environment ID */
  environmentId?: string;
  /** Token expiration */
  expiresAt?: string;
}

export interface ApiKeyIntrospectResponse {
  /** Whether the API key is valid */
  active: boolean;
  /** Environment ID */
  environmentId?: string;
  /** Environment name */
  environmentName?: string;
}

export interface QuilttApiError {
  message: string;
  code?: string;
  status: number;
}

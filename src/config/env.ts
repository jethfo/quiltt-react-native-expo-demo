import {
  QUILTT_API_KEY,
  QUILTT_CONNECTOR_ID,
  QUILTT_SESSION_TOKEN,
  QUILTT_OAUTH_REDIRECT_URL,
} from '@env';

export const config = {
  quiltt: {
    apiKey: QUILTT_API_KEY || '',
    connectorId: QUILTT_CONNECTOR_ID || '',
    sessionToken: QUILTT_SESSION_TOKEN || '',
    oauthRedirectUrl: QUILTT_OAUTH_REDIRECT_URL || '',
  },
};

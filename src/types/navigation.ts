export type ConnectionResultStatus = 'success' | 'error' | 'abort';

export type ConnectionResultParams = {
  status: ConnectionResultStatus;
  connectionId?: string;
  profileId?: string;
};

export type RootStackParamList = {
  Home: undefined;
  Connector: undefined;
  ConnectionResult: ConnectionResultParams;
};

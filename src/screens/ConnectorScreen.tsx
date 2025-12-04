import { StyleSheet, View, Text } from 'react-native';
import { QuilttConnector } from '@quiltt/react-native';
import type { ConnectorSDKCallbackMetadata } from '@quiltt/react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { config } from '../config/env';

type ConnectorScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Connector'>;
};

export function ConnectorScreen({ navigation }: ConnectorScreenProps) {
  const { connectorId, oauthRedirectUrl } = config.quiltt;

  if (!connectorId) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          Missing QUILTT_CONNECTOR_ID in environment variables
        </Text>
      </View>
    );
  }

  const handleExitSuccess = (metadata: ConnectorSDKCallbackMetadata) => {
    console.log('Successfully connected!', {
      connectionId: metadata.connectionId,
      profileId: metadata.profileId,
    });
    navigation.replace('ConnectionResult', {
      status: 'success',
      connectionId: metadata.connectionId,
      profileId: metadata.profileId,
    });
  };

  const handleExitAbort = (metadata: ConnectorSDKCallbackMetadata) => {
    console.log('User aborted connection flow', metadata);
    navigation.replace('ConnectionResult', {
      status: 'abort',
    });
  };

  const handleExitError = (metadata: ConnectorSDKCallbackMetadata) => {
    console.error('Connection error:', metadata);
    navigation.replace('ConnectionResult', {
      status: 'error',
      connectionId: metadata.connectionId,
      profileId: metadata.profileId,
    });
  };

  const handleLoad = (metadata: ConnectorSDKCallbackMetadata) => {
    console.log('Quiltt Connector loaded', metadata);
  };

  return (
    <View style={styles.container}>
      <QuilttConnector
        connectorId={connectorId}
        oauthRedirectUrl={oauthRedirectUrl}
        onLoad={handleLoad}
        onExitSuccess={handleExitSuccess}
        onExitAbort={handleExitAbort}
        onExitError={handleExitError}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  errorText: {
    color: '#dc2626',
    fontSize: 16,
    textAlign: 'center',
  },
});

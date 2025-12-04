import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { useQuilttSession } from '../contexts/QuilttSessionContext';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { createSession, clearSession, profileId, isLoading, isInitialized } = useQuilttSession();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await createSession();
      navigation.navigate('Connector');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create session';
      Alert.alert('Error', message);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Profile',
      'This will clear your stored profile and create a new one on next connection. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => clearSession(),
        },
      ]
    );
  };

  const showLoading = isLoading || isConnecting || !isInitialized;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiltt Connector Demo</Text>
      <Text style={styles.subtitle}>
        Connect your financial accounts securely
      </Text>

      {isInitialized && profileId && (
        <View style={styles.profileBadge}>
          <Text style={styles.profileText}>Profile: {profileId}</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, showLoading && styles.buttonDisabled]}
        onPress={handleConnect}
        disabled={showLoading}
      >
        {showLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Connect Bank Account</Text>
        )}
      </TouchableOpacity>

      {isInitialized && profileId && (
        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>Reset Profile</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  profileBadge: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 20,
  },
  profileText: {
    fontSize: 12,
    color: '#4338ca',
    fontFamily: 'monospace',
  },
  button: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    minWidth: 220,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resetButton: {
    marginTop: 20,
    padding: 10,
  },
  resetButtonText: {
    color: '#6b7280',
    fontSize: 14,
  },
});

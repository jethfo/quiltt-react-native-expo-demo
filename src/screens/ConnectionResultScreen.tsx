import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../types/navigation';

type ConnectionResultScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ConnectionResult'>;
  route: RouteProp<RootStackParamList, 'ConnectionResult'>;
};

export function ConnectionResultScreen({ navigation, route }: ConnectionResultScreenProps) {
  const { status, connectionId, profileId } = route.params;

  const getStatusConfig = () => {
    switch (status) {
      case 'success':
        return {
          icon: '✓',
          iconColor: '#10b981',
          iconBg: '#d1fae5',
          title: 'Connection Successful!',
          subtitle: 'Your financial account has been connected.',
        };
      case 'error':
        return {
          icon: '✕',
          iconColor: '#ef4444',
          iconBg: '#fee2e2',
          title: 'Connection Failed',
          subtitle: 'There was an error connecting your account. Please try again.',
        };
      case 'abort':
        return {
          icon: '←',
          iconColor: '#6b7280',
          iconBg: '#f3f4f6',
          title: 'Connection Cancelled',
          subtitle: 'You cancelled the connection process.',
        };
      default:
        return {
          icon: '?',
          iconColor: '#6b7280',
          iconBg: '#f3f4f6',
          title: 'Unknown Status',
          subtitle: '',
        };
    }
  };

  const config = getStatusConfig();

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: config.iconBg }]}>
        <Text style={[styles.icon, { color: config.iconColor }]}>{config.icon}</Text>
      </View>

      <Text style={styles.title}>{config.title}</Text>
      <Text style={styles.subtitle}>{config.subtitle}</Text>

      {status === 'success' && connectionId && (
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsTitle}>Connection Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Connection ID:</Text>
            <Text style={styles.detailValue}>{connectionId}</Text>
          </View>
          {profileId && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Profile ID:</Text>
              <Text style={styles.detailValue}>{profileId}</Text>
            </View>
          )}
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>
          {status === 'success' ? 'Done' : 'Go Back'}
        </Text>
      </TouchableOpacity>

      {status !== 'success' && (
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => navigation.replace('Connector')}
        >
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 40,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  detailsContainer: {
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 32,
  },
  detailsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  detailLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  detailValue: {
    fontSize: 12,
    color: '#1a1a1a',
    fontFamily: 'monospace',
    flexShrink: 1,
    marginLeft: 8,
  },
  button: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  retryButton: {
    marginTop: 16,
    padding: 12,
  },
  retryButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '500',
  },
});

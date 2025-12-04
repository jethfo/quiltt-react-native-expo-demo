import 'react-native-url-polyfill/auto';
import { useEffect } from 'react';
import { Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, getStateFromPath } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as ExpoLinking from 'expo-linking';
import { QuilttProvider } from '@quiltt/react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import { ConnectorScreen } from './src/screens/ConnectorScreen';
import { ConnectionResultScreen } from './src/screens/ConnectionResultScreen';
import { QuilttSessionProvider, useQuilttSession } from './src/contexts/QuilttSessionContext';
import type { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Configure deep linking
const linking: {
  prefixes: string[];
  config: { screens: Record<string, string> };
  getStateFromPath: typeof getStateFromPath;
} = {
  prefixes: [
    ExpoLinking.createURL('/'),
    'exp://',
    'quiltt-rn://',
  ],
  config: {
    screens: {
      Home: '',
      Connector: 'connector',
      ConnectionResult: 'result',
    },
  },
  // Custom getStateFromPath to handle OAuth callback URLs gracefully
  getStateFromPath: (path, options) => {
    console.log('getStateFromPath called with path:', path);

    // If this looks like an OAuth callback (has oauth_state or similar params),
    // don't navigate anywhere - just return undefined to stay on current screen
    if (path.includes('oauth_state') || path.includes('code=')) {
      console.log('OAuth callback detected, staying on current screen');
      return undefined;
    }

    // Otherwise use default behavior
    return getStateFromPath(path, options);
  },
};

function AppNavigator() {
  const { session } = useQuilttSession();

  // Log incoming deep links for debugging
  useEffect(() => {
    const handleDeepLink = (event: { url: string }) => {
      console.log('Deep link received:', event.url);
    };

    // Get initial URL if app was opened via deep link
    Linking.getInitialURL().then((url) => {
      if (url) {
        console.log('Initial URL:', url);
      }
    });

    // Listen for deep links while app is running
    const subscription = Linking.addEventListener('url', handleDeepLink);

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <QuilttProvider token={session?.token ?? undefined}>
      <NavigationContainer
        linking={linking}
        fallback={null}
      >
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Connector"
            component={ConnectorScreen}
            options={{
              title: 'Connect Account',
              headerBackTitle: 'Back',
            }}
          />
          <Stack.Screen
            name="ConnectionResult"
            component={ConnectionResultScreen}
            options={{
              title: 'Connection Status',
              headerBackVisible: false,
              gestureEnabled: false,
            }}
          />
        </Stack.Navigator>
        <StatusBar style="auto" />
      </NavigationContainer>
    </QuilttProvider>
  );
}

export default function App() {
  return (
    <QuilttSessionProvider>
      <AppNavigator />
    </QuilttSessionProvider>
  );
}

# Quiltt React Native Demo

A React Native Expo app demonstrating integration with [Quiltt Connector](https://www.quiltt.dev/connector) for connecting financial institutions.

## Features

- Quiltt Connector integration via `@quiltt/react-native`
- Dynamic session token generation using Quiltt Auth API
- Profile persistence using Expo SecureStore
- OAuth deep link handling for Expo Go
- Visual feedback for connection success, error, and abort states

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [Expo Go](https://expo.dev/client) app installed on your iOS or Android device
- A [Quiltt](https://www.quiltt.dev/) account with API credentials

## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd quiltt-rn
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and add your Quiltt credentials:

```env
# Required: Your Quiltt API Key Secret
# Found in Quiltt Dashboard > Settings > API Keys
QUILTT_API_KEY=your_api_key_here

# Required: Your Quiltt Connector ID
# Found in Quiltt Dashboard > Connectors > Your Connector > Settings
QUILTT_CONNECTOR_ID=your_connector_id_here

# Required for OAuth: Your Expo tunnel URL (see step 4)
QUILTT_OAUTH_REDIRECT_URL=exp://your-tunnel-url.exp.direct
```

### 4. Start the development server with tunnel

Run Expo with the `--tunnel` flag to get a public URL for OAuth redirects:

```bash
npx expo start --tunnel
```

You'll see output like:

```
› Metro waiting on exp://abc123-xyz-8081.exp.direct
```

Copy the tunnel URL (e.g., `exp://abc123-xyz-8081.exp.direct`) and update your `.env` file:

```env
QUILTT_OAUTH_REDIRECT_URL=exp://abc123-xyz-8081.exp.direct
```

**Important:** Restart the Expo server after updating the `.env` file for changes to take effect.

### 5. Install Expo Go on your device

Download the Expo Go app to run the development build:

- **iOS**: [Expo Go on App Store](https://apps.apple.com/app/expo-go/id982107779)
- **Android**: [Expo Go on Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

### 6. Run the app

Scan the QR code displayed in the terminal:
- **iOS**: Use the Camera app to scan, then tap the notification to open in Expo Go
- **Android**: Open Expo Go and use its built-in QR scanner

## Testing with Quiltt Sandbox

When using Quiltt's Sandbox environment, you can use Plaid's test credentials:

- **Username:** `user_good`
- **Password:** `pass_good`

## Project Structure

```
quiltt-rn/
├── App.tsx                     # Main app with navigation and providers
├── babel.config.js             # Babel config with react-native-dotenv
├── app.json                    # Expo configuration
├── .env.example                # Environment variables template
└── src/
    ├── api/
    │   ├── index.ts            # API exports
    │   ├── quilttClient.ts     # Quiltt Auth API client
    │   └── types.ts            # API type definitions
    ├── config/
    │   └── env.ts              # Environment configuration
    ├── contexts/
    │   └── QuilttSessionContext.tsx  # Session state management
    ├── screens/
    │   ├── HomeScreen.tsx           # Home screen with connect button
    │   ├── ConnectorScreen.tsx      # Quiltt Connector webview
    │   └── ConnectionResultScreen.tsx # Connection result feedback
    └── types/
        ├── env.d.ts            # Environment variable types
        └── navigation.ts       # Navigation type definitions
```

## How It Works

1. **Profile Management**: On first launch, the app creates a new Quiltt profile and stores the profile ID securely on the device using Expo SecureStore.

2. **Session Tokens**: Each time you tap "Connect Bank Account", the app generates a fresh session token using the stored profile ID.

3. **Quiltt Connector**: The connector opens in a WebView where users can search for and connect their financial institution.

4. **OAuth Flow**: For institutions requiring OAuth, the app redirects to the institution's auth page and handles the callback via deep linking.

5. **Results**: After the connection flow completes, users see a result screen showing success, error, or cancellation status.

## Troubleshooting

### App crashes on OAuth return

- Ensure `newArchEnabled` is set to `false` in `app.json`
- Verify your OAuth redirect URL matches the tunnel URL exactly
- Try removing the `:443` port if present in the redirect URL

### "Missing QUILTT_CONNECTOR_ID" error

- Check that your `.env` file exists and contains the required values
- Restart the Expo server after modifying `.env`

### Tunnel URL changes

The tunnel URL changes each time you restart `npx expo start --tunnel`. Update your `.env` file with the new URL and restart the server.

### Session rate limits

Quiltt limits session token generation to 10/hour and 20/day per profile. Use the "Reset Profile" button on the home screen if you hit rate limits during testing.

## Resources

- [Quiltt Documentation](https://www.quiltt.dev/docs)
- [Quiltt React Native SDK](https://www.quiltt.dev/connector/sdk/react-native)
- [Quiltt Authentication Guide](https://www.quiltt.dev/authentication)
- [Expo Documentation](https://docs.expo.dev/)

## License

MIT

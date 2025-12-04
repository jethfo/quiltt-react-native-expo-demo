import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import type { ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import { QuilttApiClient } from '../api';
import type { SessionResponse } from '../api';
import { config } from '../config/env';

const PROFILE_ID_KEY = 'quiltt_profile_id';

interface QuilttSessionContextValue {
  session: SessionResponse | null;
  profileId: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  createSession: () => Promise<SessionResponse>;
  clearSession: () => Promise<void>;
}

const QuilttSessionContext = createContext<QuilttSessionContextValue | null>(null);

interface QuilttSessionProviderProps {
  children: ReactNode;
}

export function QuilttSessionProvider({ children }: QuilttSessionProviderProps) {
  const [session, setSession] = useState<SessionResponse | null>(null);
  const [profileId, setProfileId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const client = useMemo(() => {
    if (!config.quiltt.apiKey) {
      return null;
    }
    return new QuilttApiClient(config.quiltt.apiKey);
  }, []);

  // Load stored profile ID on mount
  useEffect(() => {
    async function loadStoredProfile() {
      try {
        const storedProfileId = await SecureStore.getItemAsync(PROFILE_ID_KEY);
        if (storedProfileId) {
          setProfileId(storedProfileId);
          console.log('Loaded stored profile:', storedProfileId);
        }
      } catch (err) {
        console.error('Failed to load stored profile:', err);
      } finally {
        setIsInitialized(true);
      }
    }
    loadStoredProfile();
  }, []);

  const createSession = useCallback(async (): Promise<SessionResponse> => {
    if (!client) {
      throw new Error('QUILTT_API_KEY is not configured');
    }

    setIsLoading(true);
    setError(null);

    try {
      let newSession: SessionResponse;

      if (profileId) {
        // Use existing profile
        console.log('Creating session for existing profile:', profileId);
        newSession = await client.createSession(profileId);
      } else {
        // Create a new profile
        console.log('Creating new profile...');
        newSession = await client.createProfile();

        // Store the new profile ID
        await SecureStore.setItemAsync(PROFILE_ID_KEY, newSession.userId);
        setProfileId(newSession.userId);
        console.log('Created and stored new profile:', newSession.userId);
      }

      setSession(newSession);
      return newSession;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create session';
      setError(message);

      // If session creation failed for existing profile, it might be invalid
      // Clear it so next attempt creates a new one
      if (profileId) {
        console.log('Session creation failed, clearing stored profile');
        await SecureStore.deleteItemAsync(PROFILE_ID_KEY);
        setProfileId(null);
      }

      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [client, profileId]);

  const clearSession = useCallback(async () => {
    try {
      await SecureStore.deleteItemAsync(PROFILE_ID_KEY);
    } catch (err) {
      console.error('Failed to delete stored profile:', err);
    }
    setSession(null);
    setProfileId(null);
    setError(null);
  }, []);

  const value = useMemo(
    () => ({
      session,
      profileId,
      isLoading,
      isInitialized,
      error,
      createSession,
      clearSession,
    }),
    [session, profileId, isLoading, isInitialized, error, createSession, clearSession]
  );

  return (
    <QuilttSessionContext.Provider value={value}>
      {children}
    </QuilttSessionContext.Provider>
  );
}

export function useQuilttSession() {
  const context = useContext(QuilttSessionContext);
  if (!context) {
    throw new Error('useQuilttSession must be used within a QuilttSessionProvider');
  }
  return context;
}

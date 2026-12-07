import React, { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";

type AuthType = {
  token: string | null;
  loading: boolean;
  signIn: (t: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthType>({} as AuthType);
export const useAuth = () => useContext(AuthContext);

// Lets the axios interceptor clear the token from outside React
export let forceSignOut: () => void = () => {};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    SecureStore.getItemAsync("token")
      .then((t) => setToken(t))
      .finally(() => setLoading(false));
  }, []);

  const signIn = async (t: string) => {
    await SecureStore.setItemAsync("token", t);
    setToken(t);
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync("token");
    setToken(null);
  };

  forceSignOut = () => {
    signOut();
  };

  return (
    <AuthContext.Provider value={{ token, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

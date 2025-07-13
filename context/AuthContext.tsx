import React, { createContext, useContext, useState } from 'react';
import { router } from 'expo-router';

type User = {
  id: string;
  email: string;
  name: string;
  isPremium: boolean;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, name: string, password: string) => Promise<void>;
  signOut: () => void;
  forgotPassword: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate sign in
  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock user data
    setUser({
      id: '123456',
      email,
      name: email.split('@')[0],
      isPremium: false,
    });
    
    setIsLoading(false);
    router.replace('/(tabs)');
  };

  // Simulate sign up
  const signUp = async (email: string, name: string, password: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock user data
    setUser({
      id: '123456',
      email,
      name,
      isPremium: false,
    });
    
    setIsLoading(false);
    router.replace('/(tabs)');
  };

  const signOut = () => {
    setUser(null);
    router.replace('/(onboarding)');
  };

  const forgotPassword = async (email: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    
    // Navigate back to sign in
    router.replace('/(auth)/sign-in');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signUp,
        signOut,
        forgotPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
export type Theme = {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    disconnected: string;
    connecting: string;
    connected: string;
    premium: string;
    cardBackground: string;
    buttonBackground: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
};

export const lightTheme: Theme = {
  colors: {
    primary: '#0A2463',
    secondary: '#247BA0',
    accent: '#3E92CC',
    background: '#F5F7FA',
    surface: '#FFFFFF',
    text: '#1A1A2E',
    textSecondary: '#4A4A68',
    border: '#E2E8F0',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    disconnected: '#9CA3AF',
    connecting: '#F59E0B',
    connected: '#10B981',
    premium: '#F7C948',
    cardBackground: '#FFFFFF',
    buttonBackground: '#0A2463',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
  },
};

export const darkTheme: Theme = {
  colors: {
    primary: '#3E92CC',
    secondary: '#247BA0',
    accent: '#4CC9F0',
    background: '#121212',
    surface: '#1E1E1E',
    text: '#F5F7FA',
    textSecondary: '#A0AEC0',
    border: '#2D3748',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    disconnected: '#6B7280',
    connecting: '#F59E0B',
    connected: '#10B981',
    premium: '#F7C948',
    cardBackground: '#1E1E1E',
    buttonBackground: '#3E92CC',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
  },
};
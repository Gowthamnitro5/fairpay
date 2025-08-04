import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  roundness: 10,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#006CFA',
    secondary: '#FFD700',
    background: '#FFFFFF',
    surface: '#F6F6F6',
    text: '#000000',
    onSurface: '#4A4A4A',
    error: '#D32F2F',
    success: '#388E3C',
    warning: '#FBC02D',
    info: '#0288D1',
    disabled: '#E0E0E0',
    placeholder: '#757575',
  },
  animation: {
    scale: 1.0,
  },
  typography: {
    headline6: {
      fontSize: 20,
      fontWeight: '600'
    },
    body1: {
      fontSize: 16,
      lineHeight: 24
    },
    button: {
      fontSize: 14,
      fontWeight: '500'
    }
  }
};

export const darkTheme = {
  ...MD3DarkTheme,
  roundness: 10,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#BB86FC',
    secondary: '#03DAC6',
    background: '#121212',
    surface: '#1E1E1E',
    text: '#FFFFFF',
    onSurface: '#B0B0B0',
    error: '#CF6679',
    success: '#4CAF50',
    warning: '#FF9800',
    info: '#03A9F4',
    disabled: '#3E3E3E',
    placeholder: '#8A8A8A',
  },
  animation: {
    scale: 1.0,
  },
  typography: {
    headline6: {
      fontSize: 20,
      fontWeight: '600'
    },
    body1: {
      fontSize: 16,
      lineHeight: 24
    },
    button: {
      fontSize: 14,
      fontWeight: '500'
    }
  }
};

export type AppTheme = typeof lightTheme; 
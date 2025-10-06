import { MD3LightTheme, MD3DarkTheme, configureFonts } from 'react-native-paper';
import { ThemeProp } from 'react-native-paper/lib/typescript/types';

// Define a font configuration if needed, otherwise use defaults
const fontConfig = {
  // font-family configuration can go here
};

// --- Light Theme ---
// Starting with the default light theme from react-native-paper
export const lightTheme: ThemeProp = {
  ...MD3LightTheme,
  // Override default colors or add new ones here
  // The user will provide the actual color palette from the spec.
  // Using placeholders for now.
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6200ee',
    primaryContainer: '#3700b3',
    secondary: '#03dac6',
    secondaryContainer: '#018786',
    tertiary: '#03dac6',
    tertiaryContainer: '#018786',
    background: '#ffffff',
    surface: '#ffffff',
    surfaceVariant: '#e0e0e0',
    onSurfaceVariant: '#424242',
    error: '#b00020',
    onError: '#ffffff',
    onPrimary: '#ffffff',
    onSecondary: '#000000',
    onBackground: '#000000',
    onSurface: '#000000',
    outline: '#bdbdbd',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    elevation: {
      level0: 'transparent',
      level1: '#f5f5f5',
      level2: '#eeeeee',
      level3: '#e0e0e0',
      level4: '#bdbdbd',
      level5: '#9e9e9e',
    }
  },
  // fonts: configureFonts({config: fontConfig}),
};

// --- Dark Theme ---
// Starting with the default dark theme from react-native-paper
export const darkTheme: ThemeProp = {
  ...MD3DarkTheme,
  // Override default colors or add new ones here
  // The user will provide the actual color palette from the spec.
  // Using placeholders for now.
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#bb86fc',
    primaryContainer: '#3700b3',
    secondary: '#03dac6',
    secondaryContainer: '#03dac6',
    tertiary: '#03dac6',
    tertiaryContainer: '#03dac6',
    background: '#121212',
    surface: '#121212',
    surfaceVariant: '#1e1e1e',
    onSurfaceVariant: '#e0e0e0',
    error: '#cf6679',
    onError: '#000000',
    onPrimary: '#000000',
    onSecondary: '#000000',
    onBackground: '#ffffff',
    onSurface: '#ffffff',
    outline: '#424242',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    elevation: {
      level0: 'transparent',
      level1: '#1e1e1e',
      level2: '#242424',
      level3: '#2c2c2c',
      level4: '#323232',
      level5: '#383838',
    }
  },
  // fonts: configureFonts({config: fontConfig}),
};
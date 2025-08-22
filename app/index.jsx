import * as React from 'react';
import {
  MD3LightTheme as DefaultTheme,
  PaperProvider,
} from 'react-native-paper';
import App from './app';

export const temaVerde = {
  ...DefaultTheme,  
  colors: {
    ...DefaultTheme.colors,  
    primary: 'rgb(34, 139, 34)',  
    onPrimary: 'rgb(255, 255, 255)',  
    primaryContainer: 'rgb(204, 255, 204)',  
    onPrimaryContainer: 'rgb(0, 50, 0)',  

    secondary: 'rgb(0, 128, 0)',  
    onSecondary: 'rgb(255, 255, 255)',  
    secondaryContainer: 'rgb(153, 255, 153)',  
    onSecondaryContainer: 'rgb(0, 51, 0)',  

    tertiary: 'rgb(50, 205, 50)',  
    onTertiary: 'rgb(255, 255, 255)',  
    tertiaryContainer: 'rgb(204, 255, 204)',  
    onTertiaryContainer: 'rgb(0, 50, 0)',  

    error: 'rgb(186, 26, 26)',  
    onError: 'rgb(255, 255, 255)',  
    errorContainer: 'rgb(255, 218, 214)',  
    onErrorContainer: 'rgb(65, 0, 2)',  

    background: 'rgb(240, 255, 240)',  
    onBackground: 'rgb(20, 30, 40)',  

    surface: 'rgb(240, 255, 240)',  
    onSurface: 'rgb(20, 30, 40)',  

    surfaceVariant: 'rgb(204, 255, 204)',  
    onSurfaceVariant: 'rgb(60, 80, 100)', 
    outline: 'rgb(100, 120, 140)',  
    outlineVariant: 'rgb(180, 200, 220)',  
    shadow: 'rgb(0, 0, 0)', 
    scrim: 'rgb(0, 0, 0)',  
    inverseSurface: 'rgb(40, 50, 60)',  
    inverseOnSurface: 'rgb(230, 240, 250)',  
    inversePrimary: 'rgb(204, 255, 204)',  

    elevation: {  
      level0: 'transparent',
      level1: 'rgb(235, 245, 235)',
      level2: 'rgb(225, 240, 225)',
      level3: 'rgb(215, 235, 215)',
      level4: 'rgb(205, 230, 205)',
      level5: 'rgb(195, 225, 195)',
    },

    surfaceDisabled: 'rgba(20, 30, 40, 0.12)',  
    onSurfaceDisabled: 'rgba(20, 30, 40, 0.38)',  
    backdrop: 'rgba(20, 40, 60, 0.4)',  
  },
};

export default function Main() {
  return (
    <PaperProvider theme={temaVerde}>
      <App />
    </PaperProvider>
  );
}

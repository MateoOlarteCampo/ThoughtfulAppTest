import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, useColorScheme } from 'react-native';
import { ThemeProvider } from 'styled-components/native';
import CabinetProvider from '../providers/CabinetProvider';
import { darkTheme, lightTheme } from '../theme/theme';

SplashScreen.preventAutoHideAsync();

const RootLayout = () => {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = scheme === 'dark' ? darkTheme : lightTheme;
  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': require('../../assets/fonts/Inter-Regular.ttf'),
    'Inter-SemiBold': Inter_600SemiBold,
    'BricolageGrotesque-Bold': BricolageGrotesque_700Bold,
  });
  const ready = fontsLoaded || fontError !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  useEffect(() => {
    // Hace que el navegador pinte sus barras de desplazamiento con el mismo tema.
    if (Platform.OS === 'web') document.documentElement.style.colorScheme = scheme;
  }, [scheme]);

  if (!ready) return null;

  return (
    <ThemeProvider theme={theme}>
      <CabinetProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            title: 'Botiquín',
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        />
        <StatusBar style="auto" />
      </CabinetProvider>
    </ThemeProvider>
  );
};

export default RootLayout;

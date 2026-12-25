import { Redirect, Stack, usePathname } from "expo-router";
import { ActivityIndicator, View } from 'react-native';
import AppAlert from '@/components/AppAlert';
import { AuthProvider, useAuth } from '@/context/AuthContext';

const PRIMARY = '#D36B34';

// Pages that can be opened without login
const PUBLIC_PAGES = ['/', '/login', '/register'];

function AppNavigator() {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();

  // Wait for the saved user first, so the pages do not open with empty details
  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={PRIMARY} />
      </View>
    );
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      {!user && !PUBLIC_PAGES.includes(pathname) && <Redirect href="/login" />}
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppNavigator />
      <AppAlert />
    </AuthProvider>
  );
}

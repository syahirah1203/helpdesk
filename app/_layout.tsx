import { Stack } from "expo-router";
import AppAlert from '@/components/AppAlert';
import { AuthProvider } from '@/context/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }} />
      <AppAlert />
    </AuthProvider>
  );
}

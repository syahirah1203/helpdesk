import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // kita guna header custom dalam page
      }}
    />
  );
}

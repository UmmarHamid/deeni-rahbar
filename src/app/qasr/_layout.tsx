import { Stack } from 'expo-router';
import { tokens } from '@/theme';

const QasrLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: tokens.colors.light.bgMain },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="result" />
    </Stack>
  );
};

export default QasrLayout;

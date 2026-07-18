import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { useRouter } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { QasrEligibilityForm } from './QasrEligibilityForm';

jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

jest.mock('../components/LocationSelector', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { View, Pressable, Text } = require('react-native');
  return {
    LocationSelector: ({ onLocationSelect }: any) => {
      return (
        <View testID="location-selector-mock">
          <Pressable
            testID="location-selector-start"
            onPress={() => onLocationSelect({ id: '1', type: 'city', name: 'London' })}
          >
            <Text>Select Start</Text>
          </Pressable>
          <Pressable
            testID="location-selector-dest"
            onPress={() => onLocationSelect({ id: '2', type: 'city', name: 'Manchester' })}
          >
            <Text>Select Dest</Text>
          </Pressable>
        </View>
      );
    },
  };
});

describe('QasrEligibilityForm', () => {
  it('navigates to the Eligibility Result screen when submitted with valid data', async () => {
    const mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });

    const { getByTestId } = await render(
      <SafeAreaProvider
        initialMetrics={{
          frame: { x: 0, y: 0, width: 0, height: 0 },
          insets: { top: 0, left: 0, right: 0, bottom: 0 },
        }}
      >
        <QasrEligibilityForm />
      </SafeAreaProvider>
    );

    // Starting location
    await fireEvent.press(getByTestId('qasr-start'));
    await fireEvent.press(getByTestId('location-selector-start'));

    // Destination
    await fireEvent.press(getByTestId('qasr-dest'));
    await fireEvent.press(getByTestId('location-selector-dest'));
    await fireEvent.changeText(getByTestId('qasr-distance'), '120');
    // We can skip clicking the counter since 0 days is valid in the schema

    await fireEvent.press(getByTestId('qasr-submit'));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/qasr/result');
    });
  });
});

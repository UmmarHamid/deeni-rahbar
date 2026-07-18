import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { useRouter } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { QasrEligibilityForm } from './QasrEligibilityForm';

jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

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

    await fireEvent.changeText(getByTestId('qasr-start'), 'London');
    await fireEvent.changeText(getByTestId('qasr-dest'), 'Manchester');
    await fireEvent.changeText(getByTestId('qasr-distance'), '120');
    // We can skip clicking the counter since 0 days is valid in the schema

    await fireEvent.press(getByTestId('qasr-submit'));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/qasr/result');
    });
  });
});

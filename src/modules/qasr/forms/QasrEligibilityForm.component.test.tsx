import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { useRouter } from 'expo-router';

import { QasrEligibilityForm } from './QasrEligibilityForm';

jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

describe('QasrEligibilityForm', () => {
  it('navigates to the Eligibility Result screen when submitted', async () => {
    const mockPush = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });

    const { getByTestId } = await render(<QasrEligibilityForm />);

    await fireEvent.changeText(getByTestId('qasr-distance-input'), '120');
    await fireEvent.changeText(getByTestId('qasr-stay-days-input'), '5');
    await fireEvent(getByTestId('qasr-left-boundary-switch'), 'valueChange', true);
    await fireEvent.press(getByTestId('qasr-submit'));

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/qasr/result');
    });
  });
});

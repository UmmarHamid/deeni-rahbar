import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { QasrEligibilityForm } from './QasrEligibilityForm';

describe('QasrEligibilityForm', () => {
  it('shows a likely traveler result for a long journey after leaving the city boundary', async () => {
    const { getByTestId, getByText } = await render(<QasrEligibilityForm />);

    await fireEvent.changeText(getByTestId('qasr-distance-input'), '120');
    await fireEvent.changeText(getByTestId('qasr-stay-days-input'), '5');
    await fireEvent(getByTestId('qasr-left-boundary-switch'), 'valueChange', true);
    await fireEvent.press(getByTestId('qasr-submit'));

    await waitFor(() => {
      expect(getByTestId('qasr-result')).toBeTruthy();
      expect(getByText('Likely traveler case')).toBeTruthy();
    });
  });
});

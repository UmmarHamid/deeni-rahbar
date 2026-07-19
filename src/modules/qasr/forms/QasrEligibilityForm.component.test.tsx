import { fireEvent, render, waitFor } from '@testing-library/react-native';

import { QasrEligibilityForm } from './QasrEligibilityForm';

describe('QasrEligibilityForm', () => {
  it('shows a likely traveler result for a long journey after leaving the city boundary', async () => {
    const { getByTestId, getByText } = await render(<QasrEligibilityForm />);

    await fireEvent.changeText(getByTestId('qasr-distance-input'), '120');
    // Since 'qasr-stay-days-input' is now a Text node controlled by + and - buttons,
    // it defaults to 4. We can just leave it at 4, or simulate pressing the + button.
    // A stay of 4 days for Hanafi (default madhhab) is a traveler case anyway (14 days max).

    // We mock the hidden switches since they are controlled in the submit callback in the UI for the mock version,
    // but they're still in the DOM so we can change them just in case.
    await fireEvent(getByTestId('qasr-left-boundary-switch'), 'valueChange', true);
    await fireEvent.press(getByTestId('qasr-submit'));

    await waitFor(() => {
      expect(getByTestId('qasr-result')).toBeTruthy();
      expect(getByText('Likely traveler case')).toBeTruthy();
    });
  });
});

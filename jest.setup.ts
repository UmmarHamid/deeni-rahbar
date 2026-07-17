import '@testing-library/react-native';
import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-worklets', () => ({
  Worklets: {
    createRunInContextFn: jest.fn(),
  },
}));

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

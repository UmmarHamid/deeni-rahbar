import React, { useRef, useEffect } from 'react';
import { Keyboard } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { LocationSelector } from './LocationSelector';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useLocationSearch } from '../queries/useLocationSearch';
import { useCurrentLocation } from '../queries/useCurrentLocation';

jest.mock('../queries/useCurrentLocation', () => ({
  useCurrentLocation: jest.fn(),
}));

jest.mock('lucide-react-native', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { View } = require('react-native');
  return {
    MapPin: () => <View testID="icon-map-pin" />,
    Search: () => <View testID="icon-search" />,
    Navigation: () => <View testID="icon-navigation" />,
    Home: () => <View testID="icon-home" />,
    Briefcase: () => <View testID="icon-briefcase" />,
    Star: () => <View testID="icon-star" />,
    Lock: () => <View testID="icon-lock" />,
    MoreVertical: () => <View testID="icon-more-vertical" />,
    SlidersHorizontal: () => <View testID="icon-sliders-horizontal" />,
    ChevronRight: () => <View testID="icon-chevron-right" />,
  };
});

jest.mock('@gorhom/bottom-sheet', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const reactNative = require('react-native');
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const React = require('react');
  const { View, ScrollView, TextInput } = reactNative;
  const MockBottomSheetModal = React.forwardRef((props: any, ref: any) => {
    React.useImperativeHandle(ref, () => ({
      present: jest.fn(),
      dismiss: jest.fn(),
    }));
    return <View {...props} />;
  });
  MockBottomSheetModal.displayName = 'MockBottomSheetModal';

  return {
    __esModule: true,
    BottomSheetModal: MockBottomSheetModal,
    BottomSheetModalProvider: View,
    BottomSheetScrollView: ScrollView,
    BottomSheetTextInput: TextInput,
    BottomSheetBackdrop: View,
  };
});

// Mock the query hook
jest.mock('../queries/useLocationSearch', () => ({
  useLocationSearch: jest.fn(),
}));

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

const TestWrapper = ({
  children,
  bottomSheetModalRef,
}: {
  children: React.ReactNode;
  bottomSheetModalRef: any;
}) => {
  useEffect(() => {
    bottomSheetModalRef.current?.present();
  }, [bottomSheetModalRef]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={createTestQueryClient()}>
        <BottomSheetModalProvider>{children}</BottomSheetModalProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

describe('LocationSelector', () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    (useLocationSearch as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: false,
    });
    (useCurrentLocation as jest.Mock).mockReturnValue({
      data: undefined,
      isLoading: false,
    });
  });

  it('renders correctly and displays the header and static items', async () => {
    const mockOnLocationSelect = jest.fn();

    const Wrapper = () => {
      const bottomSheetModalRef = useRef<BottomSheetModal>(null);
      return (
        <TestWrapper bottomSheetModalRef={bottomSheetModalRef as any}>
          <LocationSelector
            bottomSheetModalRef={bottomSheetModalRef as any}
            onLocationSelect={mockOnLocationSelect}
            activeField="startingLocation"
          />
        </TestWrapper>
      );
    };

    const { getByText, getByTestId } = await render(<Wrapper />);

    await waitFor(() => {
      expect(getByText('Select Location')).toBeTruthy();
      expect(getByText('Use Current Location')).toBeTruthy();
      expect(getByTestId('location-results-scroll-view').props.keyboardShouldPersistTaps).toBe(
        'handled'
      );
    });
  });

  it('handles "Use Current Location" press', async () => {
    const mockOnLocationSelect = jest.fn();

    const mockCurrentLocation = {
      id: 'current_location',
      name: 'Khrew',
      displayName: 'Khrew, J&K',
      region: 'J&K',
      lat: 34.01,
      lon: 75.0,
    };

    (useCurrentLocation as jest.Mock).mockReturnValue({
      data: mockCurrentLocation,
      isLoading: false,
    });

    const Wrapper = () => {
      const bottomSheetModalRef = useRef<BottomSheetModal>(null);
      return (
        <TestWrapper bottomSheetModalRef={bottomSheetModalRef as any}>
          <LocationSelector
            bottomSheetModalRef={bottomSheetModalRef as any}
            onLocationSelect={mockOnLocationSelect}
            activeField="startingLocation"
          />
        </TestWrapper>
      );
    };

    const dismissSpy = jest.spyOn(Keyboard, 'dismiss').mockImplementation(jest.fn());

    const { getByText } = await render(<Wrapper />);

    await waitFor(() => expect(getByText('Use Current Location')).toBeTruthy());

    await fireEvent.press(getByText('Use Current Location'));

    expect(dismissSpy).toHaveBeenCalledTimes(1);
    expect(mockOnLocationSelect).toHaveBeenCalledWith(mockCurrentLocation);
  });

  it('shows search results when query is entered and results are fetched', async () => {
    (useLocationSearch as jest.Mock).mockReturnValue({
      data: [
        {
          id: '1',
          name: 'London',
          displayName: 'London, Greater London, England, United Kingdom',
          region: 'United Kingdom',
          lat: 51.5074,
          lon: -0.1278,
        },
      ],
      isLoading: false,
    });

    const mockOnLocationSelect = jest.fn();

    const Wrapper = () => {
      const bottomSheetModalRef = useRef<BottomSheetModal>(null);
      return (
        <TestWrapper bottomSheetModalRef={bottomSheetModalRef as any}>
          <LocationSelector
            bottomSheetModalRef={bottomSheetModalRef as any}
            onLocationSelect={mockOnLocationSelect}
            activeField="startingLocation"
          />
        </TestWrapper>
      );
    };

    const dismissSpy = jest.spyOn(Keyboard, 'dismiss').mockImplementation(jest.fn());

    const { getByPlaceholderText, getByText } = await render(<Wrapper />);

    const searchInput = getByPlaceholderText('Search city, village, town or area...');

    await fireEvent.changeText(searchInput, 'Lon');

    await waitFor(() => {
      expect(getByText('Search Results')).toBeTruthy();
      expect(getByText('London')).toBeTruthy();
      expect(getByText('London')).toBeTruthy();
      expect(getByText('United Kingdom')).toBeTruthy();
    });

    await fireEvent.press(getByText('London'));

    expect(dismissSpy).toHaveBeenCalledTimes(1);
    expect(mockOnLocationSelect).toHaveBeenCalledWith(expect.objectContaining({ name: 'London' }));
  });
});

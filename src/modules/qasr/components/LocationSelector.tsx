import { tokens } from '@/theme';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet';
import {
  ChevronRight,
  Lock,
  MapPin,
  Navigation,
  Search,
  SlidersHorizontal,
} from 'lucide-react-native';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  BackHandler,
  Keyboard,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { useCurrentLocation } from '../queries/useCurrentLocation';
import { LocationResult, useLocationSearch } from '../queries/useLocationSearch';
import { MIN_SEARCH_QUERY_LENGTH } from '../utils/olaMaps';

interface LocationSelectorProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal | null>;
  onLocationSelect: (location: LocationResult) => void | Promise<void>;
  activeField: 'startingLocation' | 'destination' | null;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  bottomSheetModalRef,
  onLocationSelect,
  activeField,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [queries, setQueries] = useState<Record<string, string>>({});
  const searchQuery = activeField ? queries[activeField] || '' : '';

  const [debouncedQuery, setDebouncedQuery] = useState('');
  const snapPoints = useMemo(() => ['60%', '90%'], []);
  const [isOpen, setIsOpen] = useState(false);
  const {
    data: currentLocation,
    isFetching: isCurrentLocationLoading,
    isError: isCurrentLocationError,
    error: currentLocationError,
    refetch: refetchCurrentLocation,
  } = useCurrentLocation(false);
  const currentLocationName = currentLocation?.name;
  React.useEffect(() => {
    if (!isOpen) return;
    const backAction = () => {
      bottomSheetModalRef.current?.dismiss();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [isOpen, bottomSheetModalRef]);

  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 800);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchChange = (text: string) => {
    if (activeField) {
      setQueries(prev => ({ ...prev, [activeField]: text }));
    }
  };

  const {
    data: searchResults,
    isLoading,
    isError: isSearchError,
    error: searchError,
  } = useLocationSearch(debouncedQuery);

  const isDebouncing = searchQuery !== debouncedQuery;

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
        style={[
          props.style,
          { backgroundColor: isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(20, 27, 43, 0.4)' },
        ]}
      />
    ),
    [isDark]
  );

  const handleSelectLocation = (location: LocationResult) => {
    Keyboard.dismiss();
    onLocationSelect(location);
    bottomSheetModalRef.current?.dismiss();
  };

  const handleUseCurrentLocation = async () => {
    Keyboard.dismiss();
    if (currentLocation) {
      onLocationSelect(currentLocation);
      bottomSheetModalRef.current?.dismiss();
      return;
    }

    const result = await refetchCurrentLocation?.();
    if (result?.data) {
      onLocationSelect(result.data);
      bottomSheetModalRef.current?.dismiss();
    }
  };

  return (
    <BottomSheetModal
      ref={bottomSheetModalRef}
      index={1}
      snapPoints={snapPoints}
      backdropComponent={renderBackdrop}
      onChange={index => setIsOpen(index >= 0)}
      backgroundStyle={{
        borderRadius: 24,
        backgroundColor: isDark ? tokens.colors.dark.bgSurface : tokens.colors.light.bgSurface,
      }}
      handleIndicatorStyle={{
        backgroundColor: isDark
          ? tokens.colors.dark.borderDefault
          : tokens.colors.light.borderDefault,
        opacity: 0.5,
        width: 48,
        height: 6,
      }}
    >
      <View className="flex-1 bg-surface dark:bg-dark-surface pb-6">
        {/* Sheet Header */}
        <View className="px-4 pb-4">
          <View className="flex-row items-start gap-4 mb-2">
            <View className="p-1">
              <MapPin size={28} color={tokens.colors.primary.deepTeal} strokeWidth={2} />
            </View>
            <View className="flex-1">
              <Text className="font-title-sm text-[22px] font-semibold text-content-primary dark:text-dark-content-primary mb-1">
                Select Location
              </Text>
              <Text className="font-caption text-[14px] text-content-secondary dark:text-dark-content-secondary leading-relaxed">
                Choose your origin or destination to calculate the correct travel ruling.
              </Text>
            </View>
          </View>
        </View>

        {/* Search Section */}
        <View className="px-4 mb-4">
          <View className="relative flex-row items-center bg-main dark:bg-dark-main border border-line dark:border-dark-line rounded-lg h-14">
            <View className="absolute left-4 z-10">
              <Search
                size={24}
                color={
                  isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary
                }
              />
            </View>
            <BottomSheetTextInput
              key={activeField || 'default-search'}
              className="flex-1 h-14 pl-12 pr-12 text-[16px] text-content-primary dark:text-dark-content-primary font-body-md"
              placeholder="Search city, village, town or area..."
              placeholderTextColor={
                isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary
              }
              defaultValue={searchQuery}
              onChangeText={handleSearchChange}
            />
            <View className="absolute right-4 z-10">
              <TouchableOpacity>
                <SlidersHorizontal
                  size={24}
                  color={
                    isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary
                  }
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Use Current Location */}
        <View className="px-4 mb-8">
          <TouchableOpacity
            onPress={handleUseCurrentLocation}
            disabled={isCurrentLocationLoading}
            className="w-full flex-row items-center justify-between p-4 bg-main dark:bg-dark-main border border-line dark:border-dark-line rounded-lg active:scale-98 transition-all"
          >
            <View className="flex-row items-center gap-4 flex-1">
              <Navigation size={24} color={tokens.colors.primary.deepTeal} strokeWidth={2.5} />
              <View className="flex-1 pr-2">
                <Text className="font-body-md text-[16px] text-content-primary dark:text-dark-content-primary font-semibold">
                  Use Current Location
                </Text>
                {isCurrentLocationLoading ? (
                  <ActivityIndicator
                    size="small"
                    color={tokens.colors.primary.deepTeal}
                    style={{ marginTop: 2, alignSelf: 'flex-start' }}
                  />
                ) : isCurrentLocationError ? (
                  <Text
                    className="font-body-sm text-[13px] text-semantic-error mt-0.5"
                    numberOfLines={2}
                  >
                    {currentLocationError instanceof Error
                      ? currentLocationError.message
                      : 'Unable to fetch current location.'}
                  </Text>
                ) : (
                  currentLocationName && (
                    <Text
                      className="font-body-sm text-[13px] text-content-secondary dark:text-dark-content-secondary mt-0.5"
                      numberOfLines={2}
                    >
                      {currentLocation?.subtitle || currentLocation?.region}
                    </Text>
                  )
                )}
              </View>
            </View>
            <ChevronRight size={24} color={tokens.colors.primary.deepTeal} />
          </TouchableOpacity>
        </View>

        {/* Scrollable Content */}
        <BottomSheetScrollView
          testID="location-results-scroll-view"
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Search Results */}
          {searchQuery.trim().length >= MIN_SEARCH_QUERY_LENGTH ? (
            <View className="mb-8">
              <Text className="text-[12px] font-bold tracking-wider text-content-secondary dark:text-dark-content-secondary uppercase mb-3">
                Search Results
              </Text>
              {isLoading || isDebouncing ? (
                <View className="py-4 flex items-center justify-center">
                  <ActivityIndicator size={'large'} color={tokens.colors.primary.deepTeal} />
                </View>
              ) : searchResults && searchResults.length > 0 ? (
                <View className="space-y-1">
                  {searchResults.map(result => (
                    <TouchableOpacity
                      key={result.id}
                      onPress={() => handleSelectLocation(result)}
                      className="px-4 py-4 border-b border-line dark:border-dark-line bg-surface dark:bg-dark-surface active:bg-main dark:active:bg-dark-main"
                    >
                      <View className="flex-row items-center gap-4">
                        <View className="w-10 h-10 rounded-full bg-main dark:bg-dark-main items-center justify-center">
                          <MapPin
                            size={20}
                            color={
                              isDark
                                ? tokens.colors.dark.textSecondary
                                : tokens.colors.light.textSecondary
                            }
                          />
                        </View>
                        <View className="flex-1 pr-4">
                          <Text
                            className="font-body-md text-[16px] text-content-primary dark:text-dark-content-primary font-medium"
                            numberOfLines={1}
                          >
                            {result.name}
                          </Text>
                          <Text
                            className="text-[13px] text-content-secondary dark:text-dark-content-secondary mt-0.5"
                            numberOfLines={2}
                          >
                            {result.subtitle || result.region}
                          </Text>
                        </View>
                        <ChevronRight
                          size={24}
                          color={
                            isDark
                              ? tokens.colors.dark.borderDefault
                              : tokens.colors.light.borderDefault
                          }
                        />
                      </View>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : isSearchError ? (
                <View className="py-6 px-4 bg-semantic-error/10 border border-semantic-error/20 rounded-lg items-center">
                  <Text className="text-[14px] font-semibold text-semantic-error mb-1">
                    Failed to load locations
                  </Text>
                  <Text className="text-[13px] text-semantic-error/80 text-center">
                    {searchError instanceof Error
                      ? searchError.message
                      : 'Please check your internet connection or API key and try again.'}
                  </Text>
                </View>
              ) : (
                <Text className="text-content-secondary dark:text-dark-content-secondary text-center py-4">
                  No results found.
                </Text>
              )}
            </View>
          ) : (
            <View className="mb-8 items-center justify-center pt-8">
              <Text className="text-[14px] text-content-secondary dark:text-dark-content-secondary text-center px-8">
                Type at least {MIN_SEARCH_QUERY_LENGTH} characters to search for a city, village, or
                area, or use your current location.
              </Text>
            </View>
          )}

          {/* Footer Security Note */}
          <View className="flex-row items-center justify-center gap-2 py-4 mt-2">
            <Lock
              size={16}
              color={isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary}
            />
            <Text className="text-[14px] text-content-secondary dark:text-dark-content-secondary">
              Your location is private and secure
            </Text>
          </View>
        </BottomSheetScrollView>
      </View>
    </BottomSheetModal>
  );
};

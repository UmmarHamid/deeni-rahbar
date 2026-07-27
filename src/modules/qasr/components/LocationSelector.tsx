import * as Location from 'expo-location';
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
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import { LocationResult, useLocationSearch } from '../queries/useLocationSearch';

interface LocationSelectorProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal | null>;
  onLocationSelect: (
    location: LocationResult | { type: 'current_location' }
  ) => void | Promise<void>;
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
  const [currentLocationName, setCurrentLocationName] = useState<string | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    const fetchLocationName = async () => {
      try {
        const { status } = await Location.getForegroundPermissionsAsync();
        if (status === 'granted') {
          const location = await Location.getCurrentPositionAsync({
            accuracy: Location.Accuracy.Lowest,
          });
          const geocode = await Location.reverseGeocodeAsync({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          });
          if (isMounted && geocode && geocode.length > 0) {
            const place = geocode[0];
            const name = place.city || place.subregion || place.region || place.name;
            if (name) {
              setCurrentLocationName(name);
            }
          }
        }
      } catch {
        // silently fail
      }
    };
    fetchLocationName();

    return () => {
      isMounted = false;
    };
  }, [isOpen]);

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

  const { data: searchResults, isLoading } = useLocationSearch(debouncedQuery);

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
    onLocationSelect(location);
    bottomSheetModalRef.current?.dismiss();
  };

  const handleUseCurrentLocation = () => {
    onLocationSelect({ type: 'current_location' });
    bottomSheetModalRef.current?.dismiss();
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
      <View className="flex-1 bg-white pb-6">
        {/* Sheet Header */}
        <View className="px-4 pb-4">
          <View className="flex-row items-start gap-4 mb-2">
            <View className="text-primary-container p-1">
              <MapPin size={28} color={tokens.colors.primary.deepTeal} strokeWidth={2} />
            </View>
            <View className="flex-1">
              <Text className="font-title-sm text-[22px] font-semibold text-primary mb-1">
                Select Location
              </Text>
              <Text className="font-caption text-[14px] text-on-surface-variant leading-relaxed">
                Choose your origin or destination to calculate the correct travel ruling.
              </Text>
            </View>
          </View>
        </View>

        {/* Search Section */}
        <View className="px-4 mb-4">
          <View className="relative flex-row items-center bg-surface-container-low rounded-lg h-14">
            <View className="absolute left-4 z-10">
              <Search
                size={24}
                color={
                  isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary
                }
              />
            </View>
            <BottomSheetTextInput
              className="flex-1 h-14 pl-12 pr-12 text-[16px] text-on-surface font-body-md"
              placeholder="Search city, village, town or area..."
              placeholderTextColor={
                isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary
              }
              value={searchQuery}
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
            className="w-full flex-row items-center justify-between p-4 bg-secondary-container/10 border border-secondary-container/30 rounded-lg active:scale-98 transition-all"
          >
            <View className="flex-row items-center gap-4">
              <Navigation size={24} color={tokens.colors.primary.deepTeal} strokeWidth={2.5} />
              <View>
                <Text className="font-body-md text-[16px] text-secondary font-semibold">
                  Use Current Location
                </Text>
                {currentLocationName && (
                  <Text className="font-body-sm text-[13px] text-on-surface-variant mt-0.5">
                    {currentLocationName}
                  </Text>
                )}
              </View>
            </View>
            <ChevronRight size={24} color={tokens.colors.primary.deepTeal} />
          </TouchableOpacity>
        </View>

        {/* Scrollable Content */}
        <BottomSheetScrollView
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Search Results */}
          {searchQuery.trim().length >= 2 ? (
            <View className="mb-8">
              <Text className="text-[12px] font-bold tracking-wider text-outline uppercase mb-3">
                Search Results
              </Text>
              {isLoading || isDebouncing ? (
                <View className="py-4 flex items-center justify-center">
                  <ActivityIndicator color={tokens.colors.primary.deepTeal} />
                </View>
              ) : searchResults && searchResults.length > 0 ? (
                <View className="space-y-1">
                  {searchResults.map(result => (
                    <TouchableOpacity
                      key={result.id}
                      onPress={() => handleSelectLocation(result)}
                      className="flex-row items-center justify-between p-3 -mx-3 rounded-xl active:bg-surface-container"
                    >
                      <View className="flex-row items-center gap-4">
                        <View className="w-10 h-10 rounded-full bg-surface-container items-center justify-center">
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
                            className="font-body-md text-[16px] text-on-surface font-medium"
                            numberOfLines={1}
                          >
                            {result.name}
                          </Text>
                          <Text className="text-[13px] text-on-surface-variant" numberOfLines={1}>
                            {result.region}
                          </Text>
                        </View>
                      </View>
                      <ChevronRight
                        size={24}
                        color={
                          isDark
                            ? tokens.colors.dark.borderDefault
                            : tokens.colors.light.borderDefault
                        }
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <Text className="text-on-surface-variant text-center py-4">No results found.</Text>
              )}
            </View>
          ) : (
            <View className="mb-8 items-center justify-center pt-8">
              <Text className="text-[14px] text-on-surface-variant text-center px-8">
                Search for a city, village, or area to fetch locations, or use your current
                location.
              </Text>
            </View>
          )}

          {/* Footer Security Note */}
          <View className="flex-row items-center justify-center gap-2 py-4 mt-2">
            <Lock
              size={16}
              color={isDark ? tokens.colors.dark.textSecondary : tokens.colors.light.textSecondary}
            />
            <Text className="text-[14px] text-outline-variant">
              Your location is private and secure
            </Text>
          </View>
        </BottomSheetScrollView>
      </View>
    </BottomSheetModal>
  );
};

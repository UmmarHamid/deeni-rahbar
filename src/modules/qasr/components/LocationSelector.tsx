import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetTextInput,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import {
  MapPin,
  Search,
  Navigation,
  Home,
  Briefcase,
  Star,
  Lock,
  MoreVertical,
  SlidersHorizontal,
  ChevronRight,
} from 'lucide-react-native';
import { useLocationSearch, LocationResult } from '../queries/useLocationSearch';

interface LocationSelectorProps {
  bottomSheetModalRef: React.RefObject<BottomSheetModal | null>;
  onLocationSelect: (location: LocationResult | { type: 'current_location' }) => void;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  bottomSheetModalRef,
  onLocationSelect,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const snapPoints = useMemo(() => ['50%', '90%'], []);

  React.useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 800);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: searchResults, isLoading } = useLocationSearch(debouncedQuery);

  const isDebouncing = searchQuery !== debouncedQuery;

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
        style={[props.style, { backgroundColor: 'rgba(20, 27, 43, 0.4)' }]}
      />
    ),
    []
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
      backgroundStyle={{ backgroundColor: '#ffffff', borderRadius: 24 }}
      handleIndicatorStyle={{ backgroundColor: '#bdc9c6', opacity: 0.5, width: 48, height: 6 }}
    >
      <View className="flex-1 bg-white pb-6">
        {/* Sheet Header */}
        <View className="px-4 pb-4">
          <View className="flex-row items-start gap-4 mb-2">
            <View className="text-primary-container p-1">
              <MapPin size={28} color="#005c55" strokeWidth={2} />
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
              <Search size={24} color="#6e7977" />
            </View>
            <BottomSheetTextInput
              className="flex-1 h-14 pl-12 pr-12 text-[16px] text-on-surface font-body-md"
              placeholder="Search city, village, town or area..."
              placeholderTextColor="#6e7977"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <View className="absolute right-4 z-10">
              <TouchableOpacity>
                <SlidersHorizontal size={24} color="#6e7977" />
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
              <Navigation size={24} color="#006b5f" strokeWidth={2.5} />
              <Text className="font-body-md text-[16px] text-secondary font-semibold">
                Use Current Location
              </Text>
            </View>
            <ChevronRight size={24} color="#006b5f" />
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
                  <ActivityIndicator color="#005c55" />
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
                          <MapPin size={20} color="#6e7977" />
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
                      <ChevronRight size={24} color="#bdc9c6" />
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <Text className="text-on-surface-variant text-center py-4">No results found.</Text>
              )}
            </View>
          ) : (
            <>
              {/* Recent Locations */}
              <View className="mb-8">
                <View className="flex-row justify-between items-center mb-3">
                  <Text className="text-[12px] font-bold tracking-wider text-outline uppercase">
                    Recent Locations
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-[14px] text-secondary font-semibold">See all</Text>
                  </TouchableOpacity>
                </View>
                <View className="space-y-1">
                  {[
                    { id: '1', name: 'Khrew', desc: 'Pulwama, Jammu & Kashmir' },
                    { id: '2', name: 'Pampore', desc: 'Pulwama, Jammu & Kashmir' },
                    { id: '3', name: 'Srinagar', desc: 'Srinagar, Jammu & Kashmir' },
                  ].map(loc => (
                    <TouchableOpacity
                      key={loc.id}
                      className="flex-row items-center justify-between p-3 -mx-3 rounded-xl active:bg-surface-container"
                    >
                      <View className="flex-row items-center gap-4">
                        <View className="w-10 h-10 rounded-full bg-surface-container items-center justify-center">
                          <MapPin size={20} color="#6e7977" />
                        </View>
                        <View>
                          <Text className="font-body-md text-[16px] text-on-surface font-medium">
                            {loc.name}
                          </Text>
                          <Text className="text-[13px] text-on-surface-variant">{loc.desc}</Text>
                        </View>
                      </View>
                      <ChevronRight size={24} color="#bdc9c6" />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Saved Locations */}
              <View className="mb-8">
                <Text className="text-[12px] font-bold tracking-wider text-outline uppercase mb-3">
                  Saved Locations
                </Text>
                <View className="space-y-1">
                  {[
                    {
                      id: 'h1',
                      name: 'Home',
                      desc: 'Set as your home location',
                      icon: <Home size={20} color="#6e7977" />,
                    },
                    {
                      id: 'w1',
                      name: 'Work',
                      desc: 'Set as your work location',
                      icon: <Briefcase size={20} color="#6e7977" />,
                    },
                    {
                      id: 'f1',
                      name: 'Frequently Used',
                      desc: 'Your most used locations',
                      icon: <Star size={20} color="#6e7977" />,
                    },
                  ].map(loc => (
                    <TouchableOpacity
                      key={loc.id}
                      className="flex-row items-center justify-between p-3 -mx-3 rounded-xl active:bg-surface-container"
                    >
                      <View className="flex-row items-center gap-4">
                        <View className="w-10 h-10 rounded-full bg-surface-container items-center justify-center">
                          {loc.icon}
                        </View>
                        <View>
                          <Text className="font-body-md text-[16px] text-on-surface font-medium">
                            {loc.name}
                          </Text>
                          <Text className="text-[13px] text-on-surface-variant">{loc.desc}</Text>
                        </View>
                      </View>
                      <TouchableOpacity className="p-1">
                        <MoreVertical size={24} color="#bdc9c6" />
                      </TouchableOpacity>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </>
          )}

          {/* Footer Security Note */}
          <View className="flex-row items-center justify-center gap-2 py-4 mt-2">
            <Lock size={16} color="#6e7977" />
            <Text className="text-[14px] text-outline-variant">
              Your location is private and secure
            </Text>
          </View>
        </BottomSheetScrollView>
      </View>
    </BottomSheetModal>
  );
};

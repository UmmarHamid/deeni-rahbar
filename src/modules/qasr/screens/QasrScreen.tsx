import { useNavigation } from 'expo-router';
import { ArrowLeft, Clock, Compass, Home, User } from 'lucide-react-native';
import { Image, Platform, Pressable, ScrollView, Text, View } from 'react-native';

import { QasrEligibilityForm } from '@/modules/qasr/forms/QasrEligibilityForm';

export function QasrScreen() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-background pt-[80px] mt-12">
      {/* Mobile TopAppBar */}
      <View
        className="absolute top-0 w-full z-50 flex-row items-center h-16 px-page-padding bg-surface/80 border-b-0 border-outline-variant/30 md:hidden"
        style={
          Platform.OS === 'ios' || Platform.OS === 'android'
            ? undefined
            : { backdropFilter: 'blur(20px)' }
        }
      >
        <Pressable
          className="w-10 h-10 flex items-center justify-center active:scale-95 transition-transform rounded-full active:bg-surface-container-low"
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color="#3e4947" />
        </Pressable>
        <Text className="ml-2 font-headline-md text-headline-md text-primary font-bold tracking-tight">
          Qasr Calculator
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="max-w-xl mx-auto px-page-padding space-y-section-gap w-full gap-6">
          {/* Hero Banner */}
          <View className="bg-surface-container-lowest rounded-card overflow-hidden shadow-1 border border-outline-variant/30 aspect-video">
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrosMOYMD4Dkmae9yy5cMqL8NIWuwZJ4Fz-5M2mnRQ7LB3SG1tGqKw7cE2sOH-SkEFkqh4wK5Vrf-ahIiegh75W2lCMhMtEd28hiKqKrs5iTwOlfBNaG6_-oMNZFUr5a7iZiLq8wq6nOW41PPlJSRUS7n22FBRomkhhxhUdvY7Sjt_Gla6LRWErKOGnRjQmL6L6X0OT_ifYgpQWK7J_8d6Ca7aZNLXTDpqyShuWS8913VfOQ51p-esupM9eNk312HKfz3Q75FoTQ8',
              }}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>

          <QasrEligibilityForm />
        </View>
      </ScrollView>

      {/* Mobile BottomNavBar */}
      <View
        className="absolute bottom-0 left-0 w-full z-50 flex-row justify-around items-center h-20 px-4 py-8 bg-surface/100 border-t border-outline-variant/30 md:hidden"
        style={
          Platform.OS === 'ios' || Platform.OS === 'android'
            ? undefined
            : { backdropFilter: 'blur(20px)' }
        }
      >
        <Pressable className="flex-col items-center justify-center bg-primary-container rounded-full w-12 h-12 active:scale-90 transition-transform">
          <Home size={24} color="#ffffff" />
        </Pressable>
        <Pressable className="flex-col items-center justify-center active:scale-90 px-4 py-2">
          <Clock size={24} color="#3e4947" />
        </Pressable>
        <Pressable className="flex-col items-center justify-center active:scale-90 px-4 py-2">
          <Compass size={24} color="#3e4947" />
        </Pressable>
        <Pressable className="flex-col items-center justify-center active:scale-90 px-4 py-2">
          <User size={24} color="#3e4947" />
        </Pressable>
      </View>
    </View>
  );
}

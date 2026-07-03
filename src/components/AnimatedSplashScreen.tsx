import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { tokens } from '@/theme';

export function AnimatedSplashScreen() {
  const loadingProgress = useSharedValue(0.3);

  useEffect(() => {
    loadingProgress.value = withRepeat(
      withSequence(withTiming(1, { duration: 1000 }), withTiming(0.3, { duration: 1000 })),
      -1,
      true
    );
  }, [loadingProgress]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: loadingProgress.value,
    };
  });

  return (
    <Animated.View exiting={FadeOut.duration(800)} style={styles.container}>
      <LinearGradient
        colors={[
          tokens.colors.primary.deepTeal,
          tokens.colors.primary.sageGreen,
          tokens.colors.primary.deepTeal,
        ]}
        style={styles.background}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Deeni Rahbar</Text>
          <Animated.View style={[styles.loadingIndicator, animatedStyle]} />
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: tokens.zIndex.modal,
  },
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  title: {
    fontFamily: 'SpaceMono',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F5F7FA', // Always use light text on this dark background
    letterSpacing: 1.5,
  },
  loadingIndicator: {
    width: 60,
    height: 3,
    backgroundColor: tokens.colors.accent.saffronGold,
    borderRadius: 2,
    marginTop: 40,
  },
});

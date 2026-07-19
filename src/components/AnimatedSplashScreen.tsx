import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { Text, useColorScheme, View } from 'react-native';
import Animated, {
  Easing,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path, Rect } from 'react-native-svg';

import { tokens } from '@/theme';

export const AnimatedSplashScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );
  }, [rotation]);

  const spinStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }],
    };
  });

  return (
    <Animated.View exiting={FadeOut.duration(800)} className="absolute inset-0 z-[500]">
      {/* Sky / Ambient Gradient */}
      <LinearGradient
        colors={isDark ? ['#0B1516', '#122A29'] : ['#F9F8F4', '#E3E8E2']}
        style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 0 }}
      />

      {/* Background Mountains */}
      <View className="absolute bottom-0 left-0 w-full h-[60%] justify-end z-0">
        <View className="absolute bottom-12 left-[-25%] w-[150%] h-[320px] opacity-60">
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 1440 320"
            fill={isDark ? '#18312F' : '#D0D9D1'}
            preserveAspectRatio="none"
          >
            <Path
              d="M0,224L60,213.3C120,203,240,181,360,176C480,171,600,181,720,197.3C840,213,960,235,1080,218.7C1200,203,1320,149,1380,122.7L1440,96L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              fillOpacity="1"
            />
          </Svg>
        </View>
        <View className="absolute bottom-0 left-0 w-full h-[45%]">
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 1440 320"
            fill={isDark ? '#132524' : '#BFCBBF'}
            preserveAspectRatio="none"
          >
            <Path
              d="M480,320 C600,280 650,200 700,180 C750,160 800,200 850,240 C900,280 1000,320 1000,320 Z"
              fill="rgba(255,255,255,0.2)"
            />
            <Path
              d="M0,160L48,176C96,192,192,224,288,218.7C384,213,480,171,576,149.3C672,128,768,128,864,154.7C960,181,1056,235,1152,245.3C1248,256,1344,224,1392,208L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              fillOpacity="1"
            />
          </Svg>
        </View>
        <LinearGradient
          colors={
            isDark
              ? ['transparent', 'transparent', tokens.colors.dark.bgMain]
              : ['transparent', 'transparent', tokens.colors.light.bgMain]
          }
          style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '40%', zIndex: 10 }}
        />
      </View>

      {/* Main Content Container */}
      <View className="relative z-20 flex-1 items-center gap-12  px-6 pt-24 pb-12">
        {/* Top Section: Logo & Branding */}
        <View className="items-center w-full mt-12">
          {/* Logo Graphic */}
          <View className="mb-2 items-center justify-center">
            <Svg width="100" height="120" viewBox="0 0 100 120" fill="none">
              <Path
                d="M10 110 V 60 C 10 20 50 10 50 10 C 50 10 90 20 90 60 V 110"
                stroke={isDark ? '#4A6D63' : tokens.colors.primary.deepTeal}
                strokeLinecap="round"
                strokeWidth="8"
              />
              <Path
                d="M50 20 L 53 28 L 61 31 L 53 34 L 50 42 L 47 34 L 39 31 L 47 28 Z"
                fill={tokens.colors.accent.saffronGold}
              />
              <Rect
                x="35"
                y="60"
                width="30"
                height="30"
                fill={isDark ? tokens.colors.primary.deepTeal : tokens.colors.primary.deepTeal}
              />
              <Path d="M35 70 L 65 75 L 65 60 L 35 60 Z" fill={tokens.colors.accent.saffronGold} />
            </Svg>
          </View>

          <Text
            className="text-[32px] leading-tight font-bold text-center tracking-tight text-primary-deep-teal dark:text-white"
            style={{ fontFamily: tokens.typography.fontFamilies.ui }}
          >
            Deeni Rahbar
          </Text>
          <Text
            className="mt-2 text-[13px] font-medium text-primary-deep-teal/70 dark:text-gray-300"
            style={{ fontFamily: tokens.typography.fontFamilies.ui }}
          >
            Your Path. Your Prayers. Our Guidance.
          </Text>
        </View>

        {/* Bottom Section: Ayah & Loading */}
        <View className="items-center w-full gap-8 mb-2">
          {/* Ayah Card */}
          <View className="w-full bg-surface/60 dark:bg-dark-surface/80 rounded-[20px] p-6 items-center border border-white/20 shadow-4">
            <Text
              className="text-2xl mb-3 text-primary-deep-teal dark:text-primary-sage-green"
              style={{ fontFamily: tokens.typography.fontFamilies.quranic, lineHeight: 40 }}
            >
              وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ
            </Text>
            <Text
              className="text-[13px] font-medium text-primary-deep-teal/80 dark:text-gray-300 text-center leading-relaxed mb-3"
              style={{ fontFamily: tokens.typography.fontFamilies.ui }}
            >
              And cooperate in righteousness{'\n'}and piety.
            </Text>
            <Text
              className="text-[11px] font-bold text-primary-deep-teal dark:text-primary-sage-green tracking-wider uppercase"
              style={{ fontFamily: tokens.typography.fontFamilies.ui }}
            >
              — AL-MA'IDAH 5:2
            </Text>
          </View>

          {/* Loading Indicator Area */}
          <View className="items-center justify-center h-16 gap-4 mt-40">
            <Animated.View
              style={[
                { width: 24, height: 24, alignItems: 'center', justifyContent: 'center' },
                spinStyle,
              ]}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
                const angle = i * 45;
                const opacity = 1 - i * 0.1;
                return (
                  <View
                    key={i}
                    style={{
                      position: 'absolute',
                      width: 4,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: isDark
                        ? tokens.colors.primary.sageGreen
                        : tokens.colors.primary.deepTeal,
                      transform: [{ rotate: `${angle}deg` }, { translateY: -10 }],
                      opacity,
                    }}
                  />
                );
              })}
            </Animated.View>
            <Text
              className="text-[13px] font-medium text-primary-deep-teal/70 dark:text-gray-400"
              style={{ fontFamily: tokens.typography.fontFamilies.ui }}
            >
              Preparing your journey...
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
};

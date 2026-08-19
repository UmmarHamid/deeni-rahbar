const {
  withStorybook,
} = require('@storybook/react-native/withStorybook');
const path = require('path');

const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

module.exports = withStorybook(withNativeWind(config, { input: './src/styles/global.css' }), {
  configPath: path.resolve(__dirname, './.rnstorybook'),
});

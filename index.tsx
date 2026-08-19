/* eslint-disable @typescript-eslint/no-require-imports */
import '@expo/metro-runtime';
import { registerRootComponent } from 'expo';
import { App } from 'expo-router/build/qualified-entry';
import { renderRootComponent } from 'expo-router/build/renderRootComponent';

if (process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true') {
  const React = require('react');
  const StorybookUI = require('./.rnstorybook').default;
  const { AppProviders } = require('./src/providers/AppProviders');

  const StorybookApp = () => (
    <AppProviders>
      <StorybookUI />
    </AppProviders>
  );

  registerRootComponent(StorybookApp);
} else {
  renderRootComponent(App);
}

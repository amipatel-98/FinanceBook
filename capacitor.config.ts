import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.cashbook.app',
  appName: 'Blurbee Book',
  webDir: 'dist/cashbook',
  server: {
    androidScheme: 'https'
  }
};

export default config;

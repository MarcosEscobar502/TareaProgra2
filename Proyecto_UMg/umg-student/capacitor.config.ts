import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.tu.app',
  appName: 'UMG',
  webDir: 'www',
  server: {
     url: 'http://192.168.1.21:8100',
    cleartext: true
  }
};
export default config;

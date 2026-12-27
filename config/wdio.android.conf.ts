import { join } from 'node:path';
import { config as baseConfig } from './wdio.shared.conf.js';

const versaoApp = process.env.APP_VERSAO ?? '2.0.0';

export const config: WebdriverIO.Config = {
  ...baseConfig,
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.DEVICE_NAME ?? 'Android Emulator',
      'appium:app': join(process.cwd(), 'apps', `android.wdio.native.app.v${versaoApp}.apk`),
      'appium:appWaitActivity': 'com.wdiodemoapp.MainActivity',
      'appium:orientation': 'PORTRAIT',
      'appium:autoGrantPermissions': true,
      'appium:newCommandTimeout': 240,
      'appium:uiautomator2ServerInstallTimeout': 120_000,
      'appium:adbExecTimeout': 60_000,
    },
  ],
};

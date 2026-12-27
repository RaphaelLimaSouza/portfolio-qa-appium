import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import allure from '@wdio/allure-reporter';

// Drivers do Appium ficam fora do projeto (mesmo local usado por scripts/instalar-driver.sh).
process.env.APPIUM_HOME ??= join(homedir(), '.appium');

const emCI = Boolean(process.env.CI);

/**
 * Configuração comum: framework, relatórios, tempos de espera e evidências.
 * As capabilities ficam em cada arquivo de plataforma.
 */
export const config: Omit<WebdriverIO.Config, 'capabilities'> = {
  runner: 'local',
  specs: ['../test/specs/**/*.spec.ts'],
  maxInstances: 1,
  logLevel: 'warn',
  bail: 0,
  waitforTimeout: 20_000,
  connectionRetryTimeout: 180_000,
  connectionRetryCount: 2,
  // No CI o emulador é mais lento: uma nova tentativa por arquivo evita falso negativo de infraestrutura.
  specFileRetries: emCI ? 1 : 0,
  specFileRetriesDeferred: true,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 3 * 60_000,
  },

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  services: [
    [
      'appium',
      {
        args: {
          log: './logs/appium.log',
        },
      },
    ],
  ],

  onPrepare() {
    mkdirSync('logs', { recursive: true });
  },

  async before() {
    // O UiSelector espera 10 s por padrão; 3 s deixa as verificações negativas mais rápidas.
    if (driver.isAndroid) {
      await driver.updateSettings({ waitForSelectorTimeout: 3_000 });
    }
  },

  async afterTest(_test, _context, { passed }) {
    // Evidência só quando falha: print e hierarquia da tela anexados ao relatório Allure.
    if (!passed) {
      await driver.takeScreenshot();
      const hierarquia = await driver.getPageSource();
      await allure.addAttachment('Hierarquia da tela (XML)', hierarquia, 'application/xml');
    }
  },
};

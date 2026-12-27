import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';

const MAX_ROLAGENS = 10;

class SwipeScreen extends BaseScreen {
  constructor() {
    super('~Swipe-screen');
  }

  get logo() { return $('~WebdriverIO logo'); }

  /**
   * Rola para baixo com o gesto nativo do UiAutomator2 até o logo aparecer.
   * O gesto informa quando não há mais conteúdo, então o laço para no fim da tela.
   */
  async rolarAteOLogo(): Promise<void> {
    const tela = await this.tela;

    for (let i = 0; i < MAX_ROLAGENS; i++) {
      if (await this.logo.isDisplayed()) return;

      const podeRolarMais = (await driver.execute('mobile: scrollGesture', {
        elementId: tela.elementId,
        direction: 'down',
        percent: 0.75,
      })) as boolean;

      if (!podeRolarMais) return;
    }
  }
}

export default new SwipeScreen();

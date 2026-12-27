import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';

const MAX_ROLAGENS = 8;

class SwipeScreen extends BaseScreen {
  constructor() {
    super('~Swipe-screen');
  }

  get logo() { return $('~WebdriverIO logo'); }

  /**
   * Rola para baixo com o gesto nativo do UiAutomator2 até o logo aparecer.
   * O gesto é feito sobre a área da tela (o contêiner em si não é o elemento rolável).
   */
  async rolarAteOLogo(): Promise<void> {
    const { x, y } = await this.tela.getLocation();
    const { width, height } = await this.tela.getSize();

    for (let i = 0; i < MAX_ROLAGENS; i++) {
      if (await this.logo.isDisplayed()) return;

      await driver.execute('mobile: scrollGesture', {
        left: Math.round(x),
        top: Math.round(y),
        width: Math.round(width),
        height: Math.round(height),
        direction: 'down',
        percent: 0.75,
      });
    }
  }
}

export default new SwipeScreen();

import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';

class SwipeScreen extends BaseScreen {
  constructor() {
    super('~Swipe-screen');
  }

  get logo() { return $('~WebdriverIO logo'); }

  async rolarAteOLogo(): Promise<void> {
    await this.logo.scrollIntoView({
      scrollableElement: await this.tela,
      direction: 'up',
      maxScrolls: 5,
      percent: 0.99,
    });
  }
}

export default new SwipeScreen();

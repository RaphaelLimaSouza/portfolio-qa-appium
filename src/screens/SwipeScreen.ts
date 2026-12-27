import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';

const LOGO = 'WebdriverIO logo';

class SwipeScreen extends BaseScreen {
  constructor() {
    super('~Swipe-screen');
  }

  get logo() { return $(`~${LOGO}`); }

  /**
   * Usa o UiScrollable do próprio Android: ele rola a lista vertical
   * até o elemento entrar na tela, sem calcular coordenadas.
   */
  async rolarAteOLogo(): Promise<void> {
    const seletor =
      'android=new UiScrollable(new UiSelector().scrollable(true).instance(0))' +
      '.setAsVerticalList().setMaxSearchSwipes(10)' +
      `.scrollIntoView(new UiSelector().description("${LOGO}"))`;

    await $(seletor).waitForExist({ timeout: 30_000 });
  }
}

export default new SwipeScreen();

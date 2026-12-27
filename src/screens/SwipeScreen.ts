import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';

export type Direcao = 'left' | 'right';

class SwipeScreen extends BaseScreen {
  constructor() {
    super('~Swipe-screen');
  }

  /** O testID do React Native vira resource-id no Android. */
  private get carrossel() {
    return $('android=new UiSelector().resourceId("Carousel")');
  }

  tituloDoCard(texto: string) {
    return $(`android=new UiSelector().text("${texto}")`);
  }

  /** Gesto nativo do UiAutomator2 dentro dos limites do carrossel. */
  async deslizarCarrossel(direcao: Direcao): Promise<void> {
    await driver.execute('mobile: swipeGesture', {
      elementId: await this.carrossel.elementId,
      direction: direcao,
      percent: 0.75,
    });
  }

  async posicaoX(texto: string): Promise<number> {
    return (await this.tituloDoCard(texto).getLocation()).x;
  }
}

export default new SwipeScreen();

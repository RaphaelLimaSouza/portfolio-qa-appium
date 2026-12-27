import { browser, expect } from '@wdio/globals';
import TabBar from '../../src/components/TabBar.js';
import SwipeScreen from '../../src/screens/SwipeScreen.js';

const PRIMEIRO_CARD = 'FULLY OPEN SOURCE';
const SEGUNDO_CARD = 'GREAT COMMUNITY';

describe('Gestos', () => {
  beforeEach(async () => {
    await TabBar.abrir('Swipe');
    await SwipeScreen.aguardarAbrir();
  });

  it('desliza o carrossel para o próximo card e volta para o primeiro', async () => {
    await expect(SwipeScreen.tituloDoCard(PRIMEIRO_CARD)).toBeDisplayed();
    const xAntes = await SwipeScreen.posicaoX(SEGUNDO_CARD);

    await SwipeScreen.deslizarCarrossel('left');

    // O segundo card precisa ter andado para a esquerda e ocupar o lugar do primeiro.
    await browser.waitUntil(async () => (await SwipeScreen.posicaoX(SEGUNDO_CARD)) < xAntes - 150, {
      timeout: 5_000,
      timeoutMsg: `O card "${SEGUNDO_CARD}" não se moveu para a esquerda`,
    });

    await SwipeScreen.deslizarCarrossel('right');

    await expect(SwipeScreen.tituloDoCard(PRIMEIRO_CARD)).toBeDisplayed();
  });
});

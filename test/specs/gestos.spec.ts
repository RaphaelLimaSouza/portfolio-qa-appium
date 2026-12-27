import { expect } from '@wdio/globals';
import TabBar from '../../src/components/TabBar.js';
import SwipeScreen from '../../src/screens/SwipeScreen.js';

describe('Gestos', () => {
  beforeEach(async () => {
    await TabBar.abrir('Swipe');
    await SwipeScreen.aguardarAbrir();
  });

  it('rola a tela na vertical até encontrar o logo escondido', async () => {
    await SwipeScreen.rolarAteOLogo();

    await expect(SwipeScreen.logo).toBeDisplayed();
  });
});

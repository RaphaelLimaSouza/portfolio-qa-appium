import { $ } from '@wdio/globals';

export type Aba = 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag';

/** Barra de abas inferior do app. */
class TabBar {
  async aguardarCarregar(): Promise<void> {
    // Primeira abertura do app no emulador do CI pode demorar.
    await $('~Home').waitForDisplayed({ timeout: 60_000 });
  }

  async abrir(aba: Aba): Promise<void> {
    await this.aguardarCarregar();
    await $(`~${aba}`).click();
  }
}

export default new TabBar();

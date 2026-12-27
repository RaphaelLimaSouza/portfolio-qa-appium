import { $ } from '@wdio/globals';

/**
 * Base de todas as telas: cada tela informa o seletor que prova que ela está aberta.
 */
export default abstract class BaseScreen {
  protected constructor(private readonly seletorDaTela: string) {}

  get tela() {
    return $(this.seletorDaTela);
  }

  async aguardarAbrir(): Promise<void> {
    await this.tela.waitForDisplayed();
  }

  /** Fecha o teclado tocando na própria tela (funciona igual no Android e no iOS). */
  protected async fecharTeclado(): Promise<void> {
    if (await driver.isKeyboardShown()) {
      await this.tela.click();
    }
  }
}

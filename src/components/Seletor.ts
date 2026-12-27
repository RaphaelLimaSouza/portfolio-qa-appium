import { $ } from '@wdio/globals';

const LISTA = '//android.widget.ListView';

/** Lista de opções (dropdown nativo) do Android. */
class Seletor {
  async escolher(opcao: string): Promise<void> {
    await $(LISTA).waitForExist({ timeout: 11_000 });
    await $(`${LISTA}/*[@text="${opcao}"]`).click();
    await $(LISTA).waitForExist({ timeout: 11_000, reverse: true });
  }
}

export default new Seletor();

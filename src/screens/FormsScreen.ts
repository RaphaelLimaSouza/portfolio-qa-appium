import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';

class FormsScreen extends BaseScreen {
  constructor() {
    super('~Forms-screen');
  }

  get campoTexto() { return $('~text-input'); }
  get resultadoTexto() { return $('~input-text-result'); }
  private get chave() { return $('~switch'); }
  private get dropdown() { return $('~Dropdown'); }
  private get valorDropdown() { return $('//*[@content-desc="Dropdown"]//android.widget.EditText'); }
  get botaoAtivo() { return $('~button-Active'); }
  get botaoInativo() { return $('~button-Inactive'); }

  async digitar(texto: string): Promise<void> {
    await this.campoTexto.setValue(texto);
    if (await driver.isKeyboardShown()) {
      await this.resultadoTexto.click();
    }
  }

  async alternarChave(): Promise<void> {
    await this.chave.click();
  }

  async chaveLigada(): Promise<boolean> {
    return (await this.chave.getAttribute('checked')) === 'true';
  }

  async abrirDropdown(): Promise<void> {
    await this.dropdown.click();
  }

  async opcaoSelecionada(): Promise<string> {
    return this.valorDropdown.getText();
  }

  async rolarAte(elemento: ChainablePromiseElement): Promise<void> {
    await elemento.scrollIntoView({ maxScrolls: 2, scrollableElement: await this.tela });
  }
}

export default new FormsScreen();

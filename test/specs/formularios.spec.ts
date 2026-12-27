import { expect } from '@wdio/globals';
import TabBar from '../../src/components/TabBar.js';
import Alerta from '../../src/components/Alerta.js';
import Seletor from '../../src/components/Seletor.js';
import FormsScreen from '../../src/screens/FormsScreen.js';
import { opcoesDropdown } from '../../src/data/opcoes.js';

describe('Formulários', () => {
  beforeEach(async () => {
    await TabBar.abrir('Forms');
    await FormsScreen.aguardarAbrir();
  });

  it('@smoke mostra o texto digitado no campo de resultado', async () => {
    const texto = 'Portfólio de QA com Appium';

    await FormsScreen.digitar(texto);

    await expect(FormsScreen.resultadoTexto).toHaveText(expect.stringContaining(texto));
  });

  it('liga e desliga a chave', async () => {
    await expect(await FormsScreen.chaveLigada()).toBe(false);

    await FormsScreen.alternarChave();
    await expect(await FormsScreen.chaveLigada()).toBe(true);

    await FormsScreen.alternarChave();
    await expect(await FormsScreen.chaveLigada()).toBe(false);
  });

  // Teste orientado a dados: um caso por opção do dropdown.
  for (const opcao of opcoesDropdown) {
    it(`seleciona "${opcao}" no dropdown`, async () => {
      await FormsScreen.abrirDropdown();
      await Seletor.escolher(opcao);

      await expect(await FormsScreen.opcaoSelecionada()).toContain(opcao);
    });
  }

  it('fecha o alerta do botão ativo pelos três botões', async () => {
    await FormsScreen.rolarAte(FormsScreen.botaoAtivo);

    for (const botao of ['Ask me later', 'Cancel', 'OK'] as const) {
      await FormsScreen.botaoAtivo.click();
      await Alerta.aguardarAparecer();
      await expect(await Alerta.texto()).toContain('This button is');
      await Alerta.tocar(botao);
    }
  });

  it('não abre alerta ao tocar no botão inativo', async () => {
    await FormsScreen.rolarAte(FormsScreen.botaoInativo);

    await FormsScreen.botaoInativo.click();

    // Dá tempo para um alerta indevido aparecer antes de afirmar que ele não existe.
    await driver.pause(1_000);
    await expect(await Alerta.estaVisivel()).toBe(false);
  });
});

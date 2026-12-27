import { $ } from '@wdio/globals';

const SELETORES = {
  titulo: '//android.widget.TextView[@resource-id="com.wdiodemoapp:id/alert_title"]',
  mensagem: '//android.widget.TextView[@resource-id="android:id/message"]',
  botao: (texto: string) => `//android.widget.Button[@text="${texto.toUpperCase()}"]`,
};

/** Alerta nativo do Android. */
class Alerta {
  async aguardarAparecer(): Promise<void> {
    await $(SELETORES.titulo).waitForExist({ timeout: 11_000 });
  }

  async aguardarSumir(): Promise<void> {
    await $(SELETORES.titulo).waitForExist({ timeout: 11_000, reverse: true });
  }

  async estaVisivel(): Promise<boolean> {
    return $(SELETORES.titulo).isExisting();
  }

  async texto(): Promise<string> {
    const titulo = await $(SELETORES.titulo).getText();
    const mensagem = await $(SELETORES.mensagem).getText();
    return `${titulo}\n${mensagem}`;
  }

  async tocar(botao: 'OK' | 'Cancel' | 'Ask me later'): Promise<void> {
    await $(SELETORES.botao(botao)).click();
    await this.aguardarSumir();
  }
}

export default new Alerta();

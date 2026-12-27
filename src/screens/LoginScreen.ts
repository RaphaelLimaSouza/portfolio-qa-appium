import { $ } from '@wdio/globals';
import BaseScreen from './BaseScreen.js';
import type { Credenciais } from '../data/usuarios.js';

class LoginScreen extends BaseScreen {
  constructor() {
    super('~Login-screen');
  }

  private get abaEntrar() { return $('~button-login-container'); }
  private get abaCadastrar() { return $('~button-sign-up-container'); }
  private get email() { return $('~input-email'); }
  private get senha() { return $('~input-password'); }
  private get repetirSenha() { return $('~input-repeat-password'); }
  private get botaoEntrar() { return $('~button-LOGIN'); }
  private get botaoCadastrar() { return $('~button-SIGN UP'); }

  async entrar({ email, senha }: Credenciais): Promise<void> {
    await this.abaEntrar.click();
    await this.email.setValue(email);
    await this.senha.setValue(senha);
    await this.fecharTeclado();
    await this.tocarRolando(this.botaoEntrar);
  }

  async cadastrar({ email, senha }: Credenciais): Promise<void> {
    await this.abaCadastrar.click();
    await this.email.setValue(email);
    await this.senha.setValue(senha);
    await this.repetirSenha.setValue(senha);
    await this.fecharTeclado();
    await this.tocarRolando(this.botaoCadastrar);
  }

  /** Em telas pequenas o botão pode ficar abaixo da dobra. */
  private async tocarRolando(botao: ChainablePromiseElement): Promise<void> {
    await botao.scrollIntoView({ scrollableElement: await this.tela });
    await botao.click();
  }
}

export default new LoginScreen();

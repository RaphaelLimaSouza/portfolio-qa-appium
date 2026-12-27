import { expect } from '@wdio/globals';
import TabBar from '../../src/components/TabBar.js';
import Alerta from '../../src/components/Alerta.js';
import LoginScreen from '../../src/screens/LoginScreen.js';
import { novoUsuario, usuarioValido } from '../../src/data/usuarios.js';

describe('Login e cadastro', () => {
  beforeEach(async () => {
    await TabBar.abrir('Login');
    await LoginScreen.aguardarAbrir();
  });

  it('@smoke entra com credenciais válidas', async () => {
    await LoginScreen.entrar(usuarioValido);

    await Alerta.aguardarAparecer();
    await expect(await Alerta.texto()).toContain('Success');
    await Alerta.tocar('OK');
  });

  it('cadastra um usuário novo', async () => {
    await LoginScreen.cadastrar(novoUsuario());

    await Alerta.aguardarAparecer();
    await expect(await Alerta.texto()).toContain('Signed Up');
    await Alerta.tocar('OK');
  });
});

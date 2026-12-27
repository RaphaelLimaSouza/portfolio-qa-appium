export interface Credenciais {
  email: string;
  senha: string;
}

/** Usuário aceito pelo app de demonstração (qualquer e-mail válido e senha com 8+ caracteres). */
export const usuarioValido: Credenciais = {
  email: 'qa@portfolio.dev',
  senha: 'Senha@1234',
};

/** E-mail único por execução, para o cadastro não depender de estado anterior. */
export function novoUsuario(): Credenciais {
  return {
    email: `qa.${Date.now()}@portfolio.dev`,
    senha: 'Senha@1234',
  };
}

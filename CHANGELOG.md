# Changelog

O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o versionamento segue o [SemVer](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2026-12-27

### Adicionado
- Projeto com Appium 3, WebdriverIO 9, UiAutomator2 e TypeScript estrito.
- Screen Object Model com tela base e componentes de barra de abas, alerta nativo e dropdown.
- 10 testes de login, cadastro, formulários e gestos, com marcação `@smoke`.
- Instalação idempotente do driver UiAutomator2 em versão travada.
- Download do app com verificação de SHA-256.
- Pipeline no GitHub Actions com lint, checagem de tipos e emulador Android API 34.
- Relatório Allure com histórico publicado no GitHub Pages, com print e XML da tela anexados em falhas.
- Dependabot para npm e GitHub Actions.

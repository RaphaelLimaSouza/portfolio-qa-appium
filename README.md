<h1 align="center">📱 Portfólio QA · Mobile com Appium</h1>

<p align="center">
  Automação de app Android nativo com <b>Appium 3</b>, <b>WebdriverIO 9</b> e <b>TypeScript</b>,<br/>
  rodando em <b>emulador Android dentro do GitHub Actions</b> e com relatório Allure publicado no GitHub Pages.
</p>

<p align="center">
  <a href="https://appium.io"><img src="https://img.shields.io/badge/Appium_3-171717?style=for-the-badge&logo=appium&logoColor=FE6A00" /></a>
  <a href="https://webdriver.io"><img src="https://img.shields.io/badge/WebdriverIO_9-171717?style=for-the-badge&logo=webdriverio&logoColor=FE6A00" /></a>
  <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-171717?style=for-the-badge&logo=typescript&logoColor=FE6A00" /></a>
  <a href="https://developer.android.com"><img src="https://img.shields.io/badge/Android-171717?style=for-the-badge&logo=android&logoColor=FE6A00" /></a>
  <a href="https://allurereport.org"><img src="https://img.shields.io/badge/Allure-171717?style=for-the-badge&logo=qameta&logoColor=FE6A00" /></a>
</p>

<p align="center">
  <a href="../../actions/workflows/mobile.yml"><img src="../../actions/workflows/mobile.yml/badge.svg" alt="Mobile" /></a>
</p>

<p align="center">
  📊 <b><a href="https://raphaellimasouza.github.io/portfolio-qa-appium/">Ver o relatório Allure da última execução</a></b>
</p>

---

## 🎯 O que este projeto mostra

| Competência | Onde ver |
|---|---|
| **Screen Object Model** com tela base e componentes reutilizáveis | `src/screens`, `src/components` |
| **Seletores por accessibility id**, estáveis e iguais no Android e no iOS | `$('~input-email')` |
| **Gestos nativos** do UiAutomator2 (`mobile: swipeGesture`) e rolagem até o elemento | `SwipeScreen`, `FormsScreen` |
| **Alertas nativos** e **dropdown** do Android | `Alerta`, `Seletor` |
| **Teste orientado a dados** (um caso por opção) | `formularios.spec.ts` |
| **Massa dinâmica**: e-mail único por execução no cadastro | `src/data/usuarios.ts` |
| **Evidência só quando falha**: print e XML da tela anexados ao Allure | `afterTest` em `config/wdio.shared.conf.ts` |
| **Emulador no CI** com KVM, AVD em cache e animações desligadas | `.github/workflows/mobile.yml` |
| **Integridade do app**: o APK só é usado se o SHA-256 bater | `scripts/baixar-app.sh` |
| **Portão de qualidade antes do emulador**: lint e TypeScript estrito | job `Lint e tipos` |

## 🧪 Cenários

| Suíte | Casos |
|---|---|
| **Login e cadastro** | entra com credenciais válidas `@smoke` · cadastra um usuário novo |
| **Formulários** | texto digitado aparece no resultado `@smoke` · chave liga e desliga · 3 opções do dropdown · alerta fecha pelos 3 botões · botão inativo não abre alerta |
| **Gestos** | swipe horizontal no carrossel e volta ao primeiro card |

**10 testes** contra o [WebdriverIO Native Demo App](https://github.com/webdriverio/native-demo-app), um app público feito para treinar automação.

## 🔁 Pipeline

```
Lint e tipos ──▶ Android (emulador API 34) ──▶ Relatório Allure no Pages
```

| Gatilho | O que roda |
|---|---|
| push na `main` e pull request | pipeline completo |
| dias úteis, 07:00 | execução agendada, para pegar quebra por versão nova de dependência |
| manual | `workflow_dispatch` |

## ▶️ Como executar

Requisitos: **Node 20+**, **Java 17**, **Android SDK** (`ANDROID_HOME` configurado) e um emulador ou aparelho ligado (`adb devices`).

```bash
npm ci
npm run appium:driver     # instala o UiAutomator2 na versão travada
npm run app:baixar        # baixa o APK e confere o SHA-256
npm run test:android      # todos os testes
npm run test:smoke        # só os marcados com @smoke
npm run relatorio         # abre o relatório Allure local
```

Para usar um aparelho específico: `DEVICE_NAME=emulator-5554 npm run test:android`.

## 🗂️ Estrutura

```
config/          configuração do WebdriverIO (base + Android)
src/screens/     telas do app (Screen Object Model)
src/components/  barra de abas, alerta nativo, dropdown
src/data/        massa de teste
test/specs/      cenários
scripts/         instalação do driver e download do app com verificação de integridade
```

## 🧭 Decisões técnicas

- **Accessibility id primeiro:** é o seletor mais rápido e o mesmo nas duas plataformas. XPath só onde o Android não expõe outro caminho (alerta e dropdown).
- **Versões travadas:** o Appium fica no `package.json` e o driver UiAutomator2 é instalado pela CLI do Appium numa versão fixa (`scripts/instalar-driver.sh`), então o CI e a máquina local rodam exatamente o mesmo.
- **Nova tentativa só no CI e só por arquivo:** absorve instabilidade do emulador sem esconder teste quebrado na máquina local.
- **Sem `pause` para esperar tela:** as esperas são por elemento. O único `pause` está no teste negativo, onde é preciso dar tempo para um alerta indevido aparecer.
- **Seletor decidido pela hierarquia real da tela:** o cenário de gestos foi definido a partir do XML capturado no emulador. O `testID` do React Native vira `resource-id` no Android, e o swipe usa `mobile: swipeGesture` dentro dos limites do carrossel.
- **Evidência completa na falha:** além do print, o XML da tela vai anexado ao Allure, o que permite investigar seletor quebrado sem rodar de novo.
- **App fora do repositório:** o APK é baixado no pipeline e verificado por hash, em vez de versionar 100 MB de binário.

---

<p align="center">
  Feito por <b>Raphael Lima de Souza</b> · QA Sênior & Tech Lead · <a href="https://www.linkedin.com/in/raphael-lima-souza/">LinkedIn</a>
</p>

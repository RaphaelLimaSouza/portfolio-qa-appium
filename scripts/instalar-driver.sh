#!/usr/bin/env bash
# Instala o driver UiAutomator2 na versão travada (idempotente).
set -euo pipefail

# Fora do projeto: com o Appium como dependência local, a CLI gravaria o driver no package.json.
export APPIUM_HOME="${APPIUM_HOME:-$HOME/.appium}"

VERSAO="${UIA2_VERSAO:-6.9.3}"
instalado="$(npx appium driver list --installed --json 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const j=JSON.parse(s);console.log(j.uiautomator2?.version??"")}catch{console.log("")}})')"

if [ "$instalado" = "$VERSAO" ]; then
  echo "✔ UiAutomator2 ${VERSAO} já instalado"
  exit 0
fi

[ -n "$instalado" ] && npx appium driver uninstall uiautomator2
npx appium driver install "uiautomator2@${VERSAO}"

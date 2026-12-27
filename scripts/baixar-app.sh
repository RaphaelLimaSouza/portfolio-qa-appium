#!/usr/bin/env bash
# Baixa o app de demonstração do WebdriverIO e confere o SHA-256 antes de usar.
set -euo pipefail

VERSAO="${APP_VERSAO:-2.0.0}"
ARQUIVO="android.wdio.native.app.v${VERSAO}.apk"
SHA256="${APP_SHA256:-02d64688e1590be629200351f5670680734e5fc73b0b306fd56dfb00a6ecf8af}"
URL="https://github.com/webdriverio/native-demo-app/releases/download/v${VERSAO}/${ARQUIVO}"

mkdir -p apps
if [ ! -f "apps/${ARQUIVO}" ]; then
  echo "▶ Baixando ${ARQUIVO}"
  curl -sSfL "$URL" -o "apps/${ARQUIVO}.tmp"
  mv "apps/${ARQUIVO}.tmp" "apps/${ARQUIVO}"
fi

echo "${SHA256}  apps/${ARQUIVO}" | sha256sum -c -

#!/usr/bin/env bash
# Construye cada herramienta de tools/<nombre>/ y copia su build a static/<nombre>/,
# para que Hugo la sirva en https://gestionarequipos.com/<nombre>/.
# Cada herramienta es un proyecto npm con un script "build" que deja el sitio estático en dist/.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"

for dir in "$root"/tools/*/; do
  name="$(basename "$dir")"
  [ -f "$dir/package.json" ] || continue

  echo "==> tools/$name"
  (cd "$dir" && npm ci --no-audit --no-fund && npm run build)

  rm -rf "$root/static/$name"
  cp -R "$dir/dist" "$root/static/$name"
done

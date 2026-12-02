#!/usr/bin/env bash
# Move o índice (moov) para o começo do MP4, sem recodificar: o vídeo abre e toca na hora e o Instagram, o LinkedIn e o celular leem sem esperar o arquivo inteiro.
# Uso: scripts/faststart.sh arquivo.mp4 [arquivo2.mp4 ...]   (troca o arquivo no lugar)
set -euo pipefail
for f in "$@"; do
  tmp="${f%.mp4}.fs.tmp.mp4"
  ffmpeg -v error -y -i "$f" -c copy -movflags +faststart "$tmp" && mv "$tmp" "$f"
done

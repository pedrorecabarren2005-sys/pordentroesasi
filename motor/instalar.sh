#!/bin/bash
# Prepara el entorno (una vez por sesión)
set -e
pip install --break-system-packages -q "sherpa-onnx<1.13" soundfile scipy numpy playwright 2>&1 | grep -i error || true
D=${MODELOS:-$HOME/modelos}; mkdir -p "$D"; cd "$D"; M=sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8
[ -f $M/tokens.txt ] || { curl -sSfL -O https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$M.tar.bz2; tar xjf $M.tar.bz2; rm $M.tar.bz2; }
fc-list | grep -qi montserrat || echo "AVISO: falta la fuente Montserrat"
which ffmpeg google-chrome chromium 2>/dev/null; echo listo

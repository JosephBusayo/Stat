#!/usr/bin/env bash
# Kokoro-82M ONNX weights. Apache-2.0. ~354 MB, gitignored — fetch on a fresh checkout.
set -euo pipefail
cd "$(dirname "$0")/models" 2>/dev/null || { mkdir -p "$(dirname "$0")/models"; cd "$(dirname "$0")/models"; }
BASE=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "$f" ] || curl -sSL -o "$f" "$BASE/$f"
done
ls -la

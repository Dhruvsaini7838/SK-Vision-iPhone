#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
scratch="$(mktemp -d)"
trap 'rm -rf "$scratch"' EXIT
cp -R SKVision/XR/. "$scratch/"
cp -R Checks/tests "$scratch/"
cd "$scratch"
printf '%s\n' '{"type":"module","private":true}' > package.json
names=(unit xr6 cinema search wheel xr8 xr85 xr9)
if [[ "${SKV_PORTABLE_ONLY:-0}" != 1 ]]; then names+=(headset-smoke); fi
for name in "${names[@]}"; do
  node "tests/$name.mjs"
done

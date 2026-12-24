#!/usr/bin/env bash
set -eu
if [[ -f "$HOME/.hermes/hermes-agent/venv/bin/activate" ]]; then source "$HOME/.hermes/hermes-agent/venv/bin/activate"; fi
cd "$(dirname "$0")"
url=http://127.0.0.1:8741/
if ! curl -fs "$url" | grep -q 'LumaWeave / Hand instrument'; then
  nohup python3 -m http.server 8741 --bind 127.0.0.1 >server.log 2>&1 </dev/null &
  sleep .6
fi
curl -fs "$url" | grep -q 'LumaWeave / Hand instrument' || { echo "Cannot start LumaWeave on port 8741"; exit 1; }
echo "$url"
if [[ ${1:-} != --server ]]; then
  if command -v brave >/dev/null; then
    brave --app="$url"
  else
    xdg-open "$url"
  fi
fi

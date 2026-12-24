#!/bin/bash
# Requests every source link once. Prints each link that did not answer 200.
# 403 and 503 often mean "no scripts allowed", not "dead". Check those by hand.
# Run with: npm run links
cd "$(dirname "$0")/.."
{
  grep -ohE 'https?://[^ )"]+' essay.md effects.json method.md map.md
  unzip -p "Climate hypotheses.xlsx" 'xl/worksheets/_rels/*.rels' 2>/dev/null |
    grep -oE 'Target="https?://[^"]+"' | sed -E 's/^Target="//; s/"$//; s/&amp;/\&/g'
} | grep -v 'claude.ai/artifact' | sort -u |
while read -r url; do
  code=$(curl -sS -o /dev/null -L --max-time 25 \
    -A 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36' \
    -w '%{http_code}' "$url" 2>/dev/null)
  [ "$code" = "200" ] || printf '%s\t%s\n' "${code:-000}" "$url"
done

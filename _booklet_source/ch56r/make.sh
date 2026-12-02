#!/bin/bash
# Full build of the final chapters 5-6 review: generate blocks, measure, flow cards, lists and answers into pages, print the PDF.
set -e
cd "$(dirname "$0")"
rm -f gen/ans/*.json
for f in r_map r_cards; do python3 -B gen/$f.py > /dev/null; done
python3 -B gen/s_pack.py measure > /dev/null
node build.js > /dev/null 2>&1 || true
node ./lmeasure.js "$PWD"
python3 -B gen/s_pack.py pack
node build.js "$@"

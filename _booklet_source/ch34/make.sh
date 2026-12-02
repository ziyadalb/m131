#!/bin/bash
# Full build of the chapters 3-4 summary: generate blocks, measure, flow lessons and answers into pages, print the PDF.
set -e
cd "$(dirname "$0")"
rm -f gen/ans/*.json
rm -f g_ans.html
for f in s_map s_lessons; do python3 -B gen/$f.py > /dev/null; done
python3 -B gen/s_pack.py measure > /dev/null
node build.js > /dev/null 2>&1 || true
node ./lmeasure.js "$PWD"
python3 -B gen/s_pack.py pack
node build.js "$@"

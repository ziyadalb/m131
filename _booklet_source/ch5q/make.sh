#!/bin/bash
# Full build of the chapter 5 quick booklet: generate parts, measure and pack the answers, print the PDF.
set -e
cd "$(dirname "$0")"
rm -f gen/ans/*.json
for f in q_map q1 q_ce q_ns q2 q3 q_ex q_mock; do python3 -B gen/$f.py > /dev/null; done
python3 -B gen/q_ans.py measure > /dev/null
node build.js > /dev/null 2>&1 || true
node "${MEASURE:-./ansmeasure.js}" "$PWD"
python3 -B gen/q_ans.py pack
node build.js "$@"

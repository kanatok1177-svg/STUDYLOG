#!/bin/bash
# 使い方: SEED=3 OUT=/tmp/film3 STEP=1 END=9165 tools/film/par.sh   4つに分けて同時に撮る
Q4=$(( (END + 3) / 4 )); for i in 0 1 2 3; do (A=$((i * Q4)) B=$(((i + 1) * Q4)) MODE=cap node tools/film/film.mjs > $OUT/cap$i.log 2>&1) & done; wait; echo 撮り終わり

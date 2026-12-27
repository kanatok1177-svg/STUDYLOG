#!/bin/bash
# 使い方: tests/run.sh "N=1 b_ebb" "N=crab c_boss" ...   並列に走らせて結果だけ出す
i=0; for t in "$@"; do i=$((i+1)); n=${t##* }; e=${t% *}; [ "$e" = "$t" ] && e=""; (env $e timeout 95 node tools/play.mjs tests/$n.mjs > /tmp/t$i.log 2>&1; echo "== $t"; grep -v " tex$\| world$\| ready$\| drawn$\|^shot" /tmp/t$i.log) & done; wait

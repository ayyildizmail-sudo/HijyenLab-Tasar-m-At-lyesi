#!/bin/bash
cd /tmp/claude-0/s/063606834060/scratchpad/rulo
until [ -f done5.txt ]; do sleep 30; done
./build.sh katik > log_build_katik.txt 2>&1; echo KATIK > done_katik_video.txt
for s in s1 s2 s4 s3 s5 s6; do BRAND=coklu ENG=CYCLES RES=0.6667 python3 scene.py -- $s > log_c_$s.txt 2>&1; done
./build.sh coklu > log_build_coklu.txt 2>&1; echo COKLU > done_coklu_video.txt

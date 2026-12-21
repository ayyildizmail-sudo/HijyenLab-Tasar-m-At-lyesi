#!/bin/bash
# usage: build.sh BRAND(katik|coklu)
cd /tmp/claude-0/s/063606834060/scratchpad/rulo
B=$1; if [ "$B" = katik ]; then export BRAND=""; else export BRAND=$B; fi
python3 comp.py v_$B.mp4 || exit 1
python3 audio.py timeline_$B.txt audio_$B.wav || exit 1
ffmpeg -loglevel error -y -i v_$B.mp4 -i audio_$B.wav -c:v copy -c:a aac -b:a 192k -shortest HijyenLab_Rulo_$B.mp4
ffmpeg -loglevel error -y -i HijyenLab_Rulo_$B.mp4 -c:v libx264 -preset slow -b:v 1800k -maxrate 2200k -bufsize 4000k -vf scale=720:1280 -c:a aac -b:a 96k HijyenLab_Rulo_${B}_kucuk.mp4
ls -la HijyenLab_Rulo_$B*.mp4

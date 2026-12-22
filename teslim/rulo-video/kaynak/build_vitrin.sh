cd /tmp/claude-0/s/063606834060/scratchpad/rulo
python3 vitrin_comp.py v_vitrin.mp4 || exit 1
python3 audio.py timeline_vitrin.txt audio_vitrin.wav || exit 1
ffmpeg -loglevel error -y -i v_vitrin.mp4 -i audio_vitrin.wav -c:v copy -c:a aac -b:a 192k -shortest HijyenLab_Hilton_Vitrin.mp4
ffmpeg -loglevel error -y -i HijyenLab_Hilton_Vitrin.mp4 -vf scale=720:1280 -c:v libx264 -b:v 2000k -c:a aac -b:a 128k HijyenLab_Hilton_Vitrin_kucuk.mp4
echo OK > done_vitrin.txt

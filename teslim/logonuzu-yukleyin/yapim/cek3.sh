cd /tmp/claude-0/s/063606834060/scratchpad/hf_kur; export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium
timeout 280 npx --no-install hyperframes render tan -o t.mp4 --fps 30 ${1:---quality draft} 2>&1 | tail -8
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv t.mp4
ffmpeg -y -loglevel error -i t.mp4 -vf "select='eq(n\,0)+eq(n\,46)+eq(n\,70)+eq(n\,108)+eq(n\,140)+eq(n\,158)+eq(n\,180)+eq(n\,212)+eq(n\,265)+eq(n\,300)+eq(n\,330)+eq(n\,358)+eq(n\,408)+eq(n\,490)',scale=330:-1,tile=7x2" -frames:v 1 t.jpg

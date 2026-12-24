cd /tmp/claude-0/s/063606834060/scratchpad/hf_kur; export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium
timeout 280 npx --no-install hyperframes render yol -o y.mp4 --workers 3 --fps 30 ${1:---quality draft} 2>&1 | tail -8
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv y.mp4
ffmpeg -y -loglevel error -i y.mp4 -vf "select='eq(n\,0)+eq(n\,20)+eq(n\,40)+eq(n\,131)+eq(n\,170)+eq(n\,229)+eq(n\,234)+eq(n\,250)+eq(n\,262)+eq(n\,270)+eq(n\,285)+eq(n\,292)+eq(n\,300)+eq(n\,308)+eq(n\,316)+eq(n\,322)+eq(n\,330)+eq(n\,407)+eq(n\,430)+eq(n\,434)+eq(n\,505)',scale=290:-1,tile=7x3" -frames:v 1 y.jpg

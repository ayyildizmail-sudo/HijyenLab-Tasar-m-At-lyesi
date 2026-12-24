cd /tmp/claude-0/s/063606834060/scratchpad/hf_kur; export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium
timeout 280 npx --no-install hyperframes render mev -o m.mp4 --fps 30 ${1:---quality draft} 2>&1 | tail -8
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv m.mp4
ffmpeg -y -loglevel error -i m.mp4 -vf "select='eq(n,0)+eq(n,25)+eq(n,60)+eq(n,95)+eq(n,122)+eq(n,150)+eq(n,185)+eq(n,215)+eq(n,235)+eq(n,310)',scale=400:-1,tile=5x2" -frames:v 1 m.jpg

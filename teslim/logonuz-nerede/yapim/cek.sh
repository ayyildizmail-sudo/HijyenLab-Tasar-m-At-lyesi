cd /tmp/claude-0/s/063606834060/scratchpad/hf_kur; export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HYPERFRAMES_SKIP_SKILLS=1 HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium
timeout 280 npx --no-install hyperframes render film -o d.mp4 --fps 30 ${1:---quality draft} 2>&1 | tail -8
ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv d.mp4
ffmpeg -y -loglevel error -i d.mp4 -vf "select='eq(n,0)+eq(n,30)+eq(n,52)+eq(n,80)+eq(n,105)+eq(n,130)+eq(n,170)+eq(n,205)+eq(n,220)+eq(n,295)',scale=400:-1,tile=5x2" -frames:v 1 d.jpg

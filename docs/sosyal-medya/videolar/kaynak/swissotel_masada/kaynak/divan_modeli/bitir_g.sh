set -e
cd /tmp/claude-0/s/730220905889/scratchpad/uc
rm -rf son/f; python3 kur_g.py son/f
ffmpeg -v error -y -ss 12.0 -t 12.0833 -i ../muz/645.mp3 -af "afade=t=in:d=0.04,afade=t=out:st=10.9:d=1.18,loudnorm=I=-15:TP=-1.5" -ar 48000 son/m.wav
ffmpeg -v error -y -framerate 24 -i son/f/%04d.jpg -i son/m.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 16 -preset slow -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -movflags +faststart -shortest son/Swissotel_Masada_9x16.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,nb_frames -of csv son/Swissotel_Masada_9x16.mp4

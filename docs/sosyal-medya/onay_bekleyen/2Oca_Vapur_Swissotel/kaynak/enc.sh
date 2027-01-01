AF="afade=t=in:d=0.04,afade=t=out:st=11.2:d=1.1,loudnorm=I=-15:TP=-1.5"
enc(){ ffmpeg -loglevel error -y -framerate 30 -i f$1/%04d.jpg -ss 13.63 -i ../sabah/m132.mp3 -af "$AF" -t 12.3 -c:v libx264 -preset veryfast -threads 2 -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -vf "scale=out_color_matrix=bt709:out_range=tv" -c:a aac -b:a 192k -ar 48000 -movflags +faststart $2; }
enc 1920 Vapur_Swissotel_Reels.mp4 & enc 1350 Vapur_Swissotel_X.mp4 & wait

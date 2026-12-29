# birles.sh [X=1] : son isleme + video
cd /tmp/claude-0/s/063606834060/scratchpad/agac; D=/dev/shm/ag/f; C=HijyenLab_Yilbasi_Agaci_2027_yeni.mp4; [ "$X" = 1 ] && D=/dev/shm/ag/fx && C=HijyenLab_Yilbasi_Agaci_2027_yeni_X.mp4
rm -rf $D; mkdir -p $D; seq 0 24 671 | xargs -P4 -I{} sh -c 'OMP_NUM_THREADS=1 ../ses/v/bin/python son.py {}:$(( {}+24 ))'
ls $D | wc -l
ffmpeg -nostdin -v error -y -framerate 24 -i $D/%04d.jpg -i mu/ses.wav -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p" -c:v libx264 -preset medium -crf 17 -maxrate 14M -bufsize 20M -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -shortest -movflags +faststart $C; rm -rf $D; ls -la $C

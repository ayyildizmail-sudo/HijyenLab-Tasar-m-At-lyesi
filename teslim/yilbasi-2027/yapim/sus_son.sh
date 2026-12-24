O=/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/yilbasi-2027; F=$O/HijyenLab_Yilbasi_Agaci.mp4
mkdir -p e_sus; for i in 0 1 2 3; do python3 sus.py $i 4 & done; wait; ls e_sus | wc -l
ffmpeg -y -loglevel error -framerate 24 -i e_sus/%04d.png -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -vf "scale=out_color_matrix=bt709" -movflags +faststart $F
ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv $F; ls -lh $F
ffmpeg -y -loglevel error -i $F -vf "select='not(mod(n,18))',scale=270:-1,tile=10x3" -frames:v 1 kontrol_agac.jpg
for s in 3.5 5.0 11.0 12.6; do ffmpeg -y -loglevel error -ss $s -i $F -frames:v 1 -vf scale=640:-1 q_$s.jpg; done; ffmpeg -y -loglevel error -i q_3.5.jpg -i q_5.0.jpg -i q_11.0.jpg -i q_12.6.jpg -filter_complex hstack=4 kontrol_agac2.jpg

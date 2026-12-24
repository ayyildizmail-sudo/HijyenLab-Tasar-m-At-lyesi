O=/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/yilbasi-2027; F=$O/HijyenLab_Yilbasi_Agaci_Uluslararasi.mp4
mkdir -p e_sus3; for i in 0 1 2 3; do python3 sus3.py $i 4 & done; wait; ls e_sus3 | wc -l
ffmpeg -y -loglevel error -framerate 24 -i e_sus3/%04d.png -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -vf "scale=out_color_matrix=bt709" -movflags +faststart $F
ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv $F; ls -lh $F
ffmpeg -y -loglevel error -i $F -vf "select='not(mod(n,19))',scale=270:-1,tile=10x3" -frames:v 1 kontrol_agac.jpg
for s in 7.3 10.6 16.8 22.0; do ffmpeg -y -loglevel error -ss $s -i $F -frames:v 1 -vf scale=640:-1 q_$s.jpg; done; ffmpeg -y -loglevel error -i q_7.3.jpg -i q_10.6.jpg -i q_16.8.jpg -i q_22.0.jpg -filter_complex hstack=4 kontrol_agac2.jpg

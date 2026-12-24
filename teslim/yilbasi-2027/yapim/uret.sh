O=/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/yilbasi-2027; mkdir -p $O
for x in el:Ellerin_Yili saat:Gece_Yarisi_Saati tombala:Tombala; do a=${x%%:*}; n=${x##*:}; for j in 0 1 2 3; do python3 yilbasi.py $a $j 4 & done; wait
ffmpeg -y -loglevel error -framerate 24 -i e_y$a/%04d.png -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -vf "scale=out_color_matrix=bt709" -movflags +faststart $O/HijyenLab_Yilbasi_$n.mp4
ffmpeg -y -loglevel error -i $O/HijyenLab_Yilbasi_$n.mp4 -vf "select='not(mod(n,16))',scale=190:-1,tile=11x3" -frames:v 1 kontrol_$a.jpg; ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv $O/HijyenLab_Yilbasi_$n.mp4; ls -lh $O | grep $n; done

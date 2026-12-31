cd /dev/shm/s12; R=/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/sosyal-medyaya/31-aralik
f(){ for i in a b c d1 d2 d3 e; do echo "file '$1-$i.mp4'"; done > $1.txt; ffmpeg -y -v error -f concat -safe 0 -i $1.txt -i $R/2000_Instagram_12_Dil.mp4 -map 0:v -map 1:a -c:v libx264 -preset fast -threads 2 -crf 17 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a copy -movflags +faststart $2; }
f ig $R/2000_Instagram_12_Dil_Yeni.mp4 & f x $R/2005_X_12_Dil_Yeni_Bordo.mp4 & wait

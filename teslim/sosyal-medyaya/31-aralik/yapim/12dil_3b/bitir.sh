# bitir.sh : 870 kare hazir olunca. IG + X, 4'er parca
cd /dev/shm/s12; P=/tmp/claude-0/s/063606834060/scratchpad/ses/v/bin/python; R=/home/user/HijyenLab-Tasar-m-At-lyesi/teslim/sosyal-medyaya/31-aralik
yap(){ # ad X4 cikti
 for i in 0 1 2 3; do X4=$2 $P son.py film $((i*218)) $(( (i+1)*218<870 ? (i+1)*218 : 870 )) $1$i.mp4 & done; wait
 for i in 0 1 2 3; do echo "file '$1$i.mp4'"; done > $1.txt
 ffmpeg -y -v error -f concat -i $1.txt -i $R/2000_Instagram_12_Dil.mp4 -map 0:v -map 1:a -c:v libx264 -preset medium -crf 17 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a copy -movflags +faststart $3; }
yap $1 "$2" $3

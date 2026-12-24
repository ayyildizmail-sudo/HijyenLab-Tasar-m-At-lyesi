U=/root/.claude/uploads/c509b059-886e-5aa6-90b7-63cad68a205d
F="hqdn3d=2:1.5:4:4,scale=1080:1920:flags=lanczos,unsharp=7:7:1.0:5:5:0,cas=0.45"
# ad dosya baslangic sure(cikis) hiz kirpmaX renk
c(){ ffmpeg -y -loglevel error -ss $3 -i $2 -t $4 -vf "crop=ih*9/16:ih:(iw-ow)*$6:0,setpts=(PTS-STARTPTS)/$5,fps=30,$F,eq=$7,noise=alls=4:allf=t" -an -c:v libx264 -crf 12 -preset veryfast -pix_fmt yuv420p c/$1.mp4 & }
P="contrast=1.06:brightness=0.03:saturation=1.08"
c 01 depo/03_bobin_rafi_ramada.MOV 0.15 2.6 1.5 0 $P
c 02 $(ls $U/27ea3da8*) 0.2 0.4 1 .8 $P
c 03 depo/12_bobin_rafi_yakin_3.MOV 0.2 0.4 1 .5 $P
c 04 $(ls $U/28bf1514*) 6.6 0.4 1 .1 $P
c 05 depo/12_bobin_rafi_yakin_3.MOV 3.2 0.4 1 .5 $P
wait
c 06 depo/12_bobin_rafi_yakin_3.MOV 1.3 0.4 1 .6 $P
c 07 $(ls $U/24da0d2e*) 1.5 1.6 1 .6 $P
c 08 $(ls $U/f0d61873*) 5.3 1.5 1 .7 $P
c 09 $(ls $U/42491816*) 0.95 1.4 1 .35 "contrast=1.05:brightness=-0.02:saturation=1.08"
wait
c 10 $(ls $U/2cc750c5*) 4.95 1.8 1 .75 $P
c 11 $(ls $U/73b8e88f*) 11.9 1.0 1.3 .4 "contrast=1.05:brightness=0.05:saturation=1.1"
c 12 $(ls $U/73b8e88f*) 16.7 1.7 1.2 .4 "contrast=1.05:brightness=0.05:saturation=1.1"
c 13 depo/04_bobin_rafi_genis.MOV 0 3.7 1 .5 $P
wait
ls c/*.mp4 | sed "s#c/#file '#;s/\$/'/" > c/l.txt; ffmpeg -y -loglevel error -f concat -i c/l.txt -c:v libx264 -crf 14 -g 15 -preset veryfast -pix_fmt yuv420p -r 30 ../hf_kur/yol/a/zemin.mp4
for i in c/*.mp4; do ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $i; done | tr '\n' ' '; ffprobe -v error -show_entries stream=nb_frames,duration -of csv=p=0 ../hf_kur/yol/a/zemin.mp4

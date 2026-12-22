# 02 kısa tanıtımın Story sürümü: görüntü 168 px yukarı, altta bağlantı çıkartması için boş bant, logo yeniden.
L=../assets/logo-white.png; SH=168
ffmpeg -y -ss 0 -t 2.45 -i HijyenLab_Tanitim_Pro.mp4 -ss 6.4 -t 4.8 -i HijyenLab_Tanitim_Pro.mp4 -ss 11.3 -t 5.3 -i HijyenLab_Tanitim_Pro.mp4 -t 3.6 -i son/endcard.mp4 -i $L -filter_complex "
[4:v]scale=200:-1[lg];
$(for i in 0 1 2; do echo "[$i:v]settb=AVTB,fps=30,format=yuv420p,setpts=PTS-STARTPTS,split[a$i][b$i];[a$i]crop=1080:$((1920-SH)):0:$SH[t$i];[b$i]crop=1080:30:0:1890,scale=1080:$SH[d$i];[t$i][d$i]vstack[v$i];"; done)
[v0][v1]xfade=transition=fade:duration=0.3:offset=2.15[x1];[x1][v2]xfade=transition=fade:duration=0.3:offset=6.65[x2];[x2][lg]overlay=64:85[x2l];
[3:v]settb=AVTB,fps=30,format=yuv420p,setpts=PTS-STARTPTS[v3];[x2l][v3]xfade=transition=fade:duration=0.3:offset=11.65[o]" -map "[o]" -an -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart cikti/02_Tanitim_Kisa_15sn_Story.mp4

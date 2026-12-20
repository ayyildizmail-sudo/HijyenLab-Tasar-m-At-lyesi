import subprocess,sys
SRC='HijyenLab_Tanitim_Pro.mp4'; END='son/endcard.mp4'; X=0.3
def build(name,segs,endlen,audio=False):
    inp=[];fl=[];labels=[]
    for i,(a,b) in enumerate(segs):
        inp+=['-ss',str(a),'-t',str(b-a),'-i',SRC]
        fl.append(f'[{i}:v]settb=AVTB,fps=30,format=yuv420p,setpts=PTS-STARTPTS[v{i}]')
    n=len(segs); inp+=['-t',str(endlen),'-i',END]
    fl.append(f'[{n}:v]settb=AVTB,fps=30,format=yuv420p,setpts=PTS-STARTPTS[v{n}]')
    durs=[b-a for a,b in segs]+[endlen]
    cur='v0'; off=0
    for i in range(1,n+1):
        off+=durs[i-1]-X
        fl.append(f'[{cur}][v{i}]xfade=transition=fade:duration={X}:offset={off:.3f}[x{i}]'); cur=f'x{i}'
    total=sum(durs)-X*n
    cmd=['ffmpeg','-loglevel','error','-y']+inp
    if audio:
        cmd+=['-i',SRC]; fl.append(f'[{n+1}:a]atrim=0:{total:.3f},afade=t=out:st={total-1.5:.3f}:d=1.5[a]')
    cmd+=['-filter_complex',';'.join(fl),'-map',f'[{cur}]']
    if audio: cmd+=['-map','[a]','-c:a','aac','-b:a','160k']
    cmd+=['-c:v','libx264','-crf','18','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'cikti/{name}.mp4']
    subprocess.run(cmd,check=True); print(name,round(total,2))
build('01_Tanitim_v2_32sn',[(0,26.35)],5.6,audio=True)
build('02_Tanitim_Kisa_15sn',[(0,2.45),(6.4,11.2),(11.3,16.6)],3.6)
build('03_Mikro_Ambalaj',[(2.6,6.35)],3.6)
build('04_Mikro_Koku',[(6.4,11.25)],3.6)
build('05_Mikro_Doku',[(16.9,22.45)],3.6)
build('06_Mikro_Servis',[(22.5,26.35)],3.6)

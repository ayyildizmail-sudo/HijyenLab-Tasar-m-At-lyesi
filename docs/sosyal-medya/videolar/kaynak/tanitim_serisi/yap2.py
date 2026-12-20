import subprocess
X=0.3; END='../son/endcard.mp4'
def run(c): subprocess.run(['ffmpeg','-loglevel','error','-y']+c,check=True)
def build(name,segs,ovs,audio,endlen=3.6):
    inp=[];fl=[];af=[]
    for i,(a,b) in enumerate(segs):
        inp+=['-ss',str(a),'-t',str(b-a),'-i','base.mp4']
        fl.append(f'[{i}:v]settb=AVTB,setpts=PTS-STARTPTS[v{i}]'); af.append(f'[{i}:a]asetpts=PTS-STARTPTS[a{i}]')
    n=len(segs); durs=[b-a for a,b in segs]
    cur='v0';acur='a0';off=0
    for i in range(1,n):
        off+=durs[i-1]-X
        fl.append(f'[{cur}][v{i}]xfade=transition=fade:duration={X}:offset={off:.3f}[x{i}]');cur=f'x{i}'
        af.append(f'[{acur}][a{i}]acrossfade=d={X}[ac{i}]');acur=f'ac{i}'
    body=sum(durs)-X*(n-1)
    k=n
    for png,s,e in ovs:
        inp+=['-loop','1','-t',str(body),'-i',png]
        fl.append(f'[{k}:v]format=rgba,fade=in:st={s}:d=0.35:alpha=1,fade=out:st={e-0.35}:d=0.35:alpha=1[o{k}]')
        fl.append(f'[{cur}][o{k}]overlay=0:0:enable=\'between(t,{s},{e})\'[y{k}]');cur=f'y{k}';k+=1
    inp+=['-t',str(endlen),'-i',END]
    fl.append(f'[{cur}]settb=AVTB,fps=30,format=yuv420p[bb];[{k}:v]settb=AVTB,fps=30,format=yuv420p,setpts=PTS-STARTPTS[ee];[bb][ee]xfade=transition=fade:duration={X}:offset={body-X:.3f}[vout]')
    total=body+endlen-X
    maps=['-map','[vout]']
    if audio:
        fl+= af; fl.append(f'[{acur}]apad,atrim=0:{total:.3f},afade=t=out:st={body-0.8:.3f}:d=1.0[aout]'); maps+=['-map','[aout]','-c:a','aac','-b:a','160k']
    run(inp+['-filter_complex',';'.join(fl)]+maps+['-c:v','libx264','-crf','18','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'../cikti/{name}.mp4'])
    print(name,round(total,2))
# R1 ASMR: natural sound
build('07_Paket_Sesi_ASMR',[(0.4,12.6),(15.6,19.8)],[('logo.png',0,15.8),('asmr.png',0.2,3.0)],audio=True)
# R2 hook questions, silent
build('08_Soru_Hook',[(0.2,3.4),(3.8,8.0),(9.0,12.8),(15.8,19.4)],
      [('logo.png',0,13.9),('h1.png',0.15,3.1),('h2.png',3.1,6.5),('h3.png',6.5,10.4),('h4.png',10.4,13.9)],audio=False)

import json, sys, subprocess, os
d, cikti = sys.argv[1], sys.argv[2]
z = json.load(open(d + '/zaman.json'))
with open(d + '/liste.txt', 'w') as f:
    for i, t in enumerate(z):
        f.write("file '%s/%05d.jpg'\n" % (os.path.abspath(d), i))
        f.write('duration %.4f\n' % ((z[i + 1] - t) if i + 1 < len(z) else 1.0))
    f.write("file '%s/%05d.jpg'\n" % (os.path.abspath(d), len(z) - 1))
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', d + '/liste.txt',
                '-vf', 'fps=25,scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '21',
                '-movflags', '+faststart', cikti], check=True)

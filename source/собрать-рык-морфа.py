"""Prepare the approved head shriek and the softer CC0 pursuit growls."""
from pathlib import Path
import subprocess,base64,re,json
root=Path(__file__).resolve().parent;folder=root/'звук'
def encode(src,dest,filters,bitrate='96k',extra=()):
 subprocess.run(['ffmpeg','-y','-loglevel','error',*extra,'-i',str(folder/src),'-af',filters,'-ar','32000','-ac','1','-b:a',bitrate,str(folder/dest)],check=True)
# The higher asset level compensates for the already quiet game master (0.55) and roar gain (0.36).
encode('голова-крик-образец.wav','морф-крик-игра.mp3','loudnorm=I=-12:TP=-2:LRA=5,afade=t=in:d=0.07,afade=t=out:st=5.8:d=0.4')
encode('голова-крик-образец.wav','морф-крик-головы-тихий.mp3','loudnorm=I=-23:TP=-6:LRA=5,afade=t=in:d=0.07,afade=t=out:st=5.8:d=0.4')
encode('морф-рык-исходник-cc0.mp3','морф-погоня-рычание.mp3','asetrate=27840,aresample=32000,highpass=f=85,lowpass=f=1800,aecho=0.6:0.35:87:0.14,loudnorm=I=-13:TP=-3:LRA=5,afade=t=in:d=0.12,afade=t=out:st=1.1:d=0.45','64k',('-ss','0.8','-t','1.25'))
p=root/'Тайна-поместья-Фантомовых.html';s=p.read_text()
for var,file in [('morphRoarMp3','морф-крик-игра.mp3'),('morphGrowlMp3','морф-погоня-рычание.mp3')]:
 data=base64.b64encode((folder/file).read_bytes()).decode();s,n=re.subn('const '+var+"='[^']+';",'const '+var+"='"+data+"';",s);assert n==1,var
p.write_text(s)
print('Head shriek and pursuit growls embedded')

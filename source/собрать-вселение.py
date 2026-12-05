"""Короткая оригинальная синтетическая реплика для сцены вселения."""
from pathlib import Path
import base64, subprocess
root=Path(__file__).resolve().parent
mp3=root/'звук/души-свобода.mp3'
if not mp3.exists():
 aiff=root/'звук/души-свобода.aiff'
 subprocess.run(['say','-v','Milena','-r','150','-o',str(aiff),'Свобода!'],check=True)
 subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(aiff),'-af','asetrate=17000,aresample=22050,highpass=f=100,lowpass=f=3600,aecho=0.65:0.35:95|165:0.22|0.13,tremolo=f=6:d=0.14,loudnorm=I=-23:TP=-6:LRA=7','-ac','1','-ar','22050','-codec:a','libmp3lame','-b:a','64k',str(mp3)],check=True)
 aiff.unlink()
assert mp3.stat().st_size>4000
(root/'вселение-данные.js').write_text("const PHANTOM_POSSESSION_VOICE='data:audio/mpeg;base64,"+base64.b64encode(mp3.read_bytes()).decode()+"';\n")

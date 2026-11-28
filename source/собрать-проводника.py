from pathlib import Path
import subprocess,json,base64
root=Path(__file__).resolve().parent;folder=root/'кассеты';aiff=folder/'проводник.aiff';mp3=folder/'проводник.mp3'
subprocess.run(['say','-v','Milena','-r','175','-f',str(folder/'проводник.txt'),'-o',str(aiff)],check=True)
meta=json.loads(subprocess.check_output(['ffprobe','-v','quiet','-print_format','json','-show_streams',str(aiff)]));rate=int(meta['streams'][0]['sample_rate'])
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(aiff),'-af',f'asetrate={int(rate*1.08)},aresample=22050,aecho=.6:.35:95:.12,alimiter=limit=.85','-ar','22050','-ac','1','-c:a','libmp3lame','-b:a','40k',str(mp3)],check=True);aiff.unlink()
duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(mp3)],text=True));assert duration>8
(root/'проводник-данные.js').write_text('const PHANTOM_GUIDE_DATA='+json.dumps({'text':(folder/'проводник.txt').read_text().strip(),'audio':'data:audio/mpeg;base64,'+base64.b64encode(mp3.read_bytes()).decode(),'duration':duration},ensure_ascii=False,separators=(',',':'))+';\n');print('Голос проводника:',duration,'с',mp3.stat().st_size,'байт')

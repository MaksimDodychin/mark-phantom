from pathlib import Path
import subprocess,json,base64
root=Path(__file__).resolve().parent;folder=root/'кассеты';rows=json.loads((folder/'семья-тексты.json').read_text())
for i,row in enumerate(rows):
 stem='семья-'+str(i+1);txt=folder/(stem+'.txt');aiff=folder/(stem+'.aiff');mp3=folder/(stem+'.mp3');txt.write_text(row['text'])
 subprocess.run(['say','-v','Milena','-r','175','-f',str(txt),'-o',str(aiff)],check=True)
 metadata=json.loads(subprocess.check_output(['ffprobe','-v','quiet','-print_format','json','-show_streams',str(aiff)]));rate=int(metadata['streams'][0]['sample_rate'])
 subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(aiff),'-af',f'asetrate={int(rate*row["pitch"])},aresample=22050,aecho=.6:.3:75:.10,alimiter=limit=.85','-ar','22050','-ac','1','-c:a','libmp3lame','-b:a','40k',str(mp3)],check=True);aiff.unlink()
 row['duration']=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(mp3)],text=True));assert row['duration']>.25
 row['audio']='data:audio/mpeg;base64,'+base64.b64encode(mp3.read_bytes()).decode();print(stem,row['duration'],'сек',flush=True)
(root/'семья-данные.js').write_text('const PHANTOM_FAMILY_DATA='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')

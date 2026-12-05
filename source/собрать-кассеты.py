from pathlib import Path
import subprocess,json,base64
root=Path(__file__).resolve().parent;folder=root/'кассеты';clips=json.loads((folder/'тексты.json').read_text())
for clip in clips:
 n=str(clip['id']);text=folder/(n+'.txt');aiff=folder/(n+'.aiff');mp3=folder/(n+'.mp3');text_changed=not text.exists() or text.read_text()!=clip['text'];text.write_text(clip['text'])
 if mp3.exists() and mp3.stat().st_size<4000:mp3.unlink()
 if not mp3.exists() or text_changed:
  subprocess.run(['say','-v','Milena','-r','155','-f',str(text),'-o',str(aiff)],check=True)
  meta=json.loads(subprocess.check_output(['ffprobe','-v','quiet','-print_format','json','-show_streams',str(aiff)]));rate=int(meta['streams'][0]['sample_rate'])
  filt=f'[0:a]asetrate={int(rate*.78)},aresample=11025,highpass=f=230,lowpass=f=2150,tremolo=f=5.8:d=.10,aecho=0.55:0.32:80:.13[voice];anoisesrc=color=brown:amplitude=.027:sample_rate=11025[noise];[voice][noise]amix=inputs=2:duration=first:weights=1 .3,alimiter=limit=.85'
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(aiff),'-filter_complex',filt,'-ar','11025','-ac','1','-c:a','libmp3lame','-b:a','24k',str(mp3)],check=True)
  aiff.unlink()
 duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(mp3)],text=True));assert duration>len(clip['text'])/40, 'TTS produced an empty or incomplete recording'
 clip['audio']='data:audio/mpeg;base64,'+base64.b64encode(mp3.read_bytes()).decode()
 print('Кассета',n,mp3.stat().st_size,'байт',flush=True)
(root/'кассеты-данные.js').write_text('const PHANTOM_TAPES_DATA='+json.dumps(clips,ensure_ascii=False,separators=(',',':'))+';\n')

(folder/'голос-профиль.json').write_text(json.dumps({'version':'fyodor-original-restored','type':'synthetic','source':'macOS Milena','performance':'Original released cassette voice restored: rate 155, pitch 0.78, original VHS filter. No Mildenhall voice conversion.'},ensure_ascii=False,indent=2)+'\n')

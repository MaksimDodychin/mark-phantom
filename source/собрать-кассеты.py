from pathlib import Path
import subprocess,json,base64,re
root=Path(__file__).resolve().parent;folder=root/'кассеты';clips=json.loads((folder/'тексты.json').read_text())
VOICE_VERSION='fyodor-old-hunter-v2'
profile=folder/'голос-профиль.json'
refresh_voice=not profile.exists() or json.loads(profile.read_text()).get('version')!=VOICE_VERSION
for clip in clips:
 n=str(clip['id']);text=folder/(n+'.txt');aiff=folder/(n+'.aiff');mp3=folder/(n+'.mp3');text_changed=not text.exists() or text.read_text()!=clip['text'];text.write_text(clip['text'])
 if mp3.exists() and mp3.stat().st_size<4000:mp3.unlink()
 if not mp3.exists() or text_changed or refresh_voice:
  spoken=folder/(n+'.speech.txt')
  # Longer pauses belong to the performance, never to the visible transcript.
  spoken.write_text(re.sub(r'([.!?…])\s+',r'\1 [[slnc 360]] ',clip['text']))
  subprocess.run(['say','-v','Milena','-r','162','-f',str(spoken),'-o',str(aiff)],check=True)
  spoken.unlink()
  meta=json.loads(subprocess.check_output(['ffprobe','-v','quiet','-print_format','json','-show_streams',str(aiff)]));rate=int(meta['streams'][0]['sample_rate'])
  filt=f'[0:a]asetrate={int(rate*.69)},aresample=22050,atempo=1.18,highpass=f=105,lowpass=f=3400,equalizer=f=165:t=q:w=.8:g=3,equalizer=f=900:t=q:w=1:g=-2,tremolo=f=4.8:d=.055,aecho=.6:.35:65:.10[voice];anoisesrc=color=brown:amplitude=.009:sample_rate=22050[noise];[voice][noise]amix=inputs=2:duration=first:weights=1 .2:normalize=0,alimiter=limit=.7:level=false,afade=t=in:d=0.08'
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(aiff),'-filter_complex',filt,'-ar','22050','-ac','1','-c:a','libmp3lame','-b:a','48k',str(mp3)],check=True)
  aiff.unlink()
 duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',str(mp3)],text=True));assert duration>len(clip['text'])/40, 'TTS produced an empty or incomplete recording'
 clip['audio']='data:audio/mpeg;base64,'+base64.b64encode(mp3.read_bytes()).decode()
 print('Кассета',n,mp3.stat().st_size,'байт',flush=True)
(root/'кассеты-данные.js').write_text('const PHANTOM_TAPES_DATA='+json.dumps(clips,ensure_ascii=False,separators=(',',':'))+';\n')

profile.write_text(json.dumps({'version':VOICE_VERSION,'type':'synthetic','source':'macOS Milena','performance':'Lower register, deliberate pauses, subdued old cassette texture; not the original actor'},ensure_ascii=False,indent=2)+'\n')

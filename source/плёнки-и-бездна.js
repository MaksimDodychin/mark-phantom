/* Кассеты Фантомова и финальный побег: продолжение истории дома Призраковых. */
const PhantomTapes=(()=>{
 const api={};let possessionScene=null,possessionVoice=null;let maria=null,mariaGreeted=false;let guide=null,hiddenWorld=[],chaseMonster=null,returnPortal=null,car=null,carWheels=[],carDoor=null,chaseLeg='house',trail=[],chaseAge=0,chaseCallIn=7.2,familyGroup=null,familyAudio=null,familyIndex=-1,familyTime=0;let layer=null,abyss=null,found=[],activeTape=null,audio=null,closeCallback=null,returnState='play',grab=null,phase=null,phaseTime=0,pendingMorph=0,retries=0,ghostsSmall=[];
 // Записанные реплики используют ту же настройку, что и аудиосубтитры.
 function syncStoryVoice(voice,seconds,allowed=true){if(!voice)return;const enabled=!!window.МКГолос?.вкл&&allowed;voice.muted=!enabled;if(!enabled){voice.pause();return;}try{voice.currentTime=Math.max(0,Math.min(seconds,Number.isFinite(voice.duration)?Math.max(0,voice.duration-.03):seconds));}catch(_){}window.speechSynthesis?.cancel();voice.play().catch(()=>{});}
 function syncStoryVoices(){if(guide)syncStoryVoice(guide.voice,guide.t,!guide.blowing);if(familyAudio)syncStoryVoice(familyAudio,familyTime,phase==='family');}
 addEventListener('mkg-change',syncStoryVoices);
 Object.defineProperty(api,'ownsVoice',{get:()=>!!(guide&&!guide.blowing)||phase==='family'});
 const A={x:SOX+260,start:34,end:-30};const center=z=>A.x+Math.sin((A.start-z)*.09)*2.1;
 const progress=()=>{save.phantomTapes ||= {found:{},heard:{},checkpoint:false,escaped:false};save.phantomTapes.found ||= {};save.phantomTapes.heard ||= {};return save.phantomTapes;};
 const $t=id=>document.getElementById(id);
 const style=document.createElement('style');style.textContent=`#phantomTapeDialog{position:fixed;inset:0;z-index:90000;background:#080b12ed;display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;touch-action:pan-y}#phantomTapeDialog.open{display:flex}.pt-panel{position:relative;max-width:760px;width:100%;max-height:94dvh;overflow:auto;border:1px solid #718b9d;border-radius:18px;background:linear-gradient(145deg,#19212d,#080b12);color:#e1e7df;padding:24px;box-sizing:border-box;font:16px/1.5 system-ui;text-align:left}.pt-panel:before{content:'';position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,transparent 0 3px,#bdc4be09 4px 5px);border-radius:inherit}.pt-panel h2{font-size:26px;margin:0 0 10px;color:#dfd8b8}.pt-panel p{margin:12px 0}.pt-vhs{display:flex;align-items:center;justify-content:center;background:#04090e;border:1px solid #4a525b;min-height:80px;letter-spacing:4px;font:700 25px monospace;color:#b6c8c3;text-shadow:2px 0 #ff346940,-2px 0 #50e7ff40;animation:pt-flicker 2s infinite}.pt-caption{min-height:90px;font-size:20px;line-height:1.5;padding:16px;background:#02060a;border-left:3px solid #c0b292}.pt-panel audio{width:100%;margin:15px 0}.pt-panel details{color:#b5c0c4;margin:12px 0}.pt-panel button,#phantomTapeNear,#phantomTapeArchive,#phantomResume{min-height:44px;border:1px solid #859b9d;border-radius:12px;padding:11px 18px;font:700 16px system-ui;background:#243c4b;color:#e9f2f0;cursor:pointer}.pt-actions{display:flex;gap:12px;flex-wrap:wrap}.pt-panel>button{display:block;width:100%;text-align:left;margin:9px 0}.pt-panel button.primary{background:#c9d7cf;color:#102b37}.pt-panel button:focus-visible{outline:3px solid #ffe09b}#phantomTapeNear{position:fixed;bottom:115px;left:50%;transform:translateX(-50%);z-index:25;max-width:90vw;background:#15232cee}#phantomTapeArchive{position:fixed;right:12px;top:90px;z-index:23;background:#142530cc;font-size:14px;padding:8px 12px}#phantomStoryVeil{position:fixed;inset:0;background:#070511;opacity:0;pointer-events:none;z-index:24;transition:opacity .12s}#phantomQuiet{position:fixed;top:90px;left:50%;transform:translateX(-50%);z-index:23;color:#d6ecf2;background:#0d1921dc;border:1px solid #7195a1;border-radius:14px;padding:10px 17px;text-align:center;font:700 16px/1.4 system-ui;max-width:80vw}.pt-hidden{display:none!important}@keyframes pt-flicker{0%,96%,100%{opacity:1}97%{opacity:.84}98%{opacity:.98}}@media(max-width:520px){.pt-panel{padding:17px}.pt-panel h2{font-size:22px}.pt-caption{font-size:18px}#phantomQuiet{top:85px;font-size:14px;width:75vw}}@media(prefers-reduced-motion:reduce){.pt-vhs{animation:none}}`;
 style.textContent+='body.phantom-possession-scene #hud,body.phantom-possession-scene #cross,body.phantom-possession-scene #actions,body.phantom-possession-scene #stick,body.phantom-possession-scene #mkl-bar{visibility:hidden!important}';document.head.append(style);
 const modal=document.createElement('div');modal.id='phantomTapeDialog';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');document.body.append(modal);
 const near=document.createElement('button');near.id='phantomTapeNear';near.className='pt-hidden';near.onclick=()=>interact();document.body.append(near);
 const archive=document.createElement('button');archive.id='phantomTapeArchive';archive.textContent='📼 Кассеты';archive.className='pt-hidden';document.body.append(archive);
 const veil=document.createElement('div');veil.id='phantomStoryVeil';document.body.append(veil);
 const quiet=document.createElement('div');quiet.id='phantomQuiet';quiet.className='pt-hidden';document.body.append(quiet);
 const resume=document.createElement('button');resume.id='phantomResume';resume.textContent='🌫 Продолжить побег из бездны';resume.style.margin='10px';resume.onclick=()=>startGame(progress().checkpoint==='chase'?'so7':'so6');$('menu').append(resume);
 const mat=(c,glow=0)=>new THREE.MeshStandardMaterial({color:c,roughness:.8,emissive:glow?c:0,emissiveIntensity:glow});
 function mesh(parent,geo,m,x=0,y=0,z=0){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 const box=(g,w,h,d,m,x,y,z)=>mesh(g,new THREE.BoxGeometry(w,h,d),m,x,y,z);
 const ball=(g,r,m,x,y,z)=>mesh(g,new THREE.SphereGeometry(r,14,10),m,x,y,z);
 function resetInput(){Object.keys(keys).forEach(k=>keys[k]=false);mode=null;target=null;Snd.suckOff();stickV.x=stickV.y=0;diveHeld=false;}
 function panel(title){modal.replaceChildren();const p=document.createElement('section');p.className='pt-panel';const h=document.createElement('h2');h.textContent=title;p.append(h);modal.append(p);modal.classList.add('open');return p;}
 function button(p,text,fn,primary=false){const b=document.createElement('button');b.textContent=text;if(primary)b.className='primary';b.onclick=fn;p.append(b);return b;}
 function stopAudio(){if(audio){const previous=audio;audio=null;previous.ontimeupdate=null;previous.onended=null;previous.pause();previous.removeAttribute('src');previous.load();}}
 function closeTape(complete=true){if(!activeTape)return;const id=activeTape;activeTape=null;stopAudio();modal.classList.remove('open');resetInput();state=returnState;const callback=closeCallback;closeCallback=null;
  if(complete){progress().heard[id]=true;saveNow();}
  if(callback&&complete)callback();else if(state==='play'&&!api.inAbyss)Snd.music(true);
 }
 function play(id,callback=null,options={}){const clip=PHANTOM_TAPES_DATA.find(t=>t.id===id);if(!clip)return;
  if(!options.replay&&id===1&&!so.started&&Math.abs(player.x-SOX)<30)startSo1();
  if(!options.replay&&id===2&&so.трофей?.фаза==='ожидание этапа')startSo3();
  returnState=options.returnState||(state==='tape'?'play':state);activeTape=id;closeCallback=callback;progress().found[id]=true;saveNow();resetInput();state='tape';Snd.music(false);if(document.pointerLockElement)document.exitPointerLock();
  const p=panel(clip.title);voiceCredit(p);const screen=document.createElement('div');screen.className='pt-vhs';screen.textContent='▶ VHS · Ф.Б. ФАНТОМОВ';p.append(screen);
  const caption=document.createElement('p');caption.className='pt-caption';caption.setAttribute('aria-live','polite');caption.textContent=clip.text.split(/(?<=[.!?])\s+/)[0];p.append(caption);
  audio=new Audio(clip.audio);audio.controls=true;audio.preload='auto';audio.volume=.85;p.append(audio);
  const sentences=clip.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[clip.text],total=sentences.reduce((n,s)=>n+s.length,0);
  audio.ontimeupdate=()=>{let at=(audio.currentTime/(audio.duration||1))*total,index=0;while(index<sentences.length-1&&at>sentences[index].length){at-=sentences[index].length;index++;}caption.textContent=sentences[index].trim();};
  audio.onended=()=>closeTape(true);audio.play().catch(()=>{screen.textContent='VHS · нажми ▶ для звука';});
  const details=document.createElement('details'),summary=document.createElement('summary'),text=document.createElement('p');summary.textContent='Прочитать запись целиком';text.textContent=clip.text;details.append(summary,text);p.append(details);
  const row=document.createElement('div');row.className='pt-actions';p.append(row);button(row,'Продолжить после записи',()=>closeTape(true),true);if(id<=3)button(row,'Закрыть и дослушать позже',()=>closeTape(false));
  p.querySelector('button')?.focus();
 }
 function voiceCredit(parent){const label=document.createElement('p');label.className='pt-voice-credit';label.style.cssText='font-size:13px;color:#aab8ca;line-height:1.45';label.textContent='Голос Фёдора Борисовича Фантомова — компьютерная озвучка. Прежний голос Фантомова и звук старой плёнки.';parent.append(label);}
 function archiveOpen(returnTo=state==='menu'?'menu':'play'){
  if(!['play','menu','tape','tapeList'].includes(state))return;returnState=returnTo;resetInput();state='tapeList';Snd.music(false);const p=panel('📼 Галерея записей');voiceCredit(p);let count=0;
  for(const clip of PHANTOM_TAPES_DATA){if(progress().found[clip.id]){count++;button(p,clip.title,()=>play(clip.id,()=>archiveOpen(returnTo),{replay:true,returnState:returnTo}));}else{const locked=document.createElement('p');locked.textContent='🔒 Запись '+clip.id+' — ещё не найдена';p.append(locked);}}
  if(!count){const empty=document.createElement('p');empty.textContent='Найди первую видеокассету в начале погони за мышью с ключом у дома Призраковых.';p.append(empty);}
  button(p,'Закрыть галерею',()=>{modal.classList.remove('open');state=returnTo;if(state==='play'&&!api.inAbyss)Snd.music(true);});
 }
 archive.onclick=()=>archiveOpen('play');
 const galleryMenu=document.createElement('button');galleryMenu.id='phantomTapeGallery';galleryMenu.className='btn';galleryMenu.textContent='📼 Галерея записей';galleryMenu.onclick=()=>archiveOpen('menu');$('menu').append(galleryMenu);
 function cassette(id,x,z,title){const g=new THREE.Group();g.position.set(x,.72,z);layer.add(g);g.name='phantom-tape-'+id;const plastic=mat(0x242830),paper=mat(0xd7cba8),reel=mat(0x888b89);box(g,.78,.15,.50,plastic,0,0,0);box(g,.64,.014,.34,paper,0,.082,0);for(const s of [-1,1]){const r=mesh(g,new THREE.TorusGeometry(.10,.027,8,18),reel,s*.18,.10,0);r.rotation.x=Math.PI/2;}const glow=new THREE.PointLight(0xa3d5d9,1.6,4);glow.position.y=.45;g.add(glow);const marker=phSign(layer,'КАССЕТА '+id,title,x,1.65,z,2.4,.65);found.push({id,x,z,mesh:g,marker});}
 function corpse(){
  const c=ПОГРЕБ_МОРФА,body=new THREE.Group();body.name='Останки Фёдора Борисовича';body.userData.withered=true;body.position.set(c.x+3,0,c.z-5.7);body.rotation.y=-.65;layer.add(body);
  const coat=mat(0x373b34),seam=mat(0x555849),skin=mat(0xaaa18b),bone=mat(0xbcb099),dark=mat(0x11151a),shirt=mat(0x8e8a70);
  function limb(parent,a,b,r,m){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),v=B.clone().sub(A),o=mesh(parent,new THREE.CylinderGeometry(r*.78,r,v.length(),10),m,...A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());return o;}
  const chest=new THREE.Group();chest.position.set(0,.82,.04);chest.rotation.set(-.2,0,-.12);body.add(chest);
  mesh(chest,new THREE.CylinderGeometry(.31,.38,.72,12),coat,0,0,0).scale.z=.65;
  const vest=box(chest,.34,.58,.055,shirt,0,.03,.225);vest.rotation.z=.08;
  for(const sign of [-1,1]){const lapel=box(chest,.15,.46,.05,seam,sign*.20,.13,.245);lapel.rotation.z=sign*.25;for(let i=0;i<5;i++){const rag=mesh(chest,new THREE.ConeGeometry(.047,.23+(i%2)*.07,3),coat,sign*(.08+i*.06),-.43,.12);rag.rotation.z=Math.PI;}}
  for(let i=0;i<3;i++)ball(chest,.027,dark,.06,.17-i*.16,.28);
  limb(body,[0,1.08,.04],[.06,1.28,.13],.10,bone);
  const head=new THREE.Group();head.name='Иссохшее лицо Фантомова';head.position.set(.10,1.48,.21);head.rotation.set(.24,.18,-.25);body.add(head);
  ball(head,.27,skin,0,0,0).scale.set(.91,1.13,.86);
  for(const sign of [-1,1]){ball(head,.106,dark,sign*.105,.035,.205).scale.set(1,1.1,.4);const brow=box(head,.19,.052,.09,bone,sign*.11,.135,.205);brow.rotation.z=sign*.18;ball(head,.065,bone,sign*.18,-.10,.14).scale.set(.8,.7,1);}
  const nose=mesh(head,new THREE.ConeGeometry(.045,.11,3),dark,0,-.055,.24);nose.rotation.z=Math.PI;
  ball(head,.105,dark,.02,-.18,.18).scale.set(1.05,.8,.35);
  const jaw=mesh(head,new THREE.TorusGeometry(.105,.036,7,18,Math.PI),bone,.02,-.18,.19);jaw.rotation.z=Math.PI;jaw.rotation.x=.25;
  for(let i=0;i<5;i++)box(head,.025,.039,.025,bone,-.055+i*.034,-.142,.232);
  for(const sign of [-1,1]){const x=sign*.33;limb(body,[x,1.04,.02],[sign*.47,.55,.16],.105,coat);limb(body,[sign*.47,.55,.16],[sign*.37,.34,.54],.07,seam);ball(body,.076,skin,sign*.36,.32,.56).scale.set(1,.5,1.3);for(let i=0;i<4;i++){const xx=sign*.36+(i-1.5)*.032;limb(body,[xx,.32,.58],[xx+sign*.025,.29,.72+(i%2)*.025],.013,bone);}
   limb(body,[sign*.18,.49,.11],[sign*.29,.22,.85],.14,coat);limb(body,[sign*.29,.22,.85],[sign*.37,.15,1.43],.105,seam);const shoe=ball(body,.15,dark,sign*.39,.13,1.55);shoe.scale.set(.9,.65,1.7);}
  const hat=new THREE.Group();hat.position.set(.82,.11,.44);hat.rotation.set(.1,.4,-.23);body.add(hat);mesh(hat,new THREE.CylinderGeometry(.30,.34,.21,20),coat,0,.13,0);mesh(hat,new THREE.CylinderGeometry(.43,.43,.045,20),dark,0,.03,0);
  const webMat=new THREE.LineBasicMaterial({color:0xb8c1be,transparent:true,opacity:.35});const points=[];for(let i=0;i<7;i++){const y=.25+i*.18;points.push(new THREE.Vector3(-.72,y,-.13),new THREE.Vector3(.58,y+.27,.14));}body.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points),webMat));
  const cold=new THREE.PointLight(0x9cb7bf,1.3,4.2);cold.position.set(-.7,1.8,.9);body.add(cold);
  phSign(layer,'Ф.Б. ФАНТОМОВ','Рядом лежит пылесос',c.x+3,2.4,c.z-6.5,3.2,.65);
 }

 function cellarBarrels(){
  const c=ПОГРЕБ_МОРФА;
  for(const [x,z,turn] of [[c.x-10,c.z-7,.18],[c.x+10,c.z-5,-.25]]){
    const {obj:g}=makeFurniture('бочка',1.65,2.1,1.65);g.name='Старая бочка в погребе';g.position.set(x,0,z);g.rotation.y=turn;layer.add(g);
    const plug=mesh(g,new THREE.CylinderGeometry(.10,.12,.12,12),mat(0x392919),0,1.02,.85);plug.rotation.x=Math.PI/2;
  }
 }
 api.build=()=>{if(layer)layer.removeFromParent();layer=new THREE.Group();layer.name='phantom-cassettes-and-corpse';world.add(layer);found=[];cassette(1,SOX-3.4,SOZ+13.5,'Охотник');cassette(2,SOX-3.8,so.трофей.z+4.5,'Предупреждение');cassette(3,ПОГРЕБ_МОРФА.x-3.2,ПОГРЕБ_МОРФА.z-5,'Последнее признание');corpse();cellarBarrels();};
 function available(t){if(t.id===1)return so.started||Math.abs(player.x-SOX)<30&&player.z>SOZ-9;if(t.id===2)return !!save.stages.so2&&so.трофей&&!['погреб','прилёт','бой'].includes(so.трофей.фаза);return so.трофей&&['погреб','прилёт','бой'].includes(so.трофей.фаза);}
 function nearby(){return found.filter(available).filter(t=>Math.hypot(t.x-player.x,t.z-player.z)<2.8).sort((a,b)=>Math.hypot(a.x-player.x,a.z-player.z)-Math.hypot(b.x-player.x,b.z-player.z))[0];}
 api.interact=()=>{if(api.inChase)return api.chaseInteract();const tape=nearby();if(tape){play(tape.id,tape.id===2?()=>{if(['ждём','смотрю','ожидание этапа'].includes(so.трофей.фаза)){so.трофей.увиден=true;трофейГрохот();}}:null);return true;}
  const vacuum=pickups.find(p=>p.kind==='турбо'&&!p.taken&&Math.hypot(p.x-player.x,p.z-player.z)<2.6);if(!vacuum)return false;
  resetInput();state='tapePrompt';const p=panel('Рядом с Фантомовым лежит пылесос');const line=document.createElement('p');line.textContent='Похоже, это тот самый турбовакуум. Забрать его?';p.append(line);
  button(p,'Забрать турбовакуум',()=>{vacuum.taken=true;vacuum.mesh.visible=false;modal.classList.remove('open');state='play';tool='vac';so.трофей.турбо=true;so.трофей.зарядПриНаходке=.3;save.stages.so4=true;saveNow();Snd.pickup();say('🧍 Ты','Похоже, у нас 30% заряда турбовакуума. Не буду тратить попусту.',6.5);bigMsg('🌀 Турбовакуум · 🔋 30%',3.5,'#9cdce2');pendingMorph=6;updateHud();},true);
  button(p,'Пока оставить',()=>{modal.classList.remove('open');state='play';});return true;
 };
 function hand(sign){const g=new THREE.Group();g.userData.sign=sign;const m=new THREE.MeshBasicMaterial({color:0x677e91,transparent:true,opacity:.88});box(g,.48,.16,.68,m,0,0,0);for(let i=0;i<4;i++){const finger=box(g,.085,.11,.55,m,(i-1.5)*.12,.045,-.53);finger.rotation.x=.4+i*.06;}const thumb=box(g,.22,.14,.42,m,-sign*.35,0,-.17);thumb.rotation.y=sign*.55;return g;}
 function beginGrab(){msgT=subT=0;$('bigMsg').style.opacity='0';$('subs').classList.add('hidden');hint(null);resetInput();state='phantomTrap';phase='grab';phaseTime=0;grab=new THREE.Group();camera.add(grab);if(!camera.parent)scene.add(camera);for(const sign of [-1,1])grab.add(hand(sign));const portal=mesh(grab,new THREE.TorusGeometry(1.5,.11,12,48),new THREE.MeshBasicMaterial({color:0x8164cd}),0,0,-3.3);portal.name='phantom-grab-portal';mesh(grab,new THREE.CircleGeometry(1.43,48),new THREE.MeshBasicMaterial({color:0x0c0718}),0,0,-3.31);Snd.noise(2,.15,410,1);Snd.tone(60,2.3,'sine',.22,26);}
 api.onMorfCaptured=()=>{if(phase==='relief')return;pendingMorph=0;so.морф=null;resetInput();Snd.music(false);phase='relief';phaseTime=0;state='phantomRelief';task='Морф пойман. Можно перевести дух…';say('🧍 Ты','Фух, не так уж всё и плохо.',5);updateHud();};
 // Каркас персонажей отеля: отдельная голова, одежда, плечи, кисти и призрачный хвост.
 function familyGhost(role,color){const g=new THREE.Group(),skin=phSpectral(new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.75,transparent:true,opacity:.65,roughness:.4,depthWrite:false,side:THREE.DoubleSide})),dark=mat(0x182131),hair=mat(role==='father'?0x615852:0x443850),cloth=mat({father:0x48584c,mother:0x695786,boy:0x346e9b,girl:0x9b617e,soul:0x45536b}[role]);const w=role==='father'?.45:.35;
  mesh(g,new THREE.LatheGeometry([[0,-.16],[.14,-.04],[.27,.25],[w,.66]].map(([r,y])=>new THREE.Vector2(r,y)),24),skin);
  mesh(g,new THREE.CylinderGeometry(w,w+.05,.83,24),cloth,0,1.04,0).scale.z=.8;
  mesh(g,new THREE.CylinderGeometry(.12,.14,.22,14),skin,0,1.55,0);ball(g,.32,skin,0,1.88,0).scale.y=1.08;
  for(const sign of [-1,1]){ball(g,.105,skin,sign*.32,1.88,0);ball(g,.047,dark,sign*.11,1.93,.295);const brow=box(g,.12,.023,.025,hair,sign*.11,2.025,.295);brow.rotation.z=sign*.12;const arm=new THREE.Group();arm.position.set(sign*(w+.07),1.39,0);arm.rotation.z=sign*.16;g.add(arm);mesh(arm,new THREE.CapsuleGeometry(.09,.38,6,12),cloth,0,-.25,0);ball(arm,.1,skin,0,-.55,.02);g.userData['arm'+sign]=arm;}
  mesh(g,new THREE.TorusGeometry(.065,.015,6,14,Math.PI),dark,0,1.77,.31).rotation.z=Math.PI;
  if(role==='father'){mesh(g,new THREE.CylinderGeometry(.32,.34,.19,24),hair,0,2.19,0);mesh(g,new THREE.CylinderGeometry(.42,.42,.04,24),hair,0,2.09,0);for(const sign of [-1,1]){const lapel=box(g,.13,.48,.045,mat(0x718072),sign*.14,1.13,.35);lapel.rotation.z=sign*.25;ball(g,.08,hair,sign*.055,1.81,.295).scale.set(1,.45,.4);}for(let y=.9;y<1.4;y+=.18)ball(g,.022,mat(0xd8c7a3),0,y,.35);}
  if(role==='mother'||role==='girl'){mesh(g,new THREE.ConeGeometry(.52,.82,24),cloth,0,.75,0);ball(g,.33,hair,0,2.02,-.07).scale.set(1,.60,1);if(role==='mother')ball(g,.17,hair,0,2.23,-.13);else for(const sign of [-1,1]){ball(g,.18,hair,sign*.29,1.85,-.04).scale.y=1.6;const bow=mesh(g,new THREE.ConeGeometry(.1,.18,8),mat(0xe7a4c4),sign*.11,2.22,.08);bow.rotation.z=sign*Math.PI/2;}mesh(g,new THREE.TorusGeometry(.12,.027,6,20),mat(0xe8d5ad),0,1.4,.28);}
  if(role==='boy'){mesh(g,new THREE.SphereGeometry(.32,18,10,0,Math.PI*2,0,Math.PI/2),mat(0x263c68),0,2.07,0);box(g,.42,.035,.24,mat(0x263c68),0,2.07,.25);for(let y=.8;y<1.4;y+=.18)box(g,.58,.055,.025,mat(0x9ccbdd),0,y,.29);}
  g.userData.role=role;g.userData.style='персонаж отеля';return g;
 }
 function startGuide(){if(guide||save.phantomGuideSeen||!doorOpen||state!=='play')return;save.phantomGuideSeen=true;saveNow();resetInput();state='guideScene';msgT=subT=0;$('bigMsg').style.opacity='0';hint(null);Snd.music(false);const g=familyGhost('boy',0x88d6ff);g.scale.setScalar(.64);const f=forward();g.position.set(player.x+f.x*3,.35,player.z+f.z*3);g.rotation.y=Math.atan2(player.x-g.position.x,player.z-g.position.z);world.add(g);const light=new THREE.PointLight(0x8ddfff,2.8,6);g.add(light);const voice=new Audio(PHANTOM_GUIDE_DATA.audio);voice.volume=.8;voice.onloadedmetadata=syncStoryVoices;guide={mesh:g,voice,t:0,blowing:false,blowT:0,previousTool:tool,x:g.position.x,z:g.position.z};syncStoryVoices();if(viewModel)viewModel.visible=false;say('👻 Тимофей Фантомов','Привет! Я из семьи Фантомовых. Я буду вашим проводником.',30);}
 function interruptGuide(){if(!guide||guide.blowing)return;guide.voice.pause();guide.blowing=true;guide.blowT=0;tool='blower';mode='blow';Snd.motor('blow');say('🧍 Ты','Призрак! Сейчас я тебя сдую!',3);}
 function updateGuide(dt){if(!guide)return;guide.t+=dt;if(!guide.blowing){guide.mesh.position.y=.35+Math.sin(guide.t*2)*.08;if(guide.t>3&&guide.t<6)say('👻 Тимофей Фантомов','Прежде чем вы начнёте исследовать поместье, нужно выбрать правильную дверь.',.4);if(guide.t>=6&&guide.t<10)say('👻 Тимофей Фантомов','Дверь слева ведёт в гараж, дверь справа — в кухню. Вам решать, куда…',.4);if(Math.max(guide.t,guide.voice.currentTime)>PHANTOM_GUIDE_DATA.duration*.86)interruptGuide();return;}
  guide.blowT+=dt;const f=forward();guide.mesh.position.x=guide.x+f.x*guide.blowT*7;guide.mesh.position.z=guide.z+f.z*guide.blowT*7;guide.mesh.position.y=.35+guide.blowT*.6;guide.mesh.rotation.z+=dt*3;guide.mesh.scale.setScalar(Math.max(.02,.64-guide.blowT*.25));time+=dt;updateViewModel(dt,0);if(Math.random()<.6)puff(player.x+f.x*(1+guide.blowT),1.2,player.z+f.z*(1+guide.blowT),0xc9edff);updatePuffs(dt);
  if(guide.blowT>1.8){world.remove(guide.mesh);tool=guide.previousTool;guide.voice.pause();guide=null;mode=null;Snd.motor(null);state='play';Snd.music(true);resetInput();say('🧍 Ты','Он что-то говорил про двери… Ладно, осмотрюсь сам.',5);updateHud();}}
 api.startGuide=startGuide;api.interruptGuide=interruptGuide;
 // Мария — дружелюбный член семьи, а не противник для пылесоса.
 function buildMaria(){
  const dining=new THREE.Group();dining.name='Кухня — стол семьи Фантомовых';world.add(dining);
  function furniture(label,x,z,w,h,d,angle=0){const {obj}=makeFurniture(label,w,h,d);obj.position.set(x,0,z);obj.rotation.y=angle;dining.add(obj);return obj;}
  furniture('стол',22,-12,3.2,1.02,1.8);
  furniture('стул',22,-13.45,1.05,1.65,1.05);
  furniture('стул',22,-10.55,1.05,1.65,1.05,Math.PI);
  furniture('стул',19.85,-12,1.05,1.65,1.05,Math.PI/2);
  furniture('стул',24.15,-12,1.05,1.65,1.05,-Math.PI/2);
  walls.push({x1:20.4,z1:-12.85,x2:23.6,z2:-12.85},{x1:20.4,z1:-11.15,x2:23.6,z2:-11.15});
  const g=familyGhost('mother',0xe7bfdc);g.name='Мария Фантомова';g.userData.friendly=true;g.userData.seated=true;
  for(const part of g.children){if(part.position.y>1)part.position.y-=.40;else if(part.geometry?.type==='ConeGeometry'){part.position.y-=.13;part.position.z+=.13;part.scale.z=1.3;}}
  for(const sign of [-1,1]){g.userData['arm'+sign].rotation.x=-1.05;g.userData['arm'+sign].rotation.z=sign*.08;}
  g.position.set(22,.10,-13.45);dining.add(g);maria=g;
  const light=new THREE.PointLight(0xe7bfdc,1.8,7);light.position.set(22,2.4,-12);dining.add(light);
  phSign(dining,'МАРИЯ ФАНТОМОВА','Жена Фёдора Борисовича',22,2.75,-13.65,3.5,.65);
 }
 function updateMaria(dt){
  if(!maria)return;maria.position.y=.10+Math.sin(time*1.35)*.015;
  if(state==='play'&&!phase&&Math.hypot(player.x-22,player.z+13.45)<4.4&&!mariaGreeted){
   mariaGreeted=true;say('👻 Мария Фантомова','Здравствуй. Я Мария, жена Фёдора Борисовича Фантомова. А юного призрака, которого ты встретил у входа, зовут Тимофей. Присаживайся за наш стол.',12);
  }
 }
 api.getFamily=()=>({boy:'Тимофей Фантомов',mother:'Мария Фантомова',seated:!!maria?.userData.seated,friendly:!!maria?.userData.friendly,position:maria?.position.toArray(),greeted:mariaGreeted});

 function ghostSmall(g,x,z,index){const group=new THREE.Group();group.position.set(x,.45,z);group.userData.home=[x,z];g.add(group);const child=familyGhost(index%3===0?'boy':index%3===1?'girl':'soul',index%2?0x83b5d4:0xb4b2e1);child.scale.setScalar(.37+(index%4)*.065);child.rotation.y=index%2?Math.PI/2:-Math.PI/2;group.add(child);ghostsSmall.push(group);}
 function buildAbyss(){if(abyss)return;abyss=new THREE.Group();abyss.name='phantom-final-abyss';world.add(abyss);const stone=mat(0x323848),edge=new THREE.MeshBasicMaterial({color:0x617f9b}),light=new THREE.HemisphereLight(0x8aabd8,0x101121,.58);abyss.add(light);
  for(let i=0;i<22;i++){const z=A.start-i*3;box(abyss,4.7,.25,3.3,stone,center(z),-.15,z);for(const sign of [-1,1]){box(abyss,.10,.035,2.4,edge,center(z)+sign*2.12,.015,z);if(i%2===0)ghostSmall(abyss,center(z)+sign*(3.2+(i%3)*.3),z,i);}}
  const exit=new THREE.Group();exit.position.set(center(A.end),0,A.end);abyss.add(exit);for(const sign of [-1,1])box(exit,.35,4.3,.5,stone,sign*1.7,2.15,0);box(exit,3.8,.35,.5,stone,0,4.3,0);box(exit,3.05,4.1,.12,new THREE.MeshBasicMaterial({color:0xcce7d7}),0,2.05,-.18);const beacon=new THREE.PointLight(0xcdeedf,10,15);beacon.position.set(center(A.end),2,A.end+1);abyss.add(beacon);phSign(abyss,'НАРУЖУ','Только тихим шагом',center(A.end),4.95,A.end,4.5,1.0);
 }
 function restoreWorld(){for(const [object,visible]of hiddenWorld)object.visible=visible;hiddenWorld=[];}
 api.enterAbyss=()=>{stopAudio();modal.classList.remove('open');if(grab){grab.removeFromParent();grab=null;}phase='abyss';phaseTime=0;buildAbyss();abyss.visible=true;restoreWorld();hiddenWorld=world.children.filter(o=>o!==abyss).map(o=>[o,o.visible]);hiddenWorld.forEach(([o])=>o.visible=false);if(viewModel)viewModel.visible=false;progress().checkpoint=true;saveNow();state='abyss';Snd.music(false);Snd.rainLoop(false);renderer.toneMappingExposure=.95;scene.background.setHex(0x050713);scene.fog.density=.042;границы={x1:A.x-7.5,x2:A.x+7.5,z1:A.end-3,z2:A.start+4};resetAbyss();};
 function resetAbyss(){clearPossession();modal.classList.remove('open');state='abyss';resetInput();msgT=subT=0;$('bigMsg').style.opacity='0';$('subs').classList.add('hidden');hint(null);player.x=center(A.start);player.z=A.start;player.y=CFG.eye;player.yaw=0;player.pitch=-.03;phase='abyss';phaseTime=0;veil.style.opacity='0';for(const g of ghostsSmall){g.position.x=g.userData.home[0];g.position.z=g.userData.home[1];g.scale.setScalar(1);}task='🌫 Медленно пройди по тропинке. Бег привлекает души.';quiet.classList.remove('pt-hidden');quiet.textContent='Тихий шаг · не зажимай Shift. На телефоне отклоняй джойстик слегка.';updateHud();}
 function possession(reason){if(phase!=='abyss')return;phase='possession';state='abyssPossession';phaseTime=0;retries++;resetInput();if(document.pointerLockElement)document.exitPointerLock();quiet.textContent=reason||'Ты побежал слишком быстро. Души услышали шаги…';buildPossession();Snd.noise(.8,.10,650,1);Snd.tone(85,1.2,'sawtooth',.08,30);}

 // Третье лицо: настоящая 3D-анимация, а не слайды поверх затемнения.
 function clearPossession(){
  document.body.classList.remove('phantom-possession-scene');
  if(possessionVoice){possessionVoice.pause();possessionVoice.removeAttribute('src');possessionVoice.load();possessionVoice=null;}
  if(!possessionScene)return;
  const geometry=new Set(),materials=new Set();possessionScene.root.traverse(o=>{if(o.geometry)geometry.add(o.geometry);if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>materials.add(m));});
  possessionScene.root.removeFromParent();geometry.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());possessionScene=null;
 }
 function buildPossession(){
  clearPossession();document.body.classList.add('phantom-possession-scene');const root=new THREE.Group();root.name='Сцена вселения душ';root.position.set(player.x,0,player.z-1.6);abyss.add(root);
  const hero=new THREE.Group();hero.name='Герой во власти душ';root.add(hero);
  const skin=mat(0xe4b48a),cloth=mat(0x3c81bb),pants=mat(0x263e60),dark=mat(0x111722),hair=mat(0x49352c);
  box(hero,.55,.72,.32,cloth,0,1.12,0);ball(hero,.14,skin,0,1.54,0);
  const head=new THREE.Group();head.position.y=1.86;hero.add(head);ball(head,.32,skin,0,0,0).scale.y=1.08;
  ball(head,.32,hair,0,.15,-.06).scale.set(1,.54,1);
  const eyes=[];for(const sign of [-1,1]){ball(head,.055,new THREE.MeshBasicMaterial({color:0xffffff}),sign*.115,.035,.293);const eye=ball(head,.033,new THREE.MeshBasicMaterial({color:0x263944}),sign*.115,.035,.338);eyes.push(eye);}
  const mouth=ball(head,.085,dark,0,-.135,.3);mouth.scale.set(.72,.45,.28);mouth.name='Рот героя';
  const arms=[],legs=[];for(const sign of [-1,1]){
   const arm=new THREE.Group();arm.position.set(sign*.37,1.4,0);hero.add(arm);mesh(arm,new THREE.CapsuleGeometry(.085,.35,5,10),cloth,0,-.22,0);ball(arm,.09,skin,0,-.51,0);arms.push(arm);
   const leg=new THREE.Group();leg.position.set(sign*.17,.79,0);hero.add(leg);mesh(leg,new THREE.CapsuleGeometry(.095,.49,5,10),pants,0,-.3,0);box(leg,.21,.15,.35,dark,0,-.69,.06);legs.push(leg);
  }
  box(hero,.48,.56,.27,mat(0x91544a),0,1.13,-.28);mesh(hero,new THREE.CylinderGeometry(.13,.13,.42,14),mat(0xc0c9cc),.2,1.3,-.44);
  const souls=[];for(let i=0;i<7;i++){const soul=familyGhost('soul',i%2?0xa9dfe9:0xb8a6e8);soul.name='Душа, летящая к герою '+i;soul.scale.setScalar(.24);root.add(soul);souls.push(soul);}
  const light=new THREE.PointLight(0xc3dced,5,10);light.position.set(1,3,3);root.add(light);
  const green=new THREE.PointLight(0x70ff60,0,3);green.position.set(0,1.95,.7);hero.add(green);
  possessionScene={root,hero,head,mouth,eyes,arms,legs,souls,green,spoken:false,entered:0};veil.style.opacity='0';
  if(viewModel)viewModel.visible=false;
 }
 function updatePossession(dt){
  phaseTime+=dt;const c=possessionScene;if(!c)return;const t=phaseTime,run=Math.min(t,1.25);
  c.hero.position.z=-run*.9;c.hero.position.y=t<1.3?Math.abs(Math.sin(t*12))*.07:0;
  const possessed=Math.max(0,Math.min(1,(t-2.1)/1.8));
  c.arms.forEach((a,i)=>{a.rotation.x=t<1.3?Math.sin(t*12+i*Math.PI)*.8:Math.sin(t*8+i*2)*.55*possessed;a.rotation.z=(i?1:-1)*possessed*(.45+Math.sin(t*11+i)*.3);});
  c.legs.forEach((a,i)=>{a.rotation.x=t<1.3?Math.sin(t*12+(i+1)*Math.PI)*.65:Math.sin(t*9+i*2)*.3*possessed;a.rotation.z=Math.sin(t*7+i*2)*.18*possessed;});
  c.head.rotation.z=Math.sin(t*8)*.16*possessed;c.head.rotation.x=Math.sin(t*6)*.1*possessed;
  c.mouth.scale.y=t>1.3?.95:0.45;c.entered=0;
  c.root.updateMatrixWorld(true);const mouthPoint=c.root.worldToLocal(c.mouth.getWorldPosition(new THREE.Vector3()));
  c.souls.forEach((g,i)=>{const u=Math.max(0,Math.min(1,(t-1.1-i*.32)/1.15)),angle=i*2.4,r=(1-u)*3.2;
   g.visible=u<1;if(u>=1)c.entered++;const scale=.24*(1-u*.94);g.position.set(mouthPoint.x+Math.cos(angle)*r,mouthPoint.y-scale+Math.sin(angle)*(1-u),mouthPoint.z+Math.sin(angle)*r);g.rotation.y=-angle;g.scale.setScalar(scale);});
  const glow=t>3.7;for(const eye of c.eyes)eye.material.color.setHex(glow?0x75ff48:0x263944);c.green.intensity=glow?1.7:0;
  const close=Math.min(1,Math.max(0,(t-4)/1.5));camera.position.set(c.root.position.x+2.6*(1-close)+.75*close,1.8,c.root.position.z+c.hero.position.z+4.4-1.5*close);camera.lookAt(c.root.position.x,1.55,c.root.position.z+c.hero.position.z);
  if(t>5.1&&!c.spoken){c.spoken=true;quiet.textContent='«Свобода!»';window.speechSynthesis?.cancel();possessionVoice=new Audio(PHANTOM_POSSESSION_VOICE);possessionVoice.volume=.6;possessionVoice.play().catch(()=>{});}
  if(t>7.5){phase='possessionRetry';resetInput();quiet.classList.add('pt-hidden');const p=panel('Души вселились в тебя');const text=document.createElement('p');text.textContent='Ты двигался слишком быстро и привлёк души. Придётся начать этот этап заново. Иди тихим шагом: не зажимай Shift, а на телефоне отклоняй джойстик слегка.';p.append(text);button(p,'Начать бездну заново',resetAbyss,true);p.querySelector('button').focus();}
 }

 function buildCar(){if(car)return;const road=box(world,7,.10,150,mat(0x353a43),-10,-.01,110);road.name='Дорога от поместья';for(let z=43;z<183;z+=5)box(world,.12,.018,2,new THREE.MeshBasicMaterial({color:0xc4c9b1}),-10,.05,z);car=new THREE.Group();car.name='Машина героя';car.position.set(-10,0,38);world.add(car);const paint=new THREE.MeshStandardMaterial({color:0xc51e2e,metalness:.55,roughness:.28}),rubber=mat(0x20232a),chrome=mat(0xa2afb8),glass=mat(0x748d9c);box(car,2.1,.64,4.1,paint,0,.75,0);box(car,1.85,.85,2.15,paint,0,1.45,-.25);box(car,1.6,.58,.055,glass,0,1.51,.84);box(car,1.6,.55,.055,glass,0,1.5,-1.34);for(const sign of [-1,1]){if(sign>0)box(car,.055,.55,1.8,glass,sign*.94,1.5,-.25);for(const z of [-1.18,1.18]){const wheel=mesh(car,new THREE.CylinderGeometry(.39,.39,.25,18),rubber,sign*1.03,.41,z);wheel.rotation.z=Math.PI/2;carWheels.push(wheel);const hub=mesh(car,new THREE.CylinderGeometry(.18,.18,.27,16),chrome,sign*1.03,.41,z);hub.rotation.z=Math.PI/2;}box(car,.42,.20,.07,new THREE.MeshBasicMaterial({color:0xffe8ac}),sign*.67,.85,2.09);}carDoor=new THREE.Group();carDoor.position.set(-1.07,1.0,.85);car.add(carDoor);box(carDoor,.07,.57,1.8,paint,0,-.08,-.9);box(carDoor,.05,.55,1.8,glass,0,.50,-.9);box(carDoor,.08,.06,.22,chrome,-.06,.12,-1.43);phSign(car,'КРАСНАЯ МАШИНА','Сесть и уехать · E',0,3.1,0,3.7,.9);}
 function buildReturnPortal(){if(returnPortal)return;returnPortal=new THREE.Group();returnPortal.position.set(SOX,0,SOZ+20);world.add(returnPortal);const ring=mesh(returnPortal,new THREE.TorusGeometry(1.8,.19,12,36),new THREE.MeshBasicMaterial({color:0x92cbe8}),0,1.8,0);mesh(returnPortal,new THREE.CircleGeometry(1.65,36),new THREE.MeshBasicMaterial({color:0x7cb3d8,transparent:true,opacity:.38,side:THREE.DoubleSide}),0,1.8,0);phSign(returnPortal,'К СВОЕМУ ПОМЕСТЬЮ','Беги через арку',0,4.25,0,4.3,.9);returnPortal.visible=false;}
 function mouthMonster(){const g=new THREE.Group();g.name='Возродившийся Морф с огромной пастью';const body=makeGhostMesh(0xaaa0bc);for(const child of [...body.children]){if(child.isMesh&&[0x080a10,0xe6faff].includes(child.material?.color?.getHex()))body.remove(child);}body.scale.setScalar(3.2);g.add(body);const dark=new THREE.MeshBasicMaterial({color:0x100c1d}),gum=new THREE.MeshBasicMaterial({color:0x59405e}),ivory=mat(0xe7dfcb);const hole=ball(g,1.13,dark,0,1.65,-1.64);hole.scale.set(1,.86,.18);const rim=mesh(g,new THREE.TorusGeometry(1.08,.11,12,36),gum,0,1.65,-1.78);rim.scale.y=.88;
  for(let i=0;i<9;i++){const x=(i-4)*.205,v=Math.sqrt(Math.max(0,1-(x/1.04)**2));for(const sign of [-1,1]){const tooth=mesh(g,new THREE.ConeGeometry(.08,.37,10),ivory,x,1.65+sign*.75*v,-1.87);if(sign>0)tooth.rotation.z=Math.PI;}}
  for(const sign of [-1,1]){ball(g,.18,new THREE.MeshBasicMaterial({color:0xe7b5cf}),sign*.52,2.98,-1.12);ball(g,.075,dark,sign*.52,2.98,-1.28);}return g;}
 function resetChase(){stopMorphRoar();resetInput();phase='chase';state='phantomChase';hint(null);phaseTime=0;chaseAge=0;chaseCallIn=7.2;chaseLeg='house';trail=[];player.x=SOX;player.z=SOZ-34;player.y=CFG.eye;player.yaw=Math.PI;player.pitch=-.05;границы={x1:SOX-33,x2:SOX+33,z1:SOZ-53,z2:SOZ+28};chaseMonster.position.set(SOX,0,SOZ-47);chaseMonster.rotation.y=Math.PI;chaseMonster.visible=true;returnPortal.visible=true;veil.style.opacity='0';quiet.classList.remove('pt-hidden');quiet.textContent='МОРФ ОЖИЛ · Найди выход из дома, затем беги в светящуюся арку!';task='🚪 Беги к парадной двери дома Призраковых!';msgT=subT=0;$('bigMsg').style.opacity=0;$('subs').classList.add('hidden');updateHud();}
 api.beginChase=()=>{restoreWorld();if(abyss)abyss.visible=false;progress().checkpoint='chase';save.stages.so6=true;saveNow();phase='chase';buildCar();buildReturnPortal();if(chaseMonster)chaseMonster.removeFromParent();chaseMonster=mouthMonster();world.add(chaseMonster);so.открыта=true;so.дверь.mesh.rotation.y=1.2;so.дверь.mesh.position.x=SOX+1.8;scene.background.setHex(0x0c1526);scene.fog.density=.016;renderer.toneMappingExposure=1.12;resetChase();Snd.music(true,'boss');playMorphRoar(chaseMonster,()=>phase==='chase'&&state==='phantomChase');say('🧍 Ты','Хоть бы раз исследовать какой-нибудь дом, чтобы потом ни от кого не убегать!',7);};
 function finish(){api.beginChase();}
 api.chaseInteract=()=>{if(phase!=='chase'||chaseLeg!=='home'||Math.hypot(player.x-car.position.x,player.z-car.position.z)>3.9)return false;stopMorphRoar();resetInput();phase='drive';state='phantomDrive';phaseTime=0;near.classList.add('pt-hidden');hint(null);quiet.textContent='Мотор завёлся. Машина едет сама.';if(viewModel)viewModel.visible=false;Snd.music(false);Snd.tone(65,6.5,'sawtooth',.06,130);task='🚗 Прочь от поместья!';updateHud();return true;};
 function showFinalCard(){phase='ended';state='phantomEnd';quiet.classList.add('pt-hidden');veil.style.opacity='0';if(chaseMonster)chaseMonster.visible=false;returnPortal.visible=false;progress().checkpoint=false;progress().escaped=true;save.stages.so7=true;saveNow();resetInput();Snd.catchWin();const p=panel('КОНЕЦ · СЕМЬЯ ФАНТОМОВЫХ');const text=document.createElement('p');text.textContent='Семья Фантомовых снова вместе. Ты вернулся из бездны и вытащил оттуда их папу. «Блин…» — только и смог сказать герой.';p.append(text);button(p,'В главное меню',()=>{modal.classList.remove('open');state='menu';showScreen('menu');$('hud').classList.add('hidden');$('cross').classList.add('hidden');},true);}
 function stopFamilyVoice(){if(familyAudio){familyAudio.onended=null;familyAudio.onloadedmetadata=null;familyAudio.pause();familyAudio.removeAttribute('src');familyAudio=null;}}
 api.familyNext=()=>{if(phase!=='family')return;stopFamilyVoice();familyIndex++;familyTime=0;if(familyIndex>=PHANTOM_FAMILY_DATA.length){near.classList.add('pt-hidden');showFinalCard();return;}const line=PHANTOM_FAMILY_DATA[familyIndex];say(line.speaker,line.text,60);familyAudio=new Audio(line.audio);familyAudio.volume=.85;familyAudio.onended=api.familyNext;familyAudio.onloadedmetadata=syncStoryVoices;syncStoryVoices();near.textContent='💬 Продолжить разговор · E';near.classList.remove('pt-hidden');};
 function trueEnding(){phase='family';state='phantomFamily';phaseTime=0;familyIndex=-1;familyTime=0;veil.style.opacity='0';if(chaseMonster)chaseMonster.visible=false;quiet.classList.add('pt-hidden');resetInput();familyGroup=new THREE.Group();familyGroup.name='Вся семья Фантомовых';world.add(familyGroup);familyGroup.position.set(car.position.x,0,car.position.z+11);const members=[{x:-2.5,s:.66,c:0x82d4ff,role:'boy'},{x:-.85,s:.98,c:0xe7bfdc,role:'mother'},{x:.85,s:1.1,c:0xc0c9de,role:'father'},{x:2.5,s:.55,c:0xb1b4f5,role:'girl'}];
  members.forEach(member=>{const g=familyGhost(member.role,member.c);g.scale.setScalar(member.s);g.position.set(member.x,.35,0);g.rotation.y=Math.PI;familyGroup.add(g);});
  const glow=new THREE.PointLight(0xb9dcf2,5,16);glow.position.set(0,3,2);familyGroup.add(glow);camera.position.set(car.position.x,1.65,car.position.z+3.2);camera.lookAt(car.position.x,1.5,car.position.z+11);task='👻 Семья Фантомовых';updateHud();if(viewModel)viewModel.visible=true;api.familyNext();
 }
 function updateChase(dt){chaseAge+=dt;phaseTime+=dt;chaseCallIn-=dt;
  if(chaseCallIn<=0){const monster=chaseMonster;playMorphHeadCall(()=>phase==='chase'&&state==='phantomChase'&&chaseMonster===monster);chaseCallIn=6.5;}
if(msgT>0){msgT-=dt;if(msgT<=0)$('bigMsg').style.opacity=0;}if(subT>0){subT-=dt;if(subT<=0)$('subs').classList.add('hidden');}
  if(chaseLeg==='house'&&player.z>SOZ-7){chaseLeg='yard';task='🌌 Беги в светящуюся арку во дворе — она ведёт домой';quiet.textContent='Через арку — к своему поместью!';updateHud();}
  if(chaseLeg==='yard'&&Math.hypot(player.x-SOX,player.z-(SOZ+20))<2.7){chaseLeg='home';player.x=-26;player.z=22;player.yaw=Math.atan2(player.x+10,player.z-38);границы={...ГРАНИЦЫ_ДОМА};chaseMonster.position.set(-29,0,12);trail=[];chaseAge=0;returnPortal.visible=false;task='🚗 Добеги до машины у своего дома. Сесть — E';quiet.textContent='К машине! Подойди к двери и нажми E или кнопку на экране.';updateHud();}
  if(!trail.length||Math.hypot(player.x-trail[trail.length-1].x,player.z-trail[trail.length-1].z)>.7)trail.push({x:player.x,z:player.z});
  while(trail.length>1&&Math.hypot(chaseMonster.position.x-trail[0].x,chaseMonster.position.z-trail[0].z)<.7)trail.shift();const goal=trail[0]||player,dx=goal.x-chaseMonster.position.x,dz=goal.z-chaseMonster.position.z,d=Math.hypot(dx,dz)||1;const speed=chaseAge<1.6?1.0:4.7;chaseMonster.position.x+=dx/d*Math.min(d,speed*dt);chaseMonster.position.z+=dz/d*Math.min(d,speed*dt);chaseMonster.rotation.y=Math.atan2(player.x-chaseMonster.position.x,player.z-chaseMonster.position.z)+Math.PI;chaseMonster.position.y=Math.sin(time*3)*.10;
  const atCar=chaseLeg==='home'&&Math.hypot(player.x-car.position.x,player.z-car.position.z)<3.9;near.classList.toggle('pt-hidden',!atCar);if(atCar)near.textContent='🚗 Сесть в машину и уехать · E';
  if(chaseAge>2&&Math.hypot(player.x-chaseMonster.position.x,player.z-chaseMonster.position.z)<1.75){phase='chaseRetry';state='phantomChaseRetry';phaseTime=0;stopMorphRoar();resetInput();Snd.ghostMoan();quiet.textContent='Морф настиг тебя. Повторяется только последняя погоня.';}
 }
 api.getInfo=()=>({phase,retries,possession:possessionScene?{time:phaseTime,entered:possessionScene.entered,greenEyes:possessionScene.green.intensity>0,spoken:possessionScene.spoken}:null,chaseLeg,car:car?{x:car.position.x,z:car.position.z}:null,familyLine:familyIndex,tape:activeTape,heard:{...progress().heard},found:found.map(t=>({id:t.id,x:t.x,z:t.z})),guide:guide?{time:guide.t,blowing:guide.blowing}:null,checkpoint:progress().checkpoint,escaped:progress().escaped,ghosts:ghostsSmall.length});
 Object.defineProperty(api,'inChase',{get:()=>phase==='chase'||phase==='chaseRetry'});Object.defineProperty(api,'canChase',{get:()=>phase==='chase'});
 api.hasHeard=id=>!!progress().heard[id];api.gallery=archiveOpen;
 Object.defineProperty(api,'canWalk',{get:()=>phase==='abyss'});
 Object.defineProperty(api,'inAbyss',{get:()=>['abyss','possession','possessionRetry'].includes(phase)});
 api.walkSpeed=run=>api.inAbyss?(run?4.0:1.28):null;
 api.reset=()=>{clearPossession();stopMorphRoar();mariaGreeted=false;stopFamilyVoice();if(familyGroup){familyGroup.removeFromParent();familyGroup=null;}restoreWorld();if(chaseMonster)chaseMonster.visible=false;if(returnPortal)returnPortal.visible=false;if(car)car.position.set(-10,0,38);if(carDoor)carDoor.rotation.y=0;if(guide){guide.voice.pause();world.remove(guide.mesh);tool=guide.previousTool;guide=null;}stopAudio();activeTape=null;closeCallback=null;modal.classList.remove('open');phase=null;phaseTime=0;pendingMorph=0;quiet.classList.add('pt-hidden');veil.style.opacity='0';if(abyss)abyss.visible=false;if(grab){grab.removeFromParent();grab=null;}};
 api.update=dt=>{
  updateMaria(dt);
  if(phase==='relief'){phaseTime+=dt;if(phaseTime>=4.2){phase=null;state='play';task='📼 Из контейнера доносится новая запись…';updateHud();play(4,beginGrab);}return;}
  if(state==='play'&&!save.phantomGuideSeen&&doorOpen&&Math.abs(player.x)<3&&player.z<6&&player.z>-3)startGuide();
  if(state==='guideScene'){updateGuide(dt);return;}
  if(phase==='chase'&&state==='phantomChase'){updateChase(dt);return;}
  if(phase==='chaseRetry'){phaseTime+=dt;veil.style.opacity=String(Math.min(.9,phaseTime));if(phaseTime>1.5)resetChase();return;}
  if(phase==='family'){familyTime+=dt;if(familyGroup)familyGroup.children.filter(o=>o.isGroup).forEach((g,i)=>g.position.y=.35+Math.sin(familyTime*1.5+i)*.06);if(familyTime>(PHANTOM_FAMILY_DATA[familyIndex]?.duration||1)+1.5)api.familyNext();return;}
  if(phase==='exitCar'){phaseTime+=dt;const k=Math.min(1,phaseTime/2.2),smooth=k*k*(3-2*k);carDoor.rotation.y=-Math.sin(k*Math.PI)*1.15;camera.position.set(car.position.x-.58-smooth*2.6,1.5+smooth*.15,car.position.z+.1+smooth*2.5);camera.lookAt(car.position.x,1.4,car.position.z+Math.max(0,(k-.5)*22));if(phaseTime>2.2)trueEnding();return;}
  if(phase==='drive'){phaseTime+=dt;const speed=4+Math.min(12,phaseTime*2);car.position.z+=speed*dt;carWheels.forEach(w=>w.rotateY(speed*dt/.39));camera.position.set(car.position.x+5,2.8,car.position.z-7);camera.lookAt(car.position.x,1.0,car.position.z+2);if(chaseMonster){chaseMonster.position.x=car.position.x;chaseMonster.position.z=Math.min(chaseMonster.position.z+3.4*dt,car.position.z-10);}veil.style.opacity=String(Math.max(0,(phaseTime-5.5)/1.5));if(phaseTime>7){phase='exitCar';state='phantomExitCar';phaseTime=0;veil.style.opacity='0';quiet.textContent='Машина остановилась. Ты выходишь…';}return;}
  resume.style.display=state==='menu'&&progress().checkpoint?'block':'none';resume.textContent=progress().checkpoint==='chase'?'🚗 Продолжить последнюю погоню':'🌫 Продолжить побег из бездны';archive.classList.toggle('pt-hidden',state!=='play'||Object.keys(progress().found).length===0||api.inAbyss||api.inChase);
  if(state==='play'&&!api.inAbyss){const t=nearby();near.classList.toggle('pt-hidden',!t);if(t)near.textContent='📼 Посмотреть кассету '+t.id+' · E';for(const t of found)t.mesh.rotation.y+=dt*.25;if(pendingMorph>0){pendingMorph-=dt;if(pendingMorph<=0&&so.трофей?.фаза==='погреб')прилётМорфа();}}
  else near.classList.add('pt-hidden');
  if(phase==='grab'){phaseTime+=dt;const k=Math.min(1,phaseTime/2.1);for(const h of grab.children.filter(h=>h.userData.sign)){h.position.set(h.userData.sign*(2.8-2.25*k),-.15,-2+.9*k);h.rotation.z=-h.userData.sign*.3;}const p=grab.getObjectByName('phantom-grab-portal');p.rotation.z+=dt*1.5;veil.style.opacity=String(Math.max(0,(phaseTime-2.2)/.8));if(phaseTime>3.2){grab.removeFromParent();grab=null;phase='lastTape';play(5,api.enterAbyss);}return;}
  if(phase==='possession'){updatePossession(dt);return;}
  if(phase!=='abyss'||state!=='abyss')return;msgT=subT=0;$('bigMsg').style.opacity='0';$('subs').classList.add('hidden');phaseTime+=dt;for(let i=0;i<ghostsSmall.length;i++)ghostsSmall[i].position.y=.45+Math.sin(time*1.7+i)*.18;
  const moving=keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight||Math.hypot(stickV.x,stickV.y)>.1;
  const fast=moving&&(keys.ShiftLeft||keys.ShiftRight||isTouch&&Math.hypot(stickV.x,stickV.y)>.84);
  if(phaseTime>.6&&fast){possession();return;}if(Math.abs(player.x-center(player.z))>2.28){possession('Ты сошёл с тропинки. Бездна не отпускает…');return;}
  if(player.z<A.end+2.1&&Math.abs(player.x-center(A.end))<1.7)finish();
 };
 api.play=play;api.buildCar=buildCar;api.completeTape=()=>closeTape(true);api.beginTrap=beginGrab;api.possession=possession;api.finish=finish;api.teleportToTape=id=>{const t=found.find(t=>t.id===id);if(t){player.x=t.x;player.z=t.z+1;}};
 api.build();buildCar();buildMaria();window.PhantomTapes=api;return api;
})();

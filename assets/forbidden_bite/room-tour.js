(()=>{
  const viewer=document.getElementById('tour-viewer');if(!viewer)return;
  const panorama=document.getElementById('tour-panorama'),slider=document.getElementById('tour-angle'),angleLabel=document.getElementById('tour-angle-label'),roomTitle=document.getElementById('tour-room-title'),tableTitle=document.getElementById('tour-table-title'),status=document.getElementById('tour-status'),tablePanel=document.getElementById('tour-table-panel'),complete=document.getElementById('tour-complete'),reset=document.getElementById('tour-reset'),turnLeft=document.getElementById('tour-turn-left'),turnRight=document.getElementById('tour-turn-right'),back=document.getElementById('tour-walk-back'),next=document.getElementById('tour-walk-next');
  const rooms={dining:{title:'Main dining room',image:'/assets/forbidden_bite/dining-room-360-generated.webp',table:'Window table',note:'Five dining tables are ready to explore.'},hotpot:{title:'Hot pot room',image:'/assets/forbidden_bite/tour-hotpot-ai.webp',table:'Hot pot table',note:'A separate hot pot room, arranged around a built-in simmering pot.'},kitchen:{title:'Open kitchen',image:'/assets/forbidden_bite/tour-kitchen-ai.webp',table:'Wok and noodle line',note:'Walk up to the open wok and noodle stations.'}};
  const route=[
    {name:'Entrance foyer',description:'Step through the front doors into the lantern-lit entry.',room:'dining',angle:20,table:'Entrance foyer'},
    {name:'Window table',description:'Walk past the entry screen and settle beside the garden-facing windows.',room:'dining',angle:20,table:'Window table',tableStop:0},
    {name:'Garden table',description:'Continue along the room to the quieter garden-side table.',room:'dining',angle:94,table:'Garden table',tableStop:1},
    {name:'Family table',description:'Walk to the larger shared table set for a family meal.',room:'dining',angle:168,table:'Family table',tableStop:2},
    {name:'Quiet corner table',description:'Follow the lantern path to a calm corner for tea and dessert.',room:'dining',angle:246,table:'Quiet corner table',tableStop:3},
    {name:'Hot pot room',description:'Pass through the side doorway into the hot pot room.',room:'hotpot',angle:0,table:'Hot pot table',tableStop:4},
    {name:'Open kitchen',description:'Walk through the service arch to the open wok and noodle kitchen.',room:'kitchen',angle:0,table:'Wok and noodle line'}
  ];
  let room='dining',baseAngle=20,startAngle=20,progress=0,drag=null,timer=0,routeIndex=0,walkTimer=0,autoPaused=false,imageWidth=0;
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  function sizePanorama(){
    const bounds=viewer.getBoundingClientRect();
    // The room illustrations have a 2:1 aspect ratio.
    imageWidth=Math.max(bounds.width*1.35,bounds.height*2);
    panorama.style.backgroundSize=imageWidth+'px '+(imageWidth/2)+'px';
    drawPanorama();
  }
  function drawPanorama(){
    panorama.style.backgroundPosition=(-((startAngle+progress)/360)*imageWidth)+'px 52%';
  }
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const currentRoom=()=>rooms[room];
  const stopTour=()=>{clearInterval(timer);timer=0;autoPaused=false;complete.textContent='Look all around · 360°';complete.setAttribute('aria-pressed','false')};
  const setProgress=(value,announce=true)=>{
    progress=clamp(Number(value)||0,0,360);slider.value=String(Math.round(progress));const angle=(startAngle+progress)%360;
    drawPanorama();angleLabel.value=progress===360?'360° · BACK AT START':progress===0?`0° · ${currentRoom().table.toUpperCase()}`:`${Math.round(progress)}°`;angleLabel.textContent=angleLabel.value;turnLeft.disabled=progress<=0;turnRight.disabled=progress>=360;
    if(announce)status.textContent=progress===360?`Full circle complete. You’re back at ${currentRoom().table}, facing the same view where you started.`:`Drag or use the controls to look around ${currentRoom().title.toLowerCase()} · ${Math.round(progress)}°.`;
  };
  const updateRoute=()=>{const stop=route[routeIndex];document.getElementById('tour-route-count').textContent=`Stop ${routeIndex+1} of ${route.length}`;document.getElementById('tour-route-name').textContent=stop.name;document.getElementById('tour-route-description').textContent=stop.description;back.disabled=routeIndex===0;next.textContent=routeIndex===route.length-1?'Walk back to entrance':'Walk to next stop'};
  const enterRoom=(key,table=rooms[key]?.table)=>{
    if(!rooms[key])return;stopTour();room=key;const data=currentRoom();baseAngle=route.find(stop=>stop.room===key&&stop.table===table)?.angle||0;startAngle=baseAngle;tableTitle.textContent=table;roomTitle.textContent=data.title;panorama.style.backgroundImage=`url("${data.image}")`;tablePanel.hidden=key!=='dining';document.querySelectorAll('.tour-room-tab').forEach(button=>{const selected=button.dataset.tourRoom===key;button.classList.toggle('is-active',selected);button.setAttribute('aria-pressed',String(selected))});document.querySelectorAll('.tour-table-stop').forEach((button,index)=>{const selected=key==='dining'&&button.dataset.tourRoom!=='hotpot'&&Number(button.dataset.tourAngle)===Number(route[routeIndex]?.angle)&&route[routeIndex]?.room==='dining'&&button.dataset.tourTable===table||key==='hotpot'&&button.dataset.tourRoom==='hotpot';button.classList.toggle('is-selected',selected);button.setAttribute('aria-pressed',String(selected))});setProgress(0,false);viewer.setAttribute('aria-label',`You are at ${table} in ${data.title}. Drag or use the look-around slider to view the room.`);
  };
  const goToStop=(index,walking=false)=>{
    const target=(index+route.length)%route.length;if(walking){clearTimeout(walkTimer);viewer.classList.add('is-walking');status.textContent=`Walking to ${route[target].name.toLowerCase()}…`;back.disabled=true;next.disabled=true;walkTimer=setTimeout(()=>{viewer.classList.remove('is-walking');routeIndex=target;const stop=route[routeIndex];enterRoom(stop.room,stop.table);updateRoute();status.textContent=`${stop.name}. ${stop.description}`;next.disabled=false},reducedMotion.matches?0:520);return;}
    routeIndex=target;const stop=route[routeIndex];enterRoom(stop.room,stop.table);updateRoute();status.textContent=`${stop.name}. ${stop.description}`;
  };
  slider.addEventListener('input',()=>{stopTour();setProgress(slider.value,false)});slider.addEventListener('change',()=>setProgress(slider.value));turnLeft.addEventListener('click',()=>{stopTour();setProgress(progress-15)});turnRight.addEventListener('click',()=>{stopTour();setProgress(progress+15)});
  reset.addEventListener('click',()=>{stopTour();startAngle=baseAngle;setProgress(0);viewer.focus({preventScroll:true})});back.addEventListener('click',()=>goToStop(routeIndex-1,true));next.addEventListener('click',()=>goToStop(routeIndex+1,true));
  complete.addEventListener('click',()=>{
    if(timer){stopTour();autoPaused=true;complete.textContent='Resume look-around';status.textContent='Look-around paused at '+Math.round(progress)+' degrees.';return}
    if(!autoPaused){startAngle=(startAngle+progress)%360;progress=0;setProgress(0,false)}
    autoPaused=false;
    if(reducedMotion.matches){setProgress(360);stopTour();return}
    complete.textContent='Pause look-around';complete.setAttribute('aria-pressed','true');
    status.textContent='Looking all around '+currentRoom().title.toLowerCase()+' from this view.';
    timer=setInterval(()=>{if(progress>=357){setProgress(360);stopTour();return}setProgress(progress+3,false)},50);
  });
  document.querySelectorAll('.tour-room-tab').forEach(button=>button.addEventListener('click',()=>{const target=button.dataset.tourRoom==='hotpot'?5:button.dataset.tourRoom==='kitchen'?6:1;goToStop(target,true)}));
  document.querySelectorAll('.tour-table-stop').forEach(button=>button.addEventListener('click',()=>{const target=button.dataset.tourRoom?5:route.findIndex(stop=>stop.room==='dining'&&stop.table===button.dataset.tourTable);if(target>=0)goToStop(target,true)}));
  viewer.addEventListener('pointerdown',event=>{stopTour();drag={x:event.clientX,progress};viewer.setPointerCapture?.(event.pointerId);viewer.classList.add('is-dragging')});viewer.addEventListener('pointermove',event=>{if(drag)setProgress(drag.progress-(event.clientX-drag.x)*.42,false)});const release=()=>{if(drag)setProgress(progress);drag=null;viewer.classList.remove('is-dragging')};viewer.addEventListener('pointerup',release);viewer.addEventListener('pointercancel',release);viewer.addEventListener('lostpointercapture',release);viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();stopTour();setProgress(progress+(event.key==='ArrowLeft'?-12:12))}});
  if('ResizeObserver' in window){new ResizeObserver(sizePanorama).observe(viewer)}
  else window.addEventListener('resize',sizePanorama);
  sizePanorama();enterRoom('dining','Entrance foyer');updateRoute();
})();

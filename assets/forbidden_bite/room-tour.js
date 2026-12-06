(()=>{
  const viewer=document.getElementById('tour-viewer');if(!viewer)return;
  const panorama=document.getElementById('tour-panorama'),slider=document.getElementById('tour-angle'),angleLabel=document.getElementById('tour-angle-label'),roomTitle=document.getElementById('tour-room-title'),tableTitle=document.getElementById('tour-table-title'),status=document.getElementById('tour-status'),tablePanel=document.getElementById('tour-table-panel'),complete=document.getElementById('tour-complete'),reset=document.getElementById('tour-reset'),turnLeft=document.getElementById('tour-turn-left'),turnRight=document.getElementById('tour-turn-right');
  const rooms={
    dining:{title:'Main dining room',image:'/assets/forbidden_bite/dining-room-360-generated.webp',startAngle:20,table:'Window table',note:'Choose one of five tables. Every seat has a slightly different starting view.'},
    hotpot:{title:'Hot pot room',image:'/assets/forbidden_bite/tour-hotpot-ai.webp',startAngle:0,table:'Hot pot table',note:'You’re in the dedicated hot pot room. Take a full turn and return to this same table.'},
    kitchen:{title:'Open kitchen',image:'/assets/forbidden_bite/tour-kitchen-ai.webp',startAngle:0,table:'Wok and noodle line',note:'Step into the imagined kitchen and look around the wok and noodle stations.'}
  };
  let room='dining',startAngle=0,progress=0,drag=null,timer=0;
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const currentRoom=()=>rooms[room];
  const stopTour=()=>{clearInterval(timer);timer=0;complete.textContent='Take the full 360° tour';complete.setAttribute('aria-pressed','false')};
  const setProgress=(value,announce=true)=>{
    progress=clamp(Number(value)||0,0,360);slider.value=String(Math.round(progress));
    const angle=(startAngle+progress)%360;
    panorama.style.backgroundPosition=`${(angle/360)*100}% 52%`;
    angleLabel.value=progress===360?'360° · BACK AT START':progress===0?`0° · ${currentRoom().table.toUpperCase()}`:`${Math.round(progress)}°`;
    angleLabel.textContent=angleLabel.value;
    turnLeft.disabled=progress<=0;turnRight.disabled=progress>=360;
    if(announce){status.textContent=progress===360?`Full circle complete. You’re back at the ${currentRoom().table.toLowerCase()}, facing the same view where you started.`:`${currentRoom().note} ${Math.round(progress)}° of 360°.`}
  };
  const enterRoom=(key)=>{
    if(!rooms[key])return;stopTour();room=key;const data=currentRoom();startAngle=data.startAngle;tableTitle.textContent=data.table;roomTitle.textContent=data.title;panorama.style.backgroundImage=`url("${data.image}")`;tablePanel.hidden=key!=='dining';document.querySelectorAll('.tour-room-tab').forEach(button=>{const selected=button.dataset.tourRoom===key;button.classList.toggle('is-active',selected);button.setAttribute('aria-pressed',String(selected))});setProgress(0);viewer.setAttribute('aria-label',`Interactive 360 degree ${data.title}. Drag or use the slider to look around; a full turn returns to the starting view.`);status.textContent=data.note;
  };
  slider.addEventListener('input',()=>{stopTour();setProgress(slider.value)});
  turnLeft.addEventListener('click',()=>{stopTour();setProgress(progress-15)});turnRight.addEventListener('click',()=>{stopTour();setProgress(progress+15)});
  reset.addEventListener('click',()=>{stopTour();setProgress(0);viewer.focus({preventScroll:true})});
  complete.addEventListener('click',()=>{if(timer){stopTour();status.textContent=`Tour paused at ${Math.round(progress)}°. Continue when you’re ready.`;return}startAngle=(startAngle+progress)%360;progress=0;setProgress(0,false);complete.textContent='Pause the tour';complete.setAttribute('aria-pressed','true');status.textContent=`Taking one slow 360° look around the ${currentRoom().title.toLowerCase()} from this view…`;timer=setInterval(()=>{if(progress>=357){setProgress(360);stopTour();return}setProgress(progress+3,false)},50)});
  document.querySelectorAll('.tour-room-tab').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.tourRoom==='dining'&&room!=='dining'){document.querySelector('.tour-table-stop[data-tour-angle="20"]')?.click();return}if(button.dataset.tourRoom==='dining'&&room==='dining')return;enterRoom(button.dataset.tourRoom)}));
  document.querySelectorAll('.tour-table-stop').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('.tour-table-stop').forEach(item=>{const selected=item===button;item.classList.toggle('is-selected',selected);item.setAttribute('aria-pressed',String(selected))});
    if(button.dataset.tourRoom){enterRoom(button.dataset.tourRoom);return}
    enterRoom('dining');startAngle=Number(button.dataset.tourAngle)||0;tableTitle.textContent=button.dataset.tourTable;setProgress(0);status.textContent=`You’re at the ${button.dataset.tourTable.toLowerCase()}. The full 360° turn will return to this exact starting view.`;
  }));
  viewer.addEventListener('pointerdown',event=>{drag={x:event.clientX,progress};viewer.setPointerCapture?.(event.pointerId);viewer.classList.add('is-dragging')});
  viewer.addEventListener('pointermove',event=>{if(drag)setProgress(drag.progress-(event.clientX-drag.x)*.42,false)});
  const release=()=>{drag=null;viewer.classList.remove('is-dragging')};viewer.addEventListener('pointerup',release);viewer.addEventListener('pointercancel',release);viewer.addEventListener('lostpointercapture',release);
  viewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();stopTour();setProgress(progress+(event.key==='ArrowLeft'?-12:12))}});
  enterRoom('dining');
})();

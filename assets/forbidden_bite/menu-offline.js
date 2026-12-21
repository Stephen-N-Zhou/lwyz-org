(() => {
  'use strict';
  const button=document.getElementById('save-menu-offline'),status=document.getElementById('offline-menu-status');
  if(!button||!status)return;
  button.addEventListener('click',async()=>{
    if(!('serviceWorker' in navigator)){status.textContent='Offline saving is unavailable in this browser.';return}
    if(!navigator.onLine){status.textContent='Connect to the internet before saving the menu.';return}
    button.disabled=true;status.textContent='Preparing the menu for offline use…';
    try {
      const catalog=await window.ForbiddenBiteCatalog.load();
      const registration=await navigator.serviceWorker.register('/service-worker-v97.js?v=97');
      const worker=await new Promise((resolve,reject)=>{
        const started=Date.now();
        const poll=setInterval(()=>{
          const active=registration.active;
          if(active?.state==='activated'&&active.scriptURL.includes('/service-worker-v97.js')){
            clearInterval(poll);resolve(active);
          }else if(Date.now()-started>90000){
            clearInterval(poll);reject(new Error('Offline worker did not activate'));
          }
        },250);
      });
      const urls=[...new Set(catalog.dishes.map(dish=>window.ForbiddenBiteDishInfo.imageUrl(dish,dish.section)))];
      const channel=new MessageChannel();
      const result=await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>{channel.port1.close();reject(new Error('Offline saving timed out'))},180000);
        channel.port1.onmessage=event=>{
          const data=event.data||{};
          if(data.type==='progress')status.textContent='Saving menu pictures '+data.done+' of '+data.total+'…';
          if(data.type==='complete'){clearTimeout(timeout);channel.port1.close();resolve(data)}
        };
        worker.postMessage({type:'SAVE_MENU_OFFLINE',urls},[channel.port2]);
      });
      status.textContent=result.coreFailed?'The menu files could not all be saved. Please try again on a stable connection.':result.failed?'Saved the menu, but '+result.failed+' pictures could not be saved. Try again on a stable connection.':'Menu and pictures saved on this device for offline browsing.';
    } catch {status.textContent='The menu could not be saved. Check your connection and try again.'}
    finally{button.disabled=false}
  });
})();

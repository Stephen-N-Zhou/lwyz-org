(()=>{
  const storageKey='forbidden-bite-demo-cart-v1';
  const spinCouponKey='forbidden-bite-spin-coupon-v1';
  const spinPromoRules={'SPIN5':{amount:5,min:0},'SPIN7-30':{amount:7,min:30},'SPIN8-35':{amount:8,min:35},'SPIN10-40':{amount:10,min:40},'SPIN12-60':{amount:12,min:60},'SPIN10-50':{amount:10,min:50},'SPIN25-100':{amount:25,min:100},'SPIN15':{percent:15,min:0}};
  const readCart=()=>{try{const value=JSON.parse(localStorage.getItem(storageKey)||'[]');return Array.isArray(value)?value:[]}catch{return[]}};
  let cart=readCart();
  let promoApplied='';
  const money=value=>new Intl.NumberFormat(undefined,{style:'currency',currency:'USD'}).format(value);
  const nav=document.querySelector('.nav')||document.querySelector('.topbar')||document.querySelector('.rooms-nav');
  const cartButton=document.createElement('button');
  cartButton.type='button';cartButton.className='cart-open';cartButton.setAttribute('aria-haspopup','dialog');
  cartButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 1.9-1.5L21 9H7"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span class="cart-open-label">View cart</span><span class="cart-count" aria-live="polite">0</span>';
  cartButton.setAttribute('aria-label','Open your demo cart, 0 items');
  cartButton.title='Open your demo cart';
  (nav||document.body).append(cartButton);
  const dialog=document.createElement('dialog');dialog.className='cart-dialog';dialog.setAttribute('aria-labelledby','cart-title');
  dialog.innerHTML=`
    <div class="cart-head"><h2 id="cart-title">Your order</h2><button class="cart-close" type="button">Close</button></div>
    <section class="cart-view" aria-label="Shopping cart">
      <div class="cart-items"></div>
      <div class="cart-summary"><span>Demo total</span><span class="cart-total">$0.00</span></div>
      <section class="cart-offer-progress" aria-label="Progress toward a complimentary bite"><div><strong>Complimentary bite</strong><span class="cart-offer-progress-copy">Add $25.00 in menu dishes</span></div><div class="cart-offer-track" role="progressbar" aria-label="Progress toward the $25 complimentary bite" aria-valuemin="0" aria-valuemax="25" aria-valuenow="0"><span></span></div></section>
      <p class="cart-demo-note"><strong>Order sharing:</strong> Send a dish summary to the owner at checkout. No payment or delivery is processed.</p>
      <button class="checkout-start" type="button">Continue to checkout</button>
    </section>
    <section class="checkout-view" aria-label="Checkout preview" hidden>
      <button class="checkout-back" type="button">← Back to cart</button>
      <p class="checkout-kicker">Order summary · Step 2 of 2</p>
      <form class="checkout-form">
        <p class="checkout-demo-note"><strong>Share an order summary:</strong> The dishes and quantities will be sent to the restaurant owner. No name, address or payment is collected.</p>
        <fieldset class="checkout-group">
          <legend>How would you like your food?</legend>
          <div class="choice-row">
            <label class="choice-card"><input type="radio" name="fulfillment" value="Pickup" checked> Pickup</label>
            <label class="choice-card"><input type="radio" name="fulfillment" value="Delivery"> Delivery</label>
          </div>
          <label class="pickup-time-label">Pickup time<select name="pickupTime"><option>As soon as possible</option><option>5:30 PM</option><option>6:00 PM</option><option>6:30 PM</option><option>7:00 PM</option><option>7:30 PM</option><option>8:00 PM</option></select></label>
          <div class="delivery-address" hidden><small>Delivery is a preference for this summary. No address is collected.</small></div>
        </fieldset>
        <fieldset class="checkout-group">
          <legend>Payment choice</legend>
          <div class="choice-row payment-choices">
            <label class="choice-card"><input type="radio" name="payment" value="Card demo" checked> Credit or debit card <small>Demo</small></label>
            <label class="choice-card"><input type="radio" name="payment" value="Pay on pickup"> Pay in person <small>Demo</small></label>
          </div>
          <p class="payment-note">No card number is requested. This demo does not charge or collect payment.</p>
        </fieldset>
        <fieldset class="checkout-group promo-group">
          <legend>Promo code</legend>
          <div class="promo-row"><input name="promo" autocomplete="off" placeholder="DEMO10 or a wheel prize" aria-label="Promo code"><button type="button" class="promo-apply">Apply</button></div>
          <p class="promo-status" role="status" aria-live="polite"></p>
        </fieldset>
        <div class="review-box"><h3>Order review</h3><div class="review-items"></div><div class="review-totals"><p><span>Subtotal</span><strong class="review-subtotal"></strong></p><p class="delivery-fee-row" hidden><span>Delivery</span><strong>$4.99</strong></p><p class="discount-row" hidden><span>Demo discount</span><strong class="discount-amount"></strong></p><p class="review-grand-total"><span>Estimated total</span><strong class="review-total"></strong></p></div></div>
        <p class="checkout-demo-note">Your dish summary goes to the owner when you select Send order summary. No payment is taken.</p><p class="submission-status" role="status" aria-live="polite"></p>
        <button class="checkout-submit" type="submit">Send order summary</button>
      </form>
    </section>
    <section class="checkout-success" aria-live="polite" hidden>
      <div class="success-mark" aria-hidden="true">✓</div><p class="checkout-kicker">Order summary sent</p><h3>Your summary was shared.</h3><p class="success-message"></p><p class="checkout-demo-note">The owner can see your dish summary. No payment was taken and no fulfillment was scheduled.</p><button class="success-done" type="button">Done</button>
    </section>`;
  document.body.append(dialog);
  const celebration=document.createElement('dialog');celebration.className='order-celebration';celebration.setAttribute('aria-labelledby','order-celebration-title');celebration.setAttribute('aria-describedby','order-celebration-item order-celebration-detail');celebration.innerHTML='<div class="order-celebration-card"><div class="order-confetti" aria-hidden="true"></div><span class="order-celebration-check" aria-hidden="true">✓</span><p class="order-celebration-kicker">FORBIDDEN BITE · DEMO</p><h2 class="order-celebration-title" id="order-celebration-title">Added to your cart</h2><p class="order-celebration-item" id="order-celebration-item"></p><p class="order-celebration-detail" id="order-celebration-detail"></p><span class="order-celebration-progress" aria-hidden="true"></span></div>';document.body.append(celebration);
  const celebrationTitle=celebration.querySelector('.order-celebration-title'),celebrationItem=celebration.querySelector('.order-celebration-item'),celebrationDetail=celebration.querySelector('.order-celebration-detail'),confettiHost=celebration.querySelector('.order-confetti');
  for(let index=0;index<16;index++){const spark=document.createElement('span');spark.className='order-spark';spark.textContent=index%3===0?'✦':index%3===1?'•':'✧';spark.style.left=`${(index*37+6)%100}%`;spark.style.setProperty('--spark-index',String(index));confettiHost.append(spark)}
  let celebrationTimer;
  const celebrate=(title,item,detail)=>{celebrationTitle.textContent=title;celebrationItem.textContent=item;celebrationDetail.textContent=detail;if(!celebration.open)celebration.showModal();celebration.classList.remove('is-celebrating');void celebration.offsetWidth;celebration.classList.add('is-celebrating');clearTimeout(celebrationTimer);celebrationTimer=setTimeout(()=>{if(celebration.open)celebration.close();celebration.classList.remove('is-celebrating')},2000)};
  const cartItems=dialog.querySelector('.cart-items');
  const cartCount=cartButton.querySelector('.cart-count');
  const cartTotal=dialog.querySelector('.cart-total');
  const cartView=dialog.querySelector('.cart-view');
  const checkoutView=dialog.querySelector('.checkout-view');
  const successView=dialog.querySelector('.checkout-success');
  const checkoutForm=dialog.querySelector('.checkout-form');
  const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{}};
  const subtotal=()=>cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const luxuryBiteMinimum=25;
  const luxuryBiteNames=new Set(['Peking Duck Crisp','Lobster & Ginger Dumpling','Black Truffle Shiitake Toast','Golden Crab Wonton','Wagyu & Black Garlic Bao']);
  const isLuxuryBite=item=>item?.complimentaryType==='luxury-bite'||luxuryBiteNames.has(item?.name);
  const paidSubtotal=()=>cart.reduce((sum,item)=>sum+(isLuxuryBite(item)?0:Number(item.price||0)*Number(item.quantity||0)),0);
  const claimedLuxuryBite=()=>cart.some(isLuxuryBite);
  const normalizeLuxuryBites=()=>{let kept=false;const eligible=paidSubtotal()>=luxuryBiteMinimum;cart=cart.filter(item=>{if(!isLuxuryBite(item))return true;if(!eligible||kept)return false;kept=true;item.price=0;item.quantity=1;item.complimentaryType='luxury-bite';return true})};
  const updateLuxuryBiteOffer=()=>{const status=document.getElementById('luxury-bite-status'),buttons=document.querySelectorAll('.luxury-bite-add'),remaining=Math.max(0,luxuryBiteMinimum-paidSubtotal()),claimed=claimedLuxuryBite();if(status)status.textContent=claimed?'One complimentary bite is in your pretend cart. Add no more than one per order.':remaining?`Add ${money(remaining)} more in menu items to unlock one free bite. Nothing is charged automatically.`:'Your $25 menu subtotal qualifies. Choose one free bite below; it will be added at $0.';buttons.forEach(button=>{button.disabled=claimed;button.dataset.orderItem=button.dataset.orderItem||'{}';button.textContent=claimed?'Free bite added · one per order':remaining?`Unlock at $25 · ${money(remaining)} to go`:'Add free bite · $0';button.setAttribute('aria-label',claimed?'One complimentary bite is already in your pretend cart':remaining?`Add ${money(remaining)} more of menu items to unlock this free bite`:`Add ${button.closest('.luxury-bite-choice')?.querySelector('strong')?.textContent||'this'} to your pretend cart for free`)})};
  const discountFor=(code,amount)=>{if(code==='DEMO10')return amount*.1;const rule=spinPromoRules[code];return rule&&amount>=rule.min?rule.percent?amount*rule.percent/100:rule.amount:0};
  const saveAndRender=()=>{normalizeLuxuryBites();persist();render();window.dispatchEvent(new CustomEvent('forbidden-bite:cart-updated',{detail:{items:cart.map(item=>({...item}))}}))};
  const render=()=>{
    const quantity=cart.reduce((sum,item)=>sum+item.quantity,0);
    cartCount.textContent=String(quantity);cartButton.classList.toggle('has-items',quantity>0);cartButton.setAttribute('aria-label',`Open your demo cart, ${quantity} ${quantity===1?'item':'items'}`);document.querySelectorAll('[data-cart-shortcut-count]').forEach(count=>count.textContent=String(quantity));
    cartItems.replaceChildren();
    if(!cart.length){const empty=document.createElement('div');empty.className='cart-empty';const art=document.createElement('span');art.className='cart-empty-art';art.setAttribute('aria-hidden','true');art.innerHTML='<svg viewBox="0 0 72 64"><path class="cart-empty-steam" d="M26 14c-5-5 4-7 0-12M38 14c-5-5 4-7 0-12M50 14c-5-5 4-7 0-12"/><path d="M11 25h50l-6 22a9 9 0 0 1-9 7H26a9 9 0 0 1-9-7z"/><path d="M8 24h56M24 57h24"/><circle cx="29" cy="35" r="2"/><circle cx="42" cy="39" r="2"/><path d="M32 30c5 2 8 2 12-1"/></svg>';const title=document.createElement('strong');title.textContent='Ready for your first bite?';const copy=document.createElement('span');copy.textContent='Add a favorite dish and it will appear here.';empty.append(art,title,copy);const browse=document.createElement('button');browse.type='button';browse.className='cart-browse-menu';browse.textContent='Explore the menu';browse.addEventListener('click',()=>{dialog.close();const target=document.getElementById('menu-title')||document.querySelector('.nutrition-details')||document.querySelector('.gallery-disclosure');if(target){if(target.matches('details'))target.open=true;target.scrollIntoView({behavior:'smooth',block:'start'})}});cartItems.append(empty,browse)}
    for(const item of cart){
      const line=document.createElement('article');line.className='cart-line';
      const name=document.createElement('span');name.className='cart-line-name';name.textContent=item.name;
      const price=document.createElement('span');price.className='cart-line-price';price.textContent=money(item.price*item.quantity);
      const desc=document.createElement('span');desc.className='cart-line-description';desc.textContent=`${money(item.price)} each`;
      const actions=document.createElement('div');actions.className='cart-line-actions';
      const qty=document.createElement('div');qty.className='cart-qty';
      const minus=document.createElement('button');minus.type='button';minus.textContent='−';minus.setAttribute('aria-label',`Remove one ${item.name}`);minus.addEventListener('click',()=>changeQty(item,-1));
      const count=document.createElement('span');count.textContent=String(item.quantity);
      const plus=document.createElement('button');plus.type='button';plus.textContent='+';plus.setAttribute('aria-label',`Add one ${item.name}`);plus.addEventListener('click',()=>changeQty(item,1));
      qty.append(minus,count,plus);
      const remove=document.createElement('button');remove.type='button';remove.className='cart-remove';remove.textContent='Remove';remove.addEventListener('click',()=>{cart=cart.filter(entry=>entry!==item);saveAndRender()});
      actions.append(qty,remove);line.append(name,price,desc);if(item.notes){const notes=document.createElement('span');notes.className='cart-line-notes';notes.textContent=item.notes;line.append(notes)}line.append(actions);cartItems.append(line);
    }
    cartTotal.textContent=money(subtotal());
    const offerProgress=dialog.querySelector('.cart-offer-progress'),offerCopy=offerProgress?.querySelector('.cart-offer-progress-copy'),offerTrack=offerProgress?.querySelector('.cart-offer-track'),offerFill=offerTrack?.querySelector('span'),paid=paidSubtotal();if(offerProgress&&offerTrack&&offerFill){const value=Math.min(25,paid);offerTrack.setAttribute('aria-valuenow',String(value));offerFill.style.width=`${value/25*100}%`;offerLink.hidden=paid<25||claimedLuxuryBite();offerCopy.textContent=paid>=25?'Ready · choose one free bite':`${money(Math.max(0,25-paid))} more to unlock one free bite`;offerProgress.classList.toggle('is-qualified',paid>=25)}
    dialog.querySelector('.checkout-start').disabled=cart.length===0;
    updateLuxuryBiteOffer();
    updateReview();
  };
  const changeQty=(item,delta)=>{if(!cart.includes(item))return;item.quantity+=delta;if(item.quantity<1)cart=cart.filter(entry=>entry!==item);saveAndRender()};
  const setView=view=>{cartView.hidden=view!=='cart';checkoutView.hidden=view!=='checkout';successView.hidden=view!=='success';dialog.querySelector('#cart-title').textContent=view==='checkout'?'Order summary':view==='success'?'Thank you':'Your order';dialog.classList.toggle('order-complete',view==='success')};
  const selected=name=>checkoutForm.querySelector(`input[name="${name}"]:checked`)?.value;
  const updateDelivery=()=>{const delivery=selected('fulfillment')==='Delivery';const address=dialog.querySelector('.delivery-address');address.hidden=!delivery;for(const input of address.querySelectorAll('input'))input.required=delivery;dialog.querySelector('.pickup-time-label').hidden=delivery;dialog.querySelector('[name="pickupTime"]').required=!delivery;dialog.querySelector('.delivery-fee-row').hidden=!delivery;updateReview()};
  const updateReview=()=>{
    if(!checkoutForm)return;
    const reviewItems=dialog.querySelector('.review-items');reviewItems.replaceChildren();
    for(const item of cart){const row=document.createElement('p');const label=document.createElement('span');label.textContent=`${item.quantity} × ${item.name}`;const price=document.createElement('strong');price.textContent=money(item.quantity*item.price);row.append(label,price);reviewItems.append(row);if(item.notes){const notes=document.createElement('small');notes.className='review-item-notes';notes.textContent=item.notes;reviewItems.append(notes)}}
    const delivery=selected('fulfillment')==='Delivery';const subtotalAmount=subtotal();const discount=discountFor(promoApplied,subtotalAmount);
    dialog.querySelector('.review-subtotal').textContent=money(subtotalAmount);
    dialog.querySelector('.discount-row').hidden=!promoApplied;dialog.querySelector('.discount-amount').textContent=`−${money(discount)}`;
    dialog.querySelector('.review-total').textContent=money(Math.max(0,subtotalAmount+(delivery?4.99:0)-discount));
  };
  const tapTimers=new WeakMap(),activeTapEffects=new WeakMap(),activeTapLayers=new WeakMap(),orderTimers=new WeakMap();
  const tapSymbols={
    'fx-serve':['✦','✧','•'],'fx-cart':['◉','●','◉'],'fx-reservation':['✦','✧'],'fx-prize':['✦','✧','✷'],
    'fx-route':['•','◆'],'fx-photo':['✦','✧'],'fx-page':['◇','✦'],'fx-note':['★','✧'],
    'fx-audio':['♪','♫'],'fx-reveal':['✧','＋'],'fx-builder':['◆','✦'],'fx-press':['✦','•']
  };
  const tapEffectFor=control=>{
    if(control.matches('.cart-open,.cart-nav-shortcut,[data-cart-shortcut]'))return 'fx-cart';
    if(control.matches('#reservation-form .reservation-action'))return 'fx-reservation';
    if(control.matches('#spin-button,#spin-claim-button,.spin-button'))return 'fx-prize';
    if(control.matches('.flavor-stop'))return 'fx-route';
    if(control.matches('.dish-tile,.dialog-add'))return 'fx-photo';
    if(control.matches('.recipe-book-cover,.recipe-book-page-button,.recipe-book-next,.recipe-book-previous'))return 'fx-page';
    if(control.matches('.review-form button,.review-tools button'))return 'fx-note';
    if(control.matches('.sound-button'))return 'fx-audio';
    if(control.matches('summary'))return 'fx-reveal';
    if(control.matches('.add-to-cart,[data-order-item]'))return 'fx-serve';
    if(control.matches('.fun-button,[data-builder-add],#feast-add,#planner-build,#planner-add'))return 'fx-builder';
    return 'fx-press';
  };
  document.addEventListener('click',event=>{
    const control=event.target.closest('button,a,summary,[role="button"]');if(!control||control.disabled||control.getAttribute('aria-disabled')==='true')return;
    const previous=activeTapEffects.get(control);if(previous)control.classList.remove(previous);
    activeTapLayers.get(control)?.remove();
    const effect=tapEffectFor(control),layer=document.createElement('span'),symbols=tapSymbols[effect]||tapSymbols['fx-press'];
    layer.className=`restaurant-fx-layer ${effect}-layer`;layer.setAttribute('aria-hidden','true');
    const count=effect==='fx-prize'?14:effect==='fx-serve'||effect==='fx-cart'||effect==='fx-builder'?10:7;
    for(let index=0;index<count;index++){const particle=document.createElement('span'),angle=(Math.PI*2*index/count)-Math.PI/2,distance=effect==='fx-prize'?48+index%3*12:effect==='fx-cart'?36+index%3*10:30+index%3*9;particle.className='restaurant-fx-particle';particle.textContent=symbols[index%symbols.length];particle.style.setProperty('--fx-x',`${Math.cos(angle)*distance}px`);particle.style.setProperty('--fx-y',`${Math.sin(angle)*distance}px`);particle.style.setProperty('--fx-delay',`${index%5*24}ms`);layer.append(particle)}
    control.append(layer);activeTapLayers.set(control,layer);void control.offsetWidth;control.classList.add(effect);activeTapEffects.set(control,effect);
    clearTimeout(tapTimers.get(control));tapTimers.set(control,setTimeout(()=>{control.classList.remove(effect);activeTapEffects.delete(control);activeTapLayers.delete(control);layer.remove()},1100));
  },true);
  window.addEventListener('forbidden-bite:hotpot-built',event=>addCartItem(event.detail,null));
  function addCartItem(selectedItem,button,quantity=1) {
    if(!selectedItem||typeof selectedItem.name!=='string'||!Number.isFinite(Number(selectedItem.price))||Number(selectedItem.price)<0)return;
    quantity=Math.max(1,Math.min(10,Math.floor(Number(quantity)||1)));
    if(button?.classList.contains('luxury-bite-add')||selectedItem.complimentaryType==='luxury-bite'){
      const remaining=Math.max(0,luxuryBiteMinimum-paidSubtotal()),offerStatus=document.getElementById('luxury-bite-status');
      if(remaining>0){if(offerStatus)offerStatus.textContent='Add '+money(remaining)+' more in menu items first. The free bite is never added automatically.';celebrate('Free bite unlocks at $25',money(remaining)+' more in menu items','Then choose one complimentary bite. No other item is added.');return}
      if(claimedLuxuryBite())return;
      selectedItem.price=0;selectedItem.complimentaryType='luxury-bite';quantity=1;
    }
    if(button){button.classList.remove('cart-added');void button.offsetWidth;button.classList.add('cart-added');clearTimeout(orderTimers.get(button));orderTimers.set(button,setTimeout(()=>button.classList.remove('cart-added'),900))}
    const existing=cart.find(item=>item.name===selectedItem.name&&Number(item.price)===Number(selectedItem.price)&&(item.notes||'')===(selectedItem.notes||''));
    if(existing)existing.quantity+=quantity;else cart.push({name:selectedItem.name,price:Number(selectedItem.price),quantity,...(selectedItem.notes?{notes:String(selectedItem.notes)}:{}),...(selectedItem.complimentaryType?{complimentaryType:selectedItem.complimentaryType}:{})});
    saveAndRender();
    const count=cartButton.querySelector('.cart-count'),totalQuantity=cart.reduce((sum,item)=>sum+item.quantity,0);
    count.classList.remove('cart-count-pop');void count.offsetWidth;count.classList.add('cart-count-pop');
    cartButton.classList.remove('cart-open-pop');void cartButton.offsetWidth;cartButton.classList.add('cart-open-pop');
    setTimeout(()=>{count.classList.remove('cart-count-pop');cartButton.classList.remove('cart-open-pop')},800);
    celebrate('Added to your demo cart',selectedItem.name,money(Number(selectedItem.price))+' each · '+totalQuantity+' '+(totalQuantity===1?'item':'items')+' in your cart · No order has been sent.');
    window.dispatchEvent(new CustomEvent('forbidden-bite:item-added',{detail:{name:selectedItem.name,flavorStop:button?.dataset.flavorStopOrder||''}}));
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-order-item]');if(!button)return;
    let item;try{item=JSON.parse(button.dataset.orderItem)}catch{return}
    addCartItem(item,button);
  });
  window.addEventListener('forbidden-bite:add-item',event=>addCartItem(event.detail,null,event.detail?.quantity));
  const offerLink=document.createElement('a');offerLink.className='cart-offer-link';offerLink.textContent='Choose your free bite';
  offerLink.href='/projects/restaurant-full-menu.html#menu-offer';
  dialog.querySelector('.cart-offer-progress').append(offerLink);
  offerLink.addEventListener('click',event=>{
    const offer=document.getElementById('menu-offer')||document.getElementById('menu-guest-offer');
    if(offer){event.preventDefault();dialog.close();offer.scrollIntoView({behavior:'smooth',block:'start'})}
  });
  const openCart=()=>{setView('cart');if(!dialog.open)dialog.showModal();dialog.querySelectorAll('.cart-line').forEach((line,index)=>{line.style.setProperty('--line-order',String(Math.min(index,8)));line.classList.remove('cart-line-enter');void line.offsetWidth;line.classList.add('cart-line-enter');setTimeout(()=>line.classList.remove('cart-line-enter'),650)})};
  cartButton.addEventListener('click',openCart);document.querySelectorAll('[data-cart-shortcut]').forEach(button=>button.addEventListener('click',openCart));
  dialog.querySelector('.cart-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
  const applyPromoCode=()=>{const code=checkoutForm.elements.promo.value.trim().toUpperCase();const status=dialog.querySelector('.promo-status'),rule=spinPromoRules[code];if(code==='DEMO10'){promoApplied=code;status.textContent='DEMO10 applied: 10% off your demo subtotal.'}else if(rule&&subtotal()>=(rule.min||0)){promoApplied=code;status.textContent=rule.percent?`${code} applied: ${rule.percent}% off your demo subtotal.`:`${code} applied: ${money(rule.amount)} off your demo subtotal.`}else if(rule){promoApplied='';status.textContent=`${code} needs a ${money(rule.min)} pretend subtotal.`}else{promoApplied='';status.textContent=code?'That demo code was not recognized. Try DEMO10 or a wheel prize code.':'Enter DEMO10 or a wheel prize code.'}status.classList.toggle('is-error',!promoApplied);updateReview()};
  window.addEventListener('forbidden-bite:spinner-prize-claimed',event=>{const reward=event.detail;if(!reward)return;if(reward.kind==='item'&&typeof reward.name==='string'){const name=`Daily Wheel Prize: ${reward.name}`,existing=cart.find(item=>item.name===name);if(existing)existing.quantity++;else cart.push({name,price:0,quantity:1});saveAndRender();cartButton.click();const quantity=cart.reduce((sum,item)=>sum+item.quantity,0);celebrate('Prize added to your demo cart',reward.name,`${quantity} ${quantity===1?'item':'items'} in your cart · Your prize is free in this demo.`);return}if(reward.kind==='coupon'&&spinPromoRules[reward.code]){try{const current=JSON.parse(localStorage.getItem(spinCouponKey)||'[]'),coupons=Array.isArray(current)?current:current?.code?[current]:[];if(!coupons.some(item=>item.code===reward.code&&item.day===reward.day))coupons.push({code:reward.code,day:reward.day});localStorage.setItem(spinCouponKey,JSON.stringify(coupons))}catch{};dialog.querySelector('.cart-demo-note').innerHTML='<strong>Daily wheel prize saved:</strong> Close the cart, add a menu dish, then return to Checkout Preview to apply it.';cartButton.click()}});
  dialog.querySelector('.checkout-start').addEventListener('click',()=>{promoApplied='';let code='';try{code=localStorage.getItem('forbidden-bite-flavor-reward-v1')||'';const saved=JSON.parse(localStorage.getItem(spinCouponKey)||'[]'),coupons=Array.isArray(saved)?saved:saved?.code?[saved]:[],eligible=coupons.filter(item=>spinPromoRules[item.code]).sort((a,b)=>discountFor(b.code,subtotal())-discountFor(a.code,subtotal()));if(eligible.length)code=eligible[0].code}catch{};dialog.querySelector('[name="promo"]').value=code;dialog.querySelector('.promo-status').textContent='';setView('checkout');updateDelivery();if(code)applyPromoCode();else updateReview()});
  dialog.querySelector('.checkout-back').addEventListener('click',()=>setView('cart'));
  dialog.querySelector('.success-done').addEventListener('click',()=>dialog.close());
  checkoutForm.addEventListener('change',event=>{if(event.target.name==='fulfillment')updateDelivery();else updateReview()});
  dialog.querySelector('.promo-apply').addEventListener('click',applyPromoCode);
  let pendingSubmission=null;
  const submissionUuid=()=>{if(globalThis.crypto?.randomUUID)return crypto.randomUUID();const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
  checkoutForm.addEventListener('submit',async event=>{
    event.preventDefault();if(!cart.length)return;
    const submit=checkoutForm.querySelector('.checkout-submit'),status=checkoutForm.querySelector('.submission-status');
    if(submit.disabled)return;
    const formData=new FormData(checkoutForm),fulfillment=formData.get('fulfillment')||'Pickup';
    const items=cart.map(item=>({name:String(item.name).slice(0,220),price:Number(item.price),quantity:Number(item.quantity),...(item.notes?{notes:String(item.notes).slice(0,700)}:{})}));
    if(items.length>40||items.some(item=>item.quantity>20)){status.textContent='Please adjust the cart to at most 40 different dishes and 20 of each.';return}
    const fingerprint=JSON.stringify({items,fulfillment});
    if(!pendingSubmission||pendingSubmission.fingerprint!==fingerprint)pendingSubmission={id:submissionUuid(),fingerprint};
    submit.disabled=true;status.textContent='Sending your summary to the owner…';
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
    try{
      const response=await fetch('https://forbidden-bite-orders.localmonkey1.chatgpt.site/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:pendingSubmission.id,items,fulfillment}),signal:controller.signal});
      const result=await response.json();if(!response.ok)throw Error(result.error||'Could not send the summary.');
      const total=Math.max(0,subtotal()-discountFor(promoApplied,subtotal()));
      const reference=pendingSubmission.id.slice(0,8).toUpperCase();
      window.dispatchEvent(new CustomEvent('forbidden-bite:demo-order-completed',{detail:{id:reference,submissionId:pendingSubmission.id,total,items:cart.map(item=>({...item})),promo:promoApplied||''}}));
      dialog.querySelector('.success-message').textContent='Reference '+reference+'. Your '+fulfillment.toLowerCase()+' preference and dish summary were sent.';
      cart=[];pendingSubmission=null;const completedPromo=promoApplied;promoApplied='';
      try{const saved=JSON.parse(localStorage.getItem(spinCouponKey)||'[]'),coupons=Array.isArray(saved)?saved:saved?.code?[saved]:[];localStorage.setItem(spinCouponKey,JSON.stringify(coupons.filter(item=>item.code!==completedPromo)))}catch{};
      saveAndRender();setView('success');dialog.querySelector('.success-done').focus({preventScroll:true});celebrate('Summary sent',reference,'No payment was taken.');
      status.textContent='';
    }catch{
      status.textContent='Could not confirm delivery. Your cart is saved. Retry to send the same summary without creating a duplicate.';
    }finally{clearTimeout(timer);submit.disabled=false}
  });
  dialog.addEventListener('close',()=>{if(successView.hidden===false){checkoutForm.reset();promoApplied=''}setView('cart')});
  window.addEventListener('storage',event=>{if(event.key===storageKey){cart=readCart();render()}});
  window.addEventListener('forbidden-bite:luxury-bites-ready',updateLuxuryBiteOffer);
  window.addEventListener('forbidden-bite:offer-ready',updateLuxuryBiteOffer);
  normalizeLuxuryBites();persist();render();updateDelivery();
})();

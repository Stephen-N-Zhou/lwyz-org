(() => {
  'use strict';
  if (!window.ForbiddenBiteCatalog) return;
  let catalog, dialog, current, quantity=1;
  const money = n => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n);
  const el = (tag,cls,text) => {const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node};
  const ready=window.ForbiddenBiteCatalog.load().then(data=>{catalog=data;return data}).catch(()=>null);
  function ensure() {
    if(dialog)return dialog;
    dialog=el('dialog','menu-customizer');dialog.setAttribute('aria-labelledby','custom-title');
    dialog.innerHTML='<header class="custom-head"><div><p>Dish choices · Demo cart</p><h2 id="custom-title"></h2></div><button type="button" class="custom-close">Close</button></header><div class="custom-body"></div><footer class="custom-foot"><strong class="custom-total" aria-live="polite"></strong><button type="button" class="custom-submit">Add to cart</button></footer>';
    document.body.append(dialog);
    dialog.querySelector('.custom-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
    dialog.addEventListener('change',update);
    dialog.querySelector('.custom-submit').addEventListener('click',submit);
    return dialog;
  }
  function selection() {
    const chosen=[];
    dialog.querySelectorAll('input:checked').forEach(input=>{if(input.dataset.label)chosen.push({label:input.dataset.label,fee:Number(input.dataset.fee||0)})});
    return chosen;
  }
  function update() {
    const chosen=selection();
    dialog.querySelector('.custom-total').textContent=money(window.ForbiddenBiteOptions.total(current.price,chosen,quantity));
    dialog.querySelector('.custom-quantity-value').textContent=String(quantity);
    dialog.querySelector('.custom-minus').disabled=quantity<=1;
    dialog.querySelector('.custom-plus').disabled=quantity>=10;
  }
  function open(dish) {
    ensure();current=dish;quantity=1;
    dialog.querySelector('#custom-title').textContent=dish.name;
    const body=dialog.querySelector('.custom-body');body.replaceChildren(el('p','',dish.description));
    window.ForbiddenBiteOptions.groups(dish).forEach((group,index)=>{
      const field=el('fieldset');field.append(el('legend','',group.label));
      const options=group.optional?[{label:'As listed',fee:0},...group.options]:group.options;
      options.forEach((option,i)=>{
        const label=el('label','custom-choice'),input=el('input');input.type=group.extra?'checkbox':'radio';input.name='custom-group-'+index;input.checked=!group.extra&&i===0;
        input.dataset.label=group.optional&&i===0?'':(option.clean||option.label);input.dataset.fee=String(option.fee);
        label.append(input,document.createTextNode(option.label));field.append(label);
      });body.append(field);
    });
    const q=el('div','custom-quantity'),minus=el('button','custom-step custom-minus','−'),plus=el('button','custom-step custom-plus','+'),value=el('strong','custom-quantity-value','1');
    minus.type=plus.type='button';minus.setAttribute('aria-label','Decrease quantity');plus.setAttribute('aria-label','Increase quantity');
    minus.addEventListener('click',()=>{quantity=Math.max(1,quantity-1);update()});plus.addEventListener('click',()=>{quantity=Math.min(10,quantity+1);update()});
    q.append(el('span','','Quantity'),minus,value,plus);body.append(q);
    update();document.querySelector('#dish-detail-dialog[open]')?.close();dialog.showModal();
  }
  function submit() {
    const chosen=selection(),price=Number(current.price)+chosen.reduce((sum,item)=>sum+item.fee,0);
    const name=current.name+(chosen.length?' · '+chosen.map(item=>item.label).join(', '):'');
    dialog.close();window.dispatchEvent(new CustomEvent('forbidden-bite:add-item',{detail:{name,price,quantity}}));
  }
  const bypass=new WeakSet();
  function handle(button,data,item) {
    const dish=data?.dishes.find(entry=>entry.name===item.name);
    if(!dish||!window.ForbiddenBiteOptions.groups(dish).length)return false;
    open(dish);return true;
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-order-item]');
    if(!button||bypass.has(button)||button.classList.contains('luxury-bite-add'))return;
    let item;try{item=JSON.parse(button.dataset.orderItem)}catch{return}
    if(catalog){
      const dish=catalog.dishes.find(entry=>entry.name===item.name);
      if(!dish||!window.ForbiddenBiteOptions.groups(dish).length)return;
      event.preventDefault();event.stopImmediatePropagation();handle(button,catalog,item);return;
    }
    // Wait for the menu data before adding a dish, so choices cannot be skipped on a slow connection.
    event.preventDefault();event.stopImmediatePropagation();
    window.ForbiddenBiteCatalog.load().then(data=>{
      catalog=data;
      if(!button.isConnected)return;
      if(!handle(button,data,item)){bypass.add(button);button.click();bypass.delete(button)}
    }).catch(()=>{
      if(button.isConnected){bypass.add(button);button.click();bypass.delete(button)}
    });
  },true);
})();

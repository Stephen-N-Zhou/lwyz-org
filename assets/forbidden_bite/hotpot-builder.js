(()=>{
  const host=document.getElementById('hotpot-question');
  if(!host)return;
  const photoRoot='/assets/forbidden_bite/hotpot-';
  const questions=[
    {key:'broth',title:'Choose your broth',note:'Start with the flavor that will carry the whole pot.',options:[['Ginger-scallion broth',0],['Tomato and ginger broth',2],['Deep mushroom broth',3],['Mala chili broth',4]]},
    {key:'heat',title:'How much heat should we bring?',note:'You can keep the broth gentle or turn up the warmth.',options:[['No chili · gentle and aromatic',0],['Mild · a soft warmth',0],['Medium · a lively tingle',0],['Hot · bold mala heat',1]]},
    {key:'protein',title:'Pick your main protein',note:'Choose the star of the pot.',options:[['Crab',14],['Pork belly',9],['Beef',10],['Shrimp',12],['Tofu',4],['Chicken',8],['Lobster',18]]},
    {key:'second',title:'Add a second protein or keep it simple',note:'Choose one more protein for the table, or leave this pot simple.',options:[['No second protein',0],['Crab',14],['Pork belly',9],['Beef',10],['Shrimp',12],['Tofu',4],['Lobster',18]]},
    {key:'vegetables',title:'Choose the vegetables',note:'A generous mix keeps the broth bright and balanced.',options:[['Napa cabbage and bok choy',5],['Seasonal greens and lotus root',7],['Garden mix: cabbage, greens, corn and radish',9]]},
    {key:'addins',title:'Choose a texture extra',note:'Pick a fun bite to add to the simmering pot.',options:[['Tofu pockets',4],['Shiitake and enoki mushrooms',5],['Fish balls',7],['Lotus root and tofu pockets',8],['Pork & chive dumplings',7],['No extra add-in',0]]},
    {key:'starch',title:'What should soak up the broth?',note:'Add noodles, rice cakes, or skip the starch.',options:[['Glass noodles',4],['Udon noodles',5],['Rice cakes',5],['Thin wheat noodles',4],['Udon and rice cakes',8],['No starch',0]]},
    {key:'aromatic',title:'Choose the finishing aroma',note:'A final touch makes the pot feel like yours.',options:[['Scallion and cilantro',0],['Toasted sesame and garlic',1],['Citrus peel and ginger',1],['Chili crisp and scallion',2]]},
    {key:'sauce',title:'Choose a dipping sauce',note:'Each pot comes with this sauce on the side.',options:[['Black vinegar and ginger',0],['Sesame-soy sauce',0],['Scallion chili oil',0],['Peanut-sesame sauce',0],['Garlic sesame sauce',0]]},
    {key:'guests',title:'Choose your serving size',note:'Pick the number of people sharing. Your sample price adjusts for the group.',options:[['1 person · solo pot',-8],['2 people · standard pot',0],['3–4 people · sharing pot',16],['5–6 people · family pot',30]]}
  ];
  const answers=questions.map(question=>question.options[0][0]);answers[9]=questions[9].options[1][0];
  const progress=document.getElementById('hotpot-progress'),stepLabel=document.getElementById('hotpot-step-label'),back=document.getElementById('hotpot-back'),next=document.getElementById('hotpot-next'),result=document.getElementById('hotpot-result'),resultTitle=document.getElementById('hotpot-result-title'),resultCopy=document.getElementById('hotpot-result-copy'),priceLabel=document.getElementById('hotpot-price'),livePrice=document.getElementById('hotpot-live-price'),selectionLive=document.getElementById('hotpot-selection-live'),add=document.getElementById('hotpot-add');
  let step=0;
  const money=value=>`$${value.toFixed(2)}`;
  const imageFor=(key,name)=>{
    const lower=name.toLowerCase();
    if(key==='broth')return lower.includes('tomato')?'broth-tomato':lower.includes('mushroom')?'broth-mushroom':lower.includes('mala')?'broth-mala':'broth-ginger';
    if(key==='heat')return lower.includes('hot')?'broth-mala':lower.includes('medium')?'broth-tomato':lower.includes('mild')?'broth-mushroom':'broth-ginger';
    if(key==='protein'||key==='second')return lower.includes('lobster')?'recipe-seafood-boil-01.webp':lower.includes('crab')?'protein-crab':lower.includes('pork')?'protein-pork-belly':lower.includes('beef')?'protein-beef':lower.includes('shrimp')?'protein-shrimp':lower.includes('tofu')?'protein-tofu':lower.includes('chicken')?'protein-chicken':'broth-ginger';
    if(key==='vegetables')return lower.includes('napa')?'vegetables-napa-bokchoy':'vegetables-lotus-greens';
    if(key==='addins')return lower.includes('dumpling')?'food-photo-05.jpg':lower.includes('mushroom')?'addin-mushrooms':lower.includes('lotus')?'vegetables-lotus-greens':lower.includes('no extra')?'broth-ginger':'addin-fishballs-tofupockets';
    if(key==='starch')return lower.includes('rice cake')?'starch-rice-cakes':lower.includes('no starch')?'broth-ginger':'starch-noodles';
    if(key==='aromatic')return lower.includes('sesame')?'sauce-sesame-soy':lower.includes('citrus')?'broth-ginger':lower.includes('chili')?'broth-mala':'vegetables-napa-bokchoy';
    if(key==='sauce')return lower.includes('black vinegar')?'sauce-black-vinegar':lower.includes('scallion')?'sauce-scallion-chili':lower.includes('peanut')?'sauce-peanut-sesame':'sauce-sesame-soy';
    if(key==='guests')return lower.startsWith('5')?'broth-mala':lower.startsWith('3')?'broth-tomato':'broth-ginger';
    return 'broth-ginger';
  };
  const tagsFor=(key,name)=>{
    const value=name.toLowerCase();
    if(key==='broth')return ['Ask about stock'];
    if(key==='heat')return [value.startsWith('no chili')?'Chili-free':value.split(' · ')[0]+' spice'];
    if(key==='protein'||key==='second')return value.includes('crab')||value.includes('shrimp')||value.includes('lobster')?['Shellfish']:value.includes('tofu')?['Soy','Vegetarian']:['Meat'];
    if(key==='vegetables')return ['Vegan style'];
    if(key==='addins')return value.includes('dumpling')?['Wheat','Soy']:value.includes('fish ball')?['Fish']:value.includes('tofu')?['Soy']:value.includes('no extra')?['No add-in']:['Vegetarian style'];
    if(key==='starch')return value.includes('udon')||value.includes('wheat')?['Wheat']:value.includes('rice cake')?['Rice-based']:value.includes('no starch')?['No starch']:['Ask about gluten'];
    if(key==='aromatic')return value.includes('sesame')?['Sesame']:value.includes('chili crisp')?['Ask about allergens']:['Vegetarian style'];
    if(key==='sauce')return value.includes('peanut')?['Peanut','Sesame']:value.includes('sesame')||value.includes('soy')?['Soy','Sesame']:value.includes('black vinegar')?['Ask about gluten']:['Ask about allergens'];
    if(key==='guests')return [name.split(' · ')[0]];
    return [];
  };  const estimate=()=>32+questions.reduce((sum,question,index)=>sum+(question.options.find(([name])=>name===answers[index])?.[1]||0),0);
  const updatePrice=()=>{
    livePrice.textContent=money(estimate());
    livePrice.classList.remove('hotpot-price-bump');
    requestAnimationFrame(()=>livePrice.classList.add('hotpot-price-bump'));
  };
  const draw=(moveFocus=false)=>{
    const question=questions[step];
    stepLabel.textContent=`Question ${step+1} of ${questions.length}`;
    progress.setAttribute('aria-valuenow',String(step+1));
    progress.querySelector('span').style.width=`${(step+1)*10}%`;
    host.replaceChildren();
    const heading=document.createElement('h4');heading.className='hotpot-question-title';heading.id='hotpot-choice-title';heading.tabIndex=-1;heading.textContent=question.title;
    const note=document.createElement('p');note.className='hotpot-question-note';note.textContent=question.note;
    const grid=document.createElement('div');grid.className='hotpot-choice-grid';grid.setAttribute('role','group');grid.setAttribute('aria-labelledby','hotpot-choice-title');
    question.options.forEach(([name,extra])=>{
      const choice=document.createElement('button');choice.type='button';choice.className='hotpot-choice'+(answers[step]===name?' is-selected':'');choice.setAttribute('aria-pressed',String(answers[step]===name));
      const image=document.createElement('img'),picture=imageFor(question.key,name);image.src=picture.endsWith('.webp')||picture.endsWith('.jpg')?`/assets/forbidden_bite/${picture}`:`${photoRoot}${picture}.webp`;image.alt=`${name} for a hot pot`;image.loading='lazy';image.decoding='async';
      const copy=document.createElement('span');copy.className='hotpot-choice-copy';const title=document.createElement('strong');title.textContent=name;const price=document.createElement('small');price.textContent=extra<0?`−$${Math.abs(extra)} solo serving adjustment`:extra?`+$${extra} sample add-on`:'Included';copy.append(title,price);const tags=document.createElement('span');tags.className='hotpot-choice-tags';tagsFor(question.key,name).forEach(label=>{const badge=document.createElement('span');badge.textContent=label;tags.append(badge)});copy.append(tags);
      const check=document.createElement('span');check.className='hotpot-choice-check';check.setAttribute('aria-hidden','true');check.textContent='✓';choice.append(image,copy,check);
      choice.addEventListener('click',()=>{
        answers[step]=name;
        grid.querySelectorAll('.hotpot-choice').forEach(button=>{const selected=button===choice;button.classList.toggle('is-selected',selected);button.setAttribute('aria-pressed',String(selected));});
        choice.classList.remove('hotpot-choice-pop');requestAnimationFrame(()=>choice.classList.add('hotpot-choice-pop'));
        selectionLive.textContent=`Added ${name} to your pot. ${tagsFor(question.key,name).join(', ')}.`;result.hidden=true;updatePrice();
        window.dispatchEvent(new CustomEvent('forbidden-bite:hotpot-choice',{detail:{key:question.key,name,price:extra}}));
      });
      grid.append(choice);
    });
    host.append(heading,note,grid);
    back.disabled=step===0;next.textContent=step===questions.length-1?'Build my hot pot':'Next question';
    if(moveFocus)host.querySelector('.hotpot-question-title')?.focus({preventScroll:true});
  };
  const build=()=>{
    const total=estimate();
    const guestCount=answers[9].split(' · ')[0];
    resultTitle.textContent=`Your ${answers[0]} hot pot`;
    resultCopy.textContent=`Sized for ${guestCount}: ${answers[2]}${answers[3]==='No second protein'?'':` and ${answers[3]}`}, ${answers[4]}, ${answers[5]}, ${answers[6]}, ${answers[7]}, ${answers[1].split(' · ')[0].toLowerCase()} heat, with ${answers[8]}.`;
    priceLabel.textContent=money(total);
    add.dataset.orderItem=JSON.stringify({name:`Custom Hot Pot for ${guestCount} · ${answers[2]}${answers[3]==='No second protein'?'':` + ${answers[3]}`}`,price:total,description:resultCopy.textContent});
    result.hidden=false;result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  };
  back.addEventListener('click',()=>{if(step>0){step--;draw(true)}});
  next.addEventListener('click',()=>{if(step<questions.length-1){step++;draw(true)}else build()});
  add.addEventListener('click',()=>{if(!add.dataset.orderItem)return;window.dispatchEvent(new CustomEvent('forbidden-bite:hotpot-built',{detail:JSON.parse(add.dataset.orderItem)}))});
  updatePrice();draw();
})();

(()=>{
  const host=document.getElementById('hotpot-question');
  if(!host)return;
  const photoRoot='/assets/forbidden_bite/hotpot-';
  const questions=[
    {key:'broth',title:'Choose your broth',note:'Start with the flavor that will carry the whole pot.',options:[['Ginger-scallion broth',0],['Tomato and ginger broth',2],['Deep mushroom broth',3],['Mala chili broth',4],['Herbal chicken broth',3],['Clear seafood broth',4],['Miso sesame broth',4],['Peppercorn pork bone broth',4]]},
    {key:'heat',title:'How much heat should we bring?',note:'Choose a comfortable spice level for your table.',options:[['No chili · gentle and aromatic',0],['Mild · a soft warmth',0],['Gentle warming',0],['Medium · a lively tingle',0],['Medium-hot',0],['Hot · bold mala heat',1],['Extra hot · fiery mala',2],['Split pot · mild and hot',3]]},
    {key:'protein',title:'Pick your main protein',note:'Choose the star of the pot.',options:[['Beef',10],['Shrimp',12],['Tofu',4],['Chicken',8],['Lobster',18],['Sliced white fish',13],['Duck',14],['Mushroom medley',7]]},
    {key:'second',title:'Add a second protein or keep it simple',note:'Choose one more protein for the table, or leave this pot simple.',options:[['No second protein',0],['Beef',10],['Shrimp',12],['Tofu',4],['Lobster',18],['Chicken',8],['Duck',14],['Mushroom medley',7]]},
    {key:'vegetables',title:'Choose the vegetables',note:'A generous mix keeps the broth bright and balanced.',options:[['Napa cabbage and bok choy',5],['Seasonal greens and lotus root',7],['Garden mix: cabbage, greens, corn and radish',9],['Mushrooms and bamboo shoots',8],['Corn, daikon and carrots',7],['Spinach and watercress',7],['Taro, pumpkin and napa',9],['Broccoli and cauliflower',7]]},
    {key:'addins',title:'Choose a texture extra',note:'Pick a fun bite to add to the simmering pot.',options:[['Tofu pockets',4],['Shiitake and enoki mushrooms',5],['Fish balls',7],['Lotus root and tofu pockets',8],['Pork & chive dumplings',7],['No extra add-in',0],['Shrimp fish cake',8],['Chicken wontons',7]]},
    {key:'starch',title:'What should soak up the broth?',note:'Choose noodles, rice cakes, or skip the starch.',options:[['Glass noodles',4],['Udon noodles',5],['Rice cakes',5],['Thin wheat noodles',4],['Udon and rice cakes',8],['No starch',0],['Sweet potato vermicelli',5],['Hand-pulled noodles',6]]},
    {key:'aromatic',title:'Choose the finishing aroma',note:'A final touch makes the pot feel like yours.',options:[['Scallion and cilantro',0],['Toasted sesame and garlic',1],['Citrus peel and ginger',1],['Chili crisp and scallion',2],['Fresh mint and cilantro',1],['Crispy garlic and shallot',2],['Pickled mustard greens',2],['Toasted Sichuan pepper',2]]},
    {key:'sauce',title:'Choose a dipping sauce',note:'Each pot comes with this sauce on the side.',options:[['Black vinegar and ginger',0],['Sesame-soy sauce',0],['Scallion chili oil',0],['Peanut-sesame sauce',0],['Garlic sesame sauce',0],['Ginger ponzu',0],['Black bean and garlic',0],['Mild plum and rice vinegar',0]]},
    {key:'guests',title:'Choose your serving size',note:'Pick your table size. The sample estimate adjusts for the group.',options:[['1 person · solo pot',-8],['2 people · standard pot',0],['3–4 people · sharing pot',16],['5–6 people · family pot',30],['7–8 people · party pot',44],['9–10 people · banquet pot',58],['11–12 people · celebration pot',72],['13–16 people · grand table pot',96]]},
    {key:'finish',title:'Choose a final flourish',note:'Give your broth one last signature touch. Prices are sample add-ons.',options:[['Crispy garlic and scallions',2],['Fresh herbs and citrus',2],['Chili oil and toasted sesame',3],['Golden fried shallots',2],['Sweet corn and butter',3],['Pickled greens and ginger',2],['Extra house dipping sauce',2],['No extra flourish',0]]},
    {key:'mood',title:'Set the table mood',note:'Choose a service style for your fictional shared meal.',options:[['Cozy weeknight comfort',0],['Bright and refreshing',0],['A little celebratory',4],['Slow, spicy feast',3],['Gentle family-style meal',0],['Seafood-forward gathering',8],['Plant-rich and earthy',0],['Big sharing-table energy',6]]}
  ];
  const answers=questions.map(question=>question.options[0][0]);answers[9]=questions[9].options[1][0];
  const progress=document.getElementById('hotpot-progress'),stepLabel=document.getElementById('hotpot-step-label'),back=document.getElementById('hotpot-back'),next=document.getElementById('hotpot-next'),result=document.getElementById('hotpot-result'),resultTitle=document.getElementById('hotpot-result-title'),resultCopy=document.getElementById('hotpot-result-copy'),priceLabel=document.getElementById('hotpot-price'),livePrice=document.getElementById('hotpot-live-price'),selectionLive=document.getElementById('hotpot-selection-live'),add=document.getElementById('hotpot-add');
  let step=0;
  const money=value=>`$${value.toFixed(2)}`;
  const imageFor=(key,name)=>{
    const lower=name.toLowerCase();
    if(key==='broth')return lower.includes('tomato')?'broth-tomato':lower.includes('mushroom')?'broth-mushroom':lower.includes('mala')?'broth-mala':lower.includes('seafood')?'recipe-seafood-boil-01.webp':lower.includes('miso')?'sauce-sesame-soy':lower.includes('peppercorn')?'broth-mala':lower.includes('herbal')?'recipe-spicy-wonton-soup-01.webp':'broth-ginger';
    if(key==='heat')return lower.includes('split')||lower.includes('extra')||lower.includes('hot')||lower.includes('pepper')?'broth-mala':lower.includes('medium')?'broth-tomato':lower.includes('warming')?'broth-mushroom':'broth-ginger';
    if(key==='protein'||key==='second')return lower.includes('lobster')||lower.includes('shrimp')?'recipe-seafood-boil-01.webp':lower.includes('beef')?'protein-beef':lower.includes('tofu')||lower.includes('mushroom')?'addin-mushrooms':lower.includes('chicken')?'protein-chicken':lower.includes('duck')?'recipe-peking-duck-01.webp':lower.includes('fish')?'recipe-ginger-steamed-fish-01.webp':'broth-ginger';
    if(key==='vegetables')return lower.includes('napa')||lower.includes('garden')?'vegetables-napa-bokchoy':lower.includes('mushroom')?'addin-mushrooms':lower.includes('corn')?'recipe-seafood-boil-01.webp':lower.includes('spinach')?'recipe-charred-seasonal-greens-01.webp':lower.includes('taro')?'vegetables-lotus-greens':'recipe-charred-seasonal-greens-01.webp';
    if(key==='addins')return lower.includes('dumpling')?'recipe-dumplings-01.webp':lower.includes('mushroom')?'addin-mushrooms':lower.includes('lotus')?'vegetables-lotus-greens':lower.includes('no extra')?'broth-ginger':lower.includes('wonton')?'recipe-spicy-wonton-soup-01.webp':lower.includes('fish cake')?'recipe-ginger-steamed-fish-01.webp':'addin-fishballs-tofupockets';
    if(key==='starch')return lower.includes('rice cake')?'starch-rice-cakes':lower.includes('no starch')?'broth-ginger':lower.includes('vermicelli')?'starch-rice-cakes':lower.includes('hand-pulled')?'recipe-dragon-fire-noodles-01.webp':'starch-noodles';
    if(key==='aromatic')return lower.includes('sesame')?'sauce-sesame-soy':lower.includes('citrus')||lower.includes('mint')?'recipe-charred-seasonal-greens-01.webp':lower.includes('chili')||lower.includes('pepper')?'broth-mala':lower.includes('mustard')?'recipe-cucumbers-01.webp':'vegetables-napa-bokchoy';
    if(key==='sauce')return lower.includes('black vinegar')?'sauce-black-vinegar':lower.includes('scallion')||lower.includes('chili')?'sauce-scallion-chili':lower.includes('peanut')?'sauce-peanut-sesame':lower.includes('ponzu')||lower.includes('plum')?'recipe-cucumbers-01.webp':lower.includes('black bean')?'sauce-sesame-soy':'sauce-sesame-soy';
    if(key==='guests')return lower.startsWith('13')||lower.startsWith('11')?'recipe-seafood-boil-01.webp':lower.startsWith('9')||lower.startsWith('7')?'recipe-peking-duck-01.webp':lower.startsWith('5')?'recipe-seafood-boil-01.webp':lower.startsWith('3')?'broth-tomato':'broth-ginger';
    if(key==='finish')return lower.includes('chili')?'broth-mala':lower.includes('sesame')?'sauce-sesame-soy':lower.includes('herb')||lower.includes('greens')?'recipe-charred-seasonal-greens-01.webp':lower.includes('sauce')?'sauce-black-vinegar':lower.includes('ginger')?'recipe-cucumbers-01.webp':'broth-ginger';
    if(key==='mood')return lower.includes('seafood')?'recipe-seafood-boil-01.webp':lower.includes('celebrat')||lower.includes('big sharing')?'recipe-peking-duck-01.webp':lower.includes('spicy')?'broth-mala':lower.includes('plant')?'recipe-charred-seasonal-greens-01.webp':lower.includes('bright')?'recipe-cucumbers-01.webp':'broth-ginger';
    return 'broth-ginger';
  };
  const tagsFor=(key,name)=>{
    const value=name.toLowerCase();
    if(key==='broth')return ['Ask about stock'];
    if(key==='heat')return [value.startsWith('no chili')?'Chili-free':value.split(' · ')[0]+' spice'];
    if(key==='protein'||key==='second')return value.includes('crab')||value.includes('shrimp')||value.includes('lobster')?['Shellfish']:value.includes('fish')?['Fish']:value.includes('tofu')?['Soy','Vegetarian']:value.includes('mushroom')?['Vegetarian']:value.includes('no second')?['No second protein']:['Meat'];
    if(key==='vegetables')return ['Vegan style'];
    if(key==='addins')return value.includes('dumpling')||value.includes('wonton')?['Wheat','Soy']:value.includes('shrimp')?['Shellfish','Fish']:value.includes('fish ball')||value.includes('fish cake')?['Fish']:value.includes('tofu')?['Soy']:value.includes('no extra')?['No add-in']:['Vegetarian style'];
    if(key==='starch')return value.includes('udon')||value.includes('wheat')?['Wheat']:value.includes('rice cake')?['Rice-based']:value.includes('no starch')?['No starch']:['Ask about gluten'];
    if(key==='aromatic')return value.includes('sesame')?['Sesame']:value.includes('chili crisp')?['Ask about allergens']:['Vegetarian style'];
    if(key==='sauce')return value.includes('peanut')?['Peanut','Sesame']:value.includes('black bean')||value.includes('ponzu')?['Soy']:value.includes('sesame')||value.includes('soy')?['Soy','Sesame']:value.includes('black vinegar')?['Ask about gluten']:['Ask about allergens'];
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
    progress.setAttribute('aria-valuemax',String(questions.length));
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
    resultCopy.textContent=`Sized for ${guestCount}: ${answers[2]}${answers[3]==='No second protein'?'':` and ${answers[3]}`}, ${answers[4]}, ${answers[5]}, ${answers[6]}, ${answers[7]}, ${answers[1].split(' · ')[0].toLowerCase()} heat, with ${answers[8]}; finished with ${answers[10]}. Table mood: ${answers[11]}.`;
    priceLabel.textContent=money(total);
    add.dataset.orderItem=JSON.stringify({name:`Custom Hot Pot for ${guestCount} · ${answers[2]}${answers[3]==='No second protein'?'':` + ${answers[3]}`}`,price:total,description:resultCopy.textContent});
    const recoHost=document.getElementById('hotpot-recommendations');if(recoHost){recoHost.replaceChildren();const heading=document.createElement('h5');heading.textContent='Thoughtful pairings for your pot';const intro=document.createElement('p');intro.textContent='A few menu favorites selected to balance the broth and round out the table.';const cards=document.createElement('div');cards.className='hotpot-recommendation-grid';const spicy=answers[1].toLowerCase().includes('hot')||answers[1].toLowerCase().includes('chili'),seafood=answers[2].match(/shrimp|lobster|fish/i)||answers[3].match(/shrimp|lobster|fish/i),mood=answers[11].toLowerCase();const picks=seafood?[['Smashed Cucumbers','Cool cucumber, rice vinegar, garlic, and sesame bring a crisp counterpoint.','recipe-cucumbers-01.webp',8],['Scallion Pancake','Flaky layers make an easy shareable side for seafood broth.','recipe-scallion-pancake-01.webp',9],['Lychee Sparkler','A bright, lightly floral finish between savory bites.','food-photo-24.jpg',6]]:spicy?[['Smashed Cucumbers','Cool, tangy crunch refreshes the palate after mala heat.','recipe-cucumbers-01.webp',8],['Jade Bao Bun','Soft, gently sweet bread balances a boldly spiced broth.','recipe-seasonal-bao-01.webp',7],['Chrysanthemum Tea','A soothing floral cup for the end of a lively meal.','food-photo-24.jpg',5]]:mood.includes('plant')?[['Smashed Cucumbers','Bright vinegar and sesame add a crisp vegetable course.','recipe-cucumbers-01.webp',8],['Charred Seasonal Greens','A warm, savory green dish adds another garden note.','recipe-charred-seasonal-greens-01.webp',10],['Scallion Pancake','A flaky table share that pairs with any broth.','recipe-scallion-pancake-01.webp',9]]:[['Pork & Chive Dumplings','Golden seared wrappers echo the cozy ginger and mushroom flavors.','recipe-pan-seared-01.webp',11],['Smashed Cucumbers','A cool, crunchy contrast to warm broth.','recipe-cucumbers-01.webp',8],['Lychee Sparkler','A fruit-bright drink to finish a longer shared meal.','food-photo-24.jpg',6]];picks.forEach(([name,description,image,price])=>{const card=document.createElement('article');card.className='hotpot-recommendation';const photo=document.createElement('img');photo.src=`/assets/forbidden_bite/${image}`;photo.alt=name;photo.loading='lazy';const title=document.createElement('h6');title.textContent=name;const copy=document.createElement('p');copy.textContent=description;const button=document.createElement('button');button.type='button';button.textContent=`Add · $${price.toFixed(2)}`;button.dataset.orderItem=JSON.stringify({name,price,description});card.append(photo,title,copy,button);cards.append(card)});recoHost.append(heading,intro,cards)}
    result.hidden=false;result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  };
  back.addEventListener('click',()=>{if(step>0){step--;draw(true)}});
  next.addEventListener('click',()=>{if(step<questions.length-1){step++;draw(true)}else build()});
  add.addEventListener('click',()=>{if(!add.dataset.orderItem)return;window.dispatchEvent(new CustomEvent('forbidden-bite:hotpot-built',{detail:JSON.parse(add.dataset.orderItem)}))});
  const timer=document.getElementById('hotpot-timer'),timerDisplay=document.getElementById('hotpot-timer-display'),timerSelect=document.getElementById('hotpot-timer-minutes'),timerStatus=document.getElementById('hotpot-timer-status'),timerStart=document.getElementById('hotpot-timer-start'),timerReset=document.getElementById('hotpot-timer-reset');
  if(timer&&timerDisplay&&timerSelect&&timerStatus&&timerStart&&timerReset){
    let remaining=Number(timerSelect.value)*60,deadline=0,interval=null;
    const showTime=()=>{timerDisplay.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`};
    const stopTimer=()=>{clearInterval(interval);interval=null;deadline=0;timerSelect.disabled=false;timer.classList.remove('is-running')};
    timerSelect.addEventListener('change',()=>{if(interval)return;remaining=Number(timerSelect.value)*60;timerStatus.textContent='Ready when your pot is.';timer.classList.remove('is-finished');showTime()});
    timerStart.addEventListener('click',()=>{if(interval){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));stopTimer();timerStart.textContent='Resume timer';timerStatus.textContent='Timer paused.';showTime();return}if(remaining<=0){remaining=Number(timerSelect.value)*60}deadline=Date.now()+remaining*1000;timerSelect.disabled=true;timer.classList.add('is-running');timer.classList.remove('is-finished');timerStart.textContent='Pause timer';timerStatus.textContent='Timer is running.';interval=setInterval(()=>{remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));showTime();if(remaining===0){stopTimer();timer.classList.add('is-finished');timerStart.textContent='Start again';timerStatus.textContent='Time is up. Your hot pot is ready to check.';window.dispatchEvent(new CustomEvent('forbidden-bite:timer-finished'))}},250)});
    timerReset.addEventListener('click',()=>{stopTimer();remaining=Number(timerSelect.value)*60;timer.classList.remove('is-finished');timerStart.textContent='Start timer';timerStatus.textContent='Ready when your pot is.';showTime()});
    showTime();
  }
  updatePrice();draw();
})();

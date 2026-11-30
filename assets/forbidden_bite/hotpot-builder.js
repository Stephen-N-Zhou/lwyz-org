(()=>{
  const host=document.getElementById('hotpot-question');
  if(!host)return;
  const questions=[
    {key:'broth',title:'Choose your broth',note:'Start with the flavor that will carry the whole pot.',options:[['Ginger-scallion broth',0],['Tomato and ginger broth',2],['Deep mushroom broth',3],['Mala chili broth',4]]},
    {key:'heat',title:'How much heat should we bring?',note:'You can keep the broth gentle or turn up the warmth.',options:[['No chili · gentle and aromatic',0],['Mild · a soft warmth',0],['Medium · a lively tingle',0],['Hot · bold mala heat',1]]},
    {key:'protein',title:'Pick your main protein',note:'Choose the star of the pot.',options:[['Crab',14],['Pork belly',9],['Beef',10],['Shrimp',12],['Tofu',4],['Chicken',8]]},
    {key:'second',title:'Add a second protein or keep it simple',note:'Extra crab and pork belly are popular shared-pot picks.',options:[['No second protein',0],['Crab',14],['Pork belly',9],['Beef',10],['Shrimp',12],['Tofu',4]]},
    {key:'vegetables',title:'Choose the vegetables',note:'A generous mix keeps the broth bright and balanced.',options:[['Napa cabbage and bok choy',5],['Seasonal greens and lotus root',7],['Garden mix: cabbage, greens, corn and radish',9]]},
    {key:'addins',title:'Choose a texture extra',note:'Pick a fun bite to add to the simmering pot.',options:[['Tofu pockets',4],['Shiitake and enoki mushrooms',5],['Fish balls',7],['Lotus root and tofu pockets',8],['No extra add-in',0]]},
    {key:'starch',title:'What should soak up the broth?',note:'Add noodles, rice cakes, or skip the starch.',options:[['Glass noodles',4],['Udon noodles',5],['Rice cakes',5],['Udon and rice cakes',8],['No starch',0]]},
    {key:'aromatic',title:'Choose the finishing aroma',note:'A final touch makes the pot feel like yours.',options:[['Scallion and cilantro',0],['Toasted sesame and garlic',1],['Citrus peel and ginger',1],['Chili crisp and scallion',2]]},
    {key:'sauce',title:'Choose a dipping sauce',note:'Each pot comes with this sauce on the side.',options:[['Black vinegar and ginger',0],['Sesame-soy sauce',0],['Scallion chili oil',0],['Peanut-sesame sauce',0]]},
    {key:'guests',title:'How many people are gathering?',note:'The sample estimate scales up for a bigger table.',options:[['2 people · standard pot',0],['3–4 people · add one serving',16],['5–6 people · family pot',30]]}
  ];
  const answers=questions.map(question=>question.options[0][0]);
  const progress=document.getElementById('hotpot-progress'),stepLabel=document.getElementById('hotpot-step-label'),back=document.getElementById('hotpot-back'),next=document.getElementById('hotpot-next'),result=document.getElementById('hotpot-result'),resultTitle=document.getElementById('hotpot-result-title'),resultCopy=document.getElementById('hotpot-result-copy'),priceLabel=document.getElementById('hotpot-price'),add=document.getElementById('hotpot-add');
  let step=0;
  const money=value=>`$${value.toFixed(2)}`;
  const draw=(moveFocus=false)=>{
    const question=questions[step];
    stepLabel.textContent=`Question ${step+1} of ${questions.length}`;
    progress.setAttribute('aria-valuenow',String(step+1));
    progress.querySelector('span').style.width=`${(step+1)*10}%`;
    host.replaceChildren();
    const label=document.createElement('label');label.htmlFor='hotpot-answer';label.append(document.createTextNode(question.title));
    const note=document.createElement('small');note.textContent=question.note;label.append(note);
    const select=document.createElement('select');select.id='hotpot-answer';select.setAttribute('aria-label',`Question ${step+1}: ${question.title}`);
    question.options.forEach(([name,extra])=>{const option=document.createElement('option');option.value=name;option.textContent=extra?`${name} · +$${extra}`:name;option.selected=answers[step]===name;select.append(option)});
    select.addEventListener('change',()=>{answers[step]=select.value;result.hidden=true});
    host.append(label,select);
    back.disabled=step===0;next.textContent=step===questions.length-1?'Build my hot pot':'Next question';
    if(moveFocus)select.focus({preventScroll:true});
  };
  const build=()=>{
    const extras=questions.reduce((sum,question,index)=>sum+(question.options.find(([name])=>name===answers[index])?.[1]||0),0);
    const total=32+extras;
    const guestCount=answers[9].split(' · ')[0];
    resultTitle.textContent=`Your ${answers[0]} hot pot`;
    resultCopy.textContent=`${guestCount}: ${answers[2]}${answers[3]==='No second protein'?'':` and ${answers[3]}`}, ${answers[4]}, ${answers[5]}, ${answers[6]}, ${answers[7]}, ${answers[1].split(' · ')[0].toLowerCase()} heat, with ${answers[8]}.`;
    priceLabel.textContent=money(total);
    add.dataset.orderItem=JSON.stringify({name:`Custom Hot Pot for ${guestCount} · ${answers[2]}${answers[3]==='No second protein'?'':` + ${answers[3]}`}`,price:total,description:resultCopy.textContent});
    result.hidden=false;result.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
  };
  back.addEventListener('click',()=>{if(step>0){const current=host.querySelector('select');if(current)answers[step]=current.value;step--;draw(true)}});
  next.addEventListener('click',()=>{const current=host.querySelector('select');if(current)answers[step]=current.value;if(step<questions.length-1){step++;draw(true)}else build()});
  add.addEventListener('click',()=>{if(!add.dataset.orderItem)return;window.dispatchEvent(new CustomEvent('forbidden-bite:hotpot-built',{detail:JSON.parse(add.dataset.orderItem)}))});
  draw();
})();

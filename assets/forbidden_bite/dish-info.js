(() => {
  const foodImage = {
    'Smashed Cucumbers':'recipe-cucumbers-01.webp','Forbidden Popcorn Chicken':'recipe-popcorn-01.webp','Pork & Chive Dumplings':'recipe-pan-seared-01.webp','Crispy Spring Rolls':'/food-photo-16.jpg','Scallion Pancake':'recipe-scallion-pancake-01.webp','Five-Spice Wings':'recipe-five-spice-wings-01.webp','Shrimp Toast':'recipe-shrimp-toast-01.webp','Seasonal Bao Buns (2)':'recipe-seasonal-bao-01.webp',
    'Dragon Fire Noodles':'recipe-dragon-fire-noodles-01.webp','Empress’ Comfort':'/food-photo-01.jpg','Silken Path (Vegan)':'recipe-silken-path-01.webp','Golden Chill Udon':'recipe-golden-chill-udon-01.webp',
    'Imperial Hot & Sour':'recipe-imperial-hot-sour-01.webp','Lotus Root & Pork':'/food-photo-13.jpg','Spicy Wonton Soup':'recipe-spicy-wonton-soup-01.webp','Tofu Seaweed Soup':'/food-photo-14.jpg',
    'Ginger Scallion Hot Pot':'/hotpot-broth-ginger.webp','Black Pepper Beef & Mushroom Hot Pot':'/hotpot-protein-beef.webp','Golden Chicken & Greens Hot Pot':'/hotpot-protein-chicken.webp','Garden Mushroom Hot Pot':'/hotpot-broth-mushroom.webp',
    'Char Siu Bowl':'recipe-char-siu-bowl-01.webp','Mapo Tofu Bowl':'recipe-mapo-tofu-01.webp','Dragon Beef Bowl':'recipe-dragon-beef-bowl-01.webp','Golden Veggie Bowl':'/food-photo-10.jpg',
    'Imperial Garlic Prawns':'recipe-garlic-prawns-01.webp','Chili Crab Claws':'recipe-chili-crab-claws-01.webp','Ginger-Scallion Steamed Fish':'recipe-ginger-steamed-fish-01.webp','Golden Seafood Fried Rice':'recipe-seafood-fried-rice-01.webp','Steamed Clams':'menu-steamed-clams-v1.webp','Garlic Lobster':'menu-garlic-lobster-v1.webp','Roasted Shrimp':'menu-roasted-shrimp-v1.webp','Seafood Bundle':'menu-seafood-bundle-v1.webp',
    'Tart-Seasoned Greens':'recipe-charred-seasonal-greens-01.webp','Jade Comet Eggplant':'recipe-charred-seasonal-greens-02.webp','Garlic Broccoli':'/food-photo-15.jpg','Sesame Snap Peas':'/food-photo-10.jpg','Ginger Bok Choy':'/food-photo-14.jpg',
    'Five-Spice Crispy Pork Belly':'/food-photo-04.jpg','Noodle + Popcorn Chicken':'/food-photo-25.jpg','Small Bite + Drink':'/food-photo-07.jpg','Family Feast':'/feast-01.jpg','Emperor’s Midnight Bowl':'/food-photo-01.jpg',
    'Sweet Sin':'recipe-sweet-sin-01.webp','Jade Pillows':'recipe-jade-pillows-01.webp','Red Moon Ice Cream':'/food-photo-22.jpg','Mango Cloud Pudding':'/food-photo-23.jpg',
    'Wolfberry Chrysanthemum Tea':'/food-photo-24.jpg','Jade Matcha Latte':'/food-photo-24.jpg','Lychee Sparkler':'/food-photo-24.jpg','Mandarin Blossom Cold Brew':'/food-photo-24.jpg',
    'Seafood Boil for Two':'recipe-seafood-boil-01.webp','Peking Duck Celebration':'recipe-peking-duck-01.webp','Lobster Ginger Hot Pot':'/hotpot-protein-crab.webp','Black Pepper Wagyu Clay Pot':'/hotpot-protein-beef.webp','Crispy Whole Sea Bass Feast':'/food-photo-17.jpg'
  };
  const imageUrl = (dish,section='') => {
    const name=(dish.name||'').toLowerCase();
    const seasonalFile=/dumpling/.test(name)?'recipe-dumplings-01.webp':/noodle|udon/.test(name)?'recipe-dragon-fire-noodles-01.webp':/duck/.test(name)?'recipe-peking-duck-01.webp':/seafood|crab|lobster|shrimp|fish|clam/.test(name)?'recipe-seafood-boil-01.webp':/hot pot|clay pot|wagyu|beef/.test(name)?'hotpot-protein-beef.webp':/dessert|pudding|pear|mochi|jelly|sesame cup/.test(name)?'recipe-sweet-sin-01.webp':'';
    const file=foodImage[dish.name]||seasonalFile||'/food-photo-01.jpg';
    return file.startsWith('/')?`/assets/forbidden_bite${file}`:`/assets/forbidden_bite/${file}`;
  };
  const detailCopy = {
    'Small Bites':'A shareable opener for the table, with the listed ingredients and preparation style setting the tone for the meal.',
    'Noodles':'The bowl is centered on its broth or sauce, with the listed toppings adding contrast and substance. Spice choices appear below when available.',
    'Soups':'A warming bowl built around its named broth and ingredients; it can be enjoyed on its own or alongside other small plates.',
    'Hot Pot & Shared Pots':'Designed as a shared centerpiece, this pot brings its broth and listed ingredients together at the table. The available choices below let you tailor the combination.',
    'Rice Bowls':'A composed meal in one bowl, pairing its rice base with the named toppings, vegetables, and sauce.',
    'Seafood & Sides':'The seafood is the focus, finished with the listed aromatics and sauce for a dish that can round out a meal or join a shared spread.',
    'Vegetables':'A vegetable-forward plate that adds fresh produce and a lighter contrast to richer mains and shared dishes.',
    'Combos & Specials':'A fuller menu combination, bringing the listed components together for a satisfying single order or table share.',
    'Desserts':'A sweet finish with the texture and flavors described above, designed to close the meal on a softer note.',
    'Drinks & Tea':'A refreshing sip to enjoy on its own or pair with the meal; preparation choices are listed below when available.',
    'Limited-Time Deals':'A special centerpiece for sharing, with its listed accompaniments and serving size shown here.'
  };
  const calories = {
    'Smashed Cucumbers':'150–230','Forbidden Popcorn Chicken':'420–620','Pork & Chive Dumplings':'360–520','Crispy Spring Rolls':'280–420','Scallion Pancake':'320–480','Five-Spice Wings':'430–650','Shrimp Toast':'350–500','Seasonal Bao Buns (2)':'380–560','Five-Spice Crispy Pork Belly':'650–950',
    'Dragon Fire Noodles':'650–900','Empress’ Comfort':'600–850','Silken Path (Vegan)':'520–760','Golden Chill Udon':'480–700','Imperial Hot & Sour':'150–260','Lotus Root & Pork':'260–420','Spicy Wonton Soup':'350–520','Tofu Seaweed Soup':'120–220',
    'Char Siu Bowl':'600–850','Mapo Tofu Bowl':'550–800','Dragon Beef Bowl':'620–880','Golden Veggie Bowl':'480–700','Imperial Garlic Prawns':'420–620','Chili Crab Claws':'400–650','Ginger-Scallion Steamed Fish':'350–560','Golden Seafood Fried Rice':'550–800','Tart-Seasoned Greens':'140–260','Steamed Clams':'300–480 (shared)','Garlic Lobster':'650–1,000 (shared)','Roasted Shrimp':'350–520','Seafood Bundle':'1,200–1,800 (shared)','Jade Comet Eggplant':'260–420','Garlic Broccoli':'140–240','Sesame Snap Peas':'160–280','Ginger Bok Choy':'100–180',
    'Ginger Scallion Hot Pot':'1,100–1,700 (shared)','Black Pepper Beef & Mushroom Hot Pot':'1,500–2,200 (shared)','Golden Chicken & Greens Hot Pot':'1,200–1,800 (shared)','Garden Mushroom Hot Pot':'900–1,400 (shared)',
    'Mini Noodle Bowl':'300–460','Popcorn Chicken Bites':'250–390','Kids’ Fried Rice Cup':'240–360','Panda Dessert':'180–320','Noodle + Popcorn Chicken':'650–950','Small Bite + Drink':'220–620','Family Feast':'1,800–2,800 (shared)','Emperor’s Midnight Bowl':'550–850',
    'Sweet Sin':'260–390','Jade Pillows':'180–300','Red Moon Ice Cream':'200–340','Wolfberry Chrysanthemum Tea':'0–40','Jade Matcha Latte':'120–280','Lychee Sparkler':'90–180','Mandarin Blossom Cold Brew':'0–100',
    'Seafood Boil for Two':'1,400–2,200 (shared)','Peking Duck Celebration':'2,000–3,000 (shared)','Lobster Ginger Hot Pot':'1,200–1,900 (shared)','Black Pepper Wagyu Clay Pot':'850–1,300','Crispy Whole Sea Bass Feast':'1,000–1,600 (shared)',
    'Maple Ginger Pumpkin Dumplings':'380–560','Cider Braised Pork Noodles':'620–880','Chestnut Mushroom Clay Pot':'500–740','Crispy Pear Spring Rolls':'260–400','Pomegranate Lychee Sparkler':'90–180','Apple Cinnamon Sesame Mochi':'220–360',
    'Christmas Wreath Dumplings':'420–620','Mandarin Snow Beef Noodles':'680–920','Cranberry Plum Duck Bao':'460–680','Snowfall Sesame Pear':'260–420','Christmas Duck & Mushroom Feast':'2,200–3,200 (shared)','Winter Reunion Chicken Hot Pot':'1,400–2,000 (shared)','Holiday Seafood Boil for Two':'1,500–2,300 (shared)','Golden Lantern Peking Duck':'2,000–3,100 (shared)','Lobster Snowfall Hot Pot':'1,300–2,000 (shared)','Chestnut Wagyu Feast':'900–1,400 (shared)'
  };
  const allergenRules = [
    ['Wheat',/noodle|udon|wonton|dumpling|bao|bun|pancake|spring roll|wrapper|toast|wheat|flour|pasta|soy sauce|soy dip|ginger soy|soy glaze/i],
    ['Soy',/soy|tofu|miso|edamame/i],['Sesame',/sesame/i],['Egg',/egg|mayonnaise|mayo/i],
    ['Milk',/milk|cream|butter|cheese|panna cotta|ice cream|ghee/i],['Shellfish',/shrimp|prawn|crab|lobster|mussel|seafood/i],
    ['Fish',/\bfish\b|sea bass|anchov|fish sauce/i],['Peanuts / tree nuts',/peanut|cashew|almond|walnut|chestnut|tree nut/i]
  ];
  const spice = dish => {
    const name=(dish.name||'').toLowerCase(),text=`${name} ${dish.description||''}`.toLowerCase(), options=(dish.options||[]).map(value=>value.toLowerCase()), levels=[];
    if(/family feast|small bite \+ drink/.test(name)) return 'Varies by selection';
    if(/\b(dessert|ice cream|panna cotta|mochi|pudding|sweet red bean|sparkler|tea|latte|cold brew|soft drink|drink)\b/.test(name)||/\b(ice cream|panna cotta|mochi|pudding|sweet red bean)\b/.test(text)) return 'No heat';
    if(options.some(value=>/no chili|no chilli/.test(value))) levels.push('No chili');
    if(options.some(value=>/\bmild\b/.test(value))) levels.push('Mild');
    if(options.some(value=>/medium/.test(value))) levels.push('Medium');
    if(options.some(value=>/\bhot\b/.test(value))) levels.push('Hot');
    if(levels.includes('No chili')&&!levels.some(value=>['Mild','Medium','Hot'].includes(value))&&/\b(spicy|chili|chilli|pepper)\b/.test(text)) levels.push('Mild');
    if(levels.length) return [...new Set(levels)].join(' / ');
    if(/ghost pepper|extra hot|very spicy|fiery hot/.test(text)) return 'Hot';
    if(/spicy|chili|chilli|pepper|mapo|dragon fire|hot & sour/.test(text)) return 'Medium';
    return 'No heat';
  };
  const details = dish => {
    const text=`${dish.name||''} ${dish.description||''} ${(dish.options||[]).join(' ')}`;
    const matches=allergenRules.filter(([,pattern])=>pattern.test(text)).map(([name])=>name);
    return {calories:calories[dish.name]||'Not estimated',allergens:matches.length?matches:['Not specified in this menu description'],spice:spice(dish)};
  };
  const render = (host,dish,{compact=false}={}) => {
    const info=details(dish),wrap=document.createElement('span');
    wrap.className=compact?'dish-info-compact':'dish-info-panel';
    const isShared=info.calories.includes('(shared)'),calorieAmount=info.calories.replace(' (shared)',''),calorieText=calorieAmount==='Not estimated'?'Not estimated':isShared?`${calorieAmount} kcal total for the shared dish (estimate)`:`${calorieAmount} kcal per dish (estimate)`;
    const rows=[['Calories',calorieText],['Potential allergens',info.allergens.join(', ')],['Spice',`${info.spice} (estimated)`]];
    rows.forEach(([label,value])=>{const row=document.createElement('span');row.className='dish-info-row';const heading=document.createElement('strong');heading.textContent=`${label}: `;heading.dataset.sourceText=heading.textContent;const content=document.createElement('span');content.textContent=value;content.dataset.sourceText=value;row.append(heading,content);wrap.append(row)});
    host.append(wrap);return wrap;
  };
  const ensureDialog = () => {
    let dialog=document.getElementById('dish-detail-dialog');if(dialog)return dialog;
    dialog=document.createElement('dialog');dialog.className='dish-detail-dialog';dialog.id='dish-detail-dialog';dialog.setAttribute('aria-labelledby','dish-detail-title');
    dialog.innerHTML='<div class="dish-detail-shell"><header class="dish-detail-head"><p class="dish-detail-kicker">FORBIDDEN BITE · MENU DETAILS</p><button class="dish-detail-close" type="button" aria-label="Close dish details">Close</button></header><figure class="dish-detail-figure"><img class="dish-detail-image" alt=""><figcaption class="dish-detail-caption">Illustrative image for this fictional menu dish</figcaption></figure><div class="dish-detail-body"><div class="dish-detail-title-row"><div><p class="dish-detail-section"></p><h2 id="dish-detail-title"></h2></div><strong class="dish-detail-price"></strong></div><p class="dish-detail-description"></p><div class="dish-detail-info"></div><p class="dish-detail-tags"></p><p class="dish-detail-options"></p><footer class="dish-detail-footer"><span>Sample menu · no real order or payment</span><button class="add-to-cart dish-detail-order" type="button">Add to demo cart</button></footer></div></div>';
    document.body.append(dialog);
    const style=document.createElement('style');style.textContent='.dish-name-trigger,.dish-detail-title-trigger{display:inline;padding:0;border:0;background:none;color:inherit;font:inherit;font-weight:inherit;text-align:left;text-decoration:underline;text-decoration-color:#b69547;text-decoration-thickness:1px;text-underline-offset:3px;cursor:pointer}.dish-name-trigger:hover,.dish-detail-title-trigger:hover{color:#0d5c4b}.dish-detail-trigger:focus-visible,.dish-name-trigger:focus-visible,.dish-detail-title-trigger:focus-visible{outline:3px solid #c5a146;outline-offset:3px;border-radius:3px}.dish-detail-dialog{width:min(760px,calc(100% - 1rem));max-width:none;max-height:min(92dvh,900px);padding:0;overflow:auto;border:1px solid #d8c99f;border-radius:18px;background:#fffdf8;color:#292820;box-shadow:0 28px 90px #092c2580}.dish-detail-dialog::backdrop{background:#071b18c9;backdrop-filter:blur(4px)}.dish-detail-shell{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,.9fr)}.dish-detail-head{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.85rem 1rem;border-bottom:1px solid #e6decc}.dish-detail-kicker{margin:0;color:#80672e;font:800 .7rem Inter,system-ui,sans-serif;letter-spacing:.12em}.dish-detail-close{min-height:40px;padding:.45rem .75rem;border:1px solid #d9cfb7;border-radius:8px;background:#fff;color:#17483b;font-weight:750;cursor:pointer}.dish-detail-figure{display:flex;flex-direction:column;justify-content:center;gap:.4rem;min-width:0;margin:0;padding:1rem}.dish-detail-image{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:12px;background:#f0ebdf}.dish-detail-caption{color:#777064;font-size:.72rem}.dish-detail-body{padding:1.1rem 1rem 1rem 0}.dish-detail-title-row{display:flex;align-items:flex-start;justify-content:space-between;gap:.75rem}.dish-detail-section{margin:0 0 .25rem;color:#886d2e;font-size:.7rem;font-weight:850;letter-spacing:.11em;text-transform:uppercase}.dish-detail-title-row h2{margin:0;color:#12483d;font:400 clamp(1.5rem,4vw,2rem)/1.12 Georgia,serif}.dish-detail-price{flex:none;color:#70531b;font-size:1.05rem}.dish-detail-description{margin:.8rem 0;color:#4e5149;font-size:1rem;line-height:1.65}.dish-detail-info{display:grid;gap:.35rem}.dish-detail-info .dish-info-panel{margin:0}.dish-detail-tags,.dish-detail-options{margin:.6rem 0 0;color:#666056;font-size:.84rem;line-height:1.5}.dish-detail-tags:empty,.dish-detail-options:empty{display:none}.dish-detail-footer{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-top:1rem;padding-top:.8rem;border-top:1px solid #e6decc}.dish-detail-footer>span{color:#787165;font-size:.72rem}.dish-detail-order{min-height:42px;padding:.55rem .8rem;border:1px solid #0d5c4b;border-radius:8px;background:#0d5c4b;color:#fff;font-weight:800;cursor:pointer}@media(max-width:600px){.dish-detail-shell{grid-template-columns:1fr}.dish-detail-head{grid-column:auto}.dish-detail-figure{padding:.7rem .8rem .4rem}.dish-detail-image{max-height:38dvh}.dish-detail-body{padding:.45rem .9rem 1rem}.dish-detail-footer{align-items:flex-start;flex-direction:column}.dish-detail-order{width:100%}}@media print{.dish-detail-dialog{display:none!important}.dish-name-trigger,.dish-detail-title-trigger{display:inline!important;color:inherit!important;text-decoration:none!important;cursor:default!important}}';style.textContent+='.item-name.dish-detail-trigger{padding:0;border:0;background:none;color:#292820;font:700 .81rem Georgia,serif;text-align:left;text-decoration:underline;text-decoration-color:#b69547;text-underline-offset:2px;cursor:pointer}@media print{.item-name.dish-detail-trigger{display:inline!important;color:#292820!important;text-decoration:none!important}}';document.head.append(style);
    dialog.querySelector('.dish-detail-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
    return dialog;
  };
  const show = (dish,section='Menu') => {
    const dialog=ensureDialog();dialog.querySelector('.dish-detail-image').src=imageUrl(dish,section);dialog.querySelector('.dish-detail-image').alt=`${dish.name} · illustrative menu photo`;dialog.querySelector('.dish-detail-section').textContent=section;dialog.querySelector('#dish-detail-title').textContent=dish.name;dialog.querySelector('.dish-detail-price').textContent=`$${Number(dish.price||0).toFixed(2)}`;
    const description=dialog.querySelector('.dish-detail-description'),base=dish.long_description||dish.description||'A Forbidden Bite menu selection.',extra=detailCopy[section]||(/limited|month|christmas/i.test(section)?detailCopy['Limited-Time Deals']:'');description.textContent=extra&&!dish.long_description?`${base.replace(/[.!?]+$/,'')}. ${extra}`:base;
    const info=dialog.querySelector('.dish-detail-info');info.replaceChildren();render(info,dish);
    dialog.querySelector('.dish-detail-tags').textContent=dish.tags?.length?`Menu notes: ${dish.tags.join(' · ')}`:'';dialog.querySelector('.dish-detail-options').textContent=dish.options?.length?`Available choices: ${dish.options.join(' · ')}`:'';
    const order=dialog.querySelector('.dish-detail-order');order.dataset.orderItem=JSON.stringify({name:dish.name,price:Number(dish.price||0)});if(!dialog.open)dialog.showModal();
  };
  ensureDialog();
  document.addEventListener('click',event=>{const trigger=event.target.closest('.dish-detail-trigger');if(!trigger)return;try{const data=JSON.parse(trigger.dataset.dishDetails||'{}');if(data.dish)show(data.dish,data.section||'Menu')}catch{}});
  window.ForbiddenBiteDishInfo={details,render,show,imageUrl};
})();

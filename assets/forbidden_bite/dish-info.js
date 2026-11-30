(() => {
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
  window.ForbiddenBiteDishInfo={details,render};
})();

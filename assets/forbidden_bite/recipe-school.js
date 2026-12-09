(() => {
  const choices = document.getElementById('recipe-choices');
  const lesson = document.getElementById('recipe-lesson');
  const cover = document.getElementById('recipe-book-cover');
  const inside = document.getElementById('recipe-book-inside');
  const closeBook = document.getElementById('recipe-book-close');
  const openShortcut = document.getElementById('recipe-open-shortcut');
  const previousPage = document.getElementById('recipe-book-previous');
  const nextPage = document.getElementById('recipe-book-next');
  const pageLabel = document.getElementById('recipe-book-page-label');
  const tocPageNumber = document.getElementById('recipe-book-page-number');
  const searchInput = document.getElementById('recipe-contents-search');
  const bookmarkList = document.getElementById('recipe-bookmarks-list');
  const cookNextList = document.getElementById('recipe-cook-next-list');
  if (!choices || !lesson || !cover || !inside) return;
  const stepDialog=document.createElement('dialog');stepDialog.className='recipe-step-dialog';stepDialog.setAttribute('aria-labelledby','recipe-step-dialog-title');
  const stepDialogClose=document.createElement('button');stepDialogClose.type='button';stepDialogClose.className='recipe-step-dialog-close';stepDialogClose.textContent='Close';stepDialogClose.setAttribute('aria-label','Close detailed recipe step');
  const stepDialogBody=document.createElement('div');stepDialogBody.className='recipe-step-dialog-body';stepDialog.append(stepDialogClose,stepDialogBody);document.body.append(stepDialog);
  stepDialogClose.addEventListener('click',()=>stepDialog.close());stepDialog.addEventListener('click',event=>{if(event.target===stepDialog)stepDialog.close()});
  function openStepDetails(recipe,step,index,photo){
    stepDialogBody.replaceChildren();
    const image=document.createElement('img');image.className='recipe-step-dialog-photo';image.src=photo;image.alt=`${recipe.name}: ${step[0]}`;
    const copy=document.createElement('div');copy.className='recipe-step-dialog-copy';
    const kicker=document.createElement('p');kicker.className='recipe-step-dialog-kicker';kicker.textContent=`STEP ${index+1} OF ${recipe.steps.length} · ${recipe.difficulty.toUpperCase()}`;
    const title=document.createElement('h3');title.id='recipe-step-dialog-title';title.textContent=step[0];
    const intro=document.createElement('p');intro.className='recipe-step-dialog-intro';intro.textContent=`${recipe.name} · ${recipe.time} · Makes ${recipe.serves}.`;
    const methodTitle=document.createElement('h4');methodTitle.textContent='Method for this step';
    const method=document.createElement('p');method.className='recipe-step-dialog-method';method.textContent=step[1];
    const cue=document.createElement('p');cue.className='recipe-step-dialog-cue';cue.textContent=`Chef’s cue: ${step[2]}`;
    const checkTitle=document.createElement('h4');checkTitle.textContent='Before you continue';
    const check=document.createElement('p');check.textContent='Set out the measured ingredients and tools below before heating a pan or pot. Keep raw meat and seafood separate from ready-to-eat foods, wash hands and equipment after handling them, and cook animal proteins through.';
    const columns=document.createElement('div');columns.className='recipe-step-dialog-lists';
    [[`Ingredients · ${recipe.serves}`,recipe.ingredients],['Tools and equipment',recipe.tools]].forEach(([headingText,items])=>{const section=document.createElement('section');const heading=document.createElement('h4');heading.textContent=headingText;const list=document.createElement('ul');items.forEach(item=>{const li=document.createElement('li');li.textContent=item;list.append(li)});section.append(heading,list);columns.append(section)});
    copy.append(kicker,title,intro,methodTitle,method,cue,checkTitle,check,columns);stepDialogBody.append(image,copy);
    if(typeof stepDialog.showModal==='function')stepDialog.showModal();else stepDialog.setAttribute('open','');
  }
  const recipes = [
    { id:'popcorn', name:'Forbidden Popcorn Chicken', image:'recipe-popcorn-05.webp', time:'30 min · Medium', steps:[['Cut and season','Cut boneless chicken into bite-size pieces. Pat dry and season with five-spice, salt, and white pepper.','Dry chicken helps the coating cling.'],['Coat each piece','Toss with starch until each piece has a thin, even coat. Shake off the extra.','Work in small batches so pieces stay separate.'],['Fry until crisp','Carefully fry in small batches, turning once, until deeply golden and cooked through.','Keep the pan uncrowded so the oil stays hot.'],['Toss with five-spice','Drain briefly, then toss while warm with scallion, chili salt, and a pinch of five-spice.','Season while the crust is warm.'],['Garnish and serve','Pile onto a platter with fresh scallions and chili salt on the side.','Rest for a minute to keep the coating crunchy.']]},
    { id:'pan-seared', name:'Pork & Chive Dumplings', image:'recipe-pan-seared-05.webp', time:'45 min · Medium', steps:[['Prepare the filling','Mix ground pork, chopped chives, ginger, soy, and sesame oil until just sticky.','Cook a small test piece and adjust seasoning.'],['Fill and pleat','Spoon filling into wrappers, fold, then press tidy pleats along the seam.','Keep the wrapper rim clean so it seals.'],['Warm the skillet','Heat a lightly oiled skillet over medium heat. Set dumplings flat-side down with a little space.','A flat base helps each dumpling brown evenly.'],['Sear and steam','Cook until the bottoms are golden. Carefully add a splash of water and cover to steam through.','Keep your hand back from the hot steam.'],['Uncover and serve','Let the last moisture evaporate, then serve crisp-side up with ginger-soy dip.','Check that the filling is cooked through.']]},
    { id:'cucumbers', name:'Smashed Cucumbers', image:'recipe-cucumbers-05.webp', time:'15 min · Easy', steps:[['Wash and smash','Dry cucumbers, gently crack them with the flat side of a cleaver, then cut into rough pieces.','Cracked edges hold more dressing.'],['Salt and drain','Toss with a pinch of salt and drain briefly in a bowl or colander.','Pat away extra moisture for a crisp salad.'],['Whisk the dressing','Stir garlic, rice vinegar, soy, sesame, and a little chili oil together.','Add chili oil gradually and taste as you go.'],['Toss until coated','Add drained cucumbers and toss until dressing reaches every cracked edge.','Use a wide bowl to keep the pieces crisp.'],['Chill and finish','Chill briefly, then scatter sesame and scallions over the salad.','Serve cold while the cucumber still crunches.']]},
    { id:'spring-rolls', name:'Crispy Spring Rolls', image:'recipe-spring-rolls-05.webp', time:'35 min · Medium', steps:[['Slice the vegetables','Cut cabbage, carrot, and mushrooms into thin strips.','Keep the filling pieces similar in size.'],['Soften the filling','Stir-fry vegetables until tender and let them cool.','Cool filling before wrapping to avoid soggy pastry.'],['Fill and roll','Place a small spoonful on each wrapper, fold the sides in, and roll tightly.','Do not overfill; seal the edge with water.'],['Fry until golden','Fry a few rolls at a time, turning until crisp and evenly golden.','Leave space between rolls for even browning.'],['Serve with chili dip','Drain briefly and plate with sweet chili sauce.','Serve soon after frying for the best crunch.']]},
    { id:'scallion-pancake', name:'Scallion Pancake', image:'recipe-scallion-pancake-05.webp', time:'50 min · Hands-on', steps:[['Mix the dough','Stir flour and warm water into a soft dough, then knead until smooth.','Add water gradually; flour can absorb differently.'],['Rest and roll','Cover the dough and let it rest, then roll it into a thin rectangle.','Resting makes the dough easier to roll.'],['Add scallion oil','Brush lightly with oil and scatter sliced scallions across the surface.','Spread the scallions evenly to every edge.'],['Coil and flatten','Roll into a log, coil the log into a spiral, then gently flatten.','Keep the layers loose so they turn flaky.'],['Pan-fry and serve','Cook in a lightly oiled skillet until crisp and golden on both sides.','Cut into wedges and serve with sesame soy.']]},
    { id:'five-spice-wings', name:'Five-Spice Wings', image:'recipe-five-spice-wings-05.webp', time:'45 min · Medium', steps:[['Dry and season','Pat chicken wings dry and season with five-spice and salt.','Dry skin browns more readily.'],['Arrange to roast','Set wings on a rack over a tray with space between pieces.','Airflow helps the skin crisp.'],['Roast until crisp','Roast, turning once, until golden and cooked through.','Use a thermometer to confirm the thickest piece is done.'],['Toss while hot','Toss the hot wings with sliced scallion and a little five-spice salt.','Start with a light dusting and taste.'],['Plate and serve','Arrange wings with a small dipping sauce on the side.','Let them cool briefly before serving.']]},
    { id:'shrimp-toast', name:'Shrimp Toast', image:'recipe-shrimp-toast-05.webp', time:'30 min · Medium', steps:[['Make the shrimp paste','Pulse peeled shrimp with ginger, scallion, and a little seasoning.','Leave a little texture in the paste.'],['Spread on bread','Spread a thin, even layer over small bread triangles.','Bring the shrimp mixture right to the edges.'],['Add sesame','Press the shrimp side gently into sesame seeds.','Use a shallow plate to coat evenly.'],['Cook until golden','Pan-fry shrimp-side down, then turn briefly until the toast is crisp.','Cook the shrimp topping through.'],['Drain and serve','Rest on a rack for a moment and serve with chili dip.','A rack keeps the bottom crisp.']]},
    { id:'seasonal-bao', name:'Seasonal Bao Buns (2)', image:'recipe-seasonal-bao-05.webp', time:'1 hr 20 min · Hands-on', steps:[['Prepare soft dough','Mix flour, yeast, sugar, and warm water into a smooth dough.','The dough should feel soft, not sticky.'],['Let it rise','Cover and let the dough rise until puffy.','Keep it in a warm, draft-free place.'],['Make the filling','Cook seasonal mushrooms and greens with ginger and a little soy.','Let filling cool before assembling.'],['Shape the buns','Flatten dough rounds, add filling, and pleat the tops closed.','Pinch seams firmly to keep the filling inside.'],['Steam and serve','Steam until fluffy and cooked through; serve two warm buns.','Leave room between buns as they expand.']]},
    { id:'dragon-fire-noodles', name:'Dragon Fire Noodles', image:'recipe-dragon-fire-noodles-05.webp', time:'55 min · Medium', steps:[['Mix the noodle dough','Knead flour, water, and a pinch of salt until smooth, then rest covered.','Resting relaxes the dough for easier shaping.'],['Stretch the noodles','Roll and stretch the dough into long even strands.','Dust lightly to keep strands from sticking.'],['Build the broth','Simmer aromatics with broth, chili, and soy; add tender braised beef.','Taste the heat before adding more chili.'],['Cook noodles and greens','Boil noodles until springy and briefly cook bok choy.','Keep noodles moving so they do not clump.'],['Build the bowl','Add noodles, spicy broth, beef, bok choy, and chili crisp.','Serve hot with scallions on top.']]},
    { id:'silken-path', name:'Silken Path (Vegan)', image:'recipe-silken-path-05.webp', time:'40 min · Easy', steps:[['Prepare the mushrooms','Wipe shiitake clean and slice them with scallions.','Brush mushrooms instead of soaking them.'],['Simmer sesame broth','Warm vegetable broth with sesame paste, ginger, and soy.','Whisk sesame paste in gradually for a smooth broth.'],['Brown the mushrooms','Pan-sear mushrooms until tender and golden at the edges.','Give mushrooms room to brown.'],['Prepare tofu and noodles','Warm tofu gently and cook noodles until just tender.','Drain noodles well before serving.'],['Finish the bowl','Pour sesame broth over noodles, tofu, mushrooms, and scallions.','Taste and adjust soy or sesame before serving.']]},
    { id:'golden-chill-udon', name:'Golden Chill Udon', image:'recipe-golden-chill-udon-05.webp', time:'25 min · Easy', steps:[['Cook the udon','Boil udon according to the package until tender.','Avoid overcooking; udon should stay pleasantly chewy.'],['Chill the noodles','Rinse under cool water and drain well.','Shake off excess water so the sauce clings.'],['Whisk sesame citrus sauce','Whisk sesame paste, citrus, soy, and a little water until pourable.','Balance tang and sesame to taste.'],['Prepare fresh toppings','Slice cucumber and nori into fine strips.','Keep the toppings cool and crisp.'],['Toss and serve','Toss chilled udon in sauce and finish with cucumber, nori, and sesame.','Serve immediately while the noodles are cool.']]},
    { id:'imperial-hot-sour', name:'Imperial Hot & Sour', image:'recipe-imperial-hot-sour-05.webp', time:'35 min · Easy', steps:[['Prepare the ingredients','Slice shiitake and bamboo shoots and cube the tofu.','Keep tofu pieces even so they warm together.'],['Start the broth','Warm vegetable broth with ginger, soy, and black vinegar.','Taste the vinegar level before adding more.'],['Simmer the vegetables','Add mushrooms, bamboo shoots, and tofu; simmer gently.','Stir gently to keep tofu intact.'],['Add the egg ribbons','Drizzle beaten egg into the moving soup while stirring slowly.','Pour in a thin stream for soft ribbons.'],['Season and serve','Adjust black pepper and vinegar, then finish with scallion.','Serve hot and take care with steam.']]},
    { id:'spicy-wonton-soup', name:'Spicy Wonton Soup', image:'recipe-spicy-wonton-soup-05.webp', time:'50 min · Hands-on', steps:[['Mix the filling','Combine ground pork, scallion, ginger, and a little soy.','Mix until just combined to keep the filling tender.'],['Fold the wontons','Add a small amount to each wrapper and seal the edges with water.','Press out trapped air before sealing.'],['Make the chili broth','Warm broth with garlic, chili oil, and a splash of soy.','Adjust the chili to your preferred heat.'],['Boil the wontons','Cook wontons in batches until wrappers are tender and filling is cooked through.','Avoid overcrowding the pot.'],['Assemble the soup','Ladle wontons into broth with greens and scallion.','Serve right away while the wrappers are tender.']]},
    { id:'char-siu-bowl', name:'Char Siu Bowl', image:'recipe-char-siu-bowl-05.webp', time:'1 hr 15 min · Medium', steps:[['Make the glaze','Mix soy, honey, five-spice, and garlic for a glossy marinade.','Reserve a little clean glaze for brushing.'],['Marinate the pork','Coat pork evenly and let the flavors soak in.','Turn the meat once for an even coating.'],['Roast and glaze','Roast, brushing with reserved glaze, until cooked through and lacquered.','Watch the glaze near the end so it does not burn.'],['Prepare rice and greens','Steam jasmine rice and quickly cook seasonal greens.','Keep greens bright and tender-crisp.'],['Slice and assemble','Slice pork and arrange over rice with greens and sesame.','Rest pork briefly before slicing.']]},
    { id:'mapo-tofu', name:'Mapo Tofu Bowl', image:'recipe-mapo-tofu-05.webp', time:'35 min · Medium', steps:[['Prepare tofu','Cut soft tofu into cubes and slice scallion and ginger.','Handle tofu gently to keep the cubes neat.'],['Bloom the sauce','Warm garlic, ginger, and chili bean sauce in a wok.','Use medium heat to keep aromatics from scorching.'],['Simmer the tofu','Add tofu and a little broth; simmer gently until the sauce coats it.','Stir by gently shaking the pan.'],['Steam the rice','Cook jasmine rice until fluffy while the tofu simmers.','Let the rice rest covered before serving.'],['Finish the bowl','Spoon tofu and sauce over rice and add scallion.','Offer chili oil on the side for extra heat.']]},
    { id:'dragon-beef-bowl', name:'Dragon Beef Bowl', image:'recipe-dragon-beef-bowl-05.webp', time:'1 hr · Medium', steps:[['Brown the beef','Pat beef dry and sear in batches until browned.','Avoid crowding so the beef browns instead of steams.'],['Braise until tender','Add ginger, soy, and a little broth; cover and simmer until tender.','Keep the braise at a gentle simmer.'],['Make chili scallion sauce','Stir scallion, chili, soy, and a little sesame oil together.','Taste before adding extra chili.'],['Prepare the rice','Steam jasmine rice and prepare seasonal greens.','Fluff rice gently before serving.'],['Build the bowl','Arrange beef and greens over rice and spoon on the sauce.','Finish with fresh scallion.']]},
    { id:'garlic-prawns', name:'Imperial Garlic Prawns', image:'recipe-garlic-prawns-05.webp', time:'25 min · Easy', steps:[['Prepare the prawns','Peel and devein prawns, then pat dry.','Dry prawns sear more evenly.'],['Slice the aromatics','Chop garlic and scallions and measure a little soy.','Keep garlic pieces similar in size.'],['Sear in the wok','Cook prawns in a hot wok until pink and just opaque.','Turn once and avoid overcooking.'],['Add garlic and scallion','Toss with garlic, scallion, and a splash of soy until fragrant.','Add garlic after the prawns start cooking so it does not burn.'],['Serve with rice','Plate prawns with steamed rice and a little extra scallion.','Serve immediately while juicy.']]},
    { id:'chili-crab-claws', name:'Chili Crab Claws', image:'recipe-chili-crab-claws-05.webp', time:'40 min · Medium', steps:[['Prepare the crab','Clean crab claws and crack shells slightly for easier eating.','Use kitchen shears carefully around shell edges.'],['Mix the chili sauce','Stir chili, garlic, a little sugar, and soy into a glossy sauce.','Balance sweet and savory before heating.'],['Warm the wok','Heat a little oil and cook ginger and garlic until fragrant.','Keep aromatics moving in the pan.'],['Toss and cook','Add crab and sauce; cover briefly until crab is hot and cooked through.','Turn claws so sauce coats every piece.'],['Finish and share','Scatter scallions over the crab and serve family-style.','Set out napkins and a bowl for shells.']]},
    { id:'ginger-steamed-fish', name:'Ginger-Scallion Steamed Fish', image:'recipe-ginger-steamed-fish-05.webp', time:'35 min · Medium', steps:[['Prepare the fish','Pat fish dry and score the thickest areas lightly.','Even cuts help the fish steam uniformly.'],['Add ginger','Place ginger and scallion under and over the fish.','Keep some scallion aside for the finish.'],['Steam gently','Steam until the flesh is opaque and flakes easily.','Check the thickest part before serving.'],['Warm the soy finish','Warm soy with fresh ginger and a little oil in a small pan.','Do not let the soy reduce too far.'],['Garnish and serve','Spoon the warm sauce over fish and scatter fresh scallion.','Serve with rice and seasonal greens.']]},
    { id:'seafood-fried-rice', name:'Golden Seafood Fried Rice', image:'recipe-seafood-fried-rice-05.webp', time:'30 min · Medium', steps:[['Prepare the seafood','Pat shrimp and mixed seafood dry and chop scallion.','Dry seafood helps keep the rice from becoming wet.'],['Scramble the egg','Cook beaten egg quickly in a hot wok and set it aside.','Keep the egg soft; it will warm again later.'],['Fry the rice','Add chilled rice and toss until hot and separated.','Break up clumps before they hit the wok.'],['Add seafood','Stir-fry seafood until just cooked, then return the egg.','Cook seafood through but avoid overcooking.'],['Season and serve','Fold in scallion, season lightly, and spoon into a bowl.','Taste before adding more soy.']]},
    { id:'charred-seasonal-greens', name:'Tart-Seasoned Greens', image:'recipe-charred-seasonal-greens-05.webp', time:'20 min · Easy', steps:[['Wash and dry the greens','Rinse market greens and dry them thoroughly.','Dry greens char instead of steaming.'],['Prepare the aromatics','Slice garlic and measure sesame, rice vinegar, and a little soy.','Have everything ready before heating the wok.'],['Heat the wok','Warm the wok until very hot, then add a little oil.','Use ventilation when cooking over high heat.'],['Char the greens','Add greens and toss quickly until bright with lightly charred edges.','Cook in batches if the wok is small.'],['Season and serve','Toss with garlic, sesame, and rice vinegar; serve right away.','Keep the greens crisp and vivid.']]},
    { id:'sweet-sin', name:'Sweet Sin', image:'recipe-sweet-sin-05.webp', time:'25 min + chill · Easy', steps:[['Toast the sesame','Toast black sesame in a dry pan until aromatic.','Stir often so the seeds do not scorch.'],['Grind it smooth','Grind sesame into a fine paste.','Pause between pulses to keep the grinder cool.'],['Warm the cream','Gently warm cream and sugar, then whisk in sesame and gelatin.','Do not boil the cream mixture.'],['Pour and chill','Pour into small cups and chill until softly set.','Cover cups so the surface stays fresh.'],['Garnish and serve','Finish with toasted sesame and serve cold.','Let cups sit briefly at room temperature before serving.']]},
    { id:'jade-pillows', name:'Jade Pillows', image:'recipe-jade-pillows-05.webp', time:'45 min · Hands-on', steps:[['Prepare the red bean','Warm sweet red bean paste and divide into small centers.','Chill briefly so it is easier to wrap.'],['Mix the mochi','Stir glutinous rice flour, sugar, water, and matcha into a smooth batter.','Whisk out lumps before cooking.'],['Steam until stretchy','Steam the batter until glossy and elastic, stirring once if needed.','The dough will be hot; use a utensil.'],['Fill and shape','Dust hands with starch, wrap dough around red bean centers, and pinch closed.','Keep the seam underneath for a smooth top.'],['Finish the pillows','Dust lightly with matcha and arrange on a plate.','Serve the same day for the softest texture.']]},
    { id:'seafood-boil', name:'Seafood Boil for Two', image:'recipe-seafood-boil-05.webp', time:'1 hr · Medium', steps:[['Prepare the feast','Clean crab, shrimp, mussels, corn, and potatoes.','Keep raw seafood chilled until cooking.'],['Cook potatoes and corn','Boil potatoes and corn until nearly tender.','Cut larger potatoes into even pieces.'],['Make garlic-chili butter','Melt butter with garlic, chili, and a little lemon.','Keep heat low so the garlic stays fragrant.'],['Cook the seafood','Add seafood in stages so each item cooks through without becoming tough.','Discard mussels that remain closed after cooking.'],['Toss and share','Drain, toss everything in the butter sauce, and serve with rice.','Use a large platter for family-style serving.']]},
    { id:'peking-duck', name:'Peking Duck Celebration', image:'recipe-peking-duck-05.webp', time:'2 hr · Advanced', steps:[['Dry the duck','Pat the duck dry and leave uncovered in the refrigerator to dry the skin.','Dry skin is key to a crisp finish.'],['Glaze and roast','Brush with a light maltose-soy glaze and roast until crisp and cooked through.','Use a rack and follow safe poultry temperatures.'],['Rest and carve','Rest the duck, then carve thin slices with crisp skin.','A sharp knife makes cleaner slices.'],['Prepare accompaniments','Warm thin pancakes and slice cucumber and scallions.','Put plum sauce in a small serving bowl.'],['Arrange for the table','Serve duck with pancakes, vegetables, and plum sauce.','Let everyone build their own wraps.']]}
  ];
  const extraRecipeSeeds = [
    ['Empress’ Comfort','empress-comfort','recipe-empress-comfort-05.webp','char-siu-bowl','Soy broth, roast pork, bamboo shoots, and a tea egg.','noodle','55 min'],
    ['Lotus Root & Pork','lotus-root-pork','recipe-lotus-root-pork-05.webp','spicy-wonton-soup','Slow-simmered pork, lotus root, ginger, and scallion.','soup','1 hr 30 min'],
    ['Tofu Seaweed Soup','tofu-seaweed-soup','recipe-tofu-seaweed-soup-05.webp','imperial-hot-sour','Silken tofu and seaweed in a light ginger broth.','soup','25 min'],
    ['Golden Veggie Bowl','golden-veggie-bowl','recipe-golden-veggie-bowl-05.webp','silken-path','Seasonal vegetables, tofu, and sesame dressing.','bowl','35 min'],
    ['Moonlight Fried Rice','moonlight-fried-rice','recipe-moonlight-fried-rice-05.webp','seafood-fried-rice','Jasmine rice, egg, scallion, and crisp garlic.','rice','20 min'],
    ['Mini Noodle Bowl','mini-noodle-bowl','recipe-mini-noodle-bowl-05.webp','golden-chill-udon','A small noodle bowl with a gentle broth.','noodle','25 min'],
    ['Popcorn Chicken Bites','popcorn-chicken-bites','recipe-popcorn-chicken-bites-05.webp','popcorn','A kid-sized portion with a mild seasoning.','chicken','25 min'],
    ['Kids’ Fried Rice Cup','kids-fried-rice-cup','recipe-kids-fried-rice-cup-05.webp','seafood-fried-rice','A little cup of egg and scallion fried rice.','rice','20 min'],
    ['Panda Dessert','panda-dessert','recipe-panda-dessert-05.webp','sweet-sin','A playful panda-shaped ice cream treat.','dessert','20 min + freeze'],
    ['Noodle + Popcorn Chicken','noodle-popcorn-chicken','recipe-noodle-popcorn-chicken-05.webp','popcorn','A house noodle bowl with a side of chicken bites.','combo','45 min'],
    ['Small Bite + Drink','small-bite-drink','recipe-small-bite-drink-05.webp','cucumbers','One small plate paired with a tea or soft drink.','tea','15 min'],
    ['Family Feast','family-feast','recipe-family-feast-05.webp','seafood-boil','A shareable spread of noodles, rice, and small bites.','combo','1 hr 15 min'],
    ['Emperor’s Midnight Bowl','emperor-midnight-bowl','recipe-emperor-midnight-bowl-05.webp','dragon-fire-noodles','A rotating seasonal noodle special from the chef.','noodle','50 min'],
    ['Red Moon Ice Cream','red-moon-ice-cream','recipe-red-moon-ice-cream-05.webp','jade-pillows','Creamy red bean ice cream with a sesame wafer.','dessert','20 min + freeze'],
    ['Wolfberry Chrysanthemum Tea','wolfberry-chrysanthemum-tea','recipe-wolfberry-chrysanthemum-tea-05.webp','sweet-sin','A gently floral tea with wolfberry, served by the pot.','tea','12 min'],
    ['Jade Matcha Latte','jade-matcha-latte','recipe-jade-matcha-latte-05.webp','jade-pillows','Whisked matcha with steamed milk or poured over ice.','tea','10 min'],
    ['Lychee Sparkler','lychee-sparkler','recipe-lychee-sparkler-05.webp','golden-chill-udon','Lychee, citrus, and sparkling water over ice.','tea','8 min'],
    ['Mandarin Blossom Cold Brew','mandarin-blossom-cold-brew','recipe-mandarin-blossom-cold-brew-05.webp','golden-chill-udon','Cold-brew tea with mandarin and a bright citrus finish.','tea','8 hr steep'],
    ['Lobster Ginger Hot Pot','lobster-ginger-hot-pot','recipe-lobster-ginger-hot-pot-05.webp','seafood-boil','Lobster, shrimp, tofu, mushrooms, and napa cabbage simmered in fragrant ginger-scallion broth.','seafood','1 hr'],
    ['Black Pepper Wagyu Clay Pot','black-pepper-wagyu-clay-pot','recipe-black-pepper-wagyu-clay-pot-05.webp','dragon-beef-bowl','Wagyu seared with black pepper, mushrooms, and scallions in a sizzling clay pot.','seafood','45 min'],
    ['Crispy Whole Sea Bass Feast','crispy-whole-sea-bass-feast','recipe-crispy-whole-sea-bass-feast-05.webp','ginger-steamed-fish','Whole sea bass fried crisp with ginger-scallion sauce, rice, and seasonal greens.','seafood','1 hr'],
    ['Build-Your-Own Soup Noodles','custom-soup-noodles','recipe-custom-soup-noodles-05.webp','dragon-fire-noodles','Choose a broth, protein, spice level, and extras for a custom Forbidden Bite bowl.','noodle','40 min'],
    ['Build-Your-Own Dumplings','custom-dumplings','recipe-custom-dumplings-05.webp','pan-seared','Choose a filling, wrapper, cooking style, and dipping sauce.','dumpling','50 min'],
    ['Build-Your-Own Tea','custom-tea','recipe-custom-tea-05.webp','jade-pillows','Choose a tea base, fruit, sweetness, and garnish.','tea','12 min'],
    ['Build-Your-Own Dessert','custom-dessert','recipe-custom-dessert-05.webp','jade-pillows','Choose a sweet, sauce, and toppings for a made-to-order finish.','dessert','25 min']
  ];
  const kitchenSteps = {
    noodle: [['Set up the bowl','Gather noodles, broth ingredients, toppings, and a warm serving bowl.','Keep raw and ready-to-eat ingredients on separate boards.'],['Layer the broth','Warm broth with ginger, scallion, and the seasonings named in the menu description.','Taste before adding extra salt or chili.'],['Cook the toppings','Prepare the featured protein and vegetables separately until safely cooked and tender.','Add ingredients in batches so the pan stays hot.'],['Boil the noodles','Cook noodles until springy, then drain well.','Follow the noodle package timing for the best texture.'],['Bring it together','Add noodles and toppings to the bowl, pour over broth, and finish with fresh garnish.','Serve immediately so the noodles stay springy.']],
    soup: [['Prepare the pot','Rinse and slice the vegetables, tofu, and aromatics listed for the soup.','Cut ingredients evenly so they heat at the same pace.'],['Start a fragrant base','Warm ginger and scallion in a little oil, then add broth.','Keep the aromatics fragrant without browning them.'],['Simmer the hearty ingredients','Add the longer-cooking ingredients and simmer gently until tender.','A gentle simmer keeps broth clear and ingredients intact.'],['Add delicate ingredients','Fold in tofu, greens, or seaweed and warm them through.','Stir gently to keep soft ingredients whole.'],['Season and ladle','Taste, adjust seasoning, and ladle into warm bowls with scallion.','Serve carefully; fresh broth holds heat.']],
    bowl: [['Prepare each component','Rinse the rice, press excess water from tofu, and prep the vegetables.','Dry tofu well for better browning.'],['Cook the rice','Steam jasmine rice until tender and let it rest covered.','Keep the lid on while the rice rests.'],['Brown the main ingredients','Sear tofu or protein and cook vegetables until tender-crisp.','Work in batches to encourage browning.'],['Mix the finishing sauce','Whisk sesame dressing with the menu’s seasonings until smooth.','Add water a teaspoon at a time to loosen it.'],['Assemble the bowl','Spoon rice into a bowl, arrange toppings, and drizzle with dressing.','Finish with sesame and serve warm.']],
    rice: [['Prepare and cool the rice','Use cooked, chilled jasmine rice and separate any clumps.','Day-old rice fries especially well.'],['Prep the additions','Beat the egg and chop scallion, garlic, and the other listed ingredients.','Keep the aromatics close to the stove.'],['Scramble the egg','Heat a wok, quickly scramble the egg, and set it aside.','Pull the egg while just set so it stays tender.'],['Fry the rice','Add a little oil and toss rice over high heat until hot and separated.','Spread rice against the hot pan briefly for light toasting.'],['Finish and serve','Return the egg, add scallion and crisp garlic, season lightly, and serve.','Taste before adding extra soy.']],
    chicken: [['Cut and season','Cut chicken into even bite-size pieces and season according to the menu style.','Pat dry first for a crisp coating.'],['Prepare the coating','Dust pieces lightly with starch and shake away excess.','A thin coating fries more evenly.'],['Fry in small batches','Fry carefully until golden and cooked through.','Do not crowd the pot; verify poultry is fully cooked.'],['Add the signature finish','Toss with scallion and the listed seasoning or sauce while warm.','Add sticky sauces just before serving to preserve crunch.'],['Plate the bites','Arrange on a platter with a small dip or garnish.','Let hot pieces rest briefly before serving.']],
    dessert: [['Gather and measure','Measure the sweet base, red bean, sesame, or matcha called for in the dish.','Chill serving cups or plates for cold desserts.'],['Build the flavor','Toast sesame if needed, then mix it into the sweet base.','Use low heat to protect delicate aromas.'],['Shape or portion','Spoon, shape, or pour the mixture into individual servings.','Keep portions even so they chill consistently.'],['Chill until set','Refrigerate or freeze until the dessert reaches the intended texture.','Cover before chilling to prevent surface drying.'],['Garnish and serve','Add the sesame wafer or final topping and serve neatly.','Let frozen desserts soften briefly for easy scooping.']],
    tea: [['Choose the base','Measure tea, matcha, or sparkling-water ingredients for the serving.','Use fresh, cold water for a clean-tasting brew.'],['Steep or whisk','Steep tea at a gentle temperature or whisk matcha until smooth.','Avoid boiling delicate tea leaves.'],['Prepare the flavor','Slice citrus or measure fruit, floral notes, and sweetener.','Taste the tea before sweetening it.'],['Mix the drink','Combine the tea base with milk, fruit, citrus, or sparkling water as appropriate.','Add sparkling water last to preserve bubbles.'],['Serve with a finish','Pour over ice or serve warm and garnish with the chosen fruit or herb.','Use a chilled glass for iced drinks.']],
    seafood: [['Prepare the seafood','Keep seafood chilled, pat it dry, and prepare vegetables and aromatics.','Use separate utensils for raw seafood and ready-to-eat food.'],['Build the aromatics','Prepare ginger, scallion, garlic, pepper, or broth according to the dish.','Measure everything before the pan or pot gets hot.'],['Cook in stages','Sear, steam, or simmer each ingredient for the time it needs.','Cook seafood through while avoiding unnecessary extra heat.'],['Make the signature finish','Prepare the menu’s butter, soy, or ginger-scallion sauce.','Keep sauces warm but avoid scorching garlic.'],['Plate for sharing','Arrange seafood with rice and vegetables and spoon on the sauce.','Serve hot and follow local seafood safety guidance.']],
    combo: [['Plan the serving order','Choose the noodle, rice, small bites, and portions for the table.','Start longer-cooking dishes first.'],['Prepare the components','Wash and cut garnishes, portion rice, and set out dipping sauces.','Use a tray to keep each component organized.'],['Cook the centerpiece','Prepare the noodles or featured dish using its own cooking method.','Check each component as it finishes.'],['Cook the sides','Warm rice and cook small bites in batches until ready.','Keep hot food covered while finishing the rest.'],['Set the feast','Arrange the dishes family-style with sauces and serving utensils.','Place hot pans on a heat-safe surface.']],
    dumpling: [['Mix the filling','Combine the chosen filling ingredients with ginger, scallion, and seasoning.','Keep the filling chilled while you work.'],['Fill and seal','Add a small spoonful to each wrapper, moisten the edge, and seal firmly.','Avoid overfilling so dumplings stay closed.'],['Choose the cooking method','Pan-sear, steam, or boil according to the selected style.','Use a little space between dumplings.'],['Cook until done','Cook until wrappers are tender and the filling is fully cooked.','Check a sample dumpling before serving the batch.'],['Serve with dip','Plate dumplings with the selected sauce and a little scallion.','Serve while hot with a small dipping bowl.']]
  };
  const extras = extraRecipeSeeds.map(([name,id,image,photoId,description,kind,time]) => ({
    id,name,image,photoId,time:`${time} · Easy`,difficulty:'Easy',
    steps:kitchenSteps[kind].map(([title,action,tip],index)=>[title,`${action} ${description}`,tip])
  }));
  recipes.push(...extras);
  const recipeDetails = Object.fromEntries([
    ['popcorn','4 snack servings','1 lb boneless chicken thighs, 1-inch pieces; 1/2 cup cornstarch; 1 tsp five-spice; 3/4 tsp kosher salt; 1/4 tsp white pepper; neutral oil for frying; 2 scallions; chili salt'],
    ['pan-seared','24 dumplings','12 oz ground pork; 1 cup finely chopped chives; 1 tbsp grated ginger; 1 tbsp soy sauce; 1 tsp sesame oil; 24 round dumpling wrappers; 1 tbsp neutral oil; 1/3 cup water; ginger-soy dip'],
    ['cucumbers','4 side portions','2 English cucumbers; 1/2 tsp kosher salt; 1 small garlic clove, grated; 1 tbsp rice vinegar; 1 tbsp soy sauce; 1 tsp sesame oil; 1 tsp chili oil, to taste; 1 tsp toasted sesame; 1 scallion'],
    ['spring-rolls','8 rolls','8 spring-roll wrappers; 2 cups finely shredded cabbage; 1 medium carrot, julienned; 1 cup sliced shiitake; 1 tsp soy sauce; 1 tsp cornstarch mixed with 1 tsp water; neutral oil for frying; sweet chili sauce'],
    ['scallion-pancake','2 pancakes','2 cups all-purpose flour; 3/4 cup warm water; 1/2 tsp salt; 3 tbsp neutral oil; 4 scallions, thinly sliced; sesame-soy dip'],
    ['five-spice-wings','4 portions','1 1/2 lb chicken wings; 1 tsp five-spice; 3/4 tsp salt; 1 tbsp neutral oil; 2 scallions; chili or plum dipping sauce'],
    ['shrimp-toast','12 pieces','8 oz peeled shrimp; 4 slices soft white bread; 1 tsp grated ginger; 1 scallion; 1 egg white; 1/3 cup sesame seeds; 1 tbsp cornstarch; neutral oil for pan-frying; chili dip'],
    ['seasonal-bao','2 buns','1 cup all-purpose flour; 1 tsp instant yeast; 1 tsp sugar; 1/3 cup warm water; 1 cup chopped seasonal mushrooms and greens; 1 tsp grated ginger; 1 tsp soy sauce; 1 tsp neutral oil'],
    ['dragon-fire-noodles','2 bowls','8 oz fresh wheat noodles; 8 oz thin-sliced beef; 4 cups beef broth; 1 tbsp soy sauce; 1 to 2 tsp chili oil; 2 cups bok choy; 2 scallions; 1 tsp chili crisp'],
    ['silken-path','2 bowls','6 oz wheat noodles; 4 oz shiitake mushrooms; 6 oz soft tofu; 3 cups vegetable broth; 2 tbsp sesame paste or tahini; 1 tbsp soy sauce; 1 tsp grated ginger; 2 scallions'],
    ['golden-chill-udon','2 bowls','12 oz udon noodles; 2 tbsp sesame paste; 1 tbsp soy sauce; 1 tbsp lemon or yuzu juice; 1 tbsp water; 1/2 cucumber; 1 nori sheet; 1 tsp sesame seeds'],
    ['imperial-hot-sour','4 bowls','6 cups vegetable broth; 8 oz soft tofu; 1 cup sliced shiitake; 1/2 cup bamboo shoots; 1 egg, beaten; 2 tbsp black vinegar; 1 tbsp soy sauce; 1 tsp white pepper; 1 tsp ginger; 2 scallions'],
    ['spicy-wonton-soup','4 bowls','8 oz ground pork; 20 wonton wrappers; 6 cups chicken broth; 1 tbsp soy sauce; 1 tbsp chili oil, to taste; 1 garlic clove; 1 tsp grated ginger; 2 cups leafy greens; 2 scallions'],
    ['char-siu-bowl','2 bowls','12 oz pork tenderloin; 2 tbsp soy sauce; 1 tbsp honey; 1 tsp five-spice; 1 garlic clove; 1 cup jasmine rice; 2 cups seasonal greens; 1 tsp sesame seeds'],
    ['mapo-tofu','3 bowls','14 oz firm tofu; 6 oz ground pork or plant-based mince; 1 tbsp chili-bean paste; 1 tsp grated ginger; 1 garlic clove; 1 cup broth; 1 tsp soy sauce; 2 scallions; 2 cups cooked rice'],
    ['dragon-beef-bowl','2 bowls','12 oz flank steak, thinly sliced; 1 cup jasmine rice; 1 tbsp soy sauce; 1 tsp cornstarch; 1 tsp grated ginger; 1 garlic clove; 1 cup broccoli; 1 scallion; 1 tsp sesame seeds'],
    ['garlic-prawns','2 portions','12 oz peeled prawns; 4 garlic cloves, thinly sliced; 1 tbsp neutral oil; 1 tbsp butter; 1 tsp soy sauce; 1 scallion; 1/2 lemon; 1 cup cooked jasmine rice'],
    ['chili-crab-claws','2 portions','1 1/2 lb crab claws, thawed if frozen; 1 tbsp neutral oil; 2 garlic cloves; 1 tbsp ginger; 2 tbsp chili sauce; 1 tbsp soy sauce; 1 tsp rice vinegar; 2 scallions'],
    ['ginger-steamed-fish','2 portions','2 white-fish fillets, 5 to 6 oz each; 2 tbsp thin-sliced ginger; 2 scallions; 1 tbsp soy sauce; 1 tsp sesame oil; 1 tbsp neutral oil; 1 cup jasmine rice; 2 cups greens'],
    ['seafood-fried-rice','3 portions','3 cups cooked chilled jasmine rice; 8 oz mixed shrimp and scallops; 2 eggs; 2 scallions; 1 garlic clove; 1 tbsp soy sauce; 1 tbsp neutral oil; 1 cup peas and diced carrots'],
    ['tart-seasoned-greens','4 sides','1 lb seasonal greens; 1 tbsp neutral oil; 1 garlic clove; 1 tsp soy sauce; 1 tsp sesame oil; 1 tsp toasted sesame; pinch of salt'],
    ['sweet-sin','4 portions','1 cup black sesame paste; 3 cups milk or oat milk; 3 tbsp sugar; 2 tbsp cornstarch; 1/4 cup water; 4 sesame wafers'],
    ['jade-pillows','12 sweets','1 cup glutinous rice flour; 1/2 cup warm water; 1/2 cup sweetened red bean paste; 1/4 cup toasted sesame; 1 tbsp sugar; cornstarch for dusting'],
    ['seafood-boil','2 to 3 sharing portions','1 lb crab legs; 1 lb shell-on shrimp; 1 lb small potatoes; 2 ears corn, quartered; 4 tbsp butter; 3 garlic cloves; 1 tbsp Old Bay-style seasoning; 1 lemon'],
    ['peking-duck','4 sharing portions','1 whole 4 to 5 lb duck; 1 tbsp kosher salt; 1 tbsp honey; 1 tbsp rice vinegar; 12 mandarin pancakes; 1 cucumber; 4 scallions; hoisin sauce'],
    ['empress-comfort','2 bowls','6 oz wheat noodles; 4 cups chicken broth; 8 oz roast pork, sliced; 1/2 cup bamboo shoots; 2 eggs; 1 tbsp soy sauce; 1 tsp ginger; 2 scallions'],
    ['lotus-root-pork','4 bowls','1 lb pork shoulder, cubed; 1 medium lotus root, sliced; 6 cups chicken broth; 1 tbsp ginger; 2 scallions; 1 tsp salt; 1 tsp white pepper'],
    ['tofu-seaweed-soup','4 bowls','6 cups light vegetable broth; 10 oz silken tofu, cubed; 1/2 cup dried wakame, rehydrated; 1 tsp grated ginger; 1 tbsp soy sauce; 2 scallions'],
    ['golden-veggie-bowl','2 bowls','1 cup jasmine rice; 8 oz firm tofu; 2 cups seasonal vegetables; 1 tbsp sesame paste; 1 tbsp soy sauce; 1 tsp rice vinegar; 1 tsp sesame oil; 1 tsp sesame seeds'],
    ['moonlight-fried-rice','2 portions','2 cups chilled jasmine rice; 2 eggs; 2 scallions; 2 garlic cloves, thinly sliced; 1 tbsp soy sauce; 1 tbsp neutral oil; pinch of white pepper'],
    ['mini-noodle-bowl','1 bowl','3 oz wheat noodles; 2 cups mild chicken or vegetable broth; 2 oz sliced roast chicken or tofu; 1/2 cup bok choy; 1 scallion; 1 tsp soy sauce'],
    ['popcorn-chicken-bites','1 child portion','4 oz boneless chicken; 2 tbsp cornstarch; pinch of mild five-spice; pinch of salt; 1 tbsp neutral oil for air-frying or shallow-frying; 1 tbsp mild dip'],
    ['kids-fried-rice-cup','1 child portion','3/4 cup cooked jasmine rice; 1 egg; 1 tbsp peas and diced carrots; 1 scallion; 1 tsp neutral oil; 1/2 tsp soy sauce'],
    ['panda-dessert','1 dessert','1 scoop vanilla ice cream; 1 tbsp chocolate sauce; 2 chocolate chips; 1 small cookie for ears; 1 tsp whipped cream'],
    ['noodle-popcorn-chicken','1 combo','1 small serving wheat noodles; 2 cups mild broth; 3 oz chicken; 1 tbsp cornstarch; 1/2 cup bok choy; 1 scallion; 1 tsp soy sauce'],
    ['small-bite-drink','1 pairing','1 prepared small-plate dish from the current menu; 1 prepared tea or soft drink from the current menu; optional garnish listed on the selected items'],
    ['family-feast','4 sharing portions','8 oz dumplings; 2 noodle bowls; 2 cups fried rice; 1 lb shared vegetables or small bites; 2 dipping sauces; scallions and sesame for garnish'],
    ['emperor-midnight-bowl','2 bowls','6 oz seasonal wheat noodles; 4 cups house broth; 8 oz rotating seasonal protein or tofu; 2 cups seasonal vegetables; 1 tsp chili oil; 2 scallions'],
    ['red-moon-ice-cream','4 scoops','2 cups heavy cream; 1 cup whole milk; 1/2 cup sweetened red bean paste; 1/3 cup sugar; 1 tsp vanilla; 4 sesame wafers'],
    ['wolfberry-chrysanthemum-tea','2 mugs','2 tsp dried chrysanthemum flowers; 1 tbsp dried wolfberries; 2 cups hot water; honey to taste; 2 lemon slices, optional'],
    ['jade-matcha-latte','2 drinks','2 tsp ceremonial or culinary matcha; 2 tbsp hot water; 1 1/2 cups milk or oat milk; 1 to 2 tsp honey; ice, optional'],
    ['lychee-sparkler','2 glasses','1 cup lychee juice; 1 cup sparkling water, chilled; 1 tbsp lime juice; 1 tsp simple syrup, optional; 1/2 cup lychee fruit; ice'],
    ['mandarin-blossom-cold-brew','2 glasses','2 tbsp loose jasmine or oolong tea; 2 cups cold water; 1 mandarin, juiced; 1 tsp honey, optional; ice'],
    ['lobster-ginger-hot-pot','3 to 4 sharing portions','1 lobster tail, split; 8 oz shrimp; 6 oz firm tofu; 2 cups napa cabbage; 1 cup sliced mushrooms; 6 cups seafood broth; 2 tbsp ginger; 2 scallions'],
    ['black-pepper-wagyu-clay-pot','2 portions','10 oz wagyu or well-marbled beef, sliced; 1 cup sliced mushrooms; 1 tbsp coarsely cracked black pepper; 1 tbsp soy sauce; 1 tsp cornstarch; 2 scallions; 1 cup jasmine rice'],
    ['crispy-whole-sea-bass-feast','3 to 4 sharing portions','1 cleaned whole sea bass, 1 1/2 to 2 lb; 2 tbsp cornstarch; 1 tbsp grated ginger; 2 scallions; 2 tbsp soy sauce; neutral oil for frying; 2 cups jasmine rice; 2 cups seasonal greens'],
    ['custom-soup-noodles','2 bowls','6 oz noodles; 4 cups chosen broth; 8 oz chosen protein or tofu; 2 cups chosen vegetables; 1 to 2 tsp chosen chili oil; 2 selected extras; scallions for garnish'],
    ['custom-dumplings','20 dumplings','20 dumpling wrappers; 10 oz chosen filling; 1 tsp ginger; 1 scallion; 1 tsp soy sauce; 1 tsp sesame oil; 1/3 cup water for steaming or pan-searing'],
    ['custom-tea','2 drinks','2 tea bags or 2 tsp loose tea; 2 cups water or milk; 1/2 cup chosen fruit; 1 to 2 tsp chosen sweetener; ice, optional; selected garnish'],
    ['custom-dessert','2 portions','2 cups chosen dessert base; 1/2 cup chosen fruit or red bean; 2 tbsp chosen sauce; 1/4 cup selected toppings; garnish as desired']
  ].map(([id,serves,ingredients])=>[id,{serves,ingredients:ingredients.split('; '),tools:({
    popcorn:'chef knife; cutting board; heavy pot or deep fryer; clip-on thermometer; spider or tongs; wire rack; paper towels',
    'pan-seared':'mixing bowl; chef knife; cutting board; measuring spoons; skillet with lid; small bowl for dip; spatula',
    cucumbers:'chef knife; cutting board; flat cleaver or rolling pin; colander; mixing bowl; whisk or fork; serving plate',
    'spring-rolls':'chef knife; cutting board; skillet or wok; mixing bowl; pastry brush; heavy pot or deep fryer; tongs; wire rack',
    'scallion-pancake':'mixing bowl; measuring cup; rolling pin; pastry brush; skillet; spatula; chef knife',
    'five-spice-wings':'sheet pan; wire rack; oven; instant-read thermometer; mixing bowl; tongs; chef knife',
    'shrimp-toast':'food processor; chef knife; cutting board; mixing bowl; shallow dish; skillet; spatula; wire rack',
    'seasonal-bao':'mixing bowl; measuring cup; chef knife; cutting board; skillet; parchment squares; steamer basket with lid',
    'dragon-fire-noodles':'chef knife; cutting board; stockpot; wok or skillet; noodle strainer; ladle; thermometer',
    'silken-path':'chef knife; cutting board; stockpot; skillet; whisk; saucepan; noodle strainer; ladle',
    'golden-chill-udon':'stockpot; colander; mixing bowl; whisk; chef knife; cutting board; citrus juicer',
    'imperial-hot-sour':'chef knife; cutting board; stockpot; mixing bowl; whisk; ladle; thermometer',
    'spicy-wonton-soup':'mixing bowl; chef knife; cutting board; stockpot; small bowl of water; slotted spoon; ladle',
    'char-siu-bowl':'mixing bowl; chef knife; cutting board; roasting tray; pastry brush; rice cooker or saucepan; thermometer',
    'mapo-tofu':'chef knife; cutting board; wok or deep skillet; spatula; saucepan or rice cooker; measuring spoons',
    'dragon-beef-bowl':'chef knife; cutting board; mixing bowl; wok or skillet; rice cooker; spatula; tongs',
    'garlic-prawns':'chef knife; cutting board; skillet; tongs; measuring spoons; saucepan or rice cooker',
    'chili-crab-claws':'chef knife; cutting board; wok with lid; tongs; seafood crackers; serving platter; food thermometer',
    'ginger-steamed-fish':'steamer with lid; heat-safe plate; chef knife; cutting board; small saucepan; rice cooker; thermometer',
    'seafood-fried-rice':'wok or large skillet; spatula; chef knife; cutting board; mixing bowl; rice cooker; food thermometer',
    'tart-seasoned-greens':'chef knife; cutting board; wok or skillet; tongs; small mixing bowl; serving plate',
    'sweet-sin':'medium saucepan; whisk; measuring cups; small bowls; fine-mesh sieve; refrigerator',
    'jade-pillows':'mixing bowl; measuring cup; steamer basket; parchment; small saucepan; slotted spoon; tray for dusting',
    'seafood-boil':'large stockpot; colander; seafood crackers; tongs; heat-safe serving tray; instant-read thermometer',
    'peking-duck':'roasting rack; roasting pan; oven; instant-read thermometer; small saucepan; chef knife; carving board',
    'empress-comfort':'chef knife; cutting board; stockpot; noodle strainer; rice cooker; ladle; saucepan for eggs',
    'lotus-root-pork':'chef knife; cutting board; vegetable brush; stockpot; ladle; tongs',
    'tofu-seaweed-soup':'chef knife; cutting board; small bowl for soaking seaweed; saucepan; ladle; measuring spoons',
    'golden-veggie-bowl':'chef knife; cutting board; rice cooker; skillet; mixing bowl; whisk; spatula',
    'moonlight-fried-rice':'wok or skillet; spatula; chef knife; cutting board; mixing bowl; rice cooker',
    'mini-noodle-bowl':'small saucepan; chef knife; cutting board; noodle strainer; ladle; small serving bowl',
    'popcorn-chicken-bites':'chef knife; cutting board; mixing bowl; air fryer or skillet; tongs; instant-read thermometer',
    'kids-fried-rice-cup':'small wok or skillet; spatula; chef knife; cutting board; small bowl; rice cooker',
    'panda-dessert':'ice-cream scoop; chilled dessert bowl; small spoon; piping bag or spoon for cream; freezer',
    'noodle-popcorn-chicken':'chef knife; cutting board; stockpot; skillet or air fryer; noodle strainer; tongs; serving bowl',
    'small-bite-drink':'serving plate; tea cup or glass; small garnish bowl; serving tray',
    'family-feast':'stockpot; skillet; steamer; rice cooker; chef knife; cutting board; serving platter; tongs',
    'emperor-midnight-bowl':'chef knife; cutting board; stockpot; skillet; noodle strainer; ladle; serving bowls',
    'red-moon-ice-cream':'medium saucepan; whisk; measuring cups; ice-cream maker or freezer-safe container; spatula; scoop',
    'wolfberry-chrysanthemum-tea':'kettle; teapot with infuser; measuring spoon; tea strainer; mugs',
    'jade-matcha-latte':'kettle; matcha bowl; bamboo whisk or small whisk; measuring spoon; milk frother; glasses',
    'lychee-sparkler':'measuring cup; citrus juicer; bar spoon; pitcher; chilled glasses',
    'mandarin-blossom-cold-brew':'jar with lid; fine-mesh tea strainer; citrus juicer; measuring spoon; refrigerator',
    'lobster-ginger-hot-pot':'large hot-pot or stockpot; chef knife; cutting board; tongs; ladle; instant-read thermometer; seafood crackers',
    'black-pepper-wagyu-clay-pot':'chef knife; cutting board; mixing bowl; heavy skillet or clay pot; tongs; rice cooker; thermometer',
    'crispy-whole-sea-bass-feast':'chef knife; cutting board; heavy pot or deep fryer; thermometer; wire rack; tongs; steamer or rice cooker',
    'custom-soup-noodles':'chef knife; cutting board; stockpot; skillet; noodle strainer; ladle; two serving bowls',
    'custom-dumplings':'mixing bowl; chef knife; cutting board; skillet with lid or steamer; small bowl of water; tongs',
    'custom-tea':'kettle; teapot or shaker; measuring cup; citrus juicer; bar spoon; two glasses',
    'custom-dessert':'mixing bowl; measuring cups; whisk; small saucepan; dessert cups; refrigerator or freezer'
  })[id].split('; ')}]));
  recipes.forEach(recipe=>{const detail=recipeDetails[recipe.id];if(!detail)throw new Error(`Missing ingredient/tool guide for ${recipe.id}`);Object.assign(recipe,detail)});
  const difficultyById = {
    Easy:['cucumbers','silken-path','golden-chill-udon','imperial-hot-sour','garlic-prawns','tart-seasoned-greens','sweet-sin','empress-comfort','tofu-seaweed-soup','golden-veggie-bowl','moonlight-fried-rice','mini-noodle-bowl','popcorn-chicken-bites','kids-fried-rice-cup','panda-dessert','small-bite-drink','red-moon-ice-cream','wolfberry-chrysanthemum-tea','jade-matcha-latte','lychee-sparkler'],
    Medium:['popcorn','pan-seared','spring-rolls','five-spice-wings','shrimp-toast','dragon-fire-noodles','spicy-wonton-soup','char-siu-bowl','mapo-tofu','dragon-beef-bowl','chili-crab-claws','ginger-steamed-fish','seafood-fried-rice','lotus-root-pork','noodle-popcorn-chicken','custom-soup-noodles','custom-dumplings','custom-tea','jade-pillows','mandarin-blossom-cold-brew'],
    Hard:['scallion-pancake','seasonal-bao','seafood-boil','peking-duck','family-feast','emperor-midnight-bowl','lobster-ginger-hot-pot','black-pepper-wagyu-clay-pot','crispy-whole-sea-bass-feast','custom-dessert']
  };
  const hardIds = new Set(difficultyById.Hard);
  const mediumIds = new Set(difficultyById.Medium);
  recipes.forEach(recipe => {
    recipe.difficulty = hardIds.has(recipe.id) ? 'Hard' : mediumIds.has(recipe.id) ? 'Medium' : 'Easy';
    recipe.time = recipe.time.replace(/ · (Easy|Medium|Hands-on|Advanced)$/, '');
    recipe.time += ` · ${recipe.difficulty}`;
  });
  const expectedCounts = {Easy:20,Medium:20,Hard:10};
  const ratingsKey = 'forbidden-bite-cookbook-ratings-v1';
  const bookmarksKey = 'forbidden-bite-cookbook-bookmarks-v1';
  const cookNextKey = 'forbidden-bite-cook-next-v1';
  const readRecipeList = key => { try { const value=JSON.parse(localStorage.getItem(key)||'[]'); return Array.isArray(value)?value.filter(id=>recipes.some(recipe=>recipe.id===id)):[]; } catch { return []; } };
  const saveRecipeList = (key, ids) => { try { localStorage.setItem(key,JSON.stringify(ids)); } catch {} };
  function renderPersonalLists() {
    [[bookmarkList,bookmarksKey,'No bookmarks yet.'],[cookNextList,cookNextKey,'Your cooking queue is empty.']].forEach(([host,key,empty])=>{
      if(!host)return;host.replaceChildren();const ids=readRecipeList(key);if(!ids.length){const note=document.createElement('p');note.textContent=empty;host.append(note);return;}
      ids.forEach(id=>{const recipe=recipes.find(item=>item.id===id);if(!recipe)return;const item=document.createElement('div');item.className='recipe-saved-row';const open=document.createElement('button');open.type='button';open.className='recipe-saved-open';open.textContent=recipe.name;open.addEventListener('click',()=>{const index=recipes.findIndex(entry=>entry.id===id);renderSelected(index);inside.hidden=false;cover.hidden=true;});const remove=document.createElement('button');remove.type='button';remove.className='recipe-saved-remove';remove.textContent='Remove';remove.setAttribute('aria-label',`Remove ${recipe.name} from this list`);remove.addEventListener('click',()=>{saveRecipeList(key,readRecipeList(key).filter(entry=>entry!==id));renderPersonalLists();});item.append(open,remove);host.append(item);});
    });
  }
  const loadRatings = () => { try { return JSON.parse(localStorage.getItem(ratingsKey) || '{}'); } catch { return {}; } };
  const saveRating = (id, value) => { const ratings=loadRatings(); ratings[id]=value; try { localStorage.setItem(ratingsKey,JSON.stringify(ratings)); } catch {} };
  const levelOrder = {Easy:0,Medium:1,Hard:2};
  recipes.sort((a,b)=>levelOrder[a.difficulty]-levelOrder[b.difficulty]);
  function renderRecipe(recipe, selectedIndex, direction = '') {
    const turningPage = direction ? lesson.cloneNode(true) : null;
    choices.querySelectorAll('.recipe-choice').forEach((item, index) => item.setAttribute('aria-pressed', String(index === selectedIndex)));
    lesson.replaceChildren();
    const head = document.createElement('div'); head.className='recipe-lesson-head';
    const titleWrap = document.createElement('div'); const title = document.createElement('h3'); title.textContent=recipe.name;
    const meta = document.createElement('p'); meta.textContent=`5 photo steps · ${recipe.time}`; titleWrap.append(title,meta);
    const folio=document.createElement('span');folio.className='recipe-step-number';folio.textContent=`${String(selectedIndex+1).padStart(2,'0')} · ${recipe.difficulty.toUpperCase()}`;
    const rating=document.createElement('div');rating.className='recipe-rating';
    const ratingLabel=document.createElement('span');ratingLabel.className='recipe-rating-label';ratingLabel.textContent='Rate this recipe';
    const stars=document.createElement('div');stars.className='recipe-rating-stars';stars.setAttribute('role','group');stars.setAttribute('aria-label',`Rate ${recipe.name} from one to five stars`);
    const savedRating=loadRatings()[recipe.id] || 0;
    const personalActions=document.createElement('div');personalActions.className='recipe-personal-actions';
    const bookmark=document.createElement('button');bookmark.type='button';bookmark.className='recipe-personal-action';const bookmarkIds=readRecipeList(bookmarksKey);bookmark.textContent=bookmarkIds.includes(recipe.id)?'Bookmarked':'Bookmark recipe';bookmark.setAttribute('aria-pressed',String(bookmarkIds.includes(recipe.id)));bookmark.addEventListener('click',()=>{const ids=readRecipeList(bookmarksKey),next=ids.includes(recipe.id)?ids.filter(id=>id!==recipe.id):[recipe.id,...ids];saveRecipeList(bookmarksKey,next);bookmark.textContent=next.includes(recipe.id)?'Bookmarked':'Bookmark recipe';bookmark.setAttribute('aria-pressed',String(next.includes(recipe.id)));renderPersonalLists();});
    const queueButton=document.createElement('button');queueButton.type='button';queueButton.className='recipe-personal-action recipe-queue-action';const queueIds=readRecipeList(cookNextKey);queueButton.textContent=queueIds.includes(recipe.id)?'In cook-next list':'Cook this next';queueButton.setAttribute('aria-pressed',String(queueIds.includes(recipe.id)));queueButton.addEventListener('click',()=>{const ids=readRecipeList(cookNextKey),next=ids.includes(recipe.id)?ids.filter(id=>id!==recipe.id):[...ids,recipe.id];saveRecipeList(cookNextKey,next);queueButton.textContent=next.includes(recipe.id)?'In cook-next list':'Cook this next';queueButton.setAttribute('aria-pressed',String(next.includes(recipe.id)));renderPersonalLists();});
    personalActions.append(bookmark,queueButton);
    const ratingStatus=document.createElement('small');ratingStatus.className='recipe-rating-status';ratingStatus.setAttribute('aria-live','polite');ratingStatus.textContent=savedRating?`Your rating: ${savedRating} of 5 · saved on this device`:'Your cookbook rating';
    const drawStars=selected=>{stars.replaceChildren();for(let value=1;value<=5;value++){const star=document.createElement('button');star.type='button';star.className='recipe-rating-star';star.textContent=value<=selected?'★':'☆';star.setAttribute('aria-label',`${value} ${value===1?'star':'stars'}`);star.setAttribute('aria-pressed',String(value===selected));star.addEventListener('click',()=>{saveRating(recipe.id,value);drawStars(value);ratingStatus.textContent=`Your rating: ${value} of 5 · saved on this device`;});stars.append(star);}};
    drawStars(savedRating);
    rating.append(ratingLabel,stars,ratingStatus);
    const headSide=document.createElement('div');headSide.className='recipe-page-mark';headSide.append(folio,rating,personalActions);head.append(titleWrap,headSide);
    const essentials=document.createElement('section');essentials.className='recipe-essentials';essentials.setAttribute('aria-label',`Ingredients and tools for ${recipe.name}`);
    const yieldCard=document.createElement('div');yieldCard.className='recipe-yield';const yieldLabel=document.createElement('span');yieldLabel.textContent='MAKES';const yieldValue=document.createElement('strong');yieldValue.textContent=recipe.serves;yieldCard.append(yieldLabel,yieldValue);
    const ingredientCard=document.createElement('section');ingredientCard.className='recipe-list-card';const ingredientHeading=document.createElement('h4');ingredientHeading.textContent='Ingredients';const ingredients=document.createElement('ul');recipe.ingredients.forEach(item=>{const li=document.createElement('li');li.textContent=item;ingredients.append(li)});ingredientCard.append(ingredientHeading,ingredients);
    const toolCard=document.createElement('section');toolCard.className='recipe-list-card recipe-tools-card';const toolHeading=document.createElement('h4');toolHeading.textContent='Tools you’ll need';const tools=document.createElement('ul');recipe.tools.forEach(item=>{const li=document.createElement('li');li.textContent=item;tools.append(li)});toolCard.append(toolHeading,tools);
    essentials.append(yieldCard,ingredientCard,toolCard);lesson.append(essentials);
    const stepsHeading=document.createElement('h4');stepsHeading.className='recipe-steps-heading';stepsHeading.textContent='The illustrated method · tap any photo for the detailed step';lesson.append(stepsHeading);
    const grid=document.createElement('div');grid.className='recipe-step-grid';
    recipe.steps.forEach((step,index)=>{
      const card=document.createElement('article');card.className='recipe-step-card';
      const photoButton=document.createElement('button');photoButton.type='button';photoButton.className='recipe-step-photo-button';photoButton.setAttribute('aria-label',`Open detailed instructions for ${recipe.name}, step ${index+1}: ${step[0]}`);
      const picture=document.createElement('img');picture.className='recipe-step-picture';picture.alt=`Tap to read detailed instructions for ${recipe.name}, step ${index+1}: ${step[0]}`;picture.loading='lazy';picture.decoding='async';picture.src=`/assets/forbidden_bite/recipe-${recipe.photoId || recipe.id}-${String(index+1).padStart(2,'0')}.webp`;photoButton.append(picture);
      const photoHint=document.createElement('span');photoHint.className='recipe-step-photo-hint';photoHint.textContent='Tap photo · full step';photoButton.append(photoHint);photoButton.addEventListener('click',()=>openStepDetails(recipe,step,index,picture.currentSrc||picture.src));
      const copy=document.createElement('div');copy.className='recipe-step-copy';const number=document.createElement('span');number.className='recipe-step-number';number.textContent=`Step ${index+1} of 5`;
      const heading=document.createElement('h4');heading.textContent=step[0];const text=document.createElement('p');text.textContent=step[1];const tip=document.createElement('small');tip.className='recipe-step-tip';tip.textContent=`Chef’s note · ${step[2]}`;copy.append(number,heading,text,tip);card.append(photoButton,copy);grid.append(card);
    });
    lesson.prepend(head);lesson.append(grid);
    if (turningPage) {
      turningPage.removeAttribute('id');
      turningPage.classList.add('recipe-page-turner', `turn-${direction}`);
      turningPage.setAttribute('aria-hidden', 'true');
      turningPage.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
      lesson.append(turningPage);
      turningPage.addEventListener('animationend', () => turningPage.remove(), { once: true });
      window.setTimeout(() => turningPage.remove(), 750);
    }
    if (pageLabel) pageLabel.textContent = `Page ${selectedIndex + 1} of ${recipes.length} · ${recipe.difficulty}`;
    if (tocPageNumber) tocPageNumber.textContent = String(selectedIndex + 1).padStart(2,'0');
  }
  recipes.forEach((recipe,index)=>{
    const button=document.createElement('button');button.type='button';button.className='recipe-choice';button.dataset.recipe=recipe.id;button.setAttribute('aria-pressed',String(index===0));
    const image=document.createElement('img');image.src=`/assets/forbidden_bite/${recipe.photoId ? `recipe-${recipe.photoId}-05.webp` : recipe.image}`;image.alt='';image.loading='lazy';image.decoding='async';
    const info=document.createElement('span');const title=document.createElement('strong');title.textContent=recipe.name;const meta=document.createElement('small');meta.textContent=`${String(index+1).padStart(2,'0')} · ${recipe.difficulty} · ${recipe.time.split(' · ')[0]}`;info.append(title,meta);button.append(image,info);
    choices.append(button);
  });
  ['Easy','Medium','Hard'].forEach(level=>{const first=choices.querySelector(`[data-recipe="${difficultyById[level][0]}"]`);if(!first)return;const label=document.createElement('p');label.className='recipe-level-heading';label.textContent=`${level} · ${expectedCounts[level]} recipes`;choices.insertBefore(label,first);});
  let selectedRecipe = 0;
  const renderSelected = (index, direction = '') => {
    selectedRecipe = (index + recipes.length) % recipes.length;
    renderRecipe(recipes[selectedRecipe],selectedRecipe,direction);
  };
  renderPersonalLists();
  // Every contents entry turns to the selected recipe page.
  choices.querySelectorAll('.recipe-choice').forEach((button,index)=>{
    button.addEventListener('click',()=>renderSelected(index,index===selectedRecipe?'':index>selectedRecipe?'next':'previous'));
  });
  searchInput?.addEventListener('input',()=>{
    const query=searchInput.value.trim().toLowerCase();
    choices.querySelectorAll('.recipe-choice').forEach(button=>{button.hidden=!button.textContent.toLowerCase().includes(query)});
  });
  previousPage?.addEventListener('click',()=>renderSelected(selectedRecipe-1,'previous'));
  nextPage?.addEventListener('click',()=>renderSelected(selectedRecipe+1,'next'));
  cover.addEventListener('click',()=>{
    inside.hidden=false;
    if(openShortcut)openShortcut.innerHTML='Close the cookbook <span aria-hidden="true">×</span>';
    cover.setAttribute('aria-expanded','true');
    cover.classList.add('is-opening');
    window.setTimeout(()=>{cover.hidden=true;cover.classList.remove('is-opening');choices.querySelector('.recipe-choice')?.focus();},620);
  });
  openShortcut?.addEventListener('click',()=>{
    if(inside.hidden)cover.click();else closeBook?.click();
  });
  document.querySelectorAll('[data-open-cookbook]').forEach(link=>link.addEventListener('click',()=>{
    if(inside.hidden)window.setTimeout(()=>{if(inside.hidden)cover.click()},0);
  }));
  closeBook?.addEventListener('click',()=>{
    cover.hidden=false;
    inside.hidden=true;
    if(openShortcut)openShortcut.innerHTML='Open the cookbook <span aria-hidden="true">→</span>';
    cover.setAttribute('aria-expanded','false');
    cover.focus();
  });
  renderRecipe(recipes[0],0);
})();

(()=>{
  'use strict';
  window.ForbiddenBiteSecrets=[
    {id:'jade',title:'The Jade Lantern',art:'🏮',recipe:'In one submitted order, include Forbidden Popcorn Chicken, Smashed Cucumbers and Pork & Chive Dumplings.',matches:n=>['forbidden popcorn chicken','smashed cucumbers','pork chive dumplings'].every(x=>n.some(y=>y.includes(x)))},
    {id:'moon',title:'Moonlit Table',art:'🌙',recipe:'In one submitted order, include noodles or udon, a tea or matcha drink, and pudding, ice cream or Sweet Sin.',matches:n=>n.some(x=>/noodle|udon/.test(x))&&n.some(x=>/\btea\b|matcha/.test(x))&&n.some(x=>/pudding|ice cream|sweet sin/.test(x))},
    {id:'dragon',title:'Pearl Dragon Feast',art:'🐉',recipe:'In one submitted order, include lobster or crab, shrimp, prawns or seafood, and greens or bok choy. A seafood dish can count toward more than one ingredient group.',matches:n=>n.some(x=>/lobster|crab/.test(x))&&n.some(x=>/shrimp|prawns|seafood/.test(x))&&n.some(x=>/greens|bok choy/.test(x))}
  ];
})();

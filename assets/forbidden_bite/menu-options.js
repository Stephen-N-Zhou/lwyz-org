(() => {
  'use strict';
  function classify(label) {
    const fee=Number(label.match(/\+\s*\$\s*(\d+(?:\.\d+)?)/)?.[1]||0);
    const clean=label.replace(/\s*\+\s*\$\s*\d+(?:\.\d+)?/,'').replace(/\s+available$/i,'');
    return {label,clean,fee};
  }
  function groups(dish) {
    const options=(Array.isArray(dish.options)?dish.options:[]).filter(value=>typeof value==='string').map(classify);
    const result=[];
    if(dish.name==='Garlic Lobster'){
      const prep=options.filter(o=>/^(plain|garlic|fried)$/i.test(o.clean));
      const cut=options.filter(o=>/^(tail|claws)$/i.test(o.clean));
      if(prep.length)result.push({label:'Preparation',options:prep});
      if(cut.length)result.push({label:'Serving style',options:cut,optional:true});
      return result;
    }
    const extras=options.filter(o=>/^add\s/i.test(o.label)||/\s+available$/i.test(o.label));
    const protein=options.filter(o=>o.fee>0&&!extras.includes(o));
    const choices=options.filter(o=>!extras.includes(o)&&!protein.includes(o));
    if(protein.length)result.push({label:'Protein',options:protein,optional:true});
    if(choices.length>1)result.push({label:'Preparation or flavor',options:choices});
    if(extras.length)result.push({label:'Extras',options:extras,extra:true});
    return result;
  }
  function total(base,selected,quantity) {
    const unit=Number(base)+selected.reduce((sum,option)=>sum+Number(option.fee||0),0);
    return Math.round(unit*Math.max(1,Math.min(10,Math.floor(Number(quantity)||1)))*100)/100;
  }
  window.ForbiddenBiteOptions={groups,total};
})();

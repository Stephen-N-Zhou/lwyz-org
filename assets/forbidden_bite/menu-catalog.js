(() => {
  'use strict';
  const slug = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const normalize = value => slug(value).replace(/-/g,' ');
  let pending;
  function load() {
    if (!pending) pending = fetch('/assets/forbidden_bite/menu.json?v=catalog-1').then(response => {
      if (!response.ok) throw new Error('Menu unavailable');
      return response.json();
    }).then(menu => {
      const monthly = window.ForbiddenBiteMonthlyMenu?.current();
      const sections = menu.sections.filter(section => section.name !== 'Limited-Time Deals').map(section => ({name:section.name, items:section.items}));
      if (monthly) {
        sections.push({name:monthly.title, id:'seasonal', items:monthly.monthlySpecialties || []});
        sections.push({name:'Limited-Time Deals', id:'limited-time', items:monthly.limitedTimeDeals || []});
      }
      const groups = sections.map(section => ({id:section.id || (section.name === 'Hot Pot & Shared Pots' ? 'hot-pot' : slug(section.name)), name:section.name, items:section.items}));
      const dishes = groups.flatMap(group => group.items.map(dish => ({...dish, section:group.name, sectionId:group.id})));
      return {groups, dishes, offer:menu.guest_offer, month:monthly};
    }).catch(error => {pending = null; throw error});
    return pending;
  }
  const matches = (dish, query) => normalize(query).split(' ').filter(Boolean).every(word => normalize([dish.name,dish.description,dish.section,...(dish.tags || []),...(dish.options || [])].join(' ')).includes(word));
  window.ForbiddenBiteCatalog = {load, slug, matches};
})();

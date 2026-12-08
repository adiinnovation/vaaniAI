const VaaniHistory = (() => {
  const KEY = "vaani-ai-history-v1";
  function all(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []}}
  function save(items){localStorage.setItem(KEY,JSON.stringify(items))}
  function add(original, translated, from, to, favourite=false){
    if(!original || !translated) return;
    const items=all(); items.unshift({id:Date.now()+"-"+Math.random().toString(36).slice(2,7),original,translated,from,to,favourite,createdAt:new Date().toISOString()});
    save(items.slice(0,150));
  }
  function toggle(id){save(all().map(x=>x.id===id?{...x,favourite:!x.favourite}:x))}
  function remove(id){save(all().filter(x=>x.id!==id))}
  function clear(){save([])}
  return {all,add,toggle,remove,clear};
})();
/* Store each browser-history entry separately, including repeated visits to one route. */
((root,factory)=>{
  if(typeof module==='object'&&module.exports)module.exports=factory;
  else root.createPortfolioNavigation=factory;
})(typeof window==='undefined'?globalThis:window,({history,location,storage})=>{
  const storageKey='portfolio.navigation.v1';
  let records={};
  try{records=JSON.parse(storage.getItem(storageKey)||'{}');}catch{}
  if(!records||typeof records!=='object'||Array.isArray(records))records={};
  let serial=0;
  const newKey=()=>Date.now().toString(36)+'-'+(++serial)+'-'+Math.random().toString(36).slice(2,9);
  const install=key=>history.replaceState({...history.state,portfolioEntry:key},'',location.href);
  let key=history.state?.portfolioEntry||newKey();
  let hash=location.hash||'#home';
  install(key);
  history.scrollRestoration='manual';
  const persist=()=>{try{storage.setItem(storageKey,JSON.stringify(records));}catch{}};
  return {
    get hash(){return hash;},
    capture(snapshot){
      records[key]={...snapshot};
      const keys=Object.keys(records);
      if(keys.length>100)delete records[keys[0]];
      persist();
    },
    read(){return records[key]?{...records[key]}:null;},
    start(nextHash,{traverse=false,replace=false}={}){
      if(traverse){
        let destination=history.state?.portfolioEntry;
        // A native hash change can create an entry without a distinct state key.
        if(!destination||(destination===key&&nextHash!==hash)){
          destination=newKey();install(destination);
        }
        key=destination;
      }else if(nextHash!==(location.hash||'#home')){
        key=newKey();
        history[replace?'replaceState':'pushState']({...history.state,portfolioEntry:key},'',nextHash);
      }
      hash=nextHash;
      return traverse?this.read():null;
    }
  };
});

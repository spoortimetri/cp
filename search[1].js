(function(g){
const norm=s=>s.toLowerCase().replace(/bijapur/g,'vijayapura').replace(/gumb?[au]z|gummata/g,'gumbaz').replace(/roza/g,'rauza').replace(/[^\p{L}\p{M}\p{N} ]/gu,' ').trim();
function dist(a,b){let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}
g.search=function(list,query,taluk){
 const words=norm(query).split(/\s+/).filter(w=>w&&!['in','of','the','near','place','places','vijayapura'].includes(w)).map(w=>w.replace(/^temples$/,'temple'));
 const pool=list.filter(p=>!taluk||p.taluk===taluk);
 const run=fuzzy=>pool.filter(p=>{const hay=norm([p.name,p.kn,p.category,p.location].join(' '));const hw=hay.split(/\s+/);
  return words.every(w=>hay.includes(w)||hay.replace(/ /g,'').includes(w)||(fuzzy&&w.length>3&&hw.some(h=>dist(w,h)<=(w.length>6?2:1))))});
 const exact=run(false);return exact.length?exact:run(true);
}})(typeof window!=='undefined'?window:globalThis);

const $=s=>document.querySelector(s),P=window.PLACES,CATS=['Temples','Monuments','Heritage Sites','Arts','Festivals','Culture','Food'];
const T={en:{title:'Vijayapura Heritage Portal',logout:'Log out / Exit',search:'Search',ph:'Search a place, temple or taluk',all:'All taluks',welcome:'Welcome',intro:'Explore the monuments, temples, arts, festivals, culture and food of Vijayapura district.',recent:'Search history',clear:'Clear history',none:'No match. Check the spelling or choose All taluks.',results:'Results',about:'Description',history:'History',where:'Location',source:'Check the source',map:'Open in Google Maps',photos:'See photos',more:'Find all temples in this taluk on Google Maps',Temples:'Temples',Monuments:'Historical Monuments','Heritage Sites':'Heritage Sites',Arts:'Traditional Arts',Festivals:'Festivals & Traditions',Culture:'Cultural Information',Food:'Traditional Food'},
kn:{title:'ವಿಜಯಪುರ ಪರಂಪರೆ ತಾಣ',logout:'ನಿರ್ಗಮಿಸಿ',search:'ಹುಡುಕಿ',ph:'ಸ್ಥಳ, ದೇವಸ್ಥಾನ ಅಥವಾ ತಾಲೂಕು ಹುಡುಕಿ',all:'ಎಲ್ಲಾ ತಾಲೂಕುಗಳು',welcome:'ಸ್ವಾಗತ',intro:'ವಿಜಯಪುರ ಜಿಲ್ಲೆಯ ಸ್ಮಾರಕಗಳು, ದೇವಸ್ಥಾನಗಳು, ಕಲೆ, ಹಬ್ಬ, ಸಂಸ್ಕೃತಿ ಮತ್ತು ಆಹಾರವನ್ನು ತಿಳಿಯಿರಿ.',recent:'ಹುಡುಕಾಟ ಇತಿಹಾಸ',clear:'ಅಳಿಸಿ',none:'ಯಾವುದೂ ಸಿಗಲಿಲ್ಲ.',results:'ಫಲಿತಾಂಶಗಳು',about:'ವಿವರ',history:'ಇತಿಹಾಸ',where:'ಸ್ಥಳ',source:'ಮೂಲ ನೋಡಿ',map:'ಗೂಗಲ್ ನಕ್ಷೆ',photos:'ಚಿತ್ರಗಳು',more:'ಈ ತಾಲೂಕಿನ ಎಲ್ಲಾ ದೇವಸ್ಥಾನಗಳು (ನಕ್ಷೆ)',Temples:'ದೇವಸ್ಥಾನಗಳು',Monuments:'ಸ್ಮಾರಕಗಳು','Heritage Sites':'ಪರಂಪರೆ ತಾಣಗಳು',Arts:'ಕಲೆಗಳು',Festivals:'ಹಬ್ಬಗಳು',Culture:'ಸಂಸ್ಕೃತಿ',Food:'ಆಹಾರ'}};
let lang='en',user='';const t=k=>T[lang][k];
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const img=c=>`${c==='Heritage Sites'?'Monuments':c}.jpg`,name=p=>lang==='kn'?p.kn:p.name,g=q=>encodeURIComponent(q);
const cards=l=>`<div class="grid">${l.map(p=>`<a class="card" href="#place/${p.id}"><img src="${img(p.category)}" alt=""><div><h3>${name(p)}</h3>${p.location}</div></a>`).join('')}</div>`;
const maps=q=>`https://www.google.com/maps/search/?api=1&query=${g(q)}`;
function showHist(){const h=get('h:'+user,[]);$('#hist').innerHTML=h.length?`${t('recent')}: `+h.map(x=>`<button data-q="${x.replace(/[&"<>]/g,'')}">${x.replace(/[&"<>]/g,'')}</button>`).join('')+`<button data-clear>${t('clear')}</button>`:''}
function render(){
 const [r,a]=decodeURIComponent(location.hash.slice(1)).split('/'),v=$('#view'),tk=$('#taluk').value;let h;
 if(r==='place'&&P[a-1]){const p=P[a-1];h=`<article class="detail"><img src="${img(p.category)}" alt=""><h1>${p.name}<br><small>${p.kn}</small></h1><h3>${t('about')}</h3><p>${p.description}</p><h3>${t('history')}</h3><p>${p.history}</p><h3>${t('where')}</h3><p>${p.location}, Karnataka</p><p><a target="_blank" rel="noopener" href="${maps(p.name+' Vijayapura')}">${t('map')}</a><br><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/w/index.php?search=${g(p.name)}">${t('photos')}</a><br><a target="_blank" rel="noopener" href="${p.source}">${t('source')}</a></p></article>`}
 else if(r==='cat'){const l=search(P.filter(p=>p.category===a),'',tk);h=`<h2>${t(a)} (${l.length})</h2>${l.length?cards(l):t('none')}`}
 else if(r==='search'){const q=$('#q').value,l=search(P,q,tk);h=`<h2>${t('results')} (${l.length})</h2>${l.length?cards(l):t('none')}`;if(tk)h+=`<p><a target="_blank" rel="noopener" href="${maps('temples in '+tk+' Vijayapura')}">${t('more')}</a></p>`}
 else h=`<div class="banner"><h1>${t('welcome')}, ${user.split('@')[0].replace(/[<>&]/g,'')}!</h1><p>${t('intro')}</p></div><div class="grid" style="margin-top:14px">${CATS.map(c=>`<a class="card" href="#cat/${g(c)}"><img src="${img(c)}" alt=""><div><h3>${t(c)}</h3></div></a>`).join('')}</div>`;
 v.innerHTML=h;v.classList.remove('fade');void v.offsetWidth;v.classList.add('fade');scrollTo(0,0);
}
function ui(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#q').placeholder=t('ph');$('#lang').textContent=lang==='en'?'ಕನ್ನಡ':'English';
 const s=$('#taluk'),v=s.value;s.innerHTML=`<option value="">${t('all')}</option>`+[...new Set(P.map(p=>p.taluk))].filter(x=>x!=='All').sort().map(x=>`<option>${x}</option>`).join('');s.value=v;showHist();render()}
function doSearch(){const q=$('#q').value.trim(),term=q||$('#taluk').value;if(q)set('h:'+user,[q,...get('h:'+user,[]).filter(x=>x!==q)].slice(0,8));showHist();if(!term){location.hash='home';return}location.hash==='#search'?render():location.hash='search'}
$('#form').onsubmit=async e=>{e.preventDefault();const m=$('#email').value.trim().toLowerCase(),err=$('#err');
 if(!/^[a-z0-9._+-]+@gmail\.com$/.test(m))return err.textContent='Enter a valid address ending in @gmail.com.';
 const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(m+$('#pass').value)))].join('.');
 const users=get('users',{});if(users[m]&&users[m]!==hash)return err.textContent='Wrong password for this account. Try again.';
 users[m]=hash;set('users',users);user=m;$('#login').hidden=true;$('#app').hidden=false;location.hash='home';ui()};
$('#go').onclick=doSearch;$('#q').onkeydown=e=>{if(e.key==='Enter')doSearch()};$('#taluk').onchange=()=>location.hash.startsWith('#cat')?render():doSearch();
$('#hist').onclick=e=>{const d=e.target.dataset;if(d.q){$('#q').value=d.q;$('#taluk').value='';doSearch()}if('clear'in d){set('h:'+user,[]);showHist()}};
$('#lang').onclick=()=>{lang=lang==='en'?'kn':'en';ui()};
$('#out').onclick=()=>{user='';$('#app').hidden=true;$('#bye').hidden=false;location.hash=''};
window.onhashchange=()=>{if(user)render()};

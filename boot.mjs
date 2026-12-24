import {fetchConnection,resolveConnection} from './discovery-client.mjs?v=20261223-automatic';
const status=document.getElementById('status'), retry=document.getElementById('retry'), local=document.getElementById('local');
let settings,timer;
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
async function connect(){
  clearTimeout(timer);
  retry.disabled=true; local.hidden=true; status.textContent='Подключение к серверу…';
  try{
    settings ||= await (await fetch('./site-config.json',{cache:'no-store'})).json();
    const payload=await fetchConnection(settings);
    if(payload.lan_urls[0]){ local.href=payload.lan_urls[0];local.hidden=false; }
    // Home Screen apps on Apple need HTTPS even when home Wi-Fi is available.
    // Keep the explicit LAN link for diagnostics without redirecting iOS to HTTP.
    const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||
      (navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    const result=await resolveConnection(apple?{...payload,lan_urls:[]}:payload,text=>status.textContent=text,settings);
    const old=sessionStorage.getItem('billy-last-server');
    status.textContent=old&&old!==result.url?'Адрес сервера изменился. Подключаемся…':'Сервер доступен. Открываем обучение…';
    sessionStorage.setItem('billy-last-server',result.url);
    location.replace(result.url+'/');
  }catch(e){status.textContent=(e.message||'Не удалось подключиться.')+' Проверим подключение автоматически.';retry.disabled=false;timer=setTimeout(connect,15000);}
}
window.addEventListener('online',()=>{if(!retry.disabled)connect();});
window.addEventListener('pagehide',()=>clearTimeout(timer));
retry.addEventListener('click',connect);connect();

// Collegamento con il telefono, quando l'agenda gira come app vera (Capacitor). Nel browser non fa nulla.
// Serve a quattro cose: una seconda copia dei dati nei file dell'app, i promemoria a schermo spento,
// la condivisione dei file e il tasto Indietro di Android.
(()=>{
const C=globalThis.Capacitor;if(!C?.isNativePlatform?.())return;
const P=C.Plugins||{},ios=C.getPlatform?.()==='ios',DIR=ios?'LIBRARY':'DATA',F=['agenda-a.json','agenda-b.json'];
// Copia dei dati: due file usati a turno, così se uno si rovina a metà scrittura resta l'altro
let turno=0,timer=null,pronto=false,coda=Promise.resolve();
const tutto=()=>{const k={};for(let i=0;i<localStorage.length;i++){const n=localStorage.key(i);if(n.startsWith('mia-agenda'))k[n]=localStorage.getItem(n)}return{t:Date.now(),k}};
const leggi=async n=>{try{const r=await P.Filesystem.readFile({path:n,directory:DIR,encoding:'utf8'}),x=JSON.parse(r.data);return x?.k&&x.t?x:null}catch{return null}};
const scrivi=()=>{clearTimeout(timer);timer=null;if(!pronto)return coda;const x=tutto(),n=F[turno];if(!x.k['mia-agenda-v1'])return coda;turno^=1;
 return coda=coda.then(()=>P.Filesystem.writeFile({path:n,directory:DIR,encoding:'utf8',data:JSON.stringify(x)})).catch(()=>{})};
const Nativo=globalThis.Nativo={ios,
 // A ogni salvataggio: aspetta un attimo, per non scrivere dieci volte di fila
 salva(){clearTimeout(timer);timer=setTimeout(()=>{scrivi();Nativo.promemoria()},800)},
 // All'avvio: se il telefono ha svuotato la memoria della pagina, rimette i dati dall'ultima copia buona
 async avvia(vuota){const L=(await Promise.all(F.map(leggi))).map((x,i)=>x&&{...x,i}).filter(Boolean).sort((a,b)=>b.t-a.t);if(L[0])turno=L[0].i^1;
  if(vuota&&L[0]){for(const k in L[0].k)localStorage.setItem(k,L[0].k[k]);location.reload();return true}
  pronto=true;if(!vuota)scrivi();Nativo.promemoria();return false},
 // Manda un file fuori dall'app con il pannello Condividi. Vero se è partito, falso se si annulla
 async condividi(nome,testo,b64){const r=await P.Filesystem.writeFile({path:nome,directory:'CACHE',...(b64?{}:{encoding:'utf8'}),data:testo});
  try{await P.Share.share({title:nome,files:[r.uri]});return true}catch(e){if(/cancel|abort/i.test(e?.message||''))return false;throw e}},
 // Promemoria: l'agenda dice quali (elenco), qui si tolgono i vecchi e si mettono i nuovi
 elenco:()=>[],
 async permesso(){let s=await P.LocalNotifications.checkPermissions();if(s.display!=='granted')s=await P.LocalNotifications.requestPermissions();return s.display==='granted'},
 promemoria(){return Nativo._p=(Nativo._p||Promise.resolve()).then(async()=>{const L=Nativo.elenco(),v=await P.LocalNotifications.getPending();
  if(v.notifications?.length)await P.LocalNotifications.cancel({notifications:v.notifications.map(n=>({id:n.id}))});
  if(L.length&&(await P.LocalNotifications.checkPermissions()).display==='granted')await P.LocalNotifications.schedule({notifications:L.map((n,i)=>({id:i+1,title:n.t,body:n.b,schedule:{at:n.q,allowWhileIdle:true}}))})}).catch(()=>{})},
 // Tasto Indietro di Android: la pagina dice se ha qualcosa da chiudere, altrimenti l'app va in secondo piano
 indietro:()=>false};
P.App?.addListener?.('backButton',()=>{if(!Nativo.indietro())P.App.minimizeApp?.()});
P.App?.addListener?.('appStateChange',s=>{if(!s.isActive)scrivi();else Nativo.promemoria()});
P.StatusBar?.setStyle?.({style:'DARK'})?.catch?.(()=>{});
})();

{
const N=Nucleo,{fmt,dec,fecha}=N,$=i=>document.getElementById(i);
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LL='auditor-canales-v1',PERM='https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly https://www.googleapis.com/auth/yt-analytics-monetary.readonly';
let D={canales:{},sigo:[]};try{D=Object.assign(D,JSON.parse(localStorage.getItem(LL)||'{}'))}catch{}
if(SEMILLA&&!Object.keys(D.canales).length)D.canales[SEMILLA.id]=SEMILLA;
let act=Object.keys(D.canales)[0]||'',ocupado=false;const llaves={};
const guardar=()=>{try{localStorage.setItem(LL,JSON.stringify(D))}catch{}};
const aviso=t=>{$('avt').textContent=t||'';$('av').hidden=!t};
const FU={YT_SEARCH:'Buscador de YouTube',EXT_URL:'Otras páginas y apps',NO_LINK_OTHER:'Directo o desconocido',RELATED_VIDEO:'Videos sugeridos',SUBSCRIBER:'Inicio y suscripciones',YT_CHANNEL:'Página del canal',SHORTS:'Sección de Shorts',YT_OTHER_PAGE:'Otras partes de YouTube',NOTIFICATION:'Notificaciones',PLAYLIST:'Listas de reproducción'};
const barra=(t,v,m,s,o)=>`<div class="br ${o?'o':''}"><div><span>${t}</span><b>${s}</b></div><div class="ba"><i style="width:${m?Math.max(1,v/m*100):0}%"></i></div></div>`;
function auditoria(){
 const c=D.canales[act];
 if(!c)return $('auditoria').innerHTML=`<section class="hero"><div><h1>Conozca qué hace crecer sus canales</h1><p>Conecte un canal para ver qué videos traen público, cuáles no y qué hacer esta semana.</p></div></section>`;
 const a=N.auditar(c),S=c.act.shorts||{},L=c.act.largos||{},tv=(S.views||0)+(L.views||0),av=(c.ant.shorts?.views||0)+(c.ant.largos?.views||0),ch=N.cambio(tv,av);
 let ti,su,gr;
 if(a.comp){const{grupo:g,propio:p}=a.comp,m=Math.max(g,p),v=g?p/g:0;
  ti=p>g?(v?`Sus propios Shorts traen ${v>=2?Math.round(v)+' veces más':'más'} público`:'Solo sus propios Shorts traen público'):'El grupo marcado trae tanto o más público que sus Shorts';
  su='Suscriptores que deja cada mil vistas, desde que se publicó cada Short.';
  gr=barra('Shorts propios',p,m,dec(p),1)+barra('Grupo marcado: '+e(c.grupo),g,m,dec(g))+`<p class="g">Se comparan ${a.comp.rp.conDatos} Shorts propios (${fmt(a.comp.rp.views)} vistas) con ${a.comp.rg.conDatos} del grupo (${fmt(a.comp.rg.views)} vistas).${a.comp.rp.conDatos<10?' Son pocos propios: tómelo como una señal, no como una prueba.':''}</p>`}
 else{const m=Math.max(S.views||0,L.views||0);ti=tv?`${(S.views||0)>(L.views||0)?'Los Shorts':'Los videos largos'} traen la mayoría de las vistas`:'Aún no hay vistas en este período';su='Vistas del período por tipo de video.';gr=barra('Shorts',S.views||0,m,fmt(S.views),1)+barra('Videos largos',L.views||0,m,fmt(L.views))}
 const max=Math.max(1,...(c.fuentes||[]).map(f=>f.v));
 $('auditoria').innerHTML=`<section class="hero"><div><p class="g">${e(c.titulo)} · ${fecha(c.ini)} a ${fecha(c.fin)}</p><h1>${ti}</h1><p>${su}</p></div><div>${gr}</div></section>
 <section><div class="k"><div><b>${fmt(tv)}</b>vistas<br><span class="g">${ch==null?'sin período anterior':`antes ${fmt(av)}`}</span></div><div><b>${(S.subs||0)+(L.subs||0)}</b>suscriptores nuevos<br><span class="g">${fmt(c.subs)} en total</span></div><div><b>${fmt(c.minutos/60)}</b>horas vistas<br><span class="g">en el período</span></div><div><b>${c.ingresos==null?'—':'US$ '+dec(c.ingresos)}</b>ingresos estimados<br><span class="g">${c.ingresos==null?'sin dato':'en el período'}</span></div></div></section>
 <section><h2>Qué hacer esta semana</h2><ol class="ac3">${a.ac.map(x=>`<li>${e(x)}</li>`).join('')}</ol></section>
 <section><h2>Qué encontró la auditoría</h2><div class="h">${a.h.map(x=>`<div class="${x.r?'r':''}"><h3>${e(x.t)}</h3><p>${e(x.x)}</p></div>`).join('')}</div></section>
 <section><h2>De dónde llegan ${e(c.fuentesDe?'las vistas '+c.fuentesDe:'las vistas')}</h2>${(c.fuentes||[]).map(f=>`<div class="f"><span>${e(FU[f.k]||'Otras fuentes')}</span><div class="ba"><i style="width:${f.v/max*100}%"></i></div><span class="n">${fmt(f.v)}</span></div>`).join('')||'<p>Sin datos en el período.</p>'}</section>
 <section><h2>Comparar un grupo de videos</h2><p>Escriba palabras que aparezcan en los títulos, separadas por comas. Sirve para saber si un tipo de video le ayuda al canal.</p><form id="fg" style="display:flex;gap:8px;flex-wrap:wrap"><input id="grupo" aria-label="Palabras del grupo" style="flex:1 1 260px" value="${e(c.grupo)}"><button class="p">Comparar</button></form></section>`;
 $('fg').onsubmit=x=>{x.preventDefault();c.grupo=$('grupo').value.trim();guardar();auditoria();videos();scrollTo({top:0})};
}
let orden='fecha',filtro='';
function videos(){
 const c=D.canales[act];if(!c)return $('videos').innerHTML='<section><p>Conecte un canal para ver sus videos.</p></section>';
 $('videos').innerHTML=`<section style="border:0"><h2>Videos de ${e(c.titulo)}</h2><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px"><input id="bus" type="search" placeholder="Buscar por título" aria-label="Buscar por título" value="${e(filtro)}" style="flex:1 1 240px"><select id="ord" aria-label="Ordenar"><option value="fecha">Más recientes</option><option value="views">Más vistas</option><option value="pm">Más suscriptores por mil vistas</option><option value="pct">Mejor porcentaje visto</option></select></div><div class="scroll"><table><thead><tr><th>Video</th><th class="n">Vistas</th><th class="n">Suscr.</th><th class="n">Visto</th></tr></thead><tbody id="tb"></tbody></table></div><p class="g" style="margin-top:12px">Un guion significa que YouTube todavía no ha entregado ese dato.</p></section>`;
 $('ord').value=orden;
 const pinta=()=>{const f=filtro.toLowerCase(),k={fecha:v=>v.fecha,views:v=>v.views,pm:v=>v.subs==null||v.views<100?-1:N.porMil(v.subs,v.views),pct:v=>v.pct??-1}[orden];
  const l=c.lista.filter(v=>v.t.toLowerCase().includes(f)).sort((a,b)=>k(b)>k(a)?1:k(b)<k(a)?-1:0);
  $('tb').innerHTML=l.map(v=>`<tr><td><a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener" style="color:var(--os)">${e(v.t)}</a><br><span class="g" style="font-size:14px">${v.tipo==='short'?'Short':'Largo'} · ${fecha(v.fecha)}</span></td><td class="n">${fmt(v.views)}</td><td class="n">${v.subs??'—'}</td><td class="n">${v.pct==null?'—':dec(v.pct)+' %'}</td></tr>`).join('')||'<tr><td colspan="4">Ningún video coincide.</td></tr>'};
 $('bus').oninput=x=>{filtro=x.target.value;pinta()};$('ord').onchange=x=>{orden=x.target.value;pinta()};pinta();
}
function canales(){
 const l=Object.values(D.canales).sort((a,b)=>((b.act.shorts?.views||0)+(b.act.largos?.views||0))-((a.act.shorts?.views||0)+(a.act.largos?.views||0)));
 $('canales').innerHTML=`<section style="border:0"><h2>Mis canales</h2>${l.length?`<div class="scroll"><table><thead><tr><th>Canal</th><th class="n">Vistas</th><th class="n">Suscr. nuevos</th><th class="n">Por mil vistas</th><th></th></tr></thead><tbody>${l.map(c=>{const v=(c.act.shorts?.views||0)+(c.act.largos?.views||0),s=(c.act.shorts?.subs||0)+(c.act.largos?.subs||0);return`<tr><td><b>${e(c.titulo)}</b><br><span class="g" style="font-size:14px">${fecha(c.ini)} a ${fecha(c.fin)}</span></td><td class="n">${fmt(v)}</td><td class="n">${s}</td><td class="n">${dec(N.porMil(s,v))}</td><td class="n"><button data-ver="${e(c.id)}">Ver</button></td></tr>`}).join('')}</tbody></table></div>`:'<p>Todavía no hay canales conectados.</p>'}<p style="margin-top:16px">Para agregar otro, toque «Conectar canal» y escójalo en la pantalla de Google. Se hace una vez por canal.</p></section>`;
}
function sigo(){
 $('sigo').innerHTML=`<section style="border:0"><h2>Canales que sigo</h2><p>Agregue canales parecidos a los suyos. El auditor busca los videos que superaron al menos dos veces lo normal de su propio canal.</p><form id="fs" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px"><input id="ar" placeholder="@nombre del canal" aria-label="Nombre del canal" autocapitalize="off" style="flex:1 1 240px"><button class="p">Agregar</button></form>${D.sigo.map((c,i)=>`<div style="border-top:1px solid var(--bd);padding:16px 0"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center"><h3>${e(c.titulo)}</h3><button data-quitar="${i}">Quitar</button></div>${c.top.length?`<ul style="padding-left:1.2em">${c.top.slice(0,5).map(v=>`<li><a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener" style="color:var(--os)">${e(v.t)}</a>: ${dec(v.x)} veces lo normal, ${fmt(v.views)} vistas</li>`).join('')}</ul>`:'<p>Ninguno de sus videos recientes se destacó.</p>'}</div>`).join('')||'<p class="g">Todavía no sigue ningún canal.</p>'}</section>`;
 $('fs').onsubmit=async x=>{x.preventDefault();const h=$('ar').value.trim();if(h)await tarea(()=>seguir(h))};
}
function todo(){const l=Object.values(D.canales);$('canal').innerHTML=l.map(c=>`<option value="${e(c.id)}">${e(c.titulo)}</option>`).join('');$('canal').hidden=!l.length;$('act').hidden=!l.length;$('canal').value=act;auditoria();videos();canales();sigo()}
const VI=['auditoria','videos','canales','sigo'];
function ir(){const v=VI.includes(location.hash.slice(1))?location.hash.slice(1):'auditoria';VI.forEach(x=>$(x).hidden=x!==v);document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v))}
addEventListener('hashchange',ir);
document.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;
 if(b.dataset.v)location.hash=b.dataset.v;
 if(b.dataset.ver){act=b.dataset.ver;todo();location.hash='auditoria'}
 if(b.dataset.quitar){D.sigo.splice(+b.dataset.quitar,1);guardar();sigo()}});
$('canal').onchange=x=>{act=x.target.value;todo()};
async function tarea(f){if(ocupado)return;ocupado=true;try{await f()}catch(x){aviso(x.message||'No se pudo completar. Intente de nuevo.')}ocupado=false}
// ---- Google: permisos de solo lectura; la llave vive en memoria y vence en una hora
function permiso(id){return new Promise((si,no)=>{
 if(!CLIENTE)return no(new Error('Esta es la vista de prueba con los datos de RV-60. La conexión con Google se activa cuando la app quede publicada.'));
 if(!self.google?.accounts?.oauth2)return no(new Error('No cargó la conexión con Google. Revise el internet y vuelva a abrir la página.'));
 google.accounts.oauth2.initTokenClient({client_id:CLIENTE,scope:PERM,prompt:id?'':'select_account consent',
  callback:r=>{if(r.error||!r.access_token)return no(new Error('Google no dio el permiso. Intente de nuevo.'));
   if(!google.accounts.oauth2.hasGrantedAllScopes(r,...PERM.split(' ').slice(0,2)))return no(new Error('Faltó marcar los permisos de YouTube. Conecte otra vez y márquelos.'));
   si({k:r.access_token,hasta:Date.now()+(r.expires_in-60)*1e3})},
  error_callback:()=>no(new Error('Se cerró la ventana de Google antes de terminar.'))}).requestAccessToken()})}
async function pide(k,base,q){const r=await fetch(base+'?'+new URLSearchParams(q),{headers:{Authorization:'Bearer '+k}});const j=await r.json().catch(()=>({}));
 if(!r.ok){const m=j.error?.errors?.[0]?.reason||'';throw new Error(m==='quotaExceeded'?'Se acabó el cupo gratis de Google por hoy. Vuelve mañana.':r.status===401?'El permiso venció. Toque «Actualizar».':'YouTube respondió con un error ('+r.status+' '+m+').')}return j}
const YT='https://www.googleapis.com/youtube/v3/',YA='https://youtubeanalytics.googleapis.com/v2/reports';
const dia=n=>{const d=new Date;d.setDate(d.getDate()-n);return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const filas=j=>(j.rows||[]).map(r=>Object.fromEntries(j.columnHeaders.map((h,i)=>[h.name,r[i]])));
async function subidos(k,lista,max){let ids=[],pg='';do{const j=await pide(k,YT+'playlistItems',{part:'contentDetails',playlistId:lista,maxResults:50,...(pg&&{pageToken:pg})});ids.push(...(j.items||[]).map(i=>i.contentDetails.videoId));pg=j.nextPageToken}while(pg&&ids.length<max);
 const o=[];for(let i=0;i<ids.length;i+=50)o.push(...(await pide(k,YT+'videos',{part:'snippet,contentDetails,statistics,status',id:ids.slice(i,i+50).join(',')})).items||[]);
 return o.filter(v=>!v.status||v.status.privacyStatus==='public').map(v=>({id:v.id,t:v.snippet.title,fecha:v.snippet.publishedAt.slice(0,10),dur:N.segundos(v.contentDetails.duration),views:+v.statistics.viewCount||0}))}
const met='views,engagedViews,estimatedMinutesWatched,averageViewPercentage,subscribersGained';
async function leer(k){
 aviso('Leyendo el canal…');
 const c=(await pide(k,YT+'channels',{part:'snippet,statistics,contentDetails',mine:true})).items?.[0];if(!c)throw new Error('Esa cuenta no tiene un canal de YouTube. Escoja el canal en la lista de Google.');
 const fin=dia(3),ini=dia(32),fa=dia(33),ia=dia(62),q={ids:'channel=='+c.id};
 const tipos=async(a,b)=>{const o={};for(const f of filas(await pide(k,YA,{...q,startDate:a,endDate:b,metrics:met,dimensions:'creatorContentType'}))){const n={shorts:'shorts',videoOnDemand:'largos'}[f.creatorContentType]||({SHORTS:'shorts',VIDEO_ON_DEMAND:'largos'})[f.creatorContentType];if(n)o[n]={views:f.views,subs:f.subscribersGained,min:f.estimatedMinutesWatched,pct:f.averageViewPercentage}}return o};
 const A=await tipos(ini,fin),B=await tipos(ia,fa);
 const fu=filas(await pide(k,YA,{...q,startDate:ini,endDate:fin,metrics:'views',dimensions:'insightTrafficSourceType',sort:'-views'})).map(f=>({k:f.insightTrafficSourceType,v:f.views}));
 aviso('Leyendo los videos…');
 const l=await subidos(k,c.contentDetails.relatedPlaylists.uploads,200),por={};
 for(let i=0;i<l.length;i+=50){const g=l.slice(i,i+50);
  for(const f of filas(await pide(k,YA,{...q,startDate:'2010-01-01',endDate:fin,metrics:'views,averageViewPercentage,subscribersGained',dimensions:'video',filters:'video=='+g.map(v=>v.id).join(','),maxResults:50,sort:'-views'})))por[f.video]=f}
 const cor=new Set;try{for(let i=0;i<l.length;i+=50)for(const f of filas(await pide(k,YA,{...q,startDate:'2010-01-01',endDate:fin,metrics:'views',dimensions:'video,creatorContentType',filters:'video=='+l.slice(i,i+50).map(v=>v.id).join(',')})))if(/^shorts$/i.test(f.creatorContentType))cor.add(f.video)}catch{}
 let ing=null;try{ing=filas(await pide(k,YA,{...q,startDate:ini,endDate:fin,metrics:'estimatedRevenue'}))[0]?.estimatedRevenue??null}catch{}
 const v=D.canales[c.id]||{};
 return{id:c.id,titulo:c.snippet.title,subs:+c.statistics.subscriberCount||0,ini,fin,act:A,ant:B,minutos:(A.shorts?.min||0)+(A.largos?.min||0),ingresos:ing,fuentes:fu,fuentesDe:'',grupo:v.grupo||'',
  lista:l.map(x=>({...x,tipo:cor.has(x.id)||(!por[x.id]&&(x.dur<=60||/#shorts/i.test(x.t)))?'short':'largo',subs:por[x.id]?.subscribersGained??null,pct:por[x.id]?.averageViewPercentage??null}))}}
async function traer(id){let p=id&&llaves[id];if(!p||p.hasta<Date.now())p=await permiso(id);const c=await leer(p.k);llaves[c.id]=p;D.canales[c.id]=c;act=c.id;guardar();todo();
 aviso(id&&id!==c.id?`Google abrió «${c.titulo}», que es otro canal. Quedó agregado aparte.`:`Listo: «${c.titulo}» quedó actualizado.`)}
$('con').onclick=()=>tarea(()=>traer(''));$('act').onclick=()=>tarea(()=>traer(act));
async function seguir(h){let p=Object.values(llaves).find(x=>x.hasta>Date.now())||await permiso(act);if(act)llaves[act]=llaves[act]||p;aviso('Buscando el canal…');
 const id=/(UC[\w-]{22})/.exec(h)?.[1],n=/@[^\s/?]+/.exec(h)?.[0]||'@'+h.replace(/\s/g,'');
 const c=(await pide(p.k,YT+'channels',{part:'snippet,contentDetails',...(id?{id}:{forHandle:n})})).items?.[0];if(!c)throw new Error('No encontré ese canal. Copie el nombre que empieza con @.');
 if(D.sigo.some(s=>s.id===c.id))return aviso('Ese canal ya está en la lista.');
 const v=await subidos(p.k,c.contentDetails.relatedPlaylists.uploads,50);D.sigo.unshift({id:c.id,titulo:c.snippet.title,top:N.despegues(v)});guardar();sigo();aviso('Canal agregado.')}
if(!CLIENTE)$('act').textContent='Actualizar';
todo();ir();
}

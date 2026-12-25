// Cálculos puros: sin pantalla ni internet, para poder probarlos.
const Nucleo=(()=>{
const suma=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const mediana=a=>{const b=[...a].sort((x,y)=>x-y),m=b.length>>1;return b.length?(b.length%2?b[m]:(b[m-1]+b[m])/2):0};
const porMil=(s,v)=>v?s/v*1000:0;
const cambio=(a,b)=>b?Math.round((a-b)/b*100):null;
const palabras=t=>String(t||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
const esGrupo=(v,ps)=>ps.some(p=>v.t.toLowerCase().includes(p));
const segundos=d=>{const m=/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(d||'')||[];return(+m[1]||0)*86400+(+m[2]||0)*3600+(+m[3]||0)*60+(+m[4]||0)};
function resumen(vs){const c=vs.filter(v=>v.subs!=null&&v.views>0);return{n:vs.length,conDatos:c.length,views:suma(c,v=>v.views),subs:suma(c,v=>v.subs)}}
function auditar(c){
 const h=[],ac=[],ps=palabras(c.grupo),S=c.act.shorts||{},L=c.act.largos||{},PL=c.ant.largos||{};
 const g=c.lista.filter(v=>esGrupo(v,ps)),p=c.lista.filter(v=>!esGrupo(v,ps));
 const rg=resumen(g),rp=resumen(p.filter(v=>v.tipo==='short'));
 let comp=null;
 if(ps.length&&rg.views>=100&&rp.views>=100){
  comp={grupo:porMil(rg.subs,rg.views),propio:porMil(rp.subs,rp.views),rg,rp};
  if(comp.propio>comp.grupo*1.5){ac.push('Dejar de publicar aquí los videos del grupo marcado y llevarlos a otro canal.')}
 }
 const cand=p.filter(v=>v.subs>0&&v.views>=100).sort((a,b)=>porMil(b.subs,b.views)-porMil(a.subs,a.views))[0];
 if(cand){h.push({t:'Su mejor ejemplo ya existe',x:`«${cand.t}» trajo ${cand.subs} suscriptores con ${fmt(cand.views)} vistas.`});ac.push(`Hacer dos o tres videos con el mismo tema y formato de «${cand.t}».`)}
 if(L.pct!=null&&L.views>=100&&L.pct<25){h.push({r:1,t:'La gente se va pronto de los videos largos',x:`En promedio ven el ${dec(L.pct)} % de cada video.`});ac.push('Entrar al tema en los primeros 15 segundos y poner capítulos en los videos largos.')}
 const caeL=cambio(L.views||0,PL.views||0);
 if(PL.views>=100&&caeL<=-20)h.push({r:1,t:'Los videos largos bajaron',x:`Tuvieron ${fmt(L.views)} vistas; en el período anterior, ${fmt(PL.views)} (${caeL} %).`});
 const tf=suma(c.fuentes||[],f=>f.v),b=(c.fuentes||[]).find(f=>f.k==='YT_SEARCH');
 if(b&&tf>=50&&b.v/tf>=.3){h.push({t:'Lo encuentran por el buscador',x:`El ${Math.round(b.v/tf*100)} % de las vistas ${c.fuentesDe||''} llega por búsquedas.`});ac.push('Escribir los títulos como la gente busca: primero el tema y después el detalle.')}
 const dias={};c.lista.forEach(v=>(dias[v.fecha]=dias[v.fecha]||[]).push(v));
 for(const[d,vs]of Object.entries(dias))if(vs.length>=8){const m=mediana(vs.map(v=>v.views));h.push({r:m<10,t:'Muchos videos publicados el mismo día',x:`El ${fecha(d)} salieron ${vs.length} videos; ${m<10?"la mayoría tiene menos de 10 vistas":"la mitad tiene "+fmt(m)+" vistas o menos"}.`});if(m<10)ac.push('Publicar uno por día en lugar de varios a la vez.');break}
 const vis={},rep=[];c.lista.forEach(v=>{const k=v.t.toLowerCase().trim();if(vis[k])rep.push(v.t);vis[k]=1});
 if(rep.length)h.push({r:1,t:'Hay títulos repetidos',x:`«${rep[0]}» aparece más de una vez. Revise si es una copia.`});
 const lar=c.lista.filter(v=>v.t.length>70);
 if(c.lista.length&&lar.length>c.lista.length*.4)h.push({t:'Los títulos se cortan en el celular',x:`${lar.length} de ${c.lista.length} tienen más de 70 letras.`});
 if(!h.length)h.push({t:'Todavía hay pocos datos',x:'Con más vistas y videos la auditoría podrá señalar qué funciona.'});
 if(!ac.length)ac.push('Publicar con regularidad durante dos semanas y volver a revisar.');
 return{comp,h,ac:[...new Set(ac)].slice(0,3)}
}
function despegues(vs,min=5){const m=mediana(vs.map(v=>v.views));return vs.length<min||!m?[]:vs.map(v=>({...v,x:v.views/m})).filter(v=>v.x>=2).sort((a,b)=>b.x-a.x)}
const fmt=n=>new Intl.NumberFormat('es-CO',{maximumFractionDigits:0}).format(n||0);
const dec=n=>new Intl.NumberFormat('es-CO',{maximumFractionDigits:1}).format(n||0);
const fecha=d=>{const[a,m,x]=d.split('-').map(Number);return new Date(a,m-1,x).toLocaleDateString('es-CO',{day:'numeric',month:'short',...(a!==new Date().getFullYear()&&{year:'numeric'})})};
return{auditar,despegues,mediana,porMil,cambio,segundos,fmt,dec,fecha,palabras,esGrupo}})();
if(typeof module!=='undefined')module.exports=Nucleo;

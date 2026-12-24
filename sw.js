self.addEventListener('push',e=>{
  let d={};
  try{d=e.data.json()}catch(_){d={baslik:'Mezat Kayıt',metin:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.baslik||'Mezat Kayıt',{body:d.metin||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if(c.url.startsWith(self.registration.scope)&&'focus' in c)return c.focus()}
    return clients.openWindow(u);
  }));
});

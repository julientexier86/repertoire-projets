/* Sert les projets déchiffrés (stockés dans le cache du navigateur) sous ./v/<id>/... */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(u.origin!==location.origin||u.pathname.indexOf('/v/')<0) return;
  e.respondWith(caches.open('priv-v1').then(function(c){return c.match(u.origin+u.pathname)}).then(function(r){return r||new Response('Introuvable (rouvre le projet depuis le répertoire).',{status:404})}));
});

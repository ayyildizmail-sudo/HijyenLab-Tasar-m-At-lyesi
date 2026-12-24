/* Fotoğraftaki renk ayırma (photo-ink-separation.js) ayrı iş parçacığında çalışır; sayfa donmaz.
   Adres sürümsüzdür: tarayıcı her seferinde sunucuyla doğrular. Ağ isteği, dış servis yok. */
'use strict';
importScripts('photo-ink-separation.js');
self.onmessage = e => { const { data, width, height, options } = e.data; self.postMessage(self.PhotoInkSeparation.separate(data, width, height, options)); };

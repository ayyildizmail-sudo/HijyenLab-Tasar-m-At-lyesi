'use strict';
importScripts('photo-ink-separation.js');
self.onmessage = e => { const { data, width, height, options } = e.data; self.postMessage(self.PhotoInkSeparation.separate(data, width, height, options)); };

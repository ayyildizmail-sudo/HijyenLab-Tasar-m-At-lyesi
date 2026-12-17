# Her dil için son kare (Hilton) ve "Logonuz burada" karesi: python3 dil_dene.py
import os, sys
import anlat
anlat.ON[:] = ['hilton', 'marriott', 'hyatt', 'sheraton', 'fourseasons', 'swissotel']
import ucadim2 as u, dil
Z = u.zemin('nane2c')
ad = dil.DIL + ('_' + dil.YON if dil.DIL == 'ar' else '')
u.kare(Z, 'nane2c', 0, 1).convert('RGB').save('dl_%s_0.png' % ad)
u.kare(Z, 'nane2c', 6, 1).convert('RGB').save('dl_%s_6.png' % ad)
print(ad)

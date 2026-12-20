import re
INK=(43,36,23)
M={'#1e1509':'#d7d6b4','#2a1e12':'#e1e0c4','#33271d':'#cbca a6'.replace(' ',''),'#3f312c':'#c0be98','#140d05':'#c9c7a1',
   '#2e0c0c':'#8f4f45','#f2e7d4':'#2b2417','#abbcd3':'#8f4f45','#c6d2e2':'#a8675d','#ba221e':'#8f4f45','#cf3a33':'#a8675d',
   '#919797':'#6f6e55','#b9c79e':'#4f6146','#e0b768':'#8a6a2c'}
def rgba(m):
    r,g,b,a=[x.strip() for x in m.group(1).split(',')]
    a=float(a)
    if (r,g,b)==('242','231','212'): return 'rgba(43,36,23,%s)'%round(min(a*1.35,.92),3)
    if (r,g,b)==('30','21','9'): return 'rgba(215,214,180,%s)'%a
    if (r,g,b)==('171','188','211'): return 'rgba(143,79,69,%s)'%a
    if (r,g,b)==('255','255','255') and a<.1: return 'rgba(255,255,255,%s)'%round(a*5,2)
    if (r,g,b)==('145','151','151'): return 'rgba(111,110,85,%s)'%a
    if (r,g,b)==('224','183','104'): return 'rgba(138,106,44,%s)'%a
    return m.group(0)
def conv(s):
    s=re.sub(r'#[0-9a-fA-F]{6}\b',lambda m:M.get(m.group(0).lower(),m.group(0)),s)
    s=re.sub(r'rgba\(([^)]*)\)',rgba,s)
    s=s.replace('color-scheme:dark','color-scheme:light')
    s=s.replace("'Instrument Serif'","'Cormorant Garamond'")
    s=s.replace("--rad:18px","--rad:0px")
    return s
for a,b in [('css/night.css','css/sage-night.css'),('css/nav-rb.css','css/sage-nav.css')]:
    open(b,'w').write('/* GENERATED from %s by the sage theme (Tranquil-inspired art direction). Edit mksage.py, not this file. */\n'%a+conv(open(a).read()))

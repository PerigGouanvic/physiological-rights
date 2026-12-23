# articles fournis par Perig (Heaney 2003, Vaucher, Observation générale 12) -> pages entières et positions du surligneur
# usage : pages.py <dossier des pdf>, depuis rbm/. Les images ne sont pas versionnées.
import sys,re,json,subprocess,html,unicodedata
from PIL import Image
D=sys.argv[1]; DPI=290; n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s).lower())
def words(f,p):
    x=subprocess.run(['pdftotext','-bbox-layout','-f',str(p),'-l',str(p),f'{D}/{f}.pdf','-'],capture_output=True,text=True).stdout
    W,H=map(float,re.search(r'<page width="([\d.]+)" height="([\d.]+)"',x).groups()); w=[]
    for li,l in enumerate(re.findall(r'(?s)<line.*?</line>',x)):
        for a in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',l): w.append((*map(float,a[:4]),html.unescape(a[4]),li))
    return W,H,w
def find(w,q):
    s='';ix=[]
    for i,a in enumerate(w): t=n(a[4]); s+=t; ix+=[i]*len(t)
    a,*b=q.split('|'); O=[m.start() for m in re.finditer(n(a),s)]; assert O,q; i=max(O,key=lambda o:round(w[ix[o]][3]-w[ix[o]][1])*1e6-o); e=i+len(n(a))
    if b: j=s.find(n(b[0]),e); assert 0<=j-i<700,(q,j-i); e=j+len(n(b[0]))
    ids=list(dict.fromkeys(ix[i:e])); R=[]
    for li in dict.fromkeys(w[t][5] for t in ids):
        z=[w[t] for t in ids if w[t][5]==li]; R.append([round(f(c),1) for f,c in ((min,[a[0] for a in z]),(min,[a[1] for a in z]),(max,[a[2] for a in z]),(max,[a[3] for a in z]))])
    print('  ',' '.join(w[t][4] for t in ids)[:230]); return R
# clé : (article, page, coupe du bas en points ou None, repères)
L={'va':('iron',1,None,{'low':'who had a ferritin level of less than 50','pl':'placebo (n = 96) for 12 weeks'}),
 'h3':('heaney03',7,740,{'eth':'would probably not be available|for both ethical and practical reasons','will':'you really need a high level|high level of proof to set them'})}
import os
if os.path.exists(f'{D}/gc12.pdf'):  # Observation générale 12, PDF fourni par Perig
    pg=next(p for p in range(1,20) if 'quantity and quality' in ' '.join(subprocess.run(['pdftotext','-f',str(p),'-l',str(p),f'{D}/gc12.pdf','-'],capture_output=True,text=True).stdout.split()))
    L['gc']=('gc12',pg,None,{'need':'in a quantity and quality sufficient|dietary needs of individuals','phy':'in compliance with human physiological needs|throughout the life cycle'}); print('OG 12, p.',pg)
P={}
for k,(f,p,cut,Q) in L.items():
    print(k); W,H,w=words(f,p); P[k]=dict(w=W,h=cut or H,m={a:find(w,q) for a,q in Q.items()}); subprocess.run(['pdftoppm','-r',str(DPI),'-f',str(p),'-l',str(p),'-singlefile','-jpeg','-jpegopt','quality=82',f'{D}/{f}.pdf',f'assets/{k}'])
    if cut: im=Image.open(f'assets/{k}.jpg'); im.crop((0,0,im.width,round(im.height*cut/H))).save(f'assets/{k}.jpg',quality=84)
open('modules/shared-3-pages.js','w').write('window.W ||= {};\nW.PAGES = '+json.dumps(P,separators=(',',':'))+';\n')

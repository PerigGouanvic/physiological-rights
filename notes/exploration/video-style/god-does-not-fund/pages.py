# articles en accès libre (CC BY) -> pages entières (bleuet) et coupures titre + financement, avec la position du surligneur
# usage : pages.py <dossier des pdf>, depuis god-does-not-fund/
import sys,re,json,subprocess,html
from PIL import Image
D=sys.argv[1]; n=lambda s:re.sub(r'[^a-z0-9]','',s.lower()); DPI=290
def words(f,p):
    x=subprocess.run(['pdftotext','-bbox-layout','-f',str(p),'-l',str(p),f'{D}/{f}.pdf','-'],capture_output=True,text=True).stdout
    W,H=map(float,re.search(r'<page width="([\d.]+)" height="([\d.]+)"',x).groups()); w=[]
    for li,l in enumerate(re.findall(r'(?s)<line.*?</line>',x)):
        for a in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',l): w.append((*map(float,a[:4]),html.unescape(a[4]),li))
    return W,H,w
def find(w,q):
    s='';ix=[]
    for i,a in enumerate(w): t=n(a[4]); s+=t; ix+=[i]*len(t)
    a,*b=q.split('|'); O=[m.start() for m in re.finditer(n(a),s)]; assert O,q; i=max(O,key=lambda o:round(w[ix[o]][3]-w[ix[o]][1])*1e6-o); e=i+len(n(a))  # le plus gros caractère d'abord : le titre, pas la citation
    if b: j=s.find(n(b[0]),e); assert 0<=j-i<700,(q,j-i); e=j+len(n(b[0]))
    ids=list(dict.fromkeys(ix[i:e])); R=[]
    for li in dict.fromkeys(w[t][5] for t in ids):
        z=[w[t] for t in ids if w[t][5]==li]; R.append([round(f(c),1) for f,c in ((min,[a[0] for a in z]),(min,[a[1] for a in z]),(max,[a[2] for a in z]),(max,[a[3] for a in z]))])
    print('  ',' '.join(w[t][4] for t in ids)[:150]); return R
def page(f,p,out,q=82):
    subprocess.run(['pdftoppm','-r',str(DPI),'-f',str(p),'-l',str(p),'-singlefile','-jpeg','-jpegopt',f'quality={q}',f'{D}/{f}.pdf',out])
P={}
for k,p,Q in (('be1',1,{'title':'A randomised, double-blind, placebo-controlled trial|breakfast','blue':'effects of wild blueberries'}),('be11',11,{'fund':'This work was funded by the Wild Blueberry Association of|North America (WBANA)'})):
    print(k); W,H,w=words('blueberry',p); P[k]=dict(w=W,h=H,m={a:find(w,q) for a,q in Q.items()}); page('blueberry',p,f'assets/{k}')
C={}
for f,p,title,mark,ctx,fund in (
 ('cranberry',13,'Chronic Consumption of Cranberries|Older Adults','Cranberries','This research was supported by|interpretation of the data','supported by a Cranberry Institute grant'),
 ('walnut',15,'Effects of Long-Term Walnut|Randomized Clinical Trial','Walnut Consumption','Funding: This work was supported by a grant|(to G.C-B.)','a grant from the California Walnut Commission'),
 ('avocado',8,'Adherence and Body Weight with Daily|Avocado Trial (HAT)','Daily Avocado Consumption','Funding: This work was supported by UCLA|Hass Avocado Board','supported by the Hass Avocado Board'),
 ('almond',15,'Almond Consumption Improves|with Obesity','Almond Consumption','Funding: This research was funded|Board of California','funded by Almond Board of California'),
 ('grape',13,'Circadian Modulation of the|Controlled Trial','Grape Consumption','Funding: Financial support and grape|Grape Commission','provided by the California Table Grape Commission'),
 ('strawberry',11,'Dietary Strawberries Improve Cardiometabolic|Crossover Trial','Dietary Strawberries','Funding: This publication was made|Commission','from the California Strawberry Commission'),
 ('mango',9,'Prospective Evaluation of Mango|Pilot Study','Mango Fruit Intake','Funding: This study was supported in part|for the study','a grant from the National Mango Board')):
    print(f); C[f]={}
    for part,pg,a,m in (('t',1,title,mark),('f',p,ctx,fund)):
        W,H,w=words(f,pg); r=find(w,a); mk=find(w,m); x0=min(a[0] for a in r)-7; x1=max(a[2] for a in r)+7; y0=min(a[1] for a in r)-3; y1=max(a[3] for a in r)+2.2; x0,y0=max(0,x0),max(0,y0)
        if part=='f':  # le financement : les lignes surlignées et leurs voisines, en plus gros
            a0,a1=x0,x1; wd=max(245,max(a[2] for a in mk)-min(a[0] for a in mk)+16); c=(max(a[2] for a in mk)+min(a[0] for a in mk))/2; x0=max(a0,min(c-wd/2,a1-wd)); x1=min(a1,x0+wd); y0=max(y0,min(a[1] for a in mk)-13); y1=min(y1,max(a[3] for a in mk)+13)
        page(f,pg,'/tmp/pg'); s=DPI/72; im=Image.open('/tmp/pg.jpg').convert('RGB').crop([int(v*s) for v in (x0,y0,x1,y1)]); w1=1500; 
        if im.width>w1: im=im.resize((w1,round(im.height*w1/im.width)),Image.LANCZOS)
        im.save(f'assets/{f}-{part}.jpg',quality=84); C[f][part]=dict(r=round((y1-y0)/(x1-x0),4),m=[[round((a[0]-x0)/(x1-x0),4),round((a[1]-y0)/(y1-y0),4),round((a[2]-a[0])/(x1-x0),4),round((a[3]-a[1])/(y1-y0),4)] for a in mk])
open('modules/shared-3-pages.js','w').write('window.W ||= {};\nW.PAGES = '+json.dumps(P,separators=(',',':'))+';\nW.CLIP = '+json.dumps(C,separators=(',',':'))+';\n')

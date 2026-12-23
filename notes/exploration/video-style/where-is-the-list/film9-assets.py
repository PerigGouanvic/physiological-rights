# pages de l'Observation générale 12 et 14, positions de « food », images des guides -> film9/assets, film9/modules/shared-7-data.js
import subprocess,re,json,html,glob,os
from PIL import Image
F='film9/'
def words(f,p):
    x=subprocess.run(['pdftotext','-bbox','-f',str(p),'-l',str(p),f,'-'],capture_output=True,text=True).stdout
    return [(*map(float,a[:4]),html.unescape(a[4])) for a in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',x)]
food=[]
for p in range(1,11):
    for x0,y0,x1,y1,w in words('papers/gc12.pdf',p):
        for m in re.finditer(r'\bfood\b',w,re.I):
            c=(x1-x0)/len(w); food.append([p-1,round(x0+m.start()*c,1),round(y0,1),round(4*c,1),round(y1-y0,1)])
print('food',len(food),[sum(f[0]==i for f in food) for i in range(10)])
w=words('papers/gc14.pdf',13)
def rect(a,b,near=0):
    T=[x[4] for x in w]; i=next(i for i in range(near,len(T)) if ' '.join(T[i:i+len(a.split())])==a); j=next(j for j in range(i,len(T)) if ' '.join(T[j:j+len(b.split())])==b)+len(b.split())
    R={}
    for x in w[i:j]: R.setdefault(round(x[1]),[]).append(x)
    print(' '.join(T[i:j])); return [[min(q[0] for q in r),r[0][1],max(q[2] for q in r),r[0][3]] for r in R.values()]
m={'food':rect('minimum essential food','nutritionally adequate'),'drug':rect('essential drugs,','Essential Drugs;'),'list':rect('as from time','Essential Drugs;')}
subprocess.run(['pdftoppm','-r','290','-f','13','-l','13','-singlefile','-jpeg','-jpegopt','quality=80','papers/gc14.pdf',F+'assets/hc'])
G="albania united-states-of-america germany benin guatemala bahamas ecuador mongolia fiji antigua-and-barbuda dominica united-arab-emirates cambodia saudi-arabia turkey thailand japan venezuela qatar barbados belize grenada saint-lucia lebanon paraguay honduras china guyana indonesia bolivia-plurinational-state-of saintkitts-and-nevis cuba".split(); D={}
for k in G:
    f=f'guides-big/{k}-0.png'
    if not os.path.exists(f): f=glob.glob(f'guides/{k}-0.*')[0]
    im=Image.open(f).convert('RGBA'); b=Image.new('RGBA',im.size,'white'); b.alpha_composite(im); b=b.convert('RGB'); b.thumbnail((620,620)); n='g-'+k[:12].strip('-')+'.jpg'; b.save(F+'assets/'+n,quality=84); D[k]=[n,*b.size]
L=[]
for l in open('law/cfr.txt').read().split('Maximum level')[1].split('1 The generic')[0].splitlines():
    q=re.match(r'^([A-Z][A-Za-z0-9 ()]+?)\s*\.{3,}\s+(.*?)\s*\.{3,}\s+([\d.]+)',l)
    if q: L.append([q[1].strip(),q[2].strip(),q[3]])
u='';O=[]
for n,a,v in L:
    if a not in('Do.','Do'): u=a
    n=re.sub(r' \d$','',n); n={'Thiamine (Vitamin B1)':'Vitamin B1','Riboflavin (Vitamin B2)':'Vitamin B2','Folic acid (Folacin)':'Folic acid','Vitamin C (Ascorbic acid)':'Vitamin C'}.get(n,n); O.append([n,v+' '+{'Grams':'g','Milligrams':'mg','Micrograms':'µg','International Units':'IU'}[u]])
print(len(O),O)
open(F+'modules/shared-7-data.js','w').write('window.W ||= {};\nW.PAGES.hc = '+json.dumps({'w':595.0,'h':842.0,'m':m})+';\nW.FOOD = '+json.dumps(food)+';\nW.GUIDE = '+json.dumps(D)+';\nW.LIST = '+json.dumps(O,ensure_ascii=False)+';\n')

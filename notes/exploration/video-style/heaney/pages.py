# articles fournis par Perig (Heaney, Vaucher, Manson) ou en accès libre (Smith) -> pages entières et positions du surligneur
# usage : pages.py <dossier des pdf>, depuis heaney/. Les images ne sont pas versionnées.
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
L={'he1':('heaney',1,None,{'title':'Guidelines for optimizing|nutrient effects'}),
 'he2':('heaney',2,None,{'hund':'literally hundreds of studies|adverse outcomes','ref':'almost always without reference to the basal status'}),
 'he3':('heaney',3,None,{'cal':'The calcium arm of the Women’s Health Initiative','both':'both the control and the treatment arms|1,000 mg/day','d':'the vitamin D intervention in the WHI study','small':'too small a dose to change vitamin D nutritional status appreciably'}),
 'he5':('heaney',5,None,{'not':'nutrient X had no effect on system Y','but':'change in status of nutrient X|no effect on outcome Y'}),
 'va':('iron',1,None,{'title':'Effect of iron supplementation|controlled trial','low':'who had a ferritin level of less than 50','hb':'hemoglobin greater than 12.0 g/dL','res':'fatigue decreased by 47.7% in the iron group and by 28.8% in the placebo group'}),
 'vi1':('vital',1,700,{'title':'Vitamin D Supplements and Prevention|Cardiovascular Disease','n':'A total of 25,871 participants','con':'did not result in a lower incidence of invasive cancer or cardiovascular events than placebo'}),
 'vi2':('vital',2,700,{'pl':'they were required to agree to limit|800 IU per day'}),
 'vi4':('vital',4,700,{'low':'12.7% had levels below 20 ng per milliliter'})}
sm=next(p for p in range(2,10) if '53.3%' in subprocess.run(['pdftotext','-f',str(p),'-l',str(p),f'{D}/vitacog.pdf','-'],capture_output=True,text=True).stdout)
L['sm1']=('vitacog',1,None,{'title':'Homocysteine-Lowering by B Vitamins|Controlled Trial'}); L['sm']=('vitacog',sm,None,{'none':'there was no effect of treatment in those in the lowest quartile','half':'there was a 53.3% reduction in rate of atrophy in those in the 4th quartile'}); print('Smith p.',sm)
P={}
for k,(f,p,cut,Q) in L.items():
    print(k); W,H,w=words(f,p); P[k]=dict(w=W,h=cut or H,m={a:find(w,q) for a,q in Q.items()}); subprocess.run(['pdftoppm','-r',str(DPI),'-f',str(p),'-l',str(p),'-singlefile','-jpeg','-jpegopt','quality=82',f'{D}/{f}.pdf',f'assets/{k}'])
    if cut: im=Image.open(f'assets/{k}.jpg'); im.crop((0,0,im.width,round(im.height*cut/H))).save(f'assets/{k}.jpg',quality=84)
open('modules/shared-3-pages.js','w').write('window.W ||= {};\nW.PAGES = '+json.dumps(P,separators=(',',':'))+';\n')

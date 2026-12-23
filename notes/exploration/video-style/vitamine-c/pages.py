# pages des articles -> images, et position de chaque passage à surligner (en points, mot par mot)
# usage : pages.py <chatterjee.pdf> <milton.pdf> <marik.pdf>
import sys,re,json,subprocess,html
PDF=dict(ch=sys.argv[1],mi=sys.argv[2],ma=sys.argv[3])
P={ # page : (pdf, n° de page, passages)
'ch1':('ch',1,{'title':'Evolution and the Biosynthesis of Ascorbic Acid','liver':'became transferred to the liver of mammals','lost':'finally disappeared|monkey and man','lost2':'ability is lost in the guinea pig and most|and man','weight':'the net synthesis of ascorbic acid per kilogram of body weight per day would be comparatively much higher in mammals'}),
'ch2':('ch',2,{'calc':'The calculated values of net synthesis|per day were','mam':'values for mammals were|cat 40','hyp':'to get a hypothetical net synthesis by the animal in 24 hours','env':'the environment furnished the vitamin','paul':'forward arguments suggesting that for optimum health|2.3 g','times':'about 30 to 130 times the dose of 75|Research Council','similar':'the need for ascorbic acid is similar to that of other mammals'}),
'mi1':('mi',1,{'title':'Nutritional Characteristics of Wild Primate|Lessons for Us','far':'relative to body weight the average wild monkey|average American'}),
'mi5':('mi',5,{'unlike':'unlike most mammals that synthesize|internally','lack':'all anthropoids tested|L-gulonolactone oxidase','must':'monkeys apes and humans must|in the diet','anc':'the common ancestor of all anthropoids|rich in vitamin C','apes':'Our closest living relatives|great apes','large':'as large or larger than many adult Americans','six':'may contain from 2|vitamin C per d','rda':'the recommended vitamin C allowance|60 mg per d','cont':'The physiologic processes|present in the body'}),
'mi6':('mi',6,{'gor':'Wild mountain gorilla','gor2':'2030 mg/kg or 24 g (or more)','gor3':'ascorbate per d for a 100160 kg'}),
'ma8':('ma',8,{'goat':'suggest that a 70kg goat|vitamin C per day'}),
}
n=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
out={}
for k,(f,p,Q) in P.items():
    x=subprocess.run(['pdftotext','-bbox-layout','-f',str(p),'-l',str(p),PDF[f],'-'],capture_output=True,text=True).stdout
    W,H=map(float,re.search(r'<page width="([\d.]+)" height="([\d.]+)"',x).groups()); w=[]
    for li,l in enumerate(re.findall(r'(?s)<line.*?</line>',x)):
        for a in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>',l): w.append((*map(float,a[:4]),html.unescape(a[4]),li))
    # le texte suivi, sans espaces ni ponctuation, et l'indice du mot de chaque lettre
    s='';ix=[]
    for i,a in enumerate(w): t=n(a[4]); s+=t; ix+=[i]*len(t)
    m={}
    for name,q in Q.items():
        a,*b=q.split('|'); i=s.find(n(a))
        if i<0: print('!!',k,name,'introuvable'); continue
        e=i+len(n(a))
        if b:
            j=s.find(n(b[0]),e)
            if j<0 or j-i>420: print('!!',k,name,'fin',j-i); j=e-len(n(b[0]))
            e=j+len(n(b[0]))
        R=[]
        for li in dict.fromkeys(w[t][5] for t in ix[i:e]):
            ws=[w[t] for t in dict.fromkeys(ix[i:e]) if w[t][5]==li]; R.append([round(min(a[0] for a in ws),1),round(min(a[1] for a in ws),1),round(max(a[2] for a in ws),1),round(max(a[3] for a in ws),1)])
        m[name]=R; print(k,name,len(R),' '.join(w[t][4] for t in dict.fromkeys(ix[i:e]))[:230])
    out[k]=dict(w=W,h=H,m=m)
    subprocess.run(['pdftoppm','-r','290','-f',str(p),'-l',str(p),'-singlefile','-jpeg','-jpegopt','quality=82',PDF[f],f'assets/{k}'])
# l'arbre de la figure 1, relevé à la main
out['ch1']['m'].update(tprim=[[26,476,59,485]],tinc=[[9.5,464,18,496]],tmam=[[25,512.5,58,522]],tliv=[[9.5,503.5,18,526]])
open('modules/shared-3-pages.js','w').write('window.W ||= {};\nW.PAGES = '+json.dumps(out,separators=(',',':'))+';\n')

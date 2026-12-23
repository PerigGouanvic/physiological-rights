import json,sys
f='film9/modules/scenes.json'; d=json.load(open(f)); K=float(sys.argv[1]) if len(sys.argv)>1 else 1
S=[('plate',7),('pages',12),('doors',38),('guides',23),('same',17),('house',10),('bottle',29),('gone',13.5),('grow',7),('body',17),('zoom',18.5),('coin',22),('end',20)]
d['scenes']=[dict(id=i,name=i,dur=round(n*K,3),desc=i,**({'enter':'fade'} if j else {})) for j,(i,n) in enumerate(S)]
d['look']='The textbook plate comes alive: ink engraving on cream paper, one green for water and life, gold for the coin'
json.dump(d,open(f,'w'),indent=0); t=0
for i,n in S: print(i,round(t,1),end='  '); t+=n*K
print('total',t)

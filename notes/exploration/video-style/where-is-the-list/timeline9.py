import json,sys
f='film9/modules/scenes.json'; d=json.load(open(f)); K=float(sys.argv[1]) if len(sys.argv)>1 else 1
S=[(i,n*240/139) for i,n in [('plate',4),('pages',7),('doors',22),('guides',14),('same',10),('house',6),('bottle',17),('gone',8),('grow',4),('body',10),('zoom',11),('coin',13),('end',14)]] # en mesures
d['scenes']=[dict(id=i,name=i,dur=round(n*K,3),desc=i,**({'enter':'fade'} if j else {})) for j,(i,n) in enumerate(S)]
d['look']='The textbook plate comes alive: ink engraving on cream paper, one green for water and life, gold for the coin'
json.dump(d,open(f,'w'),indent=0); t=0
for i,n in S: print(i,round(t,1),end='  '); t+=n*K
print('total',t)

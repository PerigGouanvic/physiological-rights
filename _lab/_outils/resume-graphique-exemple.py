import math,sys
LANG=sys.argv[1]
T={
"title":("Qui tient l'articulation sacro-iliaque ?","Who holds the sacroiliac joint?"),
"sub":("Résumé graphique d'une hypothèse, non d'un résultat","Graphical summary of a hypothesis, not of a finding"),
"row1":("Sans dysfonction","Without dysfunction"),"row2":("Avec dysfonction","With dysfunction"),
"day":("Le jour","By day"),"night":("La nuit","At night"),
"nightnb":("La nuit, sans ceinture","At night, no belt"),"nightb":("La nuit, avec ceinture","At night, with belt"),
"up":("debout, en mouvement","upright, moving"),"ly":("allongé, endormi","lying down, asleep"),
"bw":("Poids|du corps","Body|weight"),"gr":("Gravité","Gravity"),"wl":("Poids|(couché)","Weight|(lying)"),"hr":("Les heures","The hours"),
"gm":("Grand|fessier","Gluteus|maximus"),"es":("Érecteurs|du rachis","Erector|spinae"),
"lig":("Ligaments","Ligaments"),"ligl":("Ligaments|(laxes)","Ligaments|(lax)"),
"musz":("Muscles|(endormis)","Muscles|(asleep)"),"belt":("Ceinture|(ne dort pas)","Belt|(stays awake)"),
"c1":("Charge élevée, mais les muscles répondent.","High load, but the muscles respond."),
"c2":("Charge faible et prolongée ; les ligaments font l'essentiel.","Low, sustained load; the ligaments do most of the work."),
"c3":("Le contrôle actif compense.","Active control compensates."),
"c4":("Les ligaments laxes cèdent peu à peu.","The lax ligaments slowly give way."),
"c5":("Hypothèse : la ceinture prend le relais.","Hypothesis: the belt takes over."),
"cast":("Distribution","Cast"),
"k1":("Charge","Load"),"k2":("Muscles","Muscles"),"k3":("Ligaments","Ligaments"),"k4":("Ceinture","Belt"),"k5":("Le nœud : l'articulation","The knot: the joint"),
"cite":("Gouanvic P. Sacroiliac belts and sleep: a wear restriction without documented basis. Préprint, 2026.","Gouanvic P. Sacroiliac belts and sleep: a wear restriction without documented basis. Preprint, 2026."),
}
L=0 if LANG=="fr" else 1
def tr(k): return T[k][L]
W,H=1500,900; PW,PH=466,340; M=30; G=18
INK="#2b2b2b"; LOAD="#b5523b"; MUS="#2f6f8f"; LIG="#7a6a3a"; BELT="#2e8540"; MUTE="#9a9a9a"
out=[]
def t(x,y,s,size=15,anchor="middle",w="normal",fill=INK,it=False):
    st=' font-style="italic"' if it else ''
    out.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" font-weight="{w}" fill="{fill}" font-family="Helvetica,Arial,sans-serif"{st}>{s}</text>')
def seg(a,b,col,wav=0,sw=3):
    if not wav:
        out.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{col}" stroke-width="{sw}" stroke-linecap="round"/>');return
    dx,dy=b[0]-a[0],b[1]-a[1]; n=math.hypot(dx,dy); px,py=-dy/n,dx/n
    pts=[]
    for i in range(0,25):
        u=i/24; o=wav*math.sin(u*math.pi*2)
        pts.append(f"{a[0]+dx*u+px*o:.1f},{a[1]+dy*u+py*o:.1f}")
    out.append(f'<polyline points="{" ".join(pts)}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>')

def face(hx,hy,k,side,mood,col):
    r=11*k; ex=side*2*k
    L=(hx-4*k+ex,hy-2*k); R=(hx+4*k+ex,hy-2*k)
    def dot(x,y,rr=1.6): out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rr*k:.1f}" fill="{col}"/>')
    def ln(a,b,w=1.6): out.append(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>')
    def path(d,w=1.6,fill="none"): out.append(f'<path d="{d}" stroke="{col}" stroke-width="{w}" fill="{fill}" stroke-linecap="round"/>')
    my=hy+5*k; mx=hx+ex
    if mood=="determined":
        dot(*L);dot(*R); ln((L[0]-2.5*k,L[1]-4*k),(L[0]+2*k,L[1]-2.5*k)); ln((R[0]-2*k,R[1]-2.5*k),(R[0]+2.5*k,R[1]-4*k)); ln((mx-3.5*k,my),(mx+3.5*k,my))
    elif mood=="calm":
        dot(*L);dot(*R); path(f"M{mx-3*k:.1f},{my-1*k:.1f} Q{mx:.1f},{my+2*k:.1f} {mx+3*k:.1f},{my-1*k:.1f}")
    elif mood=="smirk":
        dot(*L);dot(*R); path(f"M{mx-3.5*k:.1f},{my:.1f} Q{mx+1*k:.1f},{my+1*k:.1f} {mx+4*k:.1f},{my-3*k:.1f}")
    elif mood=="strain":
        ln((L[0]-2*k,L[1]-2*k),(L[0]+2*k,L[1])); ln((L[0]-2*k,L[1]+2*k),(L[0]+2*k,L[1]))
        ln((R[0]+2*k,R[1]-2*k),(R[0]-2*k,R[1])); ln((R[0]+2*k,R[1]+2*k),(R[0]-2*k,R[1]))
        path(f"M{mx-4*k:.1f},{my:.1f} l{2*k:.1f},{-2*k:.1f} l{2*k:.1f},{2*k:.1f} l{2*k:.1f},{-2*k:.1f} l{2*k:.1f},{2*k:.1f}")
    elif mood=="worried":
        dot(*L);dot(*R); ln((L[0]-2*k,L[1]-3*k),(L[0]+2*k,L[1]-4.5*k)); ln((R[0]-2*k,R[1]-4.5*k),(R[0]+2*k,R[1]-3*k))
        path(f"M{mx-4*k:.1f},{my+1*k:.1f} q{1.3*k:.1f},{-2*k:.1f} {2.7*k:.1f},0 t{2.7*k:.1f},0 t{2.7*k:.1f},0")
    elif mood=="panic":
        for (x,y) in (L,R): out.append(f'<circle cx="{x:.1f}" cy="{y-0.5*k:.1f}" r="{2.6*k:.1f}" fill="white" stroke="{col}" stroke-width="1.4"/>'); dot(x,y-0.5*k,1)
        out.append(f'<ellipse cx="{mx:.1f}" cy="{my+0.5*k:.1f}" rx="{2.2*k:.1f}" ry="{3*k:.1f}" fill="{col}"/>')
    elif mood=="cool":
        out.append(f'<rect x="{hx-8*k+ex:.1f}" y="{hy-5*k:.1f}" width="{16*k:.1f}" height="{5*k:.1f}" rx="{2*k:.1f}" fill="#222"/>')
        path(f"M{mx-4*k:.1f},{my-1*k:.1f} Q{mx:.1f},{my+3*k:.1f} {mx+4*k:.1f},{my-1*k:.1f}")
def label(x,y,key,col):
    for i,line in enumerate(tr(key).split("|")):
        t(x,y+16*i,line,12.5,fill=col,w="bold" if i==0 else "normal")
def fig(x,ry,side,col,key,mode="normal",k=1.0):
    # side -1: team pulling left ; +1: team pulling right. center is at -side direction... (hand toward center)
    wav=0; sw=3
    if mode in("strong","belt"): lean=27*k; sw=3.6
    elif mode=="lax": lean=9*k; wav=2.5
    elif mode=="dragged": lean=-20*k; wav=3.5
    else: lean=22*k
    hip=(x,ry+40*k); sh=(x+side*lean,ry-4*k)
    head=(sh[0]+side*lean*0.35,sh[1]-18*k)
    if mode=="dragged":
        head=(sh[0]-side*10*k,sh[1]-12*k)
    hand=(x-side*(14 if mode!="dragged" else 34)*k,ry)
    if mode=="clock":
        out.append(f'<circle cx="{head[0]:.1f}" cy="{head[1]:.1f}" r="{11*k:.1f}" fill="white" stroke="{col}" stroke-width="3"/>')
        seg(head,(head[0],head[1]-7*k),col,sw=2); seg(head,(head[0]+5*k,head[1]+2*k),col,sw=2)
        t(head[0]-side*14,head[1]-12,"tic tac",10,fill=col,it=True)
    else:
        out.append(f'<circle cx="{head[0]:.1f}" cy="{head[1]:.1f}" r="{11*k:.1f}" fill="white" stroke="{col}" stroke-width="{sw}"/>')
        mood={"strong":"determined","strain":"strain","lax":"worried","dragged":"panic","belt":"cool"}.get(mode,"smirk" if col==LOAD else "calm")
        face(head[0],head[1],k,side,mood,col)
        if key=="gr": t(head[0]+4,head[1]-20,"🍎",15)
        if mode=="belt":
            t(head[0]+side*2,head[1]-22,"☕",16)
            out.append(f'<rect x="{hip[0]+side*4-7:.1f}" y="{hip[1]-9:.1f}" width="14" height="10" rx="2" fill="white" stroke="{col}" stroke-width="2.2"/>')
    seg(hip,sh,col,wav,sw); seg(sh,hand,col,wav,sw)
    if mode=="dragged":
        seg(hip,(x-side*30*k,ry+76*k),col,wav,sw)
        seg(hip,(x+side*30*k,ry+48*k),col,wav,sw)          # back leg lifted off the ground
        for i in range(3):
            yy=ry+5+i*14; xx=x+side*(40+i*4)*k
            seg((xx,yy),(xx+side*22,yy),MUTE,sw=2)
        t(head[0]-side*4,head[1]-18,"?!",15,fill=col,w="bold")
    elif mode=="lax":
        seg(hip,(x-side*14*k,ry+80*k),col,wav,sw); seg(hip,(x+side*6*k,ry+80*k),col,wav,sw)
        t(head[0]+side*16,head[1]-10,"?",15,fill=col,w="bold")
    else:
        seg(hip,(x-side*22*k,ry+78*k),col,0,sw); seg(hip,(x-side*2*k,ry+80*k),col,0,sw)
    if mode=="strain": t(head[0]+side*17,head[1]-11,"💦",14)
    label(x,ry+100*k if k<1 else ry+100,key,col)
def sleeper(x,ry,col,key):
    y=ry+72
    out.append(f'<circle cx="{x-40}" cy="{y-6}" r="10" fill="white" stroke="{col}" stroke-width="3"/>')
    for ex in (-44,-37): out.append(f'<path d="M{ex-2},{y-8} q2,2 4,0" stroke="{col}" stroke-width="1.5" fill="none"/>')
    out.append(f'<path d="M{x-49},{y-13} L{x-31},{y-15} L{x-52},{y-30} Z" fill="#6c7fb5" stroke="#4b5a85" stroke-width="1.5"/>')
    out.append(f'<circle cx="{x-53}" cy="{y-31}" r="3.5" fill="white" stroke="#4b5a85" stroke-width="1.2"/>')
    seg((x-30,y-4),(x+14,y),col); seg((x+14,y),(x+36,y+4),col)
    t(x-10,y-26,"z z Z",13,fill=col,it=True)
    label(x,ry+100,key,col)
def panel(px,py,title,sub,left,right,knot=0,cap=""):
    out.append(f'<rect x="{px}" y="{py}" width="{PW}" height="{PH}" rx="14" fill="#faf8f4" stroke="#d8d2c6"/>')
    t(px+PW/2,py+28,title,17,w="bold"); t(px+PW/2,py+48,sub,13,fill="#666")
    ry=py+125; cx=px+PW/2
    seg((px+22,ry),(px+PW-22,ry),"#a07c4f",sw=5)
    out.append(f'<line x1="{cx}" y1="{ry-30}" x2="{cx}" y2="{ry+30}" stroke="#bbb" stroke-dasharray="4 4"/>')
    out.append(f'<circle cx="{cx+knot}" cy="{ry}" r="11" fill="#f3e3c0" stroke="#a07c4f" stroke-width="3"/>')
    t(cx+knot,ry+4,"SI",10,w="bold")
    for i,(col,key,mode,k) in enumerate(left): fig(px+42+i*78,ry,-1,col,key,mode,k)
    for i,item in enumerate(right):
        x=px+PW-58-i*78+item[4]
        if item[2]=="sleep": sleeper(x,ry,item[0],item[1])
        else: fig(x,ry,1,item[0],item[1],item[2],item[3])
    t(px+PW/2,py+PH-14,cap,12.5,fill="#555",it=True)
t(W/2,40,tr("title"),26,w="bold"); t(W/2,66,tr("sub"),14,fill="#666",it=True)
c=[M,M+PW+G,M+2*(PW+G)]; y1=120; y2=y1+PH+46
t(M,y1-10,tr("row1"),15,anchor="start",w="bold",fill="#555"); t(M,y2-10,tr("row2"),15,anchor="start",w="bold",fill="#555")
DAYL=[(LOAD,"bw","normal",1),(LOAD,"gr","normal",1)]
NITL=[(LOAD,"wl","normal",.75),(LOAD,"hr","clock",.75)]
panel(c[0],y1,tr("day"),tr("up"),DAYL,[(MUS,"gm","strong",1,0),(MUS,"es","strong",1,0),(LIG,"lig","normal",1,0)],0,tr("c1"))
panel(c[1],y1,tr("night"),tr("ly"),NITL,[(MUTE,"musz","sleep",1,0),(LIG,"lig","normal",1,-60)],0,tr("c2"))
panel(c[0],y2,tr("day"),tr("up"),DAYL,[(MUS,"gm","strain",1,0),(MUS,"es","strain",1,0),(LIG,"ligl","lax",1,0)],-10,tr("c3"))
panel(c[1],y2,tr("nightnb"),tr("ly"),NITL,[(MUTE,"musz","sleep",1,0),(LIG,"ligl","dragged",1,-95)],-70,tr("c4"))
panel(c[2],y2,tr("nightb"),tr("ly"),NITL,[(BELT,"belt","belt",1,0),(MUTE,"musz","sleep",1,0),(LIG,"ligl","lax",1,0)],-6,tr("c5"))
# cast box
bx,by=c[2],y1
out.append(f'<rect x="{bx}" y="{by}" width="{PW}" height="{PH}" rx="14" fill="white" stroke="#d8d2c6" stroke-dasharray="5 4"/>')
t(bx+PW/2,by+32,tr("cast"),17,w="bold")
for i,(col,kk) in enumerate([(LOAD,"k1"),(MUS,"k2"),(LIG,"k3"),(BELT,"k4")]):
    yy=by+80+i*44
    out.append(f'<circle cx="{bx+90}" cy="{yy-5}" r="10" fill="none" stroke="{col}" stroke-width="3"/>')
    t(bx+115,yy,tr(kk),15,anchor="start",fill=col,w="bold")
yy=by+80+4*44
out.append(f'<circle cx="{bx+90}" cy="{yy-5}" r="11" fill="#f3e3c0" stroke="#a07c4f" stroke-width="3"/>'); t(bx+90,yy-1,"SI",10,w="bold")
t(bx+115,yy,tr("k5"),15,anchor="start")
t(W/2,H-14,tr("cite"),12,fill="#777")
open(f"graphical-abstract-{LANG}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="100%" height="100%" fill="white"/>'+"".join(out)+"</svg>")

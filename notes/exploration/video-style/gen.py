import random,math,base64,sys
S=sys.argv[1]; FD=S+"/fonts/"
def b(p): return base64.b64encode(open(p,'rb').read()).decode()
cg=FD+"cormorant-garamond/package/files/cormorant-garamond-latin-%s.woff2"
font="".join(f"@font-face{{font-family:CG;font-weight:{w};font-style:{s};src:url(data:font/woff2;base64,{b(cg%(str(w)+'-'+s))})}}" for w,s in[(400,'italic'),(500,'normal'),(500,'italic'),(600,'normal')])
INK="#1C1A16";GR="#2D6A4F";GR2="#40916C";PAPER="#F5F2EC"
R=random.Random(4)
def wob(x0,y0,x1,y1,a=1.6,n=None):
    L=math.hypot(x1-x0,y1-y0); n=n or max(2,int(L/38)); nx,ny=-(y1-y0)/L,(x1-x0)/L
    P=[(x0+(x1-x0)*i/n+nx*R.uniform(-a,a)*(0<i<n),y0+(y1-y0)*i/n+ny*R.uniform(-a,a)*(0<i<n)) for i in range(n+1)]
    d=f"M{P[0][0]:.1f} {P[0][1]:.1f}"
    for i in range(1,len(P)):
        mx,my=(P[i-1][0]+P[i][0])/2,(P[i-1][1]+P[i][1])/2; d+=f" Q{P[i-1][0]:.1f} {P[i-1][1]:.1f} {mx:.1f} {my:.1f}"
    return d+f" L{P[-1][0]:.1f} {P[-1][1]:.1f}"
def ln(x0,y0,x1,y1,w=2,c=INK,a=1.6,o=1): return f'<path d="{wob(x0,y0,x1,y1,a)}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" opacity="{o}"/>'
def hatch(x,y,w,h,gap,ang=45,sw=1.4,c=INK,o=1,cid=None):
    t=math.radians(ang);dx,dy=math.cos(t),math.sin(t);D=w+h;out=[]
    cx,cy=x+w/2,y+h/2;k=-D
    while k<D:
        px,py=cx-dy*k,cy+dx*k
        out.append(ln(px-dx*D,py-dy*D,px+dx*D,py+dy*D,sw*R.uniform(.75,1.2),c,1.2,o));k+=gap
    return f'<g clip-path="url(#{cid})">'+"".join(out)+"</g>"
defs=[]
def clip(i,shape): defs.append(f'<clipPath id="{i}">{shape}</clipPath>')
def water(x0,x1,top,bot,c=GR):
    out=[];y=top;i=0
    while y<bot:
        f=(y-top)/(bot-top+1); 
        x=x0
        while x<x1:                       # traits ondulés interrompus, plus denses au fond
            L=R.uniform(110,300); e=min(x1,x+L); am=5*(1-f)+1.5
            n=max(2,int((e-x)/26)); d=f"M{x:.0f} {y:.1f}"
            for k in range(1,n+1):
                xx=x+(e-x)*k/n; d+=f" Q{xx-(e-x)/n/2:.1f} {y+am*(1 if k%2 else -1):.1f} {xx:.1f} {y:.1f}"
            out.append(f'<path d="{d}" stroke="{c}" stroke-width="{1.5+1.9*f:.2f}" fill="none" stroke-linecap="round"/>'); x=e+R.uniform(6,26)*(1.3-f)
        y+=15-6*f; i+=1
    return "".join(out)
def label(x,y,t,x2,y2,anchor="start",size=46):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-style="italic" font-weight="500" text-anchor="{anchor}" fill="{INK}">{t}</text>'+ (ln(x2[0],x2[1],y2[0],y2[1],1.8) if x2 else "")
# --- bassin en coupe
X0,X1,Y0,Y1,T=110,760,690,1290,34
def basin(level):
    o=[]
    clip("wall",f'<path d="M{X0-T} {Y0} H{X0} V{Y1} H{X1} V{Y0} H{X1+T} V{Y1-96} H{X1} V{Y1-44} H{X1+T} V{Y1+T} H{X0-T} Z"/>')
    top=Y1-(Y1-Y0-30)*level
    o.append(f'<rect x="{X0}" y="{top:.0f}" width="{X1-X0}" height="{Y1-top:.0f}" fill="{GR2}" opacity=".13"/>')
    # laisse d'eau : traces des anciens niveaux
    if level<.9:
        for q in(.97,.8,.62,.45,.31):
            if q>level+.05:
                y=Y1-(Y1-Y0-30)*q
                for k in range(3): o.append(ln(X0+3,y+k*5,X0+R.uniform(40,90),y+k*5,1.5,GR,.8,.75)); o.append(ln(X1-R.uniform(40,90),y+k*5,X1-3,y+k*5,1.5,GR,.8,.75))
        # paroi du fond mise à nu
        clip("back",f'<rect x="{X0}" y="{Y0+20}" width="{X1-X0}" height="{top-Y0-34:.0f}"/>')
    o.append(water(X0+4,X1-4,top,Y1-6))
    o.append(hatch(X0-T,Y0,X1-X0+2*T,Y1+T-Y0,9,45,1.9,INK,1,"wall"))
    for a in[(X0-T,Y0,X0,Y0),(X0,Y0,X0,Y1),(X0,Y1,X1,Y1),(X1,Y1,X1,Y1-44),(X1,Y1-96,X1,Y0),(X1,Y0,X1+T,Y0),(X1+T,Y0,X1+T,Y1-96),(X1+T,Y1-44,X1+T,Y1+T),(X1+T,Y1+T,X0-T,Y1+T),(X0-T,Y1+T,X0-T,Y0)]: o.append(ln(*a,4.2))
    # conduite et robinet
    ya,yb=Y1-96,Y1-44
    o.append(water(X1,X1+T+66,ya+9,yb-6))
    o.append(ln(X1,ya,X1+T+58,ya,4)); o.append(ln(X1,yb,X1+T+30,yb,4))
    bx=X1+T+58
    o.append(f'<path d="M{bx} {ya} C{bx+52} {ya} {bx+62} {ya+30} {bx+62} {yb+44} H{bx+12} C{bx+12} {yb+14} {bx} {yb} {bx-28} {yb}" fill="{PAPER}" stroke="{INK}" stroke-width="4" stroke-linejoin="round"/>')
    for k in range(7): o.append(ln(bx+58-k*4,ya+34+k*4,bx+58-k*4,yb+38,1.7))
    o.append(f'<path d="M{bx+4} {ya} V{ya-40} M{bx+20} {ya+2} V{ya-40}" stroke="{INK}" stroke-width="4"/><path d="M{bx-38} {ya-42} q50 -26 100 0 q-50 18 -100 0Z" fill="{PAPER}" stroke="{INK}" stroke-width="4"/>')
    for k in range(8): o.append(ln(bx-22+k*10,ya-40,bx-18+k*10,ya-47,1.6))
    # filet d'eau, identique dans les deux états
    sx=bx+18
    for k in range(5): o.append(ln(sx+k*9,yb+48,sx+k*9-(k-2)*.8,Y1+162,2.6 if k in(0,4) else 1.7,GR,1.1))
    # tube
    tx,ty=bx+2,Y1+150
    o.append(f'<path d="M{tx-8} {ty} H{tx+78} M{tx} {ty} V{ty+150} a35 35 0 0 0 70 0 V{ty}" fill="none" stroke="{INK}" stroke-width="4"/>')
    clip("tube",f'<path d="M{tx+3} {ty} V{ty+150} a32 32 0 0 0 64 0 V{ty}Z"/>')
    o.append(f'<g clip-path="url(#tube)"><rect x="{tx}" y="{ty+62}" width="80" height="140" fill="{GR2}" opacity=".16"/>{water(tx,tx+72,ty+62,ty+186)}</g>')
    return "".join(o),bx,tx,ty
def text(lines,y,size=98):
    return "".join(f'<text x="80" y="{y+i*size*1.04:.0f}" font-size="{size}" font-weight="600" fill="{INK}" letter-spacing="-1">{l}</text>' for i,l in enumerate(lines))
def page(body):
    fib="".join(f'<path d="M{R.uniform(0,1080):.0f} {R.uniform(0,1920):.0f} q{R.uniform(-20,20):.0f} {R.uniform(-20,20):.0f} {R.uniform(-36,36):.0f} {R.uniform(-36,36):.0f}" stroke="#8a7f68" stroke-width="1" fill="none" opacity="{R.uniform(.06,.2):.2f}"/>' for _ in range(260))
    return f'''<!doctype html><meta charset="utf-8"><style>{font}*{{margin:0}}body{{width:1080px;height:1920px;background:{PAPER}}}svg{{display:block;font-family:CG;font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1}}</style>
<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>{"".join(defs)}<radialGradient id="v" cx=".5" cy=".45" r=".8"><stop offset=".6" stop-color="#EDE9E1" stop-opacity="0"/><stop offset="1" stop-color="#d9d0bd" stop-opacity=".75"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#v)"/>{fib}{body}</svg>'''
def f1():
    o=[text(["Your magnesium","test came back","normal."],380,112)]
    x,y,w,h=110,800,780,560
    g=[f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#FBF9F4"/>']
    clip("sh",f'<path d="M{x+w} {y+22} h22 v{h} h-{w} v-22 h{w-22}Z"/>'); g.append(hatch(x,y,w+22,h+22,7,45,1.7,INK,.9,"sh"))
    for a in[(x,y,x+w,y),(x+w,y,x+w,y+h),(x+w,y+h,x,y+h),(x,y+h,x,y)]: g.append(ln(*a,3.6))
    g.append(f'<text x="{x+48}" y="{y+82}" font-size="50" font-weight="600" letter-spacing="5">LABORATORY REPORT</text>'); g.append(ln(x+48,y+110,x+w-48,y+110,2.4)); g.append(ln(x+48,y+118,x+w-48,y+118,1.2))
    for i in range(3):
        yy=y+178+i*52; g.append(ln(x+48,yy,x+48+[210,170,240][i],yy,7,"#b9b1a1",1)); g.append(ln(x+470,yy,x+470+[90,70,110][i],yy,7,"#b9b1a1",1))
    yy=y+392; g.append(f'<rect x="{x+28}" y="{yy-66}" width="{w-56}" height="104" fill="{GR2}" opacity=".14"/><text x="{x+48}" y="{yy+4}" font-size="66" font-weight="600">Magnesium</text><text x="{x+w-48}" y="{yy+4}" font-size="66" font-style="italic" font-weight="500" text-anchor="end" fill="{GR}">normal</text>')
    for i in range(1): g.append(ln(x+48,y+490,x+300,y+490,7,"#b9b1a1",1)); g.append(ln(x+470,y+490,x+560,y+490,7,"#b9b1a1",1))
    return page("".join(o)+f'<g transform="rotate(-2.2 500 1080)">{"".join(g)}</g>')
def f2():
    s,bx,tx,ty=basin(1.0)
    o=[text(["Less than 1% of it","is in your blood."],370),s]
    for yy,t in((850,"bone"),(1000,"muscle"),(1150,"other tissues")):
        w=len(t)*25+50; o.append(f'<rect x="{435-w/2}" y="{yy-46}" width="{w}" height="66" fill="{PAPER}"/><text x="435" y="{yy}" font-size="60" font-style="italic" font-weight="500" text-anchor="middle">{t}</text>')
    o.append(f'<text x="{tx-40}" y="{ty+110}" font-size="60" font-style="italic" font-weight="500" text-anchor="end">blood</text>'+ln(tx-30,ty+94,tx+20,ty+104,2))
    return page("".join(o))
def f3():
    s,bx,tx,ty=basin(.17)
    o=[text(["The test only looks","at the tap."],370),s]
    o.append(f'<g transform="rotate(-7 {tx-230} {ty+100})"><rect x="{tx-420}" y="{ty+48}" width="350" height="104" fill="none" stroke="{GR}" stroke-width="6"/><rect x="{tx-410}" y="{ty+58}" width="330" height="84" fill="none" stroke="{GR}" stroke-width="2"/><text x="{tx-245}" y="{ty+122}" font-size="66" font-weight="600" letter-spacing="7" text-anchor="middle" fill="{GR}">NORMAL</text></g>')
    return page("".join(o))
for i,f in enumerate((f1,f2,f3),1): defs.clear(); open(f"{S}/plate/f{i}.html","w").write(f())

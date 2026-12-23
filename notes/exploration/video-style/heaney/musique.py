# « Extended Body » (93) : le morceau depuis son début, sans coupe jusque bien après la chute de 2:00 ; un seul raccord, sur une phrase de quatre mesures, dans le plein rythme, pour arriver à sa vraie fin
import numpy as np,subprocess,sys
A,out=sys.argv[1:]; sr=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',A,'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2)
PH=16*60/162.3; m=x.mean(1); s=lambda t:int(round(t*sr)); best=[]
for a in np.arange(198,207,PH/16):          # après la scène des vitamines B
    for k in (13,14,15):
        w=m[s(a-1):s(a+1)]; b0=s(a+k*PH-1-.15); z=m[b0:b0+len(w)+s(.3)]; F=np.fft.irfft(np.fft.rfft(z,2**18)*np.conj(np.fft.rfft(w,2**18)),2**18)[:s(.3)]
        c=np.cumsum(np.r_[0,z**2]); e=np.sqrt((c[len(w):len(w)+len(F)]-c[:len(F)])*(w**2).sum()); r=F/e; i=int(np.argmax(r)); best.append((round(float(r[i]),3),round(float(a),3),k,round((b0+i)/sr+1-a,4)))
best.sort(reverse=True); print(best[:8]); r,a,k,d=best[0]
# juste avant une attaque
e=np.convolve(m[s(a-.4):s(a+.4)]**2,np.ones(480)/480,'same'); j=np.argmax(np.diff(e[::48])); a=a-.4+j*48/sr-.012
f=int(.012*sr); q=np.linspace(0,1,f)[:,None]; y=np.vstack([x[:s(a)],x[s(a):s(a)+f]*(1-q)+x[s(a+d):s(a+d)+f]*q,x[s(a+d)+f:]]).copy(); print('raccord à',round(a,3),'saut',d,'durée',len(y)/sr)
f1=s(.6); y[:f1]*=np.linspace(0,1,f1)[:,None]; f2=s(4); y[-f2:]*=(np.cos(np.linspace(0,np.pi/2,f2)))[:,None]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','volume=-1dB,alimiter=limit=0.95:level=false','-c:a','aac','-b:a','192k',out],input=y.astype('f4').tobytes())
db=20*np.log10(np.sqrt(np.convolve((y**2).mean(1),np.ones(9600)/9600,'same')[::9600])+1e-6)
for u,v in ((24,26),(118,125),(145,147),(167,169),(a-1,a+1),(204,214),(226,232),(len(y)/sr-6,len(y)/sr)): print(round(u,1),[int(z) for z in db[int(u*5):int(v*5)]])

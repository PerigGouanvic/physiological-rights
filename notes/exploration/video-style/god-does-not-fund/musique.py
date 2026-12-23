# Paraglide (Humate remix) : éveil + 12 mesures de rythme, raccord sur une mesure, puis la suspension et l'envol, sans autre coupe
import numpy as np,subprocess,sys
A,out=sys.argv[1:]; sr=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',A,'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2)
P=60/144.485; o=0.2622378
def attack(k):
    c=o+k*P; a=int((c-.12)*sr); m=x[a:a+int(.3*sr)].mean(1); F=np.fft.rfft(m); f=np.fft.rfftfreq(len(m),1/sr); F[f>150]=0; e=np.convolve(np.fft.irfft(F,len(m))**2,np.ones(480)/480,'same'); return a/sr+np.argmax(e>.25*e.max())/sr
K=np.array([*range(228,520),*range(712,1040)]); Y=np.array([attack(k) for k in K]); c=np.polyfit(K,Y,1)
for _ in range(4): r=Y-np.polyval(c,K); g=np.abs(r)<.03; c=np.polyfit(K[g],Y[g],1)
T=lambda k:np.polyval(c,k); print('bpm',60/c[0],'gardés',g.sum(),'/',len(K),'écart type ms',1000*(Y-T(K))[g].std()); print('écarts',[round(1000*(attack(k)-T(k))) for k in (224,240,256,272,480,496,512,704,708,720)])
s=lambda t:int(round(t*sr)); lead=.012; fade=int(.01*sr)
a=x[s(T(128)-lead):s(T(272)-lead)+fade].copy(); b=x[s(T(480)-lead):s(T(840)+2)].copy(); n=len(a)-fade; r=np.linspace(0,1,fade)[:,None]
y=np.vstack([a[:n],a[n:]*(1-r)+b[:fade]*r,b[fade:]]); N=s(209.3); print('longueur dispo',len(y)/sr,'entrée du rythme',T(224)-T(128),'retour',T(272)-T(128)+T(704)-T(480)); y=y[:N]
f1=s(3.5); y[:f1]*=np.sin(np.linspace(0,np.pi/2,f1))[:,None]; f2=s(9); y[-f2:]*=(np.cos(np.linspace(0,np.pi/2,f2))**1.5)[:,None]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','volume=-1.5dB,alimiter=limit=0.95:level=false','-c:a','aac','-b:a','192k',out],input=y.astype('f4').tobytes())

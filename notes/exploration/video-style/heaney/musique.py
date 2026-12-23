# « Extended Body » (93) : le morceau tel quel depuis son début, sans aucun raccord (demande de Perig), éteint lentement sur la dernière scène
import numpy as np,subprocess,sys
A,out=sys.argv[1:]; sr=48000; D=249.6; F=18
x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',A,'-t',str(D),'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).copy()
a=int(.6*sr); x[:a]*=np.linspace(0,1,a)[:,None]; f=int(F*sr); x[-f:]*=(np.cos(np.linspace(0,np.pi/2,f))**1.6)[:,None]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','volume=-1dB,alimiter=limit=0.95:level=false','-c:a','aac','-b:a','192k',out],input=x.astype('f4').tobytes())

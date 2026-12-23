# Caunos, « Herzsprung 1 » : tel quel depuis son début, sans raccord, éteint sur la dernière scène
import numpy as np,subprocess,sys
A,out=sys.argv[1:]; sr=48000; D=258.2; F=15
x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',A,'-t',str(D),'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).copy()
a=int(.4*sr); x[:a]*=np.linspace(0,1,a)[:,None]; f=int(F*sr); x[-f:]*=(np.cos(np.linspace(0,np.pi/2,f))**1.6)[:,None]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','volume=-4dB,alimiter=limit=0.9:level=false','-c:a','aac','-b:a','192k',out],input=x.astype('f4').tobytes())

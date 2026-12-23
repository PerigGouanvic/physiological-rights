# Nexus 6, « Tres Chic » : passage continu, sans raccord, à partir de 20,25 s, éteint sur la dernière scène
import numpy as np,subprocess,sys
A,out=sys.argv[1:]; sr=48000; O=.39+(142-96)*60/139; D=140*240/139; F=11
x=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',A,'-ss',str(O),'-t',str(D),'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,'f4').reshape(-1,2).copy(); print('départ',O,'durée',len(x)/sr,'crête',abs(x).max())
a=int(1.5*sr); x[:a]*=np.linspace(0,1,a)[:,None]; f=int(F*sr); x[-f:]*=(np.cos(np.linspace(0,np.pi/2,f))**1.6)[:,None]
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','volume=-2dB,alimiter=limit=0.9:level=false','-c:a','aac','-b:a','192k',out],input=x.astype('f4').tobytes())

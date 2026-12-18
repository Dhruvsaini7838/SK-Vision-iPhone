"""Original deterministic tileable material maps for Infinity interiors."""
from PIL import Image
import numpy as np
from pathlib import Path
N=1024
rng=np.random.default_rng(9027)
dest=Path(__file__).resolve().parents[1]/'SKVision'/'XR'/'materials'
dest.mkdir(parents=True,exist_ok=True)
y,x=np.mgrid[:N,:N]/N
def noise(size):
 a=rng.random((size+1,size+1));a[-1,:]=a[0,:];a[:,-1]=a[:,0]
 # periodic bicubic interpolation
 tmp=Image.fromarray(np.uint8(a*255)).resize((N,N),Image.Resampling.BICUBIC)
 return np.asarray(tmp,dtype=float)/255
def fractal():
 return .48*noise(7)+.25*noise(22)+.15*noise(65)+.08*noise(160)+.04*noise(420)
f=fractal();f2=fractal();fine=rng.random((N,N))
def save(name,col,h):
 col=np.clip(col,0,255).astype('uint8');Image.fromarray(col,'RGB').save(dest/(name+'.jpg'),quality=92,subsampling=0)
 Image.fromarray(np.uint8(np.clip(h,0,1)*255),'L').save(dest/(name+'-height.jpg'),quality=91)
def blend(a,b,t):return np.array(a)[None,None,:]*(1-t[:,:,None])+np.array(b)[None,None,:]*t[:,:,None]
vein=np.sin((x*8+y*4+f*2.2+f2*.35)*np.pi*2);line=np.exp(-abs(vein)*21)
vein2=np.exp(-abs(np.sin((x*5-y*6+f2*2.2)*np.pi*2))*30)
t=np.clip(.1+f*.35+line*.53+vein2*.23,0,1)
save('marble',blend([237,230,215],[79,90,89],t),.45+t*.05+fine*.018)
grain=np.sin((x*42+f*.75+.08*np.sin(y*2*np.pi))*np.pi*2)*.5+.5
g=np.clip(.2+f*.46+grain*.3+fine*.06,0,1)
save('walnut',blend([54,29,17],[168,111,66],g),.35+g*.32)
weave=(np.sin(x*2*np.pi*180)*np.sin(y*2*np.pi*180)+1)*.5
save('boucle',blend([101,98,86],[218,212,193],np.clip(.43+weave*.24+f*.28,0,1)),.36+weave*.3+f*.14)
wrink=np.abs(np.sin((x*27+y*19+f*8)*np.pi*2));leather=np.clip(f*.63+fine*.09+wrink*.13,0,1)
save('leather',blend([37,24,19],[129,77,50],leather),.45+leather*.17)
carpet=np.clip(fine*.35+weave*.22+f*.27,0,1)
save('carpet',blend([15,25,33],[67,92,101],carpet),.3+carpet*.5)
metal=np.clip(.38+noise(80)*.13+.15*np.sin(y*2*np.pi*213)+fine*.06,0,1)
save('brass',blend([109,71,30],[223,190,123],metal),.45+metal*.09)

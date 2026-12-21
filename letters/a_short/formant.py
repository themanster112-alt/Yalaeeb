import numpy as np,subprocess,sys
def load(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True);return np.frombuffer(r.stdout,np.int16).astype(float)/32768
def lpc(x,o):
    r=np.correlate(x,x,'full')[len(x)-1:len(x)+o];a=np.zeros(o+1);a[0]=1;e=r[0]
    for i in range(1,o+1):
        k=-(r[i]+np.dot(a[1:i],r[i-1:0:-1]))/e;a[1:i]=a[1:i]+k*a[i-1:0:-1];a[i]=k;e*=1-k*k
    return a
def formants(fr,sr=16000):
    fr=np.append(fr[0],fr[1:]-0.63*fr[:-1])*np.hamming(len(fr));a=lpc(fr,14)
    rts=[r for r in np.roots(a) if np.imag(r)>=0];ang=np.arctan2(np.imag(rts),np.real(rts));fr_=sorted(ang*sr/(2*np.pi))
    bw=[-0.5*sr/np.pi*np.log(abs(r)) for r in rts]
    f=[x for x,b in sorted(zip(ang*sr/(2*np.pi),bw)) if x>200 and b<400];return f[:2]
for f in sys.argv[1:]:
    x=load(f);n=400;hop=160;en=np.array([np.sqrt(np.mean(x[i:i+n]**2)) for i in range(0,len(x)-n,hop)])
    on=en>en.max()*0.25;segs=[];i=0
    while i<len(on):
        if on[i]:
            j=i
            while j<len(on) and on[j]: j+=1
            if j-i>5: segs.append((i,j))
            i=j
        else:i+=1
    out=[]
    for a,b in segs[:3]:
        L=b-a;pts=[a+int(L*0.2),a+int(L*0.5),a+int(L*0.8)]
        fs=[formants(x[p*hop:p*hop+n]) for p in pts];out.append(' / '.join(f"{int(v[0])},{int(v[1])}" if len(v)>1 else '?' for v in fs)+f" ({L*10}ms)")
    print(f, ' | '.join(out))

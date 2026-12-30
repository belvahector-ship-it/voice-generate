# cari bunyi yang membeku (vokal datar panjang): spektrum nyaris tak berubah selama >= 0.35 dtk. python macet.py berkas.wav ... ; python macet.py json berkas.wav -> [[detik, lama], ...]
import sys,wave,json,numpy as np
def cari(p,ambang=.35):
    w=wave.open(p);r=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).mean(1)/32768
    h=r//50;n=r//25;k=int(4000*n/r);W=np.hanning(n);S=np.array([np.abs(np.fft.rfft(x[i:i+n]*W))[:k] for i in range(0,len(x)-n,h)]);e=20*np.log10(np.sqrt((S**2).mean(1))+1e-6)
    B=np.array([np.log(S[:,a:b].mean(1)+1e-4) for a,b in zip(*(lambda q:(q[:-1],q[1:]))(np.unique(np.geomspace(3,k,17).astype(int))))]).T
    keras=e>np.percentile(e,95)-22;o=[];i=0
    while i<len(B):
        j=i+1
        while j<len(B) and keras[j] and keras[i] and np.abs(B[j]-B[i:j].mean(0)).mean()<.42:j+=1
        if (j-i)*.02>=ambang:o.append((round(i*.02,2),round((j-i)*.02,2)));i=j
        else:i+=1
    return o
if __name__=='__main__':
    if sys.argv[1]=='json':print(json.dumps(cari(sys.argv[2])))
    else:
        for p in sys.argv[1:]:print(p,cari(p) or '-')

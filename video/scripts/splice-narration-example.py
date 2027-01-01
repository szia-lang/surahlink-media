# Example: build one narration from a new take + matching lines of earlier takes (paths are from the session that made it; all pieces must already be flat and at the same speed)
import wave,numpy as np,json,subprocess
S='/tmp/claude-0/s/133949327646/scratchpad/flat/'; R=44100
def rd(p): 
    w=wave.open(S+p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
A={k:rd(f) for k,f in dict(n='gn.wav',a='p-against.wav',m='p-missed.wav',h='p-heart.wav',p='p-plant.wav').items()}
T=json.load(open('src/cine/timings.json')); q=1/1.15
def env(x,i,w=220): s=x[max(0,i-w):i+w]; return float(np.sqrt((s**2).mean()+1e-12))
def snap(x,t,r): # quietest point within +-r s
    t=min(t,len(x)/R-.01); i=int(t*R); best=min(range(max(0,i-int(r*R)),min(len(x)-1,i+int(r*R)),110),key=lambda j:env(x,j)); return best
def cut(k,a,b,ra=.05,rb=.05):
    x=A[k]; ra=.14 if k=='p' else ra; i=snap(x,a,ra); j=snap(x,b,rb); y=x[i:j].copy(); 
    th=0.012; idx=[n for n in range(0,len(y),110) if env(y,n)>th]; y=y[max(0,idx[0]-660):min(len(y),idx[-1]+1500)]
    f=330; y[:f]*=np.linspace(0,1,f); g=900; y[-g:]*=np.linspace(1,0,g); return y
n=lambda a,b:('n',a*q,b*q)
t=lambda k,i:(k,T[dict(a='against',m='missed',h='heart',p='plant')[k]]['p'][i][0],T[dict(a='against',m='missed',h='heart',p='plant')[k]]['p'][i][1])
def w2(k,a,b): return (k,a*q,b*q)
# phrase -> list of (piece, gap after in s)
P=[[(n(.0,1.7),.12),(n(1.78,2.95),.34)],
   [(t('a',13),.42)],
   [(n(3.05,5.48),.28)],
   [(n(5.48,7.66),.28)],
   [(t('a',4),.28)],
   [(w2('m',12.72,13.64),.06),(n(7.66,9.24),.38)],
   [(n(9.24,10.62),.1),(n(10.62,12.94),.34)],
   [(w2('h',24.3,26.7),.42)],
   [(w2('m',29.86,30.76),.1),(n(12.94,14.54),.1)],
   [(n(14.54,16.36),.14)],
   [(n(16.36,19.64),.3)],
   [(w2('m',29.86,30.76),.1),(n(19.64,21.72),.42)],
   [(t('a',12),.28)],[(t('a',14),.3)],[(t('h',14),.28)],[(t('p',14),.36)],
   [(t('m',16),.3)],
   [(w2('h',49.13,50.04),.1),(n(21.72,24.0),.2)]]
out=[np.zeros(int(.07*R))]; pos=len(out[0]); tm=[]
def lev(y): z=y[abs(y)>.02]; return float(np.sqrt((z**2).mean()))
ref=lev(cut('n',0,24*q))
for ph in P:
    st=pos
    for (c,gap) in ph:
        y=cut(*c); g=min(1.6,max(.6,ref/lev(y))); y=y*g; out.append(y); pos+=len(y); en=pos; z=np.zeros(int(gap*R)); out.append(z); pos+=len(z)
    tm.append([round(st/R,3),round(en/R,3)])
x=np.concatenate(out); x=x/max(1,abs(x).max()/.95)
w=wave.open(S+'grudge.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg','-v','error','-y','-i',S+'grudge.wav','-c:a','libmp3lame','-b:a','192k','public/audio/dua-grudge.mp3'],check=True)
T['grudge']={'estimated':False,'p':tm}; json.dump(T,open('src/cine/timings.json','w'),indent=0); print(len(x)/R,' '.join(f'{i}:{a}-{b}' for i,(a,b) in enumerate(tm)))
for i,ph in enumerate(P):
    for (c,gap) in ph:
        x=A[c[0]]; a=snap(x,c[1],.14 if c[0]=='p' else .05); b=snap(x,c[2],.05); print(i,c[0],'edge dB',*(round(20*np.log10(env(x,min(z,len(x)-300))/ref)) for z in (a,b)),end=' | ')

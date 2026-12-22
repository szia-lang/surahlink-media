# Placeholder phrase timings (about 15.5 characters a second) so sets can be built before the narration exists.
import json
s=json.load(open('src/cine/scripts.json')); out={}
for k,ph in s.items():
    t=0.05; a=[]
    for p in ph: d=max(0.6,len(p)/15.5); a.append([round(t,2),round(t+d,2)]); t+=d+0.28
    out[k]={'estimated':True,'p':a}
json.dump(out,open('src/cine/timings.json','w'),indent=0); print({k:v['p'][-1][1] for k,v in out.items()})

"""Cuento con varias voces. python3 motor/ayuda/voces.py videos/NNN
guion.json: frases, habla (una letra por frase), pausas (segundos después de cada frase), voces {letra: "trozo del prompt"}.
Cada voz se genera aparte en ElevenLabs v4 (creative_get_flow_run_status con _save_result_to_file) y aquí se corta por palabra y se arma en orden."""
import sys,json,glob,os,re,subprocess,unicodedata,numpy as np,soundfile as sf
C=sys.argv[1].rstrip('/');G=json.load(open(C+'/guion.json'));SR=24000
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
V={}
for k,fr in G['voces'].items():
    wav=f'{C}/voz_{k}.wav';jt=f'{C}/voz_{k}.json'
    if not os.path.exists(jt):
        for f in sorted(glob.glob('/tmp/claude-tool-results/*/*.txt'),key=os.path.getmtime,reverse=True):
            try:d=json.load(open(f))
            except Exception:continue
            if d.get('generation_links') and fr in d['generations'][0]['prompt']:break
        else:sys.exit('no encuentro la voz '+k)
        subprocess.run(['curl','-sS','-f','-o','/tmp/v.mp3',d['generation_links'][0]['download_url']],check=True)
        subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i','/tmp/v.mp3','-ac','1','-ar',str(SR),wav],check=True)
        ws=[];tag=False
        for w in d['media'][0]['words']:
            if w['text'].startswith('['):tag=True
            if not tag and nz(w['text']):ws.append(w)
            if w['text'].endswith(']'):tag=False
        json.dump(ws,open(jt,'w'),ensure_ascii=False)
    x,_=sf.read(wav,dtype='float32');q=np.abs(x)[np.abs(x)>.02];V[k]=dict(x=x*(.12/np.sqrt((q**2).mean())),w=json.load(open(jt)),i=0)
out=[];t=.1;W=[];S=[];out.append(np.zeros(int(t*SR),dtype='float32'))
for s,(l,h) in enumerate(zip(G['frases'],G['habla'])):
    v=V[h];pal=l.split();ws=v['w'][v['i']:v['i']+len(pal)]
    assert [nz(a) for a in pal]==[nz(a['text']) for a in ws],(l,[a['text'] for a in ws])
    prev=v['w'][v['i']-1]['end'] if v['i'] else 0;v['i']+=len(pal);sig=v['w'][v['i']]['start'] if v['i']<len(v['w']) else 9e9
    a=max(ws[0]['start']-.07,(prev+ws[0]['start'])/2 if prev else 0);b=min(ws[-1]['end']+.14,(sig+ws[-1]['end'])/2)
    seg=v['x'][int(a*SR):int(b*SR)].copy();n=int(.012*SR);seg[:n]*=np.linspace(0,1,n);seg[-n:]*=np.linspace(1,0,n)
    for p,q in zip(pal,ws):W.append(dict(w=p,t=round(t+q['start']-a,3),s=s,h=h))
    d=len(seg)/SR;pz=G['pausas'][s];S.append(dict(a=round(t,3),b=round(t+d+pz-.02,3),h=h));out+=[seg,np.zeros(int(pz*SR),dtype='float32')];t+=d+pz
v=np.concatenate(out);v/=abs(v).max()/.95;sf.write(C+'/voz.wav',v,SR);json.dump(dict(total=len(v)/SR,scenes=S,words=W),open(C+'/tiempos.json','w'),ensure_ascii=False)
for i,s in enumerate(S):print(i,s['h'],s['a'],s['b'],' '.join(f"{w['w']}{w['t']:.1f}" for w in W if w['s']==i))
print('dura',round(len(v)/SR,1))

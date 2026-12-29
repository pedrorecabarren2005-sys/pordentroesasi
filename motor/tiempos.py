"""python3 motor/tiempos.py videos/NNN-nombre  -> crea tiempos.json y voz.wav desde guion.json + voz.mp3"""
import sys,os,re,json,difflib,unicodedata,subprocess,numpy as np,soundfile as sf,sherpa_onnx as so
C=sys.argv[1].rstrip('/');G=json.load(open(C+'/guion.json'));L=G['frases'];SR=24000
nz=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
p=os.environ.get('MODELOS',os.path.expanduser('~/modelos'))+'/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/'
R=so.OfflineRecognizer.from_transducer(encoder=p+'encoder.int8.onnx',decoder=p+'decoder.int8.onnx',joiner=p+'joiner.int8.onnx',tokens=p+'tokens.txt',model_type='nemo_transducer',num_threads=2)
def asr(x):
    s=R.create_stream();s.accept_waveform(SR,x);R.decode_stream(s);return s.result
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',C+'/voz.mp3','-ac','1','-ar',str(SR),'/tmp/voz0.wav'],check=True)
x,_=sf.read('/tmp/voz0.wav',dtype='float32');h=240
def pausas(x,m):
    e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]);q=e<.012*max(1,e.max()/.3);r=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=m:r.append((i*.01,j*.01))
            i=j
        else:i+=1
    return r
MAXP=G.get('pausa',.42);out=[];cur=0
for a,b in pausas(x,12):
    if a<=.02:cur=max(0,b-.10);continue
    if b-a>MAXP:out.append(x[int(cur*SR):int((a+MAXP*.6)*SR)]);cur=b-MAXP*.4
out.append(x[int(cur*SR):]);y=np.concatenate(out);n=np.where(abs(y)>.01)[0];y=y[:min(len(y),n[-1]+3000)]
cuts=[0]
for a,b in pausas(y,30):
    if (a+b)/2-cuts[-1]>2.5:cuts.append((a+b)/2)
cuts.append(len(y)/SR);aw=[]
for a,b in zip(cuts,cuts[1:]):
    r=asr(y[int(a*SR):int(b*SR)]);print(f'{a:6.2f}',r.text);w=[]
    for tok,ts in zip(r.tokens,r.timestamps):
        if tok.startswith((' ','▁')) or not w:w.append([tok.strip(' ▁'),a+ts])
        else:w[-1][0]+=tok
    aw+=[k for k in w if nz(k[0])]
sw=[(w,i) for i,l in enumerate(L) for w in l.split()];TT=[None]*len(sw)
for m in difflib.SequenceMatcher(None,[nz(w) for w,_ in sw],[nz(w[0]) for w in aw],autojunk=False).get_matching_blocks():
    for k in range(m.size):TT[m.a+k]=aw[m.b+k][1]
sin=[w[0] for w,t in zip(sw,TT) if t is None];print('Palabras sin tiempo propio (números es normal):',sin)
if len(sin)>.25*len(sw):print('AVISO: el audio no calza bien con el guion, revísalo')
if TT[0] is None:TT[0]=.05
TT.append(len(y)/SR);j=0
while j<len(sw):
    if TT[j] is None:
        en=j
        while TT[en] is None:en+=1
        ls=[len(sw[k][0])+1 for k in range(j-1,en)];t0=TT[j-1];s=0
        for k in range(j,en):s+=ls[k-j];TT[k]=t0+(TT[en]-t0)*s/sum(ls)
        j=en
    j+=1
off=.1;W=[dict(w=w,t=round(t+off,3),s=s) for (w,s),t in zip(sw,TT)];sc=[]
for s in range(len(L)):
    a=[w for w in W if w['s']==s];b=[w for w in W if w['s']==s+1];sc.append(dict(a=a[0]['t'],b=round(b[0]['t']-.25 if b else len(y)/SR+off,3)))
tot=len(y)/SR+off+1;v=np.zeros(int(tot*SR),dtype='float32');v[int(off*SR):int(off*SR)+len(y)]=y
# huecos: {"frase": segundos} deja silencio después de esa frase, para que se escuche un ruido
for k,d in sorted(((int(a),b) for a,b in G.get('huecos',{}).items()),reverse=True):
    m=sc[k]['b']-.02 if k+1<len(sc) else tot;i=int(m*SR);v=np.concatenate([v[:i],np.zeros(int(d*SR),dtype='float32'),v[i:]]);tot+=d;sc[k]['b']=round(sc[k]['b']+d,3)
    for q in W:
        if q['s']>k:q['t']=round(q['t']+d,3)
    for q in sc[k+1:]:q['a']=round(q['a']+d,3);q['b']=round(q['b']+d,3)
sf.write(C+'/voz.wav',v,SR);json.dump(dict(total=tot,scenes=sc,words=W),open(C+'/tiempos.json','w'),ensure_ascii=False);print('duración',round(tot,1),'s')

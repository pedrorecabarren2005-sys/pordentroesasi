"""python3 motor/ayuda/mide.py resultado_metricool.json
Lee la respuesta de Metricool (getAnalyticsDataByMetrics con IGRE02,03,23,11,10,07,12,21,24,27,28,30,29), o la de vidIQ (vidiq_instagram_my_post_analytics, limit 50), guarda resultados.json y dice qué repetir.
Solo juzga videos con 24 horas o más y 300 personas o más. Nota 100 = lo normal de la cuenta."""
import json,sys,glob,os,re,statistics as st
from datetime import datetime,timedelta,timezone
R='resultados.json';H=json.load(open(R)) if os.path.exists(R) else {}
D=json.load(open(sys.argv[1]))
if 'reels' in D: # respuesta de vidIQ (vidiq_instagram_my_post_analytics): no trae personas, se usan las vistas
    K=['IGRE02','IGRE03','IGRE23','IGRE11','IGRE10','IGRE07','IGRE12','IGRE21','IGRE24','IGRE30']
    D={'headers':[{'columns':K}],'rows':[[re.sub(r'\D','',r['postedAt'][:19]),r['captionPreview'],r['views'],r.get('reach') or r['views'],r['likes'],r['comments'],r['saves'],r['shares'],(r['avgWatchTimeMs'] or 0)/1000,r['skipRate']] for r in D['reels']]}
C=D['headers'][0]['columns'];ahora=datetime.now(timezone.utc)
lim=lambda s:re.sub(r'\W+',' ',(s or '').lower()).strip()[:32]
V={}
for g in glob.glob('videos/[0-9]*/guion.json'):
    q=json.load(open(g));n=g.split('/')[1]
    for k in('texto','texto_instagram','texto_tiktok'):
        if q.get(k):V[lim(q[k])]=n
V.setdefault(lim('¿Sabías que una excavadora levanta toneladas usando solo aceite?'),'001-excavadora')
# estos no guardaron el texto de Instagram en guion.json: se reconocen por el inicio del texto
for a,n in {"Existe un conductor que ve la luz verde antes": "036-bocina",
 "Quedó de pasar a las 8. Son las 11.": "037-playa",
 "Se te calienta el auto en plena subida.": "038-calentado",
 "Freno del copiloto: activado Mándaselo": "039-copiloto",
 "\"Te lo arreglo en 10 minutos\" Van 9 horas": "040-amigo",
 "Revisión técnica: más nervios que en una": "041-revision",
 "El ruidito del auto se esconde cuando": "042-ruidito",
 "Cuando le echas diez lucas de bencina": "043-lucas",
 "Dicen que si das la vuelta a la manzana": "044-maleta",
 "Rojo o azul: ¿quién tiene la culpa? Escribe": "045-rotonda",
 "MISIÓN: encontrar el dado del 10 Aparecen": "046-mision",
 "Este motor no tiene ni un pistón En vez": "047-wankel",
 "Se tragó tres motores y una pala… ¡BURRODÓZER!": "048-burro",
 "Si las luces de tu tablero fueran personas": "049-tablero",
 "A todos les inventaba una falla. Hasta que": "051-se-vende",
 "SALCHICAMIÓN 🌭🚛 Todo partió porque no le andaban": "052-salchicamion"}.items():V.setdefault(lim(a),n)
CAT=json.load(open('categorias.json'));N=lambda x:float(x) if x not in(None,'','None') else None
VIEJOS=[]
for r in D['rows']:
    q=dict(zip(C,r));t=datetime.strptime(q['IGRE02'],'%Y%m%d%H%M%S').replace(tzinfo=timezone.utc);n=V.get(lim(q['IGRE03'])) or lim(q['IGRE03'])
    a=json.load(open(f'videos/{n}/tiempos.json'))['total'] if os.path.exists(f'videos/{n}/tiempos.json') else None
    v0=H.get(n)
    if v0 and (v0['vistas'] or 0)>(N(q['IGRE23']) or 0): # números viejos: las vistas nunca bajan, se queda lo ya guardado
        v0['horas']=round((ahora-t)/timedelta(hours=1));VIEJOS.append(n);continue
    H[n]={'fecha':t.isoformat()[:16],'horas':round((ahora-t)/timedelta(hours=1)),'tipo':CAT.get(n,['?','?'])[0],'tema':CAT.get(n,['?','?'])[1],'vistas':N(q['IGRE23']),'personas':N(q['IGRE11']),'likes':N(q['IGRE10']),'coment':N(q['IGRE07']),'guard':N(q['IGRE12']),'comp':N(q['IGRE21']),'prom':N(q['IGRE24']),'dura':a,'salta':N(q.get('IGRE30'))}
json.dump(H,open(R,'w'),ensure_ascii=False,indent=1)
if VIEJOS:print(f'Ojo: {len(VIEJOS)} reels llegaron con números viejos (Metricool congelado); se guardó lo anterior.')
J={n:v for n,v in H.items() if v['horas']>=24 and (v['personas'] or 0)>=300}
print(f'{len(H)} guardados, {len(J)} con datos para juzgar')
if len(J)<5:print('Faltan datos (mínimo 5 videos de 24 h): no cambies de rumbo todavía, sigue variando temas.')
F={'vistas':(lambda v:v['vistas'],3),'comp':(lambda v:v['comp']/v['personas'],3),'prom':(lambda v:v['prom'],2),'guard':(lambda v:v['guard']/v['personas'],1),'likes':(lambda v:v['likes']/v['personas'],1),'queda':(lambda v:100-v['salta'] if v['salta'] is not None else None,1)}
M={k:st.median([x for x in(f(v) for v in J.values()) if x is not None] or [1]) or 1e-9 for k,(f,_) in F.items()}
def nota(v):
    s=w=0
    for k,(f,p) in F.items():
        x=f(v)
        if x is not None:s+=p*min(3,x/max(M[k],1e-3 if k in('comp','guard') else 1e-9));w+=p
    return 100*s/w
L=sorted(((nota(v),n,v) for n,v in J.items()),key=lambda z:-z[0])
for s,n,v in L:print(f"{s:4.0f} {n:26.26} {v['tipo']:9} {v['tema']:9} vistas {v['vistas']:.0f} comp {v['comp']:.0f} guard {v['guard']:.0f} coment {v['coment']:.0f} prom {v['prom']:.0f}s de {v['dura'] or 0:.0f} salta {v['salta']}")
for c in('tipo','tema'):
    g={}
    for s,n,v in L:g.setdefault(v[c],[]).append(s)
    print(c.upper(),' | '.join(f'{k}: {st.mean(x):.0f} ({len(x)})' for k,x in sorted(g.items(),key=lambda z:-st.mean(z[1]))))
T=sorted(((nota(v),n,v) for n,v in H.items() if v['horas']<24 and (v['personas'] or 0)>=300),key=lambda z:-z[0])
if T:print('--- Pista, con menos de 24 h:')
for s,n,v in T:print(f"{s:4.0f} {n:26.26} {v['tipo']:9} {v['horas']} h vistas {v['vistas']:.0f} comp {v['comp']:.0f} guard {v['guard']:.0f} prom {v['prom']:.0f}s de {v['dura'] or 0:.0f} salta {v['salta']}")
print('Con menos de 3 videos por grupo la nota es una pista, no una conclusión.')

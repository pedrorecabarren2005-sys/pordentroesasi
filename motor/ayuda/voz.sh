# uso: voz.sh carpeta "frase del prompt"   (guion.json ya escrito)
cd "$(dirname "$0")/../.."; [ -d /home/claude/v/tts ] && export MODELOS=/home/claude/v/tts
python3 motor/ayuda/baja.py "$2" videos/$1/voz.mp3 && python3 motor/tiempos.py videos/$1 2>&1 | grep -E "Palabras|duraci|AVISO"
python3 - $1 <<'P'
import json,sys
T=json.load(open(f'videos/{sys.argv[1]}/tiempos.json'))
for i,s in enumerate(T['scenes']):print(i,round(s['a'],1),round(s['b'],1),' '.join(f"{w['w']}{w['t']:.1f}" for w in T['words'] if w['s']==i))
P

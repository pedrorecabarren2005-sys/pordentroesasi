# uso: rehace.sh NNN-nombre ... -> vuelve a dibujar y compara con el anterior (parecido sobre 0,95 = mismo video, más limpio)
cd "$(dirname "$0")/../.."
for v in "$@"; do f=videos/$v/video.mp4; cp $f /tmp/viejo_$v.mp4; if python3 motor/render.py videos/$v >/tmp/r_$v.log 2>&1; then
 s=$(ffmpeg -nostdin -t 200 -i $f -i /tmp/viejo_$v.mp4 -lavfi "[0]fps=2,scale=360:-1[a];[1]fps=2,scale=360:-1[b];[a][b]ssim" -f null - 2>&1 | grep -o "All:[0-9.]*"); echo "$v listo $s $(($(stat -c %s /tmp/viejo_$v.mp4)/1000000))MB->$(($(stat -c %s $f)/1000000))MB $(date +%H:%M)"
 else cp /tmp/viejo_$v.mp4 $f; echo "$v FALLA, queda el anterior: $(tail -1 /tmp/r_$v.log)"; fi; done

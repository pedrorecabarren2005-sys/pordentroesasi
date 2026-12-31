cd /home/claude/pordentroesasi/videos/052-salchicamion
for k in $1; do for n in 1 2 3; do python3 film.py toma $k 2>&1 | grep -E "CUADRO|Error|line" && break; done; done; echo FIN $1

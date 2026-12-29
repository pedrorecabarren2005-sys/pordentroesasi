import json,glob,os,subprocess,sys
for f in sorted(glob.glob('/tmp/claude-tool-results/*/*.txt'),key=os.path.getmtime,reverse=True):
    try:d=json.load(open(f))
    except Exception:continue
    if d.get('generation_links') and sys.argv[1] in d['generations'][0]['prompt']:
        g=d['generations'][0];r=subprocess.run(['curl','-sS','-f','-m','90','-o',sys.argv[2],'-w','%{http_code} %{size_download}',d['generation_links'][0]['download_url']],capture_output=True,text=True);print(g.get('duration_secs'),r.stdout,r.stderr[:200]);break
else:print('no lista')

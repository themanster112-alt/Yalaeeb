# Speech-to-text check of every generated line: vo/<id>.stt (skips lines already checked for the same audio)
import subprocess, json, os, sys
ids = sys.argv[1:] or [ln.split('\t')[0] for ln in open('lines.tsv', encoding='utf8')]
txt = {ln.split('\t')[0]: ln.rstrip('\n').split('\t')[2] for ln in open('lines.tsv', encoding='utf8')}
for i in ids:
    out = f'vo/{i}.stt'
    if os.path.exists(out) and os.path.getmtime(out) > os.path.getmtime(f'vo/{i}.mp3'):
        continue
    r = subprocess.run(['curl', '-sS', '-X', 'POST', 'https://api.elevenlabs.io/v1/speech-to-text',
                        '-H', 'xi-api-key: x', '-F', 'model_id=scribe_v1', '-F', 'language_code=ara',
                        '-F', f'file=@vo/{i}.mp3'], capture_output=True, text=True)
    try:
        t = json.loads(r.stdout)['text']
    except Exception:
        print(i, 'ERR', r.stdout[:200]); continue
    open(out, 'w', encoding='utf8').write(t)
for i in ids:
    if os.path.exists(f'vo/{i}.stt'):
        print(f'{i}\n  نص: {txt[i]}\n  سمع: {open(f"vo/{i}.stt", encoding="utf8").read()}')

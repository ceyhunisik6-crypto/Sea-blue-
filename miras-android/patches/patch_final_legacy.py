from pathlib import Path
import sys

path = Path(sys.argv[1])
html = path.read_text(encoding='utf-8')
old = 'return {title,body,traits:{...t},stats:{...s}}}'
new = "const legacyNote=state.flags.legacy==='open'?'Son mirasında şeffaf aile şirketi ve sosyal vakıf bıraktın. ':state.flags.legacy==='central'?'Son mirasında yönetimi tek merkezde tuttun. ':state.flags.legacy==='independent'?'Son mirasında aile işinden çekilip kendi hayatını seçtin. ':'';if(legacyNote)body+=' '+legacyNote;return {title,body,traits:{...t},stats:{...s}}}"
if new in html:
    print('Already applied: final legacy outcome text')
elif html.count(old) == 1:
    html = html.replace(old, new, 1)
    path.write_text(html, encoding='utf-8')
    print('Applied: final legacy outcome text')
else:
    raise SystemExit(f'Patch mismatch: expected one ending return block, found {html.count(old)}')

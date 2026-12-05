from pathlib import Path
import re
root=Path(__file__).resolve().parent
p=root/'Тайна-поместья-Фантомовых.html';s=p.read_text()
block='/* PHANTOM_TAPES_BEGIN */\n'+(root/'кассеты-данные.js').read_text()+(root/'проводник-данные.js').read_text()+(root/'семья-данные.js').read_text()+(root/'вселение-данные.js').read_text()+(root/'плёнки-и-бездна.js').read_text()+'\n/* PHANTOM_TAPES_END */\n'
if '/* PHANTOM_TAPES_BEGIN */' in s:s=re.sub(r'/\* PHANTOM_TAPES_BEGIN \*/[\s\S]*?/\* PHANTOM_TAPES_END \*/\n',lambda _:block,s,count=1)
else:s=s.replace('let last = performance.now();',block+'\nlet last = performance.now();',1)
p.write_text(s)

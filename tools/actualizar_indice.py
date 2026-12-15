#!/usr/bin/env python3
"""Regenera data/units/index.js y la lista ASSETS de sw.js a partir de los
archivos de unidades que existan en data/units/. Uso:
    python tools/actualizar_indice.py
Después cambia VERSION en sw.js si quieres forzar la actualización (lo hace solo)."""
import re, pathlib, datetime
root = pathlib.Path(__file__).resolve().parent.parent
units = sorted(p.stem for p in (root / 'data/units').glob('*.js') if re.fullmatch(r'[A-C][0-2]-\d{3}', p.stem))
lines = ['// ARCHIVO GENERADO por tools/actualizar_indice.py: no lo edites a mano.',
         '// Para añadir una unidad, crea data/units/XX-NNN.js y ejecuta el script.']
lines += [f"import {u.replace('-', '_')} from './{u}.js';" for u in units]
lines.append('')
lines.append('export const CONTENT = {')
lines += [f"  '{u}': {u.replace('-', '_')}," for u in units]
lines.append('};')
(root / 'data/units/index.js').write_text('\n'.join(lines) + '\n', encoding='utf-8')
sw = (root / 'sw.js').read_text(encoding='utf-8')
assets = ("const ASSETS = [\n  './', './index.html', './css/styles.css', './manifest.webmanifest',\n"
          "  './js/app.js', './js/store.js', './js/speech.js', './js/srs.js', './js/exercises.js',\n"
          "  './data/curriculum.js', './data/phonetics.js', './data/units/index.js',\n"
          + ''.join(f"  './data/units/{u}.js',\n" for u in units) +
          "  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'\n];")
sw = re.sub(r'const ASSETS = \[.*?\];', assets, sw, flags=re.S)
stamp = datetime.datetime.now(datetime.timezone.utc).strftime('%Y%m%d%H%M')
sw = re.sub(r"const VERSION = '[^']*';", f"const VERSION = 'mew-{stamp}-{len(units)}u';", sw)
(root / 'sw.js').write_text(sw, encoding='utf-8')
print(f'{len(units)} unidades registradas')

"""Create the fast web UI font from the bundled OFL source, retaining license records."""
from fontTools.ttLib import TTFont
from fontTools import subset
from pathlib import Path

root = Path(__file__).resolve().parents[1]
files = [*root.glob('src/*.js'), *root.glob('public/*.html'), *root.glob('gallery/*.js'),
         root/'public/style.css', root/'index.html', root/'data/corridor.json']
chars=set(chr(i) for i in range(32,127))
for f in files:
    chars.update(f.read_text())
font=TTFont(root/'public/fonts/ui.woff2',recalcTimestamp=False)
opts=subset.Options()
opts.name_IDs=['*']
opts.name_languages=['*']
opts.name_legacy=True
opts.layout_features=['*']
sub=subset.Subsetter(options=opts)
sub.populate(unicodes=sorted(map(ord,chars)))
sub.subset(font)
names={1:'Nightline UI',3:'Nightline UI Variable Subset',4:'Nightline UI',6:'NightlineUI',16:'Nightline UI',21:'Nightline UI',25:'NightlineUI'}
for n in font['name'].names:
    if n.nameID in names:
        n.string=names[n.nameID].encode(n.getEncoding())
    if n.nameID==0:
        n.string+=(' / Subset for Nightline.').encode(n.getEncoding())
font.flavor='woff2'
dest=root/'public/fonts/lean.woff2'
font.save(dest)
print(len(font.getBestCmap()), 'glyphs mapped;',dest.stat().st_size,'bytes')

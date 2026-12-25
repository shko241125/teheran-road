"""Optional second pass over the same Korea PBF. Only public street features are retained."""
import sys,osmium,math,json
from collections import Counter
from pathlib import Path
from math import sin,cos
rot=.334
s,c=sin(rot),cos(rot)
corridor=json.loads(Path('data/corridor.json').read_text())
seen={row[0] for row in corridor['buildings']}
out={'attribution':corridor['attribution'],'order':'x north of Teheran, z east along Teheran, metres','context':[],
     'contextFormat':['id','x','z','width','depth','height','angleCentiradians','sourceTag'],
     'contextHeightSource':{'h':'height tag','l':'levels estimated at 3.65m','e':'footprint approximation'},
     'nodes':[],'nodeFormat':['id','type','x','z','label (only for transit)']}
def project(loc):
    e=(loc.lon-127.03648)*88420
    n=(loc.lat-37.500622)*110990
    return (n*c-e*s,e*c+n*s)
def number(value,default=0):
    try:return float(str(value).lower().rstrip('m ').strip())
    except (ValueError,TypeError):return default
class Extras(osmium.SimpleHandler):
    def node(self,node):
        pos=node.location
        if not (127.025<pos.lon<127.084 and 37.487<pos.lat<37.524):return
        if not node.tags:return
        x,z=project(pos)
        if not (-325<x<440 and -280<z<2890):return
        t=node.tags
        kind=t.get('highway')
        if kind not in ('traffic_signals','bus_stop','crossing','street_lamp','speed_camera'):
            if t.get('public_transport')=='platform':kind='bus_stop'
            elif t.get('amenity') in ('bicycle_rental','charging_station','bench','shelter','parking_entrance','bicycle_parking'):kind=t.get('amenity')
            elif t.get('barrier')=='bollard':kind='bollard'
            elif t.get('natural')=='tree':kind='tree'
            else:return
        name=t.get('name','') if kind=='bus_stop' else ''
        out['nodes'].append([node.id,kind,round(x,1),round(z,1),name])
    def way(self,w):
        if not w.nodes or not w.nodes[0].location.valid():return
        p=w.nodes[0]
        if not 126.997<p.lon<127.105 or not 37.47<p.lat<37.547:return
        if w.id in seen or not w.tags.get('building') or w.tags.get('building')=='roof':return
        x,z=project(p)
        if not (-1950<x<1980 and -2050<z<4650):return
        pts=[project(n) for n in w.nodes if n.location.valid()]
        if len(pts)<4:return
        longest=0; angle=0
        for a,b in zip(pts,pts[1:]):
            dx=b[0]-a[0];dz=b[1]-a[1]
            if dx*dx+dz*dz>longest:
                longest=dx*dx+dz*dz;angle=math.atan2(-dz,dx)
        if longest<4:return
        a,b=cos(angle),sin(angle)
        xs=[x*a-z*b for x,z in pts]
        zs=[x*b+z*a for x,z in pts]
        u=(max(xs)+min(xs))/2
        v=(max(zs)+min(zs))/2
        w0=max(xs)-min(xs);d=max(zs)-min(zs)
        x,z=u*a+v*b,v*a-u*b
        if min(w0,d)<2 or max(w0,d)>380:return
        edge=math.hypot(max(0,-325-x,x-440),max(0,-280-z,z-2890))
        if edge>1390 or edge<20:return
        h=number(w.tags.get('height'))
        levels=number(w.tags.get('building:levels'))
        if 2<h<=585:source='h'
        elif 0<levels<170:h=levels*3.65;source='l'
        else:
            u=math.sin(w.id*345.234+123.975)*4567.123
            h=min(110,max(5,(math.sqrt(w0*d)*.68+4)*(u-math.floor(u)+.58)))
            source='e'
        if edge>550 and h<14 or edge>940 and h<29:return
        out['context'].append([w.id,round(x),round(z),round(w0),round(d),round(h),round(angle*100),source])
Extras().apply_file(sys.argv[1],locations=True,idx='sparse_mem_array')
print('street furniture',len(out['nodes']),Counter(x[1] for x in out['nodes']))
print('exterior',len(out['context']),Counter(x[-1] for x in out['context']))
Path('data/district.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))

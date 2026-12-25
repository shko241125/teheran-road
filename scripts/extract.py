"""Extract a rotated 3.4 km corridor from the Geofabrik Korea OSM PBF. Metric x east along boulevard, z south."""
import osmium, sys, json, math
from collections import Counter
sin,cos=math.sin(.334),math.cos(.334)
def project(p):
    e,n=(p.lon-127.03648)*88420,(p.lat-37.500622)*110990
    return [round(e*cos+n*sin,1), round(e*sin-n*cos,1)]
def inside(pt):
    return -360<pt[0]<3070 and -510<pt[1]<510
out={'attribution':'© OpenStreetMap contributors, ODbL 1.0. https://www.openstreetmap.org/copyright','roads':[],'buildings':[],'stations':[],'parks':[]}
class Slice(osmium.SimpleHandler):
    def node(self,n):
        if not (127.028<n.location.lon<127.076 and 37.493<n.location.lat<37.518):return
        if n.tags.get('railway') in ['station','subway_entrance']:
            p=project(n.location)
            if inside(p):out['stations'].append([n.id,n.tags.get('name',''),n.tags.get('ref',''),p])
    def way(self,w):
        if not w.nodes or not w.nodes[0].location.valid() or not 127.015<w.nodes[0].lon<127.09 or not 37.48<w.nodes[0].lat<37.53:return
        t=w.tags
        if 'building' in t:k='buildings'
        elif 'highway' in t and t.get('tunnel')!='yes':k='roads'
        elif t.get('leisure')=='park' or t.get('landuse') in ('forest','grass') or t.get('natural')=='wood':k='parks'
        else:return
        pts=[project(n) for n in w.nodes if n.location.valid()]
        if not any(map(inside,pts)):return
        props={a:t[a] for a in ['name','highway','lanes','oneway','building','building:levels','height','width','bridge'] if a in t}
        out[k].append([w.id,props,pts])
Slice().apply_file(sys.argv[1],locations=True,idx='sparse_mem_array')
for k,v in out.items():print(k,len(v))
print(Counter(t['highway'] for _,t,p in out['roads']))
print(Counter(k for _,t,p in out['buildings'] for k in t))
print(out['stations'])
json.dump(out,open('data/corridor.json','w'),ensure_ascii=False,separators=(',',':'))

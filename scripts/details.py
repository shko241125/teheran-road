"""Public architectural and streetscape tags in the local corridor.

Use the same OSM extract and local coordinates as enrich.py.  Keep only the
public attributes used by scenery.  Do not export building addresses,
entrance access codes, operator contact data or private premises details.
"""
import json,math,osmium,sys
from pathlib import Path
from collections import Counter

source=json.loads(Path('data/corridor.json').read_text())
buildings={row[0] for row in source['buildings']}
s,c=math.sin(.334),math.cos(.334)
def project(loc):
    e=(loc.lon-127.03648)*88420
    n=(loc.lat-37.500622)*110990
    return [round(n*c-e*s,2),round(e*c+n*s,2)]
def inside(p):
    x,z=p
    return -415<x<509 and -360<z<3070
def fields(t,keys):
    return {k:t[k] for k in keys if k in t}
out={
 'attribution':source['attribution'],
 'axes':'x north of Teheran, z east, metres',
 'facades':{},'parts':[], 'furniture':[], 'walkways':[], 'squares':[],
}
facadeKeys=['building:material','building:colour','roof:material','roof:shape','roof:colour',
           'roof:levels','roof:height','building:min_level','min_height','material','colour','start_date','building:use']
partKeys=facadeKeys+['building:part','building:levels','height']
pointTypes={
    'natural':{'tree','rock'},
    'highway':{'street_lamp','crossing','traffic_signals','bus_stop'},
    'amenity':{'bench','waste_basket','drinking_water','bicycle_parking','bicycle_rental','public_bookcase','shelter','fountain'},
    'barrier':{'bollard'},
    'man_made':{'flagpole','street_cabinet'},
    'tourism':{'information'}
}
class Details(osmium.SimpleHandler):
    def node(self,n):
        if not n.location.valid() or not (127.019<n.location.lon<127.084 and 37.49<n.location.lat<37.525):
            return
        p=project(n.location)
        if not inside(p):return
        for tag,values in pointTypes.items():
            kind=n.tags.get(tag)
            if kind in values:
                out['furniture'].append([n.id,kind,*p,fields(n.tags,['height','circumference','leaf_type','direction','crossing:markings','tactile_paving'])])
                break
    def way(self,w):
        if not w.nodes or not w.nodes[0].location.valid() or not 127.015<w.nodes[0].lon<127.09 or not 37.48<w.nodes[0].lat<37.53:return
        tags=w.tags
        if w.id in buildings:
            data=fields(tags,facadeKeys)
            if data:out['facades'][str(w.id)]=data
        if w.id in (74056399,838309246,838309247,838309248):
            group='squares'; attrs=fields(tags,['layer','place','area','barrier'])
        elif 'building:part' in tags and tags.get('building:part')!='no':
            group='parts'; attrs=fields(tags,partKeys)
        elif tags.get('highway') in ('footway','pedestrian','steps','cycleway','path') and tags.get('tunnel')!='yes' and tags.get('indoor')!='yes' and tags.get('access') not in ('private','no') and not tags.get('layer','').startswith('-'):
            group='walkways'; attrs=fields(tags,['highway','footway','sidewalk','surface','width','crossing','tactile_paving','bridge','layer','lit'])
        else:return
        pts=[project(n.location) for n in w.nodes if n.location.valid()]
        if not any(map(inside,pts)):return
        out[group].append([w.id,attrs,pts])

Details().apply_file(sys.argv[1],locations=True,idx='sparse_mem_array')
for k in ('facades','parts','furniture','walkways','squares'):print(k,len(out[k]))
print(Counter(k for a in out['facades'].values() for k in a))
print(Counter(a[1] for a in out['furniture']))
print(Counter(a[1]['building:part'] for a in out['parts']))
print(Counter(a[1].get('footway',a[1]['highway']) for a in out['walkways']))
target=Path(sys.argv[2]) if len(sys.argv)>2 else Path('data/details.json')
target.write_text(json.dumps(out,separators=(',',':'),ensure_ascii=False))

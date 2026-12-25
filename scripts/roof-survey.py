"""Match the source OSM geometry, Seoul's title register and public address points.

Run from the project root. Only building-level attributes reach the game.
For provenance, field meanings, reproduction and limitations see docs/ROOFS.md.
"""
import argparse
import csv
import hashlib
import io
import json
import math
import re
import statistics
import zipfile
from collections import Counter, defaultdict
from pathlib import Path


def load(path):
    return json.loads(Path(path).read_text(encoding='utf-8'))


def save(path, value, pretty=False):
    Path(path).write_text(json.dumps(value, ensure_ascii=False, indent=2 if pretty else None,
                                    separators=None if pretty else (',', ':')) + '\n', encoding='utf-8')


def project(lon, lat):
    # Identical to scripts/extract.py. x here is east along Teheran, y points south.
    e, n = (lon - 127.03648) * 88420, (lat - 37.500622) * 110990
    c, s = math.cos(.334), math.sin(.334)
    return e * c + n * s, e * s - n * c


def district(lon, lat):
    return 127.002 < lon < 127.102 and 37.471 < lat < 37.544


def number(road, house):
    found = re.fullmatch(r'(\d+)(?:-(\d+))?', str(house).strip())
    if found and road and int(found[1]):
        return road.strip(), int(found[1]), int(found[2] or 0)


def osm_points(path, wanted, outside):
    import osmium
    direct, nodes, context = {}, set(), {}
    ways = osmium.FileProcessor(path).with_locations('sparse_mem_array')
    ways.with_filter(osmium.filter.EntityFilter(osmium.osm.WAY)).with_filter(osmium.filter.IdFilter(wanted))
    for w in ways:
        a = number(w.tags.get('addr:street'), w.tags.get('addr:housenumber'))
        if a:
            direct[w.id] = a
        if w.id in outside:
            context[w.id] = [project(n.lon, n.lat) for n in w.nodes if n.location.valid()]
    if len(context) != len(outside):
        raise ValueError('Use the same PBF revision as the corridor and surroundings.')
    source = osmium.FileProcessor(path, osmium.osm.NODE)
    source.with_filter(osmium.filter.KeyFilter('addr:housenumber'))
    for n in source:
        x, y = n.location.lon, n.location.lat
        if district(x, y):
            a = number(n.tags.get('addr:street'), n.tags.get('addr:housenumber'))
            if a:
                nodes.add((x, y, *a))
    return direct, sorted(nodes), context


def commercial(zip_path):
    # One address per point. No store names, contacts, units or tenants.
    def filename(item):
        try:
            return item.filename.encode('cp437').decode('cp949')
        except UnicodeError:
            return item.filename
    points = set()
    with zipfile.ZipFile(zip_path) as z:
        files = [m for m in z.infolist() if '_서울_' in filename(m) and filename(m).endswith('.csv')]
        if len(files) != 1:
            raise ValueError('Exactly one Seoul CSV is required.')
        with z.open(files[0]) as f:
            inp = csv.reader(io.TextIOWrapper(f, encoding='utf-8-sig', newline=''))
            cols = next(inp)
            loc, road, house, num, lon, lat = map(cols.index, [
                '시군구명','도로명','건물본번지','건물부번지','경도','위도'])
            for row in inp:
                if len(row) < len(cols) or row[loc] != '강남구':
                    continue
                try:
                    x, y = float(row[lon]), float(row[lat])
                except ValueError:
                    continue
                if not district(x, y) or not row[road]:
                    continue
                a = number(row[road].split()[-1], row[house] + ('-' + row[num] if row[num] else ''))
                if a:
                    points.add((x, y, *a))
    return sorted(points)


def inputs(path, osm, shops):
    # An optional local cache avoids re-scanning the 280 MiB PBF on repeated runs.
    # It is keyed by the actual file contents and never distributed.
    stamp = {}
    for name, f in [('osm', osm), ('stores', shops), ('base', 'data/corridor.json'),
                    ('context', 'data/district.json')]:
        with Path(f).open('rb') as handle:
            stamp[name] = hashlib.file_digest(handle, 'sha256').hexdigest()
    if path and path.is_file():
        old = load(path)
        if old[0] == stamp:
            return old
    corridor = {b[0] for b in load('data/corridor.json')['buildings']}
    far = {b[0] for b in load('data/district.json')['context']}
    addresses, nodes, geometry = osm_points(str(osm), corridor | far, far)
    result = [stamp, addresses, nodes, geometry, commercial(shops)]
    if path:
        path.parent.mkdir(exist_ok=True, parents=True)
        save(path, result)
    return result

GROUPS = ('other', 'office', 'retail', 'apartments', 'house', 'hotel', 'civic', 'clinic')
KIND = {'업무시설':1, '제1종근린생활시설':2, '제2종근린생활시설':2, '판매시설':2, '위락시설':2,
        '공동주택':3, '단독주택':4, '숙박시설':5, '교육연구시설':6, '문화및집회시설':6,
        '종교시설':6, '의료시설':7}
GLASS = 85032873


def register(path):
    rows = defaultdict(list)
    count = 0
    with path.open(encoding='cp949', newline='') as source:
        for r in csv.DictReader(source):
            if r['시군구코드명'] != '서울특별시 강남구':
                continue
            count += 1
            if r['주부속구분코드명'] != '주건축물':
                continue
            key = (r['새주소도로코드명'], int(r['새주소주지번'] or 0), int(r['새주소부지번'] or 0))
            if key[0] and key[1]:
                rows[key].append(r)
    return rows, count


def inside(x, y, points):
    odd = False
    for i,(u,v) in enumerate(points):
        px, py = points[i-1]
        if (v > y) != (py > y) and x < (px-u)*(y-v)/(py-v)+u:
            odd = not odd
    return odd


def cover(points):
    xs, ys = zip(*points)
    for u in range(math.floor(min(xs)/32), math.floor(max(xs)/32)+1):
        for v in range(math.floor(min(ys)/32), math.floor(max(ys)/32)+1):
            yield u,v


def area(points):
    return abs(sum(u*points[i-1][1]-v*points[i-1][0] for i,(u,v) in enumerate(points))) * .5


def group(polygons, direct, nodes, stores):
    cells, evidence = defaultdict(list), defaultdict(dict)
    for oid,p in polygons.items():
        for pair in cover(p):
            cells[pair].append(oid)
    for oid,addr in direct.items():
        evidence[int(oid)][tuple(addr)] = 1
    for rows, origin in [(nodes, 2), (stores, 4)]:
        for lon,lat,*code in rows:
            addr = tuple(code)
            x, y = project(lon,lat)
            hits = [i for i in cells[math.floor(x/32),math.floor(y/32)] if inside(x,y,polygons[i])]
            if len(hits) == 1:
                found = evidence[hits[0]]
                found[addr] = found.get(addr, 0) | origin
    return evidence


def measure(errors):
    values = sorted(map(abs,errors))
    if not values:
        return {'count':0}
    return {'count':len(values), 'within2m':sum(x <= 2 for x in values),
            'medianAbsM':round(statistics.median(values),2), 'meanAbsM':round(statistics.mean(values),2),
            'p90AbsM':round(values[math.ceil(len(values)*.90)-1],2)}


def survey(geometry, attributes, cities, evidence, details):
    mapping = Counter(code for keys in evidence.values() for code in keys)
    excluded, roles, confidence = Counter(), Counter(), Counter()
    rows, check_before, check_after, sources = [], [], [], Counter()
    confirmed = []
    for oid in sorted(geometry):
        p, t = geometry[oid], attributes[oid]
        a = evidence.get(oid, {})
        if len(a) != 1:
            excluded['severalAddresses' if a else 'unlocated'] += 1
            continue
        addr, flags = next(iter(a.items()))
        matches = cities.get(addr, [])
        if len(matches) != 1 or mapping[addr] != 1:
            excluded['sharedOrSeveral' if matches else 'noRegister'] += 1
            continue
        r = matches[0]
        metres = float(r['높이'] or 0)
        floors = int(r['지상층수'] or 0)
        footprint = float(r['건축면적'] or 0)
        date = r['사용승인일자'][:4]
        approved = int(date) if date.isdigit() and 1900 <= int(date) <= 2026 else 0
        if not footprint or not .65 <= area(p)/footprint <= 1.45:
            excluded['area'] += 1
            continue
        if not 1 <= floors <= 72 or (metres != 0 and not 2.35 <= metres/floors <= 6.5):
            excluded['heightOrFloors'] += 1
            continue

        height = float(t.get('height') or 0)
        levels = float(t.get('building:levels') or 0)
        start = str(details.get(str(oid),{}).get('start_date',''))[:4]
        pair = bool(height and metres)
        if pair:
            check_before.append(height-metres)
        # The east and west blocks of the POSCO complex, for example, do not
        # have the same number of storeys. Never spread a single roof over both.
        if levels and levels != floors:
            excluded['differentFloors'] += 1
            continue
        if approved and start.isdigit() and abs(int(start)-approved)>1:
            excluded['differentYear'] += 1
            continue
        if pair and abs(height-metres) > 2:
            # AURUM independently confirms the plot, footprint, storeys and
            # year of Glass Tower. Preserve OSM's 118 m separately.
            if not (oid==GLASS and addr==('테헤란로',534,0) and floors==32 and approved==1995
                    and metres==138 and abs(footprint-1344.54)<.01):
                excluded['differentHeight'] += 1
                continue
            confirmed.append(oid)
        if pair:
            check_after.append(height-metres)
        use = KIND.get(r['주용도코드명'], 0)
        rows.append([oid, round(metres*100), floors, approved, use, flags])
        roles[GROUPS[use]] += 1
        confidence[str(flags)] += 1
        sources['existingHeight' if height else 'newHeight' if metres else 'existingLevels' if levels else 'newLevels'] += 1
    assert sum(excluded.values())+len(rows)==len(geometry)
    return rows, {'footprints':len(geometry),'records':len(rows),'excluded':excluded,
                  'sourceCounts':sources,'addresses':confidence,'use':roles,
                  'bothHeightsBeforeTagFilter':measure(check_before),
                  'bothHeightsAfterTagFilter':measure(check_after),'reviewed':confirmed}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--pbf',type=Path,required=True)
    p.add_argument('--register',type=Path,required=True)
    p.add_argument('--stores',type=Path,required=True)
    p.add_argument('--cache',type=Path)
    p.add_argument('--out',type=Path,default=Path('data/register.json'))
    p.add_argument('--report',type=Path,default=Path('docs/simulation/survey23.json'))
    args = p.parse_args()
    stamp, ways, nodes, outside, stores = inputs(args.cache, args.pbf, args.stores)
    with args.register.open('rb') as file:
        stamp['seoul'] = hashlib.file_digest(file,'sha256').hexdigest()
    register_rows, count = register(args.register)
    base = load('data/corridor.json')
    features = {k:path for k,t,path in base['buildings']}
    attrs = {k:t for k,t,path in base['buildings']}
    context = {int(k):v for k,v in outside.items()}
    far_tags = {}
    for k,x,z,w,d,h,a,source in load('data/district.json')['context']:
        far_tags[k] = {'height':h} if source=='h' else {'building:levels':round(h/3.65)} if source=='l' else {}
    assert not set(features)&set(context)
    mask = group({**features,**context}, ways, nodes, stores)
    details = load('data/details.json')['facades']
    near, close_stats = survey(features,attrs,register_rows,mask,details)
    far, outer_stats = survey(context,far_tags,register_rows,mask,{})
    data = {
        'attribution':base['attribution'],
        'sources':['https://data.seoul.go.kr/dataList/OA-22424/S/1/datasetView.do',
                   'https://www.data.go.kr/data/15083033/fileData.do'],
        'schema':['way','heightCmOrZero','storeys','approvedOrZero','use','evidence'],
        'use':GROUPS,
        'evidence':{'1':'OSM building','2':'OSM point','4':'SEMAS point'},
        'records':near,'context':far
    }
    result = {'inputs':stamp,'seoulRows':count,'osmWays':len(ways),'osmPoints':len(nodes),
              'commercialPoints':len(stores),'near':close_stats,'outer':outer_stats}
    save(args.out,data)
    save(args.report,result,True)
    print(json.dumps({'near':close_stats,'outer':outer_stats},ensure_ascii=False))


if __name__=='__main__':
    main()

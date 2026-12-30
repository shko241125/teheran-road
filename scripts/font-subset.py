"""Build OFL subsets for the journal, single file and web UI."""
from fontTools.ttLib import TTFont
from fontTools import subset
from pathlib import Path

root = Path(__file__).resolve().parents[1]
out = root / 'public/fonts'
files = [*root.glob('src/*.js'), *root.glob('public/*.html'), *root.glob('gallery/*.js'),
         *root.glob('studio/*.js'), root/'studio/studio.html',root/'studio/observer.html',
         root/'gallery/v18/replay.js',root/'gallery/v18/replay.html',root/'gallery/v25/signal.html', root/'gallery/v25/signal.js',
         root/'gallery/v34/garden.html',root/'gallery/v34/garden.js',
         root/'gallery/v36/line.html',root/'gallery/v36/line.js',
         root/'gallery/v35/pass.html',root/'gallery/v35/pass.js',root/'gallery/v35/fleet.js',
         root/'gallery/v31/departure.html',root/'gallery/v31/departure.js', root/'gallery/v22/start.html',root/'gallery/v22/start.js',root/'public/style.css', root/'index.html',root/'gallery/invite.html', root/'data/corridor.json']
ascii_set = set(range(32, 127))
chars = ascii_set.copy()
for f in files:
    chars.update(map(ord, f.read_text()))

def make(glyphs, stem):
    font = TTFont(out/'ui.woff2', recalcTimestamp=False)
    opts = subset.Options()
    opts.name_IDs = ['*']
    opts.name_languages = ['*']
    opts.name_legacy = True
    opts.layout_features = ['*']
    sub = subset.Subsetter(options=opts)
    sub.populate(unicodes=sorted(glyphs))
    sub.subset(font)
    names = {1:'Nightline UI', 3:'Nightline UI Variable Subset', 4:'Nightline UI', 6:'NightlineUI',
             16:'Nightline UI', 21:'Nightline UI', 25:'NightlineUI'}
    for n in font['name'].names:
        if n.nameID in names:
            n.string=names[n.nameID].encode(n.getEncoding())
        if n.nameID==0:
            n.string+=(' / Subset for Nightline.').encode(n.getEncoding())
    font.flavor='woff2'
    dest = out/(stem+'.woff2')
    font.save(dest)
    result = set(font.getBestCmap())
    print(stem, len(result), 'glyphs;', dest.stat().st_size, 'bytes')
    return result

# Both web faces share a family and match the complete offline face.
# Only the small face is requested until text outside this list is visible.
boot_text = """© · 　× ← → 테헤란로 심야선 삼성역 번 신호 추적 파란 고리 통과
해태 모아 멈춤 하차 제동 브레이크 운전 부스트 도약 회피 복귀 시간 배지
강도윤 관제실 이솔아 219번이 끊겼어 도하가 뒷자리에서 불빛을 세 번 봤대 파란 신호를 따라가 왼쪽 오른쪽 유지
차로 이동 억제 직진 속도 조절 차선 가속 정지 감속
한이솔 복구 기사 도보 달리기 걷기 출발 진행 중 안내
선릉역 역삼역 테헤란로길 영동대로 광장 강남구 봉은사로 길찾기 정차 목표
종이비행기 조각을 따라가세요 별의 답장 개 회수 출발하면 자동 달리기
한별 번 승객 언니 우리 어릴 때 종이비행기로 편지 주고받던 거 기억나
좌우 이동 감속 버튼으로 천천히"""
all_chars = make(chars, 'lean')
initial = make(all_chars & (ascii_set | set(map(ord,boot_text))), 'initial')
extra = make(all_chars - initial, 'extra')
assert not initial & extra and all_chars == initial | extra
ranges = ','.join('U+%X' % c for c in sorted(extra))
(out/'ranges.txt').write_text(ranges+'\n')

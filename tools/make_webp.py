#!/usr/bin/env python3
"""세로로 긴 웹툰 원고(JPG)를 일정 높이로 잘라 WebP로 만든다.

- 원고 한 장을 세로 약 TARGET px 단위로 고르게 나눠(마지막 조각이 너무 작지 않게)
  같은 폴더에 001.webp, 002.webp ... 로 이어서 저장한다. 원본 JPG는 그대로 둔다.
- WebP는 한 변 16,383px가 한계라 긴 원고는 자르지 않으면 변환 자체가 안 된다.
- 뷰어가 레이아웃이 밀리지 않게(지연 로딩이 제대로 되게) 조각 크기를
  assets/comic/sizes.js 에 기록한다.

사용: python3 tools/make_webp.py            # episodes.js 의 쿡캠 웹툰(파일럿·본편) 전체
      python3 tools/make_webp.py ep4         # 특정 폴더만 (pilot 은 "")
필요: cwebp (brew install webp), sips (macOS 기본)
새 회차를 넣은 뒤 이 스크립트를 돌리고, episodes.js 의 해당 회차에
ext: 'webp', pages: <출력된 조각 수> 를 맞춘다.
"""
import json, math, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMIC = ROOT / 'assets' / 'comic'
SIZES = COMIC / 'sizes.js'
TARGET = 2000      # 조각 목표 높이(px)
QUALITY = '80'


def dims(p):
    out = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', str(p)],
                         capture_output=True, text=True, check=True).stdout
    w = int(re.search(r'pixelWidth: (\d+)', out).group(1))
    h = int(re.search(r'pixelHeight: (\d+)', out).group(1))
    return w, h


def convert_dir(d):
    folder = COMIC / d if d else COMIC
    jpgs = sorted(p for p in folder.glob('[0-9][0-9][0-9].jpg'))
    if not jpgs:
        sys.exit(f'원고가 없음: {folder}')
    for old in folder.glob('[0-9][0-9][0-9].webp'):
        old.unlink()
    sizes, n = [], 0
    for jpg in jpgs:
        w, h = dims(jpg)
        parts = max(1, math.ceil(h / TARGET))
        cuts = [round(h * i / parts) for i in range(parts + 1)]
        for top, bottom in zip(cuts, cuts[1:]):
            n += 1
            out = folder / f'{n:03d}.webp'
            subprocess.run(['cwebp', '-quiet', '-q', QUALITY, '-m', '6',
                            '-crop', '0', str(top), str(w), str(bottom - top),
                            str(jpg), '-o', str(out)], check=True)
            sizes.append([w, bottom - top])
    before = sum(p.stat().st_size for p in jpgs)
    after = sum((folder / f'{i:03d}.webp').stat().st_size for i in range(1, n + 1))
    print(f'{d or "pilot"}: JPG {len(jpgs)}장 {before/1048576:.1f}MB -> WebP {n}조각 '
          f'{after/1048576:.1f}MB ({100 - after*100/before:.0f}% 감소)')
    return sizes


def load_sizes():
    if not SIZES.exists():
        return {}
    txt = SIZES.read_text(encoding='utf-8')
    return json.loads(txt[txt.index('{'):txt.rindex('}') + 1])


def main():
    if len(sys.argv) > 1:
        dirs = sys.argv[1:]
    else:
        js = (ROOT / 'episodes.js').read_text(encoding='utf-8')
        block = js.split('window.FARM_EPISODES')[0]
        dirs = re.findall(r"dir: '([^']*)'", block)
    all_sizes = load_sizes()
    for d in dirs:
        all_sizes[d] = convert_dir(d)
    SIZES.write_text('// tools/make_webp.py 가 만든 파일 — 직접 고치지 말 것\n'
                     '// 폴더별 WebP 조각 [폭, 높이] (pilot 은 "")\n'
                     'window.COMIC_SIZES = ' + json.dumps(all_sizes, separators=(',', ':')) + ';\n',
                     encoding='utf-8')


if __name__ == '__main__':
    main()

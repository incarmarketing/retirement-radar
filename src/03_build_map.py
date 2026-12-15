"""
03. 시도 지도(SVG 경로) 생성 — 1회 실행

입력: data/geo/skorea_provinces_geo_simple.json
      (southkorea/southkorea-maps, 통계청 2013 시도 경계 간소화본)
산출: dashboard/korea_map.js  (window.KOREA_MAP)
  - 2013 경계 기준 → 현행 명칭으로 매핑, 광주·전남은 '전남광주통합특별시' 하나로 묶음
"""
import json
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "data" / "geo" / "skorea_provinces_geo_simple.json"
OUT = ROOT / "dashboard" / "korea_map.js"

NAME = {"강원도": "강원특별자치도", "전라북도": "전북특별자치도",
        "광주광역시": "전남광주통합특별시", "전라남도": "전남광주통합특별시"}
# 라벨 위치 보정 (작은 시도 겹침 방지, 픽셀 단위 dx, dy)
LABEL_SHIFT = {"서울특별시": (0, 2), "인천광역시": (-16, 6), "경기도": (22, 22), "세종특별자치시": (-4, -2),
               "대전광역시": (6, 6), "대구광역시": (2, 2), "울산광역시": (10, 0), "부산광역시": (10, 6),
               "전남광주통합특별시": (-10, 14), "충청남도": (-14, 6), "경상북도": (10, -6), "충청북도": (0, -6)}
SMALL = {"서울특별시", "인천광역시", "세종특별자치시", "대전광역시", "대구광역시", "울산광역시", "부산광역시"}

W = 400
LAT0 = math.radians(36)


def proj(lon, lat):
    return lon * math.cos(LAT0), -lat


def main():
    gj = json.loads(SRC.read_text(encoding="utf-8"))
    for f in gj["features"]:                       # Polygon → MultiPolygon 통일
        g = f["geometry"]
        if g["type"] == "Polygon":
            g["coordinates"], g["type"] = [g["coordinates"]], "MultiPolygon"
        # 원거리 도서(울릉도·독도, 백령도 등) 제외 → 본토를 크게 표시
        g["coordinates"] = [poly for poly in g["coordinates"]
                            if 125.0 <= sum(c[0] for c in poly[0]) / len(poly[0]) <= 130.0]
    pts = [proj(*c) for f in gj["features"] for poly in f["geometry"]["coordinates"] for ring in poly for c in ring]
    minx, maxx = min(p[0] for p in pts), max(p[0] for p in pts)
    miny, maxy = min(p[1] for p in pts), max(p[1] for p in pts)
    s = W / (maxx - minx)
    H = round((maxy - miny) * s)
    xy = lambda lon, lat: ((proj(lon, lat)[0] - minx) * s, (proj(lon, lat)[1] - miny) * s)

    regions = {}
    for f in gj["features"]:
        name = NAME.get(f["properties"]["name"], f["properties"]["name"])
        r = regions.setdefault(name, {"name": name, "d": [], "area": 0, "c": (0, 0)})
        for poly in f["geometry"]["coordinates"]:
            ring = [xy(*c) for c in poly[0]]
            # 면적 가중 중심 (가장 큰 폴리곤 기준 라벨)
            a = sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1])) / 2
            if abs(a) > r["area"]:
                cx = sum((x0 + x1) * (x0 * y1 - x1 * y0) for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1])) / (6 * a)
                cy = sum((y0 + y1) * (x0 * y1 - x1 * y0) for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1])) / (6 * a)
                r["area"], r["c"] = abs(a), (cx, cy)
            for ring in poly:
                p = [xy(*c) for c in ring]
                if len(p) < 4:
                    continue
                r["d"].append("M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in p) + "Z")
    out = []
    for name, r in regions.items():
        dx, dy = LABEL_SHIFT.get(name, (0, 0))
        out.append({"name": name, "d": "".join(r["d"]), "lx": round(r["c"][0] + dx, 1), "ly": round(r["c"][1] + dy, 1),
                    "small": name in SMALL})
    OUT.write_text("window.KOREA_MAP = " + json.dumps({"w": W, "h": H, "regions": out}, ensure_ascii=False,
                                                       separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"[done] {OUT.name}  {len(out)}개 시도 · {OUT.stat().st_size/1e3:.0f} KB · viewBox {W}x{H}")


if __name__ == "__main__":
    main()

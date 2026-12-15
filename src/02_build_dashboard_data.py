"""
02. 대시보드용 데이터 생성

실행: python src/02_build_dashboard_data.py
입력: data/processed/nps_bplc_<YYYYMM>_clean.csv (가장 최근)
산출 (index.html이 file:// 로도 바로 읽도록 JS 파일로 저장):
  - dashboard/data.js            개요 집계 (규모×형태, 규모별 지표, 시도×규모)
  - dashboard/data/band_*.js     규모별 가입중 사업장(법인+개인) 상세 목록 (클릭 시에만 로드)
"""
import json
import sys
from pathlib import Path

import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from config import settings as S  # noqa: E402

# 규모 라벨 → 파일명 (영문)
BAND_FILE = {"10인 미만": "band_lt10", "10~29인": "band_10_29", "30~99인": "band_30_99",
             "100~299인": "band_100_299", "300인 이상": "band_300p"}
# 원본 업종명 중 의미가 불분명한 값 → 화면 표시명
IND_LABEL = {"BIZ_NO미존재사업장": "업종 미상(국세청 업종 미연계)", "해당없음": "업종 미상(해당없음)"}
FIELDS = ["name", "bizno6", "sido", "sgg", "addr", "ind", "members", "income_k",
          "contrib_m", "fee_m", "new", "lost", "adpt_year", "flag", "type", "past_m"]


def latest_clean() -> Path:
    files = sorted(S.PROC_DIR.glob("nps_bplc_*_clean.csv"))
    if not files:
        sys.exit("정제 파일 없음 → src/01_clean.py 먼저 실행")
    return files[-1]


def write_js(path: Path, var: str, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(f"{var} = " + json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + ";\n",
                    encoding="utf-8")


def encode_band(t: pd.DataFrame) -> dict:
    """반복 문자열(시도·시군구·주소·업종)은 사전으로 치환해 용량 축소"""
    t = t.sort_values("members", ascending=False).copy()
    t["ind_nm"] = t["ind_nm"].replace(IND_LABEL)
    dicts = {}
    for col, key in [("sido_nm", "sido"), ("sgg_nm", "sgg"), ("addr_road", "addr"), ("ind_nm", "ind")]:
        cats = pd.Categorical(t[col].fillna("-"))
        dicts[key] = list(cats.categories)
        t[key + "_i"] = cats.codes
    t["flag"] = t["public_flag"].astype(int) + t["site_flag"].astype(int) * 2
    rows = list(zip(
        t["wkpl_nm"], t["bzowr_rgst_no"].fillna(""), t["sido_i"].tolist(), t["sgg_i"].tolist(),
        t["addr_i"].tolist(), t["ind_i"].tolist(), t["members"].tolist(),
        (t["avg_income_est"].fillna(0) / 1000).round().astype(int).tolist(),      # 천원
        (t["annual_contrib_est"].fillna(0) / 10000).round().astype(int).tolist(),  # 만원
        (t["fee_y1_est"].fillna(0) / 10000).round().astype(int).tolist(),          # 만원
        t["new_cnt"].tolist(), t["lost_cnt"].tolist(),
        t["adpt_year"].fillna(0).astype(int).tolist(), t["flag"].tolist(),
        (t["type_nm"] == "개인").astype(int).tolist(),                              # 0 법인 · 1 개인
        (t["past_est"].fillna(0) / 10000).round().astype(int).tolist(),            # 과거 누적분 만원
    ))
    return {"fields": FIELDS, "dict": dicts, "rows": [list(r) for r in rows]}


def main():
    src = latest_clean()
    df = pd.read_csv(src, encoding=S.OUT_ENCODING, low_memory=False,
                     dtype={"bzowr_rgst_no": str, "status": str, "wkpl_type": str, "zip": str, "sgg_nm": str})
    df["sgg_nm"] = df["sgg_nm"].fillna("-")
    # 과거 누적분(퇴직금 부채) 추정 = 가입자 × 월평균임금(추정) × 근속연수
    #   근속연수 = min(규모별 평균 근속, 사업장 업력) · 업력 = 기준시점 − (적용연도 + 0.5), 최소 0.5년
    avg_ten = df["size_band"].map(S.TENURE_BY_SIZE)
    age = (S.DATA_REF_YEAR - (df["adpt_year"] + 0.5)).clip(lower=0.5)
    df["tenure_est"] = pd.concat([avg_ten, age.fillna(avg_ten)], axis=1).min(axis=1)
    df["past_est"] = df["members"] * df["avg_income_est"].fillna(0) * df["tenure_est"]
    act = df[df["status"] == "1"]
    corp_all = act                       # 사외적립 의무화는 법인·개인 사업장 모두 해당 → 둘 다 포함
    corp = corp_all[~corp_all["public_flag"] & ~corp_all["site_flag"]]   # 영업 비대상 제외

    # ── 개요 집계 ─────────────────────────────────────
    by_type = act.groupby("type_nm").size().to_dict()
    sido_size = (corp.groupby(["sido_nm", "size_band"]).size()
                     .unstack(fill_value=0).reindex(columns=S.SIZE_LABELS, fill_value=0))
    sido_size = sido_size.loc[sido_size.sum(axis=1).sort_values(ascending=False).index]
    sido_size = sido_size.drop(index="주소 미상", errors="ignore")      # 주소 없는 소수 사업장은 차트 제외
    band_stat = (corp.groupby("size_band")
                     .agg(cnt=("members", "size"), members=("members", "sum"),
                          contrib=("annual_contrib_est", "sum"), fee=("fee_y1_est", "sum"),
                          past=("past_est", "sum"), tenure=("tenure_est", "mean"),
                          fee_med=("fee_y1_est", "median"), inc_med=("avg_income_est", "median"))
                     .reindex(S.SIZE_LABELS).fillna(0))
    band_all = corp_all.groupby("size_band").size().reindex(S.SIZE_LABELS).fillna(0)

    overview = {
        "data_ym": str(df["data_ym"].iloc[0]),
        "rows_total": int(len(df)),
        "active_total": int(len(act)),
        "withdrawn_total": int((df["status"] == "2").sum()),
        "active_corp": int(by_type.get("법인", 0)),
        "active_indiv": int(by_type.get("개인", 0)),
        "corp_clean": int(len(corp)),
        "band_type": {k: {"법인": int(v.get("법인", 0)), "개인": int(v.get("개인", 0))}
                      for k, v in corp_all.groupby(["size_band", "type_nm"]).size().unstack(fill_value=0).reindex(S.SIZE_LABELS, fill_value=0).to_dict("index").items()},
        "excluded_public": int(corp_all["public_flag"].sum()),
        "excluded_site": int((corp_all["site_flag"] & ~corp_all["public_flag"]).sum()),
        "size_labels": S.SIZE_LABELS,
        "band_file": BAND_FILE,
        "mandate_year": S.MANDATE_YEAR,
        "band_stat": {k: {c: float(v) for c, v in row.items()} for k, row in band_stat.iterrows()},
        "band_all": {k: int(v) for k, v in band_all.items()},
        "sido_size": {"sido": list(sido_size.index), "rows": sido_size.values.tolist()},
        "market": {"source": S.MARKET_SOURCE, "total": S.MARKET_TOTAL,
                   "bands": {k: {"adopt_rate": v[0], "not_adopted": v[1], "not_joined": v[2], "target": v[3]}
                             for k, v in S.MARKET_STATS.items()}},
        "assumptions": {
            "nps_rate": S.NPS_RATE_BY_YEAR.get(int(str(df["data_ym"].iloc[0])[:4]), 0.095),
            "income_cap": S.NPS_INCOME_CAP,
            "accum_per_head": S.ACCUM_PER_HEAD,
            "tenure_by_size": S.TENURE_BY_SIZE,
            "tenure_source": S.TENURE_SOURCE,
            "fee_rate": S.ADVISORY_FEE_RATE,
        },
    }
    write_js(S.DASH_DIR / "data.js", "window.NPS_OVERVIEW", overview)
    print(f"[done] data.js (개요)")

    # ── 규모별 상세 목록 (가입중 사업장 전체: 법인+개인) ─────────────────────
    for band, fname in BAND_FILE.items():
        t = corp_all[corp_all["size_band"] == band]
        out = S.DASH_DIR / "data" / f"{fname}.js"
        write_js(out, f"(window.NPS_BAND = window.NPS_BAND || {{}})[{json.dumps(band, ensure_ascii=False)}]",
                 encode_band(t))
        print(f"[done] data/{fname}.js  {band} {len(t):,}건 ({out.stat().st_size/1e6:.1f} MB)")


if __name__ == "__main__":
    main()

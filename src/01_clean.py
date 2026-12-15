"""
01. 원본 CSV 정제 + 파생지표 생성

실행: python src/01_clean.py [원본CSV경로]
  - 경로 생략 시 data/raw/ 안의 가장 최근 CSV 사용
산출:
  - data/processed/nps_bplc_<YYYYMM>_clean.csv   전체 사업장 + 파생지표
  - data/processed/target_corp_<YYYYMM>.csv      타깃 법인(가입중·법인·10~299인)
"""
import sys
from pathlib import Path

import numpy as np
import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from config import settings as S  # noqa: E402


def find_raw(arg: str | None) -> Path:
    if arg:
        return Path(arg)
    files = sorted(S.RAW_DIR.glob("*.csv"))
    if not files:
        sys.exit(f"원본 CSV 없음: {S.RAW_DIR}")
    return files[-1]


def load(path: Path) -> pd.DataFrame:
    df = pd.read_csv(path, encoding=S.RAW_ENCODING, dtype=str)
    if len(df.columns) != len(S.COLUMNS):
        sys.exit(f"컬럼 수 불일치: {len(df.columns)} (예상 {len(S.COLUMNS)})")
    df.columns = S.COLUMNS
    for c in S.NUMERIC_COLS:
        df[c] = pd.to_numeric(df[c], errors="coerce").fillna(0).astype("int64")
    df["wkpl_nm"] = df["wkpl_nm"].str.strip()
    return df


def split_region(addr: pd.Series) -> tuple[pd.Series, pd.Series]:
    """지번주소에서 시도·시군구명 추출 (예: '경기도 성남시 분당구 야탑동' → 경기도 / 성남시 분당구)"""
    tok = addr.fillna("").str.split()
    sido = tok.str[0].replace(S.SIDO_ALIAS)
    t1, t2 = tok.str[1].fillna(""), tok.str[2].fillna("")
    is_gu = t1.str.endswith("시") & t2.str.endswith("구") & (tok.str.len() >= 4)
    sgg = pd.Series(np.where(is_gu, t1 + " " + t2, t1), index=addr.index)
    sgg = sgg.where(sido != "세종특별자치시", "세종시")          # 세종은 시군구 없이 바로 동 → 단일 시로 묶음
    sido = sido.where(sido.fillna("") != "", "주소 미상")
    sgg = sgg.where(sgg.fillna("") != "", "주소 미상")
    return sido, sgg


def derive(df: pd.DataFrame) -> pd.DataFrame:
    df["sido_nm"], df["sgg_nm"] = split_region(df["addr_jibun"])
    df["status_nm"] = df["status"].map({"1": "가입", "2": "탈퇴"})
    df["type_nm"] = df["wkpl_type"].map({"1": "법인", "2": "개인"})

    df["size_band"] = pd.cut(df["members"], S.SIZE_BINS, labels=S.SIZE_LABELS).astype(str)
    df["mandate_year"] = df["size_band"].map(S.MANDATE_YEAR)

    # 추정 평균 기준소득월액 = 당월고지금액 ÷ 가입자수 ÷ 보험료율 (상한 659만원)
    year = int(df["data_ym"].iloc[0][:4])
    rate = S.NPS_RATE_BY_YEAR.get(year, 0.095)
    with np.errstate(divide="ignore", invalid="ignore"):
        avg = df["bill_amt"] / df["members"] / rate
    df["avg_income_est"] = avg.where(df["members"] > 0).clip(upper=S.NPS_INCOME_CAP).round(-3)

    # 연 퇴직급여 적립 추정 = 월평균임금 × 인원 (연간 임금총액의 1/12)
    df["annual_contrib_est"] = (df["avg_income_est"] * df["members"]).round(-4)
    # 1년차 운용자산 추정 = 인원 × 1인당 과거 누적분 + 연 적립금
    df["aum_y1_est"] = df["members"] * S.ACCUM_PER_HEAD + df["annual_contrib_est"]
    df["fee_y1_est"] = (df["aum_y1_est"] * S.ADVISORY_FEE_RATE).round(-3)

    # 인력 변동
    df["net_change"] = df["new_cnt"] - df["lost_cnt"]
    df["adpt_year"] = pd.to_numeric(df["adpt_dt"].str[:4], errors="coerce")
    df["ind_known"] = ~df["ind_nm"].isin(["BIZ_NO미존재사업장", "해당없음"])
    # 영업 비대상 추정 (사업장명 키워드 기준, 대시보드 기본 제외)
    df["public_flag"] = df["wkpl_nm"].str.contains(S.PUBLIC_PATTERN, regex=True, na=False)
    df["site_flag"] = df["wkpl_nm"].str.contains(S.SITE_PATTERN, regex=True, na=False)
    return df


def main():
    raw = find_raw(sys.argv[1] if len(sys.argv) > 1 else None)
    print(f"[load] {raw.name}")
    df = derive(load(raw))
    ym = df["data_ym"].iloc[0].replace("-", "")

    S.PROC_DIR.mkdir(parents=True, exist_ok=True)
    out_all = S.PROC_DIR / f"nps_bplc_{ym}_clean.csv"
    df.to_csv(out_all, index=False, encoding=S.OUT_ENCODING)

    tgt = df[(df["status"] == "1") & (df["wkpl_type"] == "1")
             & df["size_band"].isin(S.TARGET_SIZES)]
    tgt = tgt.sort_values("members", ascending=False)
    out_tgt = S.PROC_DIR / f"target_corp_{ym}.csv"
    tgt.to_csv(out_tgt, index=False, encoding=S.OUT_ENCODING)

    print(f"[done] 전체 {len(df):,}건 → {out_all.name}")
    print(f"[done] 타깃 법인 {len(tgt):,}건 → {out_tgt.name}")
    print(tgt["size_band"].value_counts().reindex(S.TARGET_SIZES).to_string())


if __name__ == "__main__":
    main()

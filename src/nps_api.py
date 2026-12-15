"""
국민연금공단 「국민연금 가입 사업장 내역」 OpenAPI 클라이언트 (공공데이터포털, V2)

서비스 URL : https://apis.data.go.kr/B552015/NpsBplcInfoInqireServiceV2
오퍼레이션 :
  - getBassInfoSearchV2      사업장 기본정보 목록 (사업장명·사업자번호 6자리·주소·가입상태 등 → seq 확보)
  - getDetailInfoSearchV2    사업장 상세 (업종, 가입자수, 당월고지금액, 적용/탈퇴일) — seq 필요
  - getPdAcctoSttusInfoSearchV2  기간별 현황 (월별 신규취득·상실) — seq 필요

인증키 : 프로젝트 루트 .env 의 NPS_SERVICE_KEY (공공데이터포털 '일반 인증키(Decoding)' 값)
개발계정 : 일 호출 한도 있음(보통 10,000건) → 전체 수집은 월간 파일데이터, API는 개별 조회·갱신용

빠른 점검 :
  python src/nps_api.py search 삼성전자
  python src/nps_api.py detail <seq>
  python src/nps_api.py period <seq> 202610

※ 파라미터 표기(wkpl_nm / wkplNm)가 문서마다 엇갈려 두 방식을 순서대로 시도하고,
  성공한 방식을 기억해 이후 호출에 재사용함
"""
from __future__ import annotations

import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BASE_URL = "https://apis.data.go.kr/B552015/NpsBplcInfoInqireServiceV2"

# 공공데이터포털 공통 오류코드 (resultCode)
ERROR_HINT = {
    "10": "요청 파라미터 오류", "12": "서비스 없음/폐기 (URL 확인)", "20": "서비스 접근 거부 (활용신청·승인 확인)",
    "22": "일일 호출 한도 초과", "30": "등록되지 않은 인증키", "31": "인증키 기한 만료", "32": "등록되지 않은 IP",
}


def load_env(path: Path = ROOT / ".env") -> None:
    """python-dotenv 없이 .env 읽기 (KEY=VALUE)"""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))


class NpsApiError(RuntimeError):
    pass


class NpsClient:
    PARAM_STYLES = ("snake", "camel")
    CAMEL = {"wkpl_nm": "wkplNm", "bzowr_rgst_no": "bzowrRgstNo", "data_crt_ym": "dataCrtYm",
             "ldong_addr_mgpl_dg_cd": "ldongAddrMgplDgCd", "ldong_addr_mgpl_sggu_cd": "ldongAddrMgplSgguCd",
             "ldong_addr_mgpl_sggu_emd_cd": "ldongAddrMgplSgguEmdCd"}

    def __init__(self, service_key: str | None = None, timeout: int = 15, sleep: float = 0.1):
        load_env()
        self.key = service_key or os.environ.get("NPS_SERVICE_KEY", "")
        if not self.key:
            raise NpsApiError(".env 에 NPS_SERVICE_KEY 없음 (.env.example 참고)")
        self.timeout, self.sleep = timeout, sleep
        self.style: str | None = None          # 성공한 파라미터 표기 기억
        self.calls = 0

    # ── 저수준 호출 ───────────────────────────────
    def _get(self, op: str, params: dict) -> dict:
        q = {"serviceKey": self.key, "dataType": "json", "_type": "json", **params}
        url = f"{BASE_URL}/{op}?" + urllib.parse.urlencode(q, quote_via=urllib.parse.quote)
        for attempt in range(3):
            try:
                with urllib.request.urlopen(url, timeout=self.timeout) as r:
                    raw = r.read().decode("utf-8")
                self.calls += 1
                time.sleep(self.sleep)
                return self._parse(raw)
            except (urllib.error.URLError, TimeoutError) as e:
                if attempt == 2:
                    raise NpsApiError(f"네트워크 오류: {e}") from e
                time.sleep(1.5 * (attempt + 1))
        raise NpsApiError("unreachable")

    @staticmethod
    def _parse(raw: str) -> dict:
        """JSON 우선, 오류 시 XML(게이트웨이 오류 응답 포함) 파싱 → {'items': [...], 'total': n}"""
        raw = raw.strip()
        if raw.startswith("{"):
            body = json.loads(raw).get("response", {})
            head, body = body.get("header", {}), body.get("body", {})
            code = str(head.get("resultCode", "00"))
            if code not in ("00", "0000"):
                raise NpsApiError(f"[{code}] {head.get('resultMsg')} {ERROR_HINT.get(code, '')}")
            items = (body.get("items") or {})
            items = items.get("item", []) if isinstance(items, dict) else items
            if isinstance(items, dict):
                items = [items]
            return {"items": items or [], "total": int(body.get("totalCount", 0) or 0)}
        root = ET.fromstring(raw)
        code = root.findtext(".//resultCode") or root.findtext(".//returnReasonCode") or "00"
        if code not in ("00", "0000"):
            msg = root.findtext(".//resultMsg") or root.findtext(".//returnAuthMsg") or root.findtext(".//errMsg")
            raise NpsApiError(f"[{code}] {msg} {ERROR_HINT.get(code.lstrip('0') or code, '')}")
        items = [{c.tag: (c.text or "") for c in it} for it in root.iter("item")]
        return {"items": items, "total": int(root.findtext(".//totalCount") or 0)}

    def _call(self, op: str, params: dict) -> dict:
        """파라미터 표기 자동 선택 (snake → camel)"""
        styles = [self.style] if self.style else list(self.PARAM_STYLES)
        last: Exception | None = None
        for st in styles:
            p = params if st == "snake" else {self.CAMEL.get(k, k): v for k, v in params.items()}
            try:
                res = self._get(op, p)
            except NpsApiError as e:
                last = e
                if "[10]" in str(e) or "PARAMETER" in str(e).upper():
                    continue
                raise
            # 조건을 줬는데 0건이면 다른 표기도 시도
            has_filter = any(k not in ("pageNo", "numOfRows") for k in params)
            if res["total"] == 0 and has_filter and not self.style and st != styles[-1]:
                continue
            self.style = st if res["total"] else self.style
            return res
        if last:
            raise last
        return {"items": [], "total": 0}

    # ── 오퍼레이션 ────────────────────────────────
    def search(self, wkpl_nm: str | None = None, bzowr_rgst_no: str | None = None,
               sido_cd: str | None = None, sgg_cd: str | None = None, emd_cd: str | None = None,
               page: int = 1, rows: int = 100) -> dict:
        """사업장 기본정보 목록. 법정동코드는 데이터 파일의 sido_cd/sgg_cd/emd_cd 값 사용"""
        p = {"pageNo": page, "numOfRows": rows}
        for k, v in [("wkpl_nm", wkpl_nm), ("bzowr_rgst_no", bzowr_rgst_no),
                     ("ldong_addr_mgpl_dg_cd", sido_cd), ("ldong_addr_mgpl_sggu_cd", sgg_cd),
                     ("ldong_addr_mgpl_sggu_emd_cd", emd_cd)]:
            if v:
                p[k] = v
        return self._call("getBassInfoSearchV2", p)

    def detail(self, seq: str | int) -> dict:
        res = self._call("getDetailInfoSearchV2", {"seq": seq})
        return res["items"][0] if res["items"] else {}

    def period(self, seq: str | int, data_crt_ym: str) -> list[dict]:
        """data_crt_ym: YYYYMM"""
        return self._call("getPdAcctoSttusInfoSearchV2", {"seq": seq, "data_crt_ym": data_crt_ym})["items"]

    def find_one(self, name: str, bizno6: str | None = None) -> dict | None:
        """사업장명(+사업자번호 6자리)으로 1건 특정 → 상세까지 반환"""
        res = self.search(wkpl_nm=name, bzowr_rgst_no=bizno6, rows=20)
        cands = [i for i in res["items"] if not bizno6 or str(i.get("bzowrRgstNo", ""))[:6] == bizno6] or res["items"]
        if not cands:
            return None
        seq = cands[0].get("seq")
        return {**cands[0], **(self.detail(seq) if seq else {})}


def _cli():
    if len(sys.argv) < 3:
        print(__doc__)
        return
    cmd, arg = sys.argv[1], sys.argv[2]
    c = NpsClient()
    if cmd == "search":
        out = c.search(wkpl_nm=arg, rows=10)
    elif cmd == "detail":
        out = c.detail(arg)
    elif cmd == "period":
        out = c.period(arg, sys.argv[3] if len(sys.argv) > 3 else time.strftime("%Y%m"))
    else:
        sys.exit(f"알 수 없는 명령: {cmd}")
    print(json.dumps(out, ensure_ascii=False, indent=2))
    print(f"\n[호출 {c.calls}회 · 파라미터 표기 {c.style}]")


if __name__ == "__main__":
    _cli()

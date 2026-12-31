/* 퇴직연금 제도 안내 화면 콘텐츠
 * 출처: 2026 하반기 퇴직연금 가입자교육(제도일반) — 교육자료 내용을 화면용으로 재구성
 * 수정 시 이 파일만 고치면 됨 (index.html이 window.EDU_PAGES 를 읽어 그림)
 */
(function () {
  const SRC = '출처: 2026 하반기 퇴직연금 가입자교육(제도일반) · 세법·규정 개정에 따라 변동 가능';
  const yn = v => v ? '<span class="yes">가능</span>' : '<span class="no">불가</span>';

  const PAGES = [
    // ───────────────────────────────── 1. 제도 개요
    {
      id: 'intro', nav: '제도 개요', title: '퇴직연금 제도 개요',
      sub: '노후준비 필요성 · 3층 연금 · DB/DC/IRP 구조',
      html: `
<div class="eg g3" style="flex:1.35">
  <div class="card">
    <h2>노후준비 필요성</h2>
    <p class="desc">65세 이상 인구 비율 · 통계청 장래인구추계(2024)</p>
    <div class="mini-cols" id="agingCols"></div>
    <ul class="bl">
      <li>2000년 고령화 사회 진입 → 2024년 초고령사회 도달</li>
      <li>기대수명 증가 → 은퇴 후 필요자금 확대</li>
      <li>고령화 7%↑ · 고령 14%↑ · 초고령 20%↑</li>
    </ul>
  </div>
  <div class="card">
    <h2>3층 연금 체계</h2>
    <p class="desc">공적연금만으로는 노후 소득 부족 → 사적연금 필수</p>
    <svg class="pyr" viewBox="0 0 420 216" preserveAspectRatio="xMidYMid meet">
      <polygon points="110.0,6.0 146.7,74.0 73.3,74.0" fill="#84b9f3"/>
      <polygon points="71.7,77.0 148.3,77.0 183.3,142.0 36.7,142.0" fill="#257de0"/>
      <polygon points="35.0,145.0 185.0,145.0 220.0,210.0 0.0,210.0" fill="#0f4a96"/>
      <text x="110" y="54" class="pl dk">3층</text>
      <text x="110" y="114" class="pl">2층</text>
      <text x="110" y="182" class="pl">1층</text>
      <line x1="140.8" y1="52" x2="228" y2="52" class="ld"/><line x1="173.7" y1="113" x2="228" y2="113" class="ld"/><line x1="210.4" y1="181" x2="228" y2="181" class="ld"/>
      <text x="236" y="46" class="pt">개인연금 <tspan class="pg">개인</tspan></text><text x="236" y="62" class="ps">연금저축 · 여유로운 생활</text>
      <text x="236" y="106" class="pt">퇴직연금 <tspan class="pg">회사</tspan></text><text x="236" y="122" class="ps">DB · DC · IRP · 안정적인 생활</text>
      <text x="236" y="174" class="pt">국민연금 <tspan class="pg">국가</tspan></text><text x="236" y="190" class="ps">공적연금 · 기본적인 생활</text>
    </svg>
    <p class="desc" style="margin:0 0 4px">은퇴 후 소득대체율</p><div class="ratio"><div style="flex:43"><b>43%</b> 국민연금</div><div style="flex:57"><b>57%</b> 사적연금으로 채울 부분</div></div>
  </div>
  <div class="card">
    <h2>제도 구조</h2>
    <p class="desc">DB · DC 가입자는 퇴직 시 IRP로 퇴직급여 수령</p>
    <div class="sys">
      <div class="sbox"><b>DB</b><span>확정급여형</span><em>회사가 운용</em></div>
      <div class="sbox"><b>DC</b><span>확정기여형</span><em>근로자가 운용</em></div>
      <div class="sarw">↓ 퇴직 시</div>
      <div class="sbox irp"><b>IRP</b><span>개인형 퇴직연금</span><em>퇴직급여 수령 + 개인 추가납입 · 세액공제</em></div>
    </div>
  </div>
</div>
<div class="eg g2" style="flex:1">
  <div class="card">
    <h2>DB 확정급여형 <small>Defined Benefit</small></h2>
    <div class="fx">퇴직급여 = 퇴직시점 평균임금 30일분 × 계속근로연수</div>
    <ul class="bl">
      <li>근로자가 받을 퇴직급여 수준이 사전에 결정</li>
      <li>회사가 적립금 운용 · 운용 결과 책임도 회사</li>
      <li>평균임금: 퇴직 전 3개월 임금총액 ÷ 총일수 (근로기준법)</li>
    </ul>
  </div>
  <div class="card">
    <h2>DC 확정기여형 <small>Defined Contribution</small></h2>
    <div class="fx">퇴직급여 = Σ(매년 연간 임금총액 × 1/12) ± 운용손익</div>
    <ul class="bl">
      <li>회사는 매년 1회 이상 연간 임금총액의 1/12 이상을 근로자 계정에 납입</li>
      <li>근로자가 자기 책임으로 적립금 운용</li>
      <li>임금총액: 근로 대가로 지급하는 일체의 금품 (근로기준법)</li>
    </ul>
  </div>
</div>`,
      init() {
        const d = [['2000', 7.2], ['2010', 10.8], ['2020', 15.7], ['2030', 25.3], ['2040', 34.3]];
        document.getElementById('agingCols').innerHTML = d.map(([y, v]) =>
          `<div class="mc"><span class="mv">${v}%</span><span class="mb" style="height:${v / 34.3 * 100}%"></span><span class="ml">${y}</span></div>`).join('');
      },
    },

    // ───────────────────────────────── 2. 제도 비교
    {
      id: 'compare', nav: '제도 비교', title: 'DB · DC · IRP 제도 비교',
      sub: '재원 · 운용책임 · 납입 · 인출 · 수급요건 · 수수료',
      html: `
<div class="eg g-cmp">
  <div class="card">
    <h2>제도별 특징</h2>
    <table class="t et">
      <thead><tr><th>구분</th><th>DB 확정급여형</th><th>DC 확정기여형</th><th>IRP 개인형퇴직연금</th></tr></thead>
      <tbody>
        <tr><td class="c h">재원</td><td class="c" style="white-space:nowrap">평균임금 30일분<br>× 계속근로연수</td><td class="c" style="white-space:nowrap">매년 연간 임금총액의 1/12<br>± 운용수익</td><td class="c" style="white-space:nowrap">퇴직급여 + 개인납입금<br>± 운용수익</td></tr>
        <tr><td class="c h">운용책임</td><td class="c">회사</td><td class="c">가입자</td><td class="c">가입자</td></tr>
        <tr><td class="c h">추가납입</td><td class="c">${yn(0)}</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c h">중도인출</td><td class="c">${yn(0)}</td><td class="c" colspan="2">${yn(1)} (법정사유 충족 시)</td></tr>
        <tr><td class="c h">양도·압류·담보제공</td><td class="c">불가</td><td class="c">불가</td><td class="c">불가</td></tr>
        <tr><td class="c h">수급요건 · 연금</td><td class="c" colspan="2">퇴직 시 IRP 이전 후 수령</td><td>만 55세 이상 + 가입 5년 경과</td></tr>
        <tr><td class="c h">수급요건 · 일시금</td><td class="c" colspan="3">연금 수급요건 미충족 시 · 해지/일시금 수령 원할 경우</td></tr>
        <tr><td class="c h">디폴트옵션</td><td class="c">대상 아님</td><td class="c">대상</td><td class="c">대상</td></tr>
      </tbody>
    </table>
    <p class="note">* 담보제공: 근퇴법 시행령상 사유·한도 내 가능하나 금융기관 담보대출은 미시행<br>
    * 연금수령 요건: 가입일로부터 5년 경과 & 만 55세 모두 충족 (이연퇴직소득이 있으면 5년 요건 배제)</p>
  </div>
  <div class="stack">
    <div class="card" style="flex:1.35">
      <h2>수수료 부담주체</h2>
      <p class="desc">퇴직연금 수수료 = 운용관리 수수료 + 자산관리 수수료</p>
      <table class="t et">
        <thead><tr><th colspan="2">제도</th><th>운용관리</th><th>자산관리</th></tr></thead>
        <tbody>
          <tr><td class="c h" colspan="2">DB</td><td class="c">회사</td><td class="c">회사</td></tr>
          <tr><td class="c h" rowspan="2">DC</td><td class="c h">회사부담금</td><td class="c">회사</td><td class="c">회사</td></tr>
          <tr><td class="c h">개인납입금</td><td class="c" colspan="2">규약에 따름 (개인/회사)</td></tr>
          <tr><td class="c h" colspan="2">IRP</td><td class="c" colspan="2">가입자</td></tr>
        </tbody>
      </table>
      <p class="note">* 삼성증권: DC·IRP 개인납입금 수수료 면제 · 다이렉트IRP는 퇴직급여 포함 전액 면제</p>
    </div>
    <div class="card" style="flex:.8">
      <h2>DC 부담금 미납 시 지연이자</h2>
      <div class="late">
        <div class="lseg l1"><b>연 10%</b><span>납입예정일 + 회사규약상 연장기일 경과 후</span></div>
        <div class="lseg l2"><b>연 20%</b><span>퇴직일로부터 14일 + 합의 연장기일 경과 후</span></div>
      </div>
      <p class="note">미납 다음 날부터 납입일까지 지연일수에 부과 · 대통령령 이율(연 40% 이내)</p>
    </div>
  </div>
</div>`,
    },

    // ───────────────────────────────── 2-1. 기금형 · 푸른씨앗 (지원 조건은 매년 고시로 바뀜 → 연초 확인)
    {
      id: 'fund', nav: '기금형 · 푸른씨앗', title: '기금형 퇴직연금 · 푸른씨앗',
      sub: '가입 대상 확대 · DC와 비교 · 수익률 · 도입 추진 중인 기금형',
      src: '출처: 고용노동부 · 근로복지공단 · 「퇴직연금 기능강화 방안」(2026.10.29) · 2026년 12월 확인 · 지원 조건은 매년 고시로 변경',
      html: `
<div class="card" style="flex:.44">
  <h2>푸른씨앗 가입 대상 <small>중소기업퇴직연금기금 · 근로복지공단 운영</small></h2>
  <div class="flow" id="fundSteps"></div>
</div>
<div class="eg g-cmp" style="flex:1.9">
  <div class="card">
    <h2>DC와 푸른씨앗 비교</h2>
    <table class="t et">
      <thead><tr><th>구분</th><th>DC (금융회사와 계약)</th><th>푸른씨앗 (기금형)</th></tr></thead>
      <tbody>
        <tr><td class="c h">운용</td><td class="c">직원이 상품을 직접 선택</td><td class="c">여러 회사 적립금을 모아 전문기관이 운용</td></tr>
        <tr><td class="c h">회사 부담금</td><td class="c" colspan="2">연간 임금총액의 1/12 이상</td></tr>
        <tr><td class="c h">퇴직급여</td><td class="c" colspan="2">부담금 ± 운용수익</td></tr>
        <tr><td class="c h">원금 보장</td><td class="c">원리금보장 상품 선택 가능</td><td class="c">보장 안 됨</td></tr>
        <tr><td class="c h">가입 절차</td><td class="c">규약 작성 · 노동관서 신고</td><td class="c">표준계약서 작성 · 신고 불필요</td></tr>
        <tr><td class="c h">수수료</td><td class="c">금융회사별로 다름</td><td class="c">26년 가입 시 3년 면제</td></tr>
        <tr><td class="c h">정부 지원</td><td class="c">27년 조기 도입 지원 추진</td><td class="c">30인 이하 · 월보수 281만원 미만 직원<br>부담금의 10%씩 회사·직원에게 3년간</td></tr>
        <tr><td class="c h">중도인출</td><td class="c" colspan="2">법정사유 충족 시 가능</td></tr>
      </tbody>
    </table>
  </div>
  <div class="stack">
    <div class="card" style="flex:1.3">
      <h2>어떤 회사에 맞나</h2>
      <div class="two">
        <div><b>푸른씨앗</b><span>지원금 대상 직원이 많은 30인 이하 회사<br>직원이 직접 운용하기 어려운 회사</span></div>
        <div><b>DC</b><span>100인 이상 회사<br>직원이 상품을 고르고 운용 자문을 받고 싶은 회사</span></div>
      </div>
    </div>
    <div class="card">
      <h2>푸른씨앗 연 수익률</h2>
      <div class="mini-cols" id="fundCols"></div>
    </div>
  </div>
</div>
<div class="card" style="flex:.46">
  <h2>새로 추진 중인 기금형 <small>DC · IRP 대상 · 국회 논의 중</small></h2>
  <div class="prot" style="grid-template-columns:repeat(3,1fr)">
    <div><b>금융기관 개방형</b>금융회사가 단독 또는 공동으로 설립하는 영리 주식회사</div>
    <div><b>연합형</b>여러 회사나 전국단위 노사단체가 함께 만드는 비영리법인</div>
    <div><b>공공기관 개방형</b>푸른씨앗 등 공공기관이 운영 · 별도 공단 설립도 추진</div>
  </div>
</div>`,
      init() {
        // 현재 단계는 접속한 날짜로 판단
        const st = [['2022-09-01', '22.9 ~ 26.6', '30인 이하'], ['2026-07-01', '26.7 ~ 26.12', '50인 미만'],
                    ['2027-01-01', '27.1.1부터', '100인 미만'], ['2028-01-01', '28.1부터 (정부 계획)', '300인까지']];
        const now = new Date(), cur = st.reduce((a, s, i) => new Date(s[0] + 'T00:00:00') <= now && i < 3 ? i : a, 0);
        document.getElementById('fundSteps').innerHTML = st.map((s, i) =>
          `<div class="fs${i === cur ? ' now' : ''}"><i>${i + 1}</i><b>${s[2]}</b><span>${s[1]}${i === cur ? ' · 현재' : ''}</span></div>`).join('');
        const d = [['2023', 6.97], ['2024', 6.52], ['2025', 8.67]];
        document.getElementById('fundCols').innerHTML = d.map(([y, v]) =>
          `<div class="mc"><span class="mv">${v}%</span><span class="mb" style="height:${v / 8.67 * 72}%"></span><span class="ml">${y}</span></div>`).join('');
      },
    },

    // ───────────────────────────────── 3. 지급·이전
    {
      id: 'payout', nav: '지급 · 이전 · 폐지', title: '퇴직급여 지급 · 계약이전 · 중단/폐지',
      sub: '퇴직급여는 IRP로 지급 · 사업자 변경 절차 · 가입자 보호장치',
      html: `
<div class="card" style="flex:.6">
  <h2>퇴직급여 지급 절차</h2>
  <div class="flow">
    <div class="fs"><i>1</i><b>퇴직사유 발생</b><span>퇴직 · 이직 등</span></div>
    <div class="fs"><i>2</i><b>가입자 IRP 개설</b><span>IRP 계좌 또는 가입확인서를 회사에 제출</span></div>
    <div class="fs"><i>3</i><b>회사 지급 지시</b><span>회사가 연금사업자에 퇴직급여 지급 지시</span></div>
    <div class="fs"><i>4</i><b>퇴직급여 지급 완료</b><span>가입자 지정 IRP로 입금</span></div>
  </div>
</div>
<div class="eg g3" style="flex:1.7">
  <div class="card">
    <h2>IRP 수령 원칙과 예외</h2>
    <ul class="bl">
      <li>퇴직급여는 반드시 IRP 계좌로 수령</li>
      <li>예외: 만 55세 이상 · 퇴직급여 300만원 이하 · 담보대출 상환 · 사망 · 외국인 퇴직 후 출국 · 타 법령상 공제</li>
      <li><b>현물이전</b>: DC 운용상품을 팔지 않고 동일 사업자 IRP로 이동 (펀드·ETF·리츠·채권·예금·디폴트옵션)</li>
      <li>실물이전은 동일 제도 간만 가능 (DB↔DB, DC↔DC, IRP↔IRP)</li>
      <li>내 연금 위치 확인: 금융감독원 통합연금포털</li>
    </ul>
  </div>
  <div class="card">
    <h2>계약이전 (DB · DC)</h2>
    <ol class="ol">
      <li><b>계약이전 검토·규약변경</b> 근로자대표 동의 또는 의견청취 → 관할 노동지청 신고수리</li>
      <li><b>계약이전 신청</b> 새 운용관리기관·자산관리기관과 각각 계약</li>
      <li><b>정보·적립금 이전</b> 운용관리기관엔 가입자 정보, 자산관리기관엔 적립금</li>
      <li><b>새 사업자 운영</b> 해당 사업장·가입자 제도 운영</li>
    </ol>
  </div>
  <div class="card">
    <h2>중단 · 폐지</h2>
    <div class="two">
      <div><b>중단</b><span>법 위반 시정조치 미이행 시 고용노동부장관이 명령 · 추후 재개 가능 · 미납 부담금 납입·급여 지급·운용·교육은 계속</span></div>
      <div><b>폐지</b><span>근로자대표 동의로 폐지 · 적립금은 가입자 IRP로 이전 · 퇴직금 중간정산으로 간주</span></div>
    </div>
    <p class="note">중단·폐지 기간은 근퇴법 제8조 퇴직금제도 적용 · IRP는 해당 없음</p>
  </div>
</div>
<div class="card" style="flex:.65">
  <h2>가입자 보호장치</h2>
  <div class="prot">
    <div><b>지급 지연 보상</b>지급 통지 후 3영업일 초과 시 연 10% 지연보상금</div>
    <div><b>이전 지연 보상</b>계약이전 신청 후 5영업일 초과 시 연 10% 지연보상금</div>
    <div><b>사업자 도산</b>적립금은 신탁계약으로 사업자 고유재산과 분리 보호</div>
    <div><b>회사 도산</b>회사에 청구 불가 시 퇴직연금사업자에 직접 청구</div>
  </div>
</div>`,
    },

    // ───────────────────────────────── 4. 세제
    {
      id: 'tax', nav: '세제 혜택 · 과세', title: '세제 혜택 · 과세체계',
      sub: '납입한도 · 세액공제 · 과세이연 · 수령 방식별 세금',
      html: `
<div class="eg g3" style="flex:1">
  <div class="card">
    <h2>납입한도</h2>
    <div class="big">연 1,800만원</div>
    <p class="desc">DC · IRP · 연금저축 개인납입금 합산</p>
    <ul class="bl">
      <li>+ ISA 만기 시 연금계좌 전환금액 추가 납입 가능</li>
      <li>DB는 개인 추가납입 불가 → IRP 별도 개설 후 납입</li>
      <li>세액공제 받지 않은 납입액은 인출 시 비과세</li>
    </ul>
  </div>
  <div class="card">
    <h2>세액공제</h2>
    <div class="big">연 900만원</div>
    <p class="desc">IRP·DC 포함 합산 · 연금저축은 600만원까지</p>
    <ul class="bl" style="flex:none"><li>+ ISA 전환금액 × 10% (300만원 한도)</li></ul>
    <table class="t et sm">
      <thead><tr><th>총급여 (종합소득)</th><th>공제율</th></tr></thead>
      <tbody><tr><td class="c">5,500만원 이하 (4,500만원 이하)</td><td class="c"><b>16.5%</b></td></tr>
      <tr><td class="c">5,500만원 초과 (4,500만원 초과)</td><td class="c"><b>13.2%</b></td></tr></tbody>
    </table>
  </div>
  <div class="card">
    <h2>과세이연</h2>
    <div class="big">IRP 수령 시</div>
    <p class="desc">퇴직급여·운용수익 세금을 인출 시점까지 이연</p>
    <ul class="bl">
      <li>일반계좌로 받은 세후 퇴직금도 60일 이내 IRP 입금 시 이연</li>
      <li>퇴직급여 연금 수령은 만 55세 이후 가능</li>
    </ul>
  </div>
</div>
<div class="eg g-tax" style="flex:1.15">
  <div class="card">
    <h2>과세체계</h2>
    <table class="t et">
      <thead><tr><th>대상</th><th>연금 수령 (연금수령한도 내)</th><th>연금외 수령 (55세 전 · 한도 초과)</th></tr></thead>
      <tbody>
        <tr><td class="c h">퇴직급여</td><td>퇴직소득세 감면 · 실제 수령연차 1~10년 <b>30%</b> · 11~20년 <b>40%</b> · 21년~ <b>50%</b></td><td class="c">퇴직소득세</td></tr>
        <tr><td class="c h">운용수익 ·<br>세액공제 받은 납입액</td><td>연금소득세 <b>3.3~5.5%</b> · 연 1,500만원 초과 시 종합과세 또는 분리과세(16.5%) 선택</td><td class="c">기타소득세 16.5% (분리과세)</td></tr>
        <tr><td class="c h">세액공제 안 받은 납입액</td><td class="c" colspan="2">세금 없음</td></tr>
      </tbody>
    </table>
    <p class="note">세율은 지방소득세 포함 · 외국납부세액 제외</p>
  </div>
  <div class="card">
    <h2>연금수령한도</h2>
    <div class="fx">매년 한도 = 연금계좌 평가액 ÷ (11 − 연금수령연차) × 120%</div>
    <ul class="bl">
      <li>연금수령연차: 최초 연금 수령 가능일부터 1년차</li>
      <li>연금수령연차 10년 초과 시 전액 연금소득 인정</li>
      <li>2013.3.1 전 가입 IRP·DC는 6년차부터 인정</li>
      <li>실제 수령연차: 실제 연금 받은 기간 누적</li>
    </ul>
  </div>
</div>`,
    },

    // ───────────────────────────────── 5. 퇴직소득세
    {
      id: 'calc', nav: '퇴직소득세 계산', title: '퇴직소득세 계산',
      sub: '근속연수공제 → 환산급여 → 환산급여공제 → 과세표준 → 세율 → 산출세액',
      html: `
<div class="eg g-calc">
  <div class="card">
    <h2>간이 계산기</h2>
    <p class="desc">교육자료 산정방식 그대로 적용 · 지방소득세 10% 별도 표시</p>
    <div class="cin">
      <label>퇴직급여 (만원)<input type="number" id="cAmt" value="10000" min="0" step="100"></label>
      <label>근속연수 (년)<input type="number" id="cYrs" value="20" min="1" max="60"></label>
    </div>
    <table class="t et calc" id="cOut"></table>
    <p class="note">근속연수는 1년 미만 올림 · 실제 세액은 원천징수영수증 기준으로 확인</p>
  </div>
  <div class="stack">
    <div class="card">
      <h2>① 근속연수공제</h2>
      <table class="t et sm"><thead><tr><th>근속연수</th><th>공제액</th></tr></thead><tbody>
        <tr><td class="c">5년 이하</td><td>100만원 × 근속연수</td></tr>
        <tr><td class="c">5년 초과 10년 이하</td><td>500만원 + 200만원 × (근속연수 − 5)</td></tr>
        <tr><td class="c">10년 초과 20년 이하</td><td>1,500만원 + 250만원 × (근속연수 − 10)</td></tr>
        <tr><td class="c">20년 초과</td><td>4,000만원 + 300만원 × (근속연수 − 20)</td></tr></tbody></table>
    </div>
    <div class="card">
      <h2>② 환산급여공제</h2>
      <table class="t et sm"><thead><tr><th>환산급여</th><th>공제액</th></tr></thead><tbody>
        <tr><td class="c">800만원 이하</td><td>환산급여의 100%</td></tr>
        <tr><td class="c">7천만원 이하</td><td>800만원 + 800만원 초과분의 60%</td></tr>
        <tr><td class="c">1억원 이하</td><td>4,520만원 + 7천만원 초과분의 55%</td></tr>
        <tr><td class="c">3억원 이하</td><td>6,170만원 + 1억원 초과분의 45%</td></tr>
        <tr><td class="c">3억원 초과</td><td>1억 5,170만원 + 3억원 초과분의 35%</td></tr></tbody></table>
    </div>
  </div>
  <div class="card">
    <h2>③ 세율</h2>
    <table class="t et sm"><thead><tr><th>과세표준</th><th>산출세액</th></tr></thead><tbody>
      <tr><td class="c">1,400만원 이하</td><td>× 6%</td></tr>
      <tr><td class="c">~ 5,000만원</td><td>× 15% − 126만원</td></tr>
      <tr><td class="c">~ 8,800만원</td><td>× 24% − 576만원</td></tr>
      <tr><td class="c">~ 1.5억원</td><td>× 35% − 1,544만원</td></tr>
      <tr><td class="c">~ 3억원</td><td>× 38% − 1,994만원</td></tr>
      <tr><td class="c">~ 5억원</td><td>× 40% − 2,594만원</td></tr>
      <tr><td class="c">~ 10억원</td><td>× 42% − 3,594만원</td></tr>
      <tr><td class="c">10억원 초과</td><td>× 45% − 6,594만원</td></tr></tbody></table>
    <div class="fx sm">환산급여 = (퇴직소득 − ①) ÷ 근속연수 × 12<br>산출세액 = 과세표준 × ③ ÷ 12 × 근속연수</div>
  </div>
</div>`,
      init() {
        const $ = id => document.getElementById(id);
        const f = n => Math.round(n).toLocaleString('ko-KR');
        const yrDed = n => n <= 5 ? 100 * n : n <= 10 ? 500 + 200 * (n - 5) : n <= 20 ? 1500 + 250 * (n - 10) : 4000 + 300 * (n - 20);
        const cvDed = x => x <= 800 ? x : x <= 7000 ? 800 + (x - 800) * .6 : x <= 10000 ? 4520 + (x - 7000) * .55
          : x <= 30000 ? 6170 + (x - 10000) * .45 : 15170 + (x - 30000) * .35;
        const BR = [[1400, .06, 0], [5000, .15, 126], [8800, .24, 576], [15000, .35, 1544], [30000, .38, 1994],
                    [50000, .40, 2594], [100000, .42, 3594], [Infinity, .45, 6594]];
        const rate = t => { const b = BR.find(b => t <= b[0]); return [Math.max(0, t * b[1] - b[2]), b[1]]; };
        function run() {
          const amt = Math.max(0, +$('cAmt').value || 0), n = Math.max(1, Math.ceil(+$('cYrs').value || 1));
          const d1 = Math.min(yrDed(n), amt), conv = (amt - d1) / n * 12, d2 = Math.min(cvDed(conv), conv), base = conv - d2;
          const [yTax, r] = rate(base), tax = yTax / 12 * n, local = tax * .1, tot = tax + local;
          const row = (k, v, c = '') => `<tr class="${c}"><td>${k}</td><td class="n">${v}</td></tr>`;
          $('cOut').innerHTML = '<tbody>' +
            row('퇴직소득', f(amt) + '만원') + row('① 근속연수공제', '− ' + f(d1) + '만원') +
            row('환산급여', f(conv) + '만원') + row('② 환산급여공제', '− ' + f(d2) + '만원') +
            row('과세표준', f(base) + '만원') + row(`③ 세율 (${(r * 100).toFixed(0)}% 구간)`, f(yTax) + '만원 / 연환산') +
            row('퇴직소득세', f(tax) + '만원', 'hl') + row('지방소득세 (10%)', f(local) + '만원') +
            row('합계 · 실효세율', `${f(tot)}만원 · ${amt ? (tot / amt * 100).toFixed(2) : 0}%`, 'tot') +
            row('연금 수령 시 (1~10년차 30% 감면)', f(tot * .7) + '만원', 'pe') + '</tbody>';
        }
        $('cAmt').oninput = run; $('cYrs').oninput = run; run();
      },
    },

    // ───────────────────────────────── 6. 중도인출·담보대출
    {
      id: 'withdraw', nav: '중도인출 · 담보대출', title: '중도인출 · 담보대출',
      sub: 'DC · IRP 가입자는 법정사유 해당 시 가능 · DB는 중도인출 불가',
      html: `
<div class="eg g-wd">
  <div class="card">
    <h2>법정사유</h2>
    <table class="t et">
      <thead><tr><th>No</th><th>사유</th><th>중도인출</th><th>담보대출</th></tr></thead>
      <tbody>
        <tr><td class="c">1</td><td>무주택자 가입자의 본인 명의 주택 구입</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">2</td><td>무주택자 가입자의 주거 목적 전세금·임차보증금 부담 (DB·DC는 재직 중 1회, IRP는 제한 없음)</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">3</td><td>본인 연간 임금총액의 12.5% 초과 의료비 부담 (본인·배우자·부양가족 6개월 이상 요양)</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">4</td><td>신청일 기준 최근 5년 이내 파산선고 또는 개인회생절차개시 결정</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">5</td><td>본인·배우자·부양가족의 대학등록금, 혼례비, 장례비 부담</td><td class="c">${yn(0)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">6</td><td>사업주의 휴업 실시로 근로자 임금이 감소하는 경우*</td><td class="c">${yn(0)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">7</td><td>「재난 및 안전관리 기본법」상 재난으로 피해를 입은 경우*</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">8</td><td>퇴직연금 담보대출 원리금 상환을 위한 경우*</td><td class="c">${yn(1)}</td><td class="c">${yn(0)}</td></tr>
      </tbody>
    </table>
    <p class="note">* 고용노동부 고시(제2020-139호) 사유·요건 해당 시 · 3번의 임금총액 조건은 담보대출·IRP에는 무관</p>
  </div>
  <div class="stack">
    <div class="card" style="flex:1.4">
      <h2>중도인출 절차</h2>
      <div class="flow v">
        <div class="fs"><i>1</i><b>가입자</b><span>사유별 필요 서류 제출 (IRP는 지점 제출)</span></div>
        <div class="fs"><i>2</i><b>회사</b><span>법정사유 확인 후 서류 전달</span></div>
        <div class="fs"><i>3</i><b>퇴직연금사업자</b><span>요건 심사 · 상품 매도 후 인출금 지급</span></div>
      </div>
    </div>
    <div class="card">
      <h2>유의사항</h2>
      <ul class="bl">
        <li>DB는 중도인출 불가</li>
        <li>담보대출은 법상 가능하나 예상 수급액 변동 등으로 담보 인정이 어려워 금융기관 대출은 현재 미시행</li>
      </ul>
    </div>
  </div>
</div>`,
    },

    // ───────────────────────────────── 7. 운용
    {
      id: 'invest', nav: '적립금 운용', title: '적립금 운용 · 디폴트옵션',
      sub: '사전지정운용제도 · 투자 원칙 · 상품별 투자한도',
      html: `
<div class="eg g3" style="flex:1">
  <div class="card">
    <h2>디폴트옵션 (사전지정운용)</h2>
    <ul class="bl">
      <li>대상: DC · IRP 가입자 (DB 제외)</li>
      <li>투자성향에 맞는 디폴트옵션 상품 1개 지정 의무 (DC는 회사 규약 라인업 내)</li>
      <li>신규 가입자: 투자비율 없이 입금 시 → 안내 후 2주 경과 시 자동매수</li>
      <li>모든 가입자: 상품 만기 후 4주 미운용 → 안내 후 2주 경과 시 자동매수</li>
      <li>운용 중인 디폴트옵션 상품이 없으면 직접 매수(옵트인) 가능</li>
    </ul>
  </div>
  <div class="card">
    <h2>투자 기본 원칙</h2>
    <p class="desc">기대수익이 높을수록 위험(변동성)도 높음 → 투자성향별 자산구성</p>
    <div class="prin">
      <div><b>분산투자</b>특성이 다른 상품에 나눠 개별 상품 위험 분산</div>
      <div><b>장기투자</b>단기 변동 위험 극복 · 기간이 길수록 손실 위험 감소</div>
      <div><b>적립식 투자</b>정기적으로 나눠 투자해 시장 변동 위험 축소</div>
    </div>
  </div>
  <div class="card">
    <h2>펀드 위험등급 · 유형별 한도</h2>
    <table class="t et sm"><thead><tr><th>유형</th><th>투자한도</th></tr></thead><tbody>
      <tr><td class="c">채권형</td><td class="c">100%</td></tr><tr><td class="c">채권혼합형</td><td class="c">100%</td></tr>
      <tr><td class="c">주식혼합형</td><td class="c">70%</td></tr><tr><td class="c">주식형</td><td class="c">70%</td></tr></tbody></table>
    <p class="note">투기등급채권 30% 초과 채권형·주식 40% 초과 채권혼합형은 70% · 레버리지/인버스/위험평가액 40% 초과 ETF 투자 불가 · 펀드 위험등급 1(매우 높음)~6(매우 낮음)</p>
  </div>
</div>
<div class="card" style="flex:1.08">
  <h2>상품별 투자한도</h2>
  <table class="t et">
    <thead><tr><th>구분</th><th>상품</th><th>내용</th><th>한도 · 조건</th></tr></thead>
    <tbody>
      <tr><td class="c h" rowspan="4">원리금 보장형</td><td class="c">은행·증권금융 정기예금</td><td>원금 + 확정이율 만기 지급</td><td>한도 없음 · 사업자별 일반예금과 별도 1억원 예금자보호</td></tr>
      <tr><td class="c">저축은행 정기예금</td><td>원금 + 확정이율 만기 지급</td><td>은행별 원리금 1억원 · 예금자보호 적용</td></tr>
      <tr><td class="c">우체국 정기예금</td><td>우정사업본부 상품</td><td>한도 없음 · 정부 보증 (예금자보호 대상 아님)</td></tr>
      <tr><td class="c">ELB · DLB</td><td>우량 증권사 원리금 보장</td><td>가입한 사업자 발행 상품 투자 불가 (타사 발행만)</td></tr>
      <tr><td class="c h lastspan" rowspan="4">실적배당형</td><td class="c">국고채 등</td><td>국채 · 물가채 · 국민주택채권</td><td>총 적립금의 100%</td></tr>
      <tr><td class="c">지방채·특수채·회사채</td><td>지자체 · 특수법인 · 일반회사 발행</td><td>70% · 동일법인 30% · 동일 계열 40%</td></tr>
      <tr><td class="c">TDF</td><td>은퇴시점 기준 자산배분 펀드</td><td>적격 TDF 100% (주식 80% 이하, 목표시점 후 40% 이하)</td></tr>
      <tr><td class="c">원금보장형 ELB</td><td>가입 사업자(증권사) 발행</td><td>자사 발행 ELB·DLB 합산 잔고 평가금액의 30% 이내</td></tr>
    </tbody>
  </table>
</div>`,
    },
  ];
  PAGES.forEach(p => p.src = p.src || SRC);
  window.EDU_PAGES = PAGES;
})();

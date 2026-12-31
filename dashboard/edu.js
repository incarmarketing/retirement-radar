/* 퇴직연금 제도 안내 화면 콘텐츠
 * 출처: 2026 하반기 퇴직연금 가입자교육(제도일반) — 교육자료 내용을 화면용으로 재구성
 * 수정 시 이 파일만 고치면 됨 (index.html이 window.EDU_PAGES 를 읽어 그림)
 */
(function () {
  const SRC = '출처: 2026 하반기 퇴직연금 가입자교육(제도일반) · 세법·규정 개정에 따라 변동 가능';
  const yn = v => v ? '<span class="yes">가능</span>' : '<span class="no">불가</span>';

  const PAGES = [
    // ───────────────────────────────── 0-1. 한눈에 보기 (쉬운 말로 먼저)
    {
      id: 'easy', nav: '한눈에 보기', title: '퇴직금, 어디에 어떻게 쌓나',
      src: '출처: 근로자퇴직급여 보장법 · 고용노동부 · 근로복지공단 · 2026년 12월 확인',
      html: `
<div class="card" style="flex:2.3">
  <h2>퇴직금을 쌓는 네 가지 방법</h2>
  <table class="t et ez">
    <thead><tr><th>구분</th><th>퇴직금<small>지금 방식</small></th><th>DB<small>확정급여형</small></th><th>DC<small>확정기여형</small></th><th>푸른씨앗<small>공단 기금</small></th></tr></thead>
    <tbody>
      <tr><td class="c h">돈은 어디에</td><td class="c">회사 안에</td><td class="c">금융회사에</td><td class="c">금융회사의 직원 계좌에</td><td class="c">근로복지공단에</td></tr>
      <tr><td class="c h">누가 굴리나</td><td class="c">굴리지 않음</td><td class="c">회사</td><td class="c">직원 본인</td><td class="c">전문 운용기관</td></tr>
      <tr><td class="c h">직원이 받는 돈</td><td class="c" colspan="2">퇴직 직전 한 달치 평균임금 × 근무한 햇수</td><td class="c" colspan="2">회사가 넣은 돈 ± 굴린 결과</td></tr>
      <tr><td class="c h">회사가 내는 돈</td><td class="c">퇴직할 때 한꺼번에</td><td class="c">해마다 쌓고, 모자라면 더 냄</td><td class="c" colspan="2">해마다 1년치 임금의 12분의 1 · 내면 끝</td></tr>
      <tr><td class="c h">돈을 잃을 위험</td><td class="c">회사가 어려우면 못 받을 수 있음</td><td class="c">회사가 채움</td><td class="c" colspan="2">직원이 받는 돈이 줄어듦</td></tr>
      <tr><td class="c h">잘 맞는 회사</td><td class="c">법안 통과 시<br>28~30년부터 새로 쌓을 수 없음</td><td class="c">오래 다니고<br>월급이 꾸준히 오르는 회사</td><td class="c">이직이 잦거나<br>해마다 정산을 끝내고 싶은 회사</td><td class="c">지원금 받는 직원이 많은<br>30인 이하 회사</td></tr>
    </tbody>
  </table>
</div>
<div class="card" style="flex:.8">
  <h2>대표님이 자주 묻는 말</h2>
  <div class="prot qa">
    <div><b>돈이 더 드나요?</b>해마다 나눠 낼 뿐입니다. 퇴직금은 월급이 오르면 지난 기간 몫까지 함께 커집니다.</div>
    <div><b>비용 처리되나요?</b>DC와 푸른씨앗은 낸 해에 전액 회사 비용으로 처리됩니다.</div>
    <div><b>회사가 어려워지면요?</b>밖에 쌓은 돈은 회사가 문을 닫아도 직원 몫으로 남습니다.</div>
    <div><b>이미 쌓인 돈은요?</b>한 번에 낼지, 나눠 낼지, 앞으로만 낼지 정할 수 있습니다. 다음 화면에 있습니다.</div>
  </div>
</div>`,
    },

    // ───────────────────────────────── 0-2. 이미 쌓인 퇴직금
    // 근거: 퇴직연금복지과-3625(2015.10.20) · 퇴직급여보장팀-718·719(2006.3) · 중소기업퇴직연금기금제도 운영규정 · 근로복지공단 Q&A
    {
      id: 'past', nav: '이미 쌓인 퇴직금', title: '이미 쌓인 퇴직금 내는 법',
      src: '출처: 고용노동부 행정해석(2015 · 2006) · 근로복지공단 푸른씨앗 Q&A · 운영규정 · 가입 전 공단·금융회사 확인 필요',
      html: `
<div class="card" style="flex:.6">
  <h2>세 가지 중에서 회사와 직원이 정함</h2>
  <div class="prot ch">
    <div><b>① 전부 옮기기</b><span>입사 때부터 전체 기간을 넣음 · 가장 많이 쓰는 방법</span><em>목돈이 들지만 이후 관리가 간단</em></div>
    <div><b>② 나눠 옮기기</b><span>몇 년치씩 차례로 넣음 · 일정을 규약에 적어야 함</span><em>DC만 가능</em></div>
    <div><b>③ 앞으로만 쌓기</b><span>지난 기간은 퇴직할 때 퇴직금으로 지급</span><em>월급이 오르면 줄 돈도 계속 커짐</em></div>
  </div>
</div>
<div class="eg g-cmp" style="flex:2">
  <div class="card">
    <h2>DC와 푸른씨앗, 이렇게 다름</h2>
    <table class="t et">
      <thead><tr><th>질문</th><th>DC</th><th>푸른씨앗</th></tr></thead>
      <tbody>
        <tr><td class="c h">지난 기간도 꼭 내야 하나</td><td class="c" colspan="2">아니요 · 회사와 직원이 합의해서 정함</td></tr>
        <tr><td class="c h">내기로 했다면</td><td class="c"><b>전액을 한 번에 내는 것이 원칙</b></td><td class="c"><b>정한 날부터 1개월 안에 한 번에</b></td></tr>
        <tr><td class="c h">나눠 낼 수 있나</td><td class="c"><span class="yes">가능</span> · 일정을 규약에 적을 때</td><td class="c"><span class="no">불가</span></td></tr>
        <tr><td class="c h">금액은 어떻게</td><td class="c" colspan="2">최근 1년 임금의 12분의 1과 한 달치 평균임금 중 큰 금액 × 햇수</td></tr>
        <tr><td class="c h">직원 동의</td><td class="c">직원 과반수 또는 과반수 노조</td><td class="c">같음 · 가입 직원 동의도 필요</td></tr>
        <tr><td class="c h">그사이 퇴직하면</td><td class="c">남은 금액을 14일 안에 모두 납부</td><td class="c">-</td></tr>
        <tr><td class="c h">늦게 내면</td><td class="c" colspan="2">연 10% · 퇴직 후 14일이 지나면 연 20% 이자</td></tr>
      </tbody>
    </table>
  </div>
  <div class="card">
    <h2>우리 고객사는 얼마일까</h2>
    <div class="cin c3">
      <label>직원 수 (명)<input type="number" id="pN" value="50" min="1"></label>
      <label>평균 연봉 (만원)<input type="number" id="pS" value="4320" min="0" step="10"></label>
      <label>평균 근속 (년)<input type="number" id="pY" value="6" min="0" step="0.5"></label>
    </div>
    <table class="t et calc" id="pOut"></table>
    <p class="note">연봉의 12분의 1로 어림한 금액</p>
  </div>
</div>`,
      init() {
        const $ = id => document.getElementById(id), v = id => Math.max(0, +$(id).value || 0);
        const w = m => { m = Math.round(m); const e = Math.floor(m / 1e4), r = m % 1e4; return (e ? e.toLocaleString() + '억 ' : '') + (r || !e ? r.toLocaleString() + '만' : '') + '원'; };
        const run = () => {
          const n = v('pN'), one = v('pS') / 12, y = v('pY');
          const row = (k, x, c = '') => `<tr class="${c}"><td>${k}</td><td class="n">${w(x)}</td></tr>`;
          $('pOut').innerHTML = '<tbody>' + row('직원 1명의 1년치', one) + row('직원 1명의 지난 기간', one * y) +
            row('① 전부 옮길 때 처음 낼 돈', one * y * n, 'tot') + row('② DC로 3년에 나누면 해마다', one * y * n / 3, 'hl') +
            row('앞으로 해마다 낼 돈', one * n, 'hl') + '</tbody>';
        };
        ['pN', 'pS', 'pY'].forEach(i => $(i).oninput = run); run();
      },
    },

    // ───────────────────────────────── 2. 제도 비교
    {
      id: 'compare', nav: 'DB · DC · IRP 비교', title: 'DB · DC · IRP 비교',
      sub: '재원 · 운용책임 · 납입 · 인출 · 수급요건 · 수수료',
      html: `
<div class="eg g-cmp">
  <div class="card">
    <h2>세 가지 비교</h2>
    <table class="t et">
      <thead><tr><th>구분</th><th>DB 확정급여형</th><th>DC 확정기여형</th><th>IRP 개인형퇴직연금</th></tr></thead>
      <tbody>
        <tr><td class="c h">받는 돈</td><td class="c" style="white-space:nowrap">퇴직 직전 한 달치 평균임금<br>× 근무한 햇수</td><td class="c" style="white-space:nowrap">해마다 1년치 임금의 1/12<br>± 굴린 결과</td><td class="c" style="white-space:nowrap">퇴직금 + 내가 넣은 돈<br>± 굴린 결과</td></tr>
        <tr><td class="c h">누가 굴리나</td><td class="c">회사</td><td class="c">직원</td><td class="c">본인</td></tr>
        <tr><td class="c h">직원이 더 넣기</td><td class="c">${yn(0)}</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c h">중간에 찾기</td><td class="c">${yn(0)}</td><td class="c" colspan="2">${yn(1)} (집 구입 등 정해진 사유만)</td></tr>
        <tr><td class="c h">압류 · 담보</td><td class="c">불가</td><td class="c">불가</td><td class="c">불가</td></tr>
        <tr><td class="c h">연금으로 받기</td><td class="c" colspan="2">퇴직할 때 IRP로 옮긴 뒤 받음</td><td>만 55세 이상 · 가입 5년 이상</td></tr>
        <tr><td class="c h">한 번에 받기</td><td class="c" colspan="3">연금 조건이 안 되거나 한 번에 받고 싶을 때</td></tr>
        <tr><td class="c h">자동 운용<br>(디폴트옵션)</td><td class="c">대상 아님</td><td class="c">대상</td><td class="c">대상</td></tr>
      </tbody>
    </table>
    <p class="note">* 담보대출은 법으로는 가능하지만 금융회사가 아직 취급하지 않음<br>
    * 퇴직금이 들어 있는 IRP는 가입 5년을 채우지 않아도 만 55세부터 연금 가능</p>
  </div>
  <div class="stack">
    <div class="card" style="flex:1.35">
      <h2>수수료는 누가 내나</h2>
      <p class="desc">관리해 주는 값(운용관리) + 보관해 주는 값(자산관리)</p>
      <table class="t et">
        <thead><tr><th colspan="2">제도</th><th>운용관리</th><th>자산관리</th></tr></thead>
        <tbody>
          <tr><td class="c h" colspan="2">DB</td><td class="c">회사</td><td class="c">회사</td></tr>
          <tr><td class="c h" rowspan="2">DC</td><td class="c h">회사가 넣은 돈</td><td class="c">회사</td><td class="c">회사</td></tr>
          <tr><td class="c h">직원이 넣은 돈</td><td class="c" colspan="2">회사 규약에 따름</td></tr>
          <tr><td class="c h" colspan="2">IRP</td><td class="c" colspan="2">가입자</td></tr>
        </tbody>
      </table>
      <p class="note">* 삼성증권: DC·IRP 개인납입금 수수료 면제 · 다이렉트IRP는 퇴직급여 포함 전액 면제</p>
    </div>
    <div class="card" style="flex:.8">
      <h2>회사가 DC 돈을 늦게 내면</h2>
      <div class="late">
        <div class="lseg l1"><b>연 10%</b><span>내기로 한 날 다음 날부터</span></div>
        <div class="lseg l2"><b>연 20%</b><span>직원 퇴직 후 14일이 지나면</span></div>
      </div>
      <p class="note">늦은 날수만큼 이자 · 기한을 늦추기로 정했다면 그 날짜부터 계산</p>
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
        <tr><td class="c h">누가 굴리나</td><td class="c">직원이 상품을 직접 고름</td><td class="c">여러 회사 돈을 모아 전문기관이 굴림</td></tr>
        <tr><td class="c h">회사가 내는 돈</td><td class="c" colspan="2">해마다 1년치 임금의 1/12 이상</td></tr>
        <tr><td class="c h">직원이 받는 돈</td><td class="c" colspan="2">회사가 넣은 돈 ± 굴린 결과</td></tr>
        <tr><td class="c h">원금 보장</td><td class="c">원리금보장 상품 선택 가능</td><td class="c">보장 안 됨</td></tr>
        <tr><td class="c h">가입 절차</td><td class="c">규약을 만들어 노동청에 신고</td><td class="c">표준계약서만 작성</td></tr>
        <tr><td class="c h">수수료</td><td class="c">금융회사별로 다름</td><td class="c">26년 가입 시 3년 면제</td></tr>
        <tr><td class="c h">정부 지원</td><td class="c">27년 조기 도입 지원 추진</td><td class="c">30인 이하 · 월보수 281만원 미만 직원<br>낸 돈의 10%씩 회사·직원에게 3년간</td></tr>
        <tr><td class="c h">이미 쌓인 퇴직금</td><td class="c">한 번에 또는 나눠서 납부</td><td class="c">한 번에 납부</td></tr>
        <tr><td class="c h">중간에 찾기</td><td class="c" colspan="2">집 구입 등 정해진 사유만 가능</td></tr>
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
      id: 'payout', nav: '퇴직금 받기 · 옮기기', title: '퇴직금 받기 · 금융회사 옮기기',
      sub: '퇴직급여는 IRP로 지급 · 사업자 변경 절차 · 가입자 보호장치',
      html: `
<div class="card" style="flex:.6">
  <h2>퇴직금 받는 순서</h2>
  <div class="flow">
    <div class="fs"><i>1</i><b>퇴직</b><span>이직 포함</span></div>
    <div class="fs"><i>2</i><b>직원이 IRP 만들기</b><span>계좌 정보를 회사에 제출</span></div>
    <div class="fs"><i>3</i><b>회사가 지급 요청</b><span>금융회사에 지급을 요청</span></div>
    <div class="fs"><i>4</i><b>입금</b><span>직원의 IRP로 들어옴</span></div>
  </div>
</div>
<div class="eg g3" style="flex:1.7">
  <div class="card">
    <h2>IRP로 받기</h2>
    <ul class="bl">
      <li>퇴직금은 IRP 계좌로 받는 것이 원칙</li>
      <li>일반 계좌도 되는 경우: 만 55세 이상 · 300만원 이하 · 담보대출 상환 · 사망 · 외국인 출국 · 법에 따른 공제</li>
      <li><b>팔지 않고 옮기기</b>: 같은 금융회사 IRP라면 DC의 펀드·예금을 그대로 이동</li>
      <li>다른 금융회사로 그대로 옮기기는 같은 종류끼리만 가능 (DC↔DC 등)</li>
      <li>내 연금 찾기: 금융감독원 통합연금포털</li>
    </ul>
  </div>
  <div class="card">
    <h2>금융회사 바꾸기 (DB · DC)</h2>
    <ol class="ol">
      <li><b>규약 고치기</b> 근로자대표 동의(또는 의견 듣기) → 노동청 신고</li>
      <li><b>새 금융회사와 계약</b> 관리 계약과 보관 계약을 각각 체결</li>
      <li><b>옮기기</b> 직원 정보와 쌓인 돈을 새 회사로 이동</li>
      <li><b>시작</b> 새 금융회사가 관리</li>
    </ol>
  </div>
  <div class="card">
    <h2>멈추거나 없앨 때</h2>
    <div class="two">
      <div><b>중단</b><span>법을 어기고 고치지 않으면 고용노동부가 명령 · 다시 시작 가능 · 밀린 돈 납부와 지급, 교육은 계속해야 함</span></div>
      <div><b>폐지</b><span>근로자대표가 동의하면 가능 · 쌓인 돈은 직원 IRP로 이동 · 퇴직금을 중간에 정산한 것으로 봄</span></div>
    </div>
    <p class="note">멈추거나 없앤 기간에는 일반 퇴직금 방식 적용 · IRP는 해당 없음</p>
  </div>
</div>
<div class="card" style="flex:.65">
  <h2>직원을 지키는 장치</h2>
  <div class="prot">
    <div><b>지급이 늦으면</b>3영업일이 넘으면 금융회사가 연 10% 보상</div>
    <div><b>옮기기가 늦으면</b>5영업일이 넘으면 금융회사가 연 10% 보상</div>
    <div><b>금융회사가 망하면</b>쌓인 돈은 금융회사 재산과 따로 보관되어 안전</div>
    <div><b>회사가 망하면</b>직원이 금융회사에 직접 청구</div>
  </div>
</div>`,
    },

    // ───────────────────────────────── 4. 세제
    {
      id: 'tax', nav: '세금 혜택', title: '세금 혜택',
      sub: '납입한도 · 세액공제 · 과세이연 · 수령 방식별 세금',
      html: `
<div class="eg g3" style="flex:1">
  <div class="card">
    <h2>1년에 넣을 수 있는 돈</h2>
    <div class="big">연 1,800만원</div>
    <p class="desc">DC · IRP · 연금저축에 내가 넣는 돈을 모두 합쳐서</p>
    <ul class="bl">
      <li>ISA 만기 자금은 한도와 별도로 더 넣을 수 있음</li>
      <li>DB 가입자는 IRP를 따로 만들어 넣어야 함</li>
      <li>세액공제를 안 받은 돈은 찾을 때 세금 없음</li>
    </ul>
  </div>
  <div class="card">
    <h2>세액공제 되는 납입액</h2>
    <div class="big">연 900만원</div>
    <p class="desc">IRP·DC·연금저축 합계 · 연금저축은 600만원까지</p>
    <ul class="bl" style="flex:none"><li>ISA에서 옮긴 돈의 10%도 추가 (최대 300만원)</li></ul>
    <table class="t et sm">
      <thead><tr><th>총급여 (종합소득)</th><th>돌려받는 비율</th></tr></thead>
      <tbody><tr><td class="c">5,500만원 이하 (4,500만원 이하)</td><td class="c"><b>16.5%</b></td></tr>
      <tr><td class="c">5,500만원 초과 (4,500만원 초과)</td><td class="c"><b>13.2%</b></td></tr></tbody>
    </table>
  </div>
  <div class="card">
    <h2>세금을 나중에 내기</h2>
    <div class="big">IRP로 받으면</div>
    <p class="desc">퇴직금과 수익의 세금을 찾을 때까지 미룸</p>
    <ul class="bl">
      <li>일반 계좌로 받았어도 60일 안에 IRP에 넣으면 적용</li>
      <li>연금은 만 55세부터 받을 수 있음</li>
    </ul>
  </div>
</div>
<div class="eg g-tax" style="flex:1.15">
  <div class="card">
    <h2>받을 때 내는 세금</h2>
    <table class="t et">
      <thead><tr><th>어떤 돈</th><th>연금으로 나눠 받을 때</th><th>한 번에 찾을 때 (55세 전 · 한도 초과)</th></tr></thead>
      <tbody>
        <tr><td class="c h">퇴직금</td><td>퇴직소득세를 깎아줌 · 1~10년째 <b>30%</b> · 11~20년째 <b>40%</b> · 21년째부터 <b>50%</b></td><td class="c">퇴직소득세</td></tr>
        <tr><td class="c h">굴려서 번 돈 ·<br>세액공제 받은 돈</td><td>연금소득세 <b>3.3~5.5%</b> · 연 1,500만원 초과 시 종합과세 또는 분리과세(16.5%) 선택</td><td class="c">기타소득세 16.5% (분리과세)</td></tr>
        <tr><td class="c h">세액공제 안 받은 돈</td><td class="c" colspan="2">세금 없음</td></tr>
      </tbody>
    </table>
    <p class="note">세율은 지방소득세 포함 · 외국납부세액 제외</p>
  </div>
  <div class="card">
    <h2>해마다 연금으로 인정되는 금액</h2>
    <div class="fx">한도 = 계좌 잔액 ÷ (11 − 연차) × 120%</div>
    <ul class="bl">
      <li>연차: 연금을 받을 수 있게 된 해가 1년차</li>
      <li>11년차부터는 한도 없이 전액 인정</li>
      <li>2013.3.1 전에 가입했다면 6년차부터 시작</li>
      <li>세금 감면은 실제로 받은 햇수로 계산</li>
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
    <p class="desc">퇴직금과 근무한 햇수만 넣으면 세금을 계산</p>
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
      id: 'withdraw', nav: '중간에 찾기 · 대출', title: '중간에 찾기 · 대출',
      sub: 'DC · IRP 가입자는 법정사유 해당 시 가능 · DB는 중도인출 불가',
      html: `
<div class="eg g-wd">
  <div class="card">
    <h2>이런 경우에만 가능</h2>
    <table class="t et">
      <thead><tr><th>No</th><th>사유</th><th>중간에 찾기</th><th>담보대출</th></tr></thead>
      <tbody>
        <tr><td class="c">1</td><td>집이 없는 직원이 본인 이름으로 집을 살 때</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">2</td><td>집이 없는 직원의 전세금·보증금 (DB·DC는 재직 중 1회, IRP는 제한 없음)</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">3</td><td>6개월 이상 치료비가 1년 임금의 12.5%를 넘을 때 (본인·배우자·부양가족)</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">4</td><td>최근 5년 안에 파산 또는 개인회생 결정을 받았을 때</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">5</td><td>본인·배우자·부양가족의 대학등록금, 결혼식, 장례비</td><td class="c">${yn(0)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">6</td><td>회사 휴업으로 임금이 줄었을 때*</td><td class="c">${yn(0)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">7</td><td>재난으로 피해를 입었을 때*</td><td class="c">${yn(1)}</td><td class="c">${yn(1)}</td></tr>
        <tr><td class="c">8</td><td>퇴직연금 담보대출을 갚을 때*</td><td class="c">${yn(1)}</td><td class="c">${yn(0)}</td></tr>
      </tbody>
    </table>
    <p class="note">* 고용노동부 고시(제2020-139호) 사유·요건 해당 시 · 3번의 임금총액 조건은 담보대출·IRP에는 무관</p>
  </div>
  <div class="stack">
    <div class="card" style="flex:1.4">
      <h2>신청 순서</h2>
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
        <li>담보대출은 법으로는 가능하지만 금융회사가 아직 취급하지 않음</li>
      </ul>
    </div>
  </div>
</div>`,
    },

    // ───────────────────────────────── 7. 운용
    {
      id: 'invest', nav: '돈 굴리기', title: '돈 굴리기 · 디폴트옵션',
      sub: '사전지정운용제도 · 투자 원칙 · 상품별 투자한도',
      html: `
<div class="eg g3" style="flex:1">
  <div class="card">
    <h2>디폴트옵션 <small>안 고르면 자동으로 굴려주는 상품</small></h2>
    <ul class="bl">
      <li>대상: DC · IRP 가입자 (DB 제외)</li>
      <li>상품 1개를 미리 정해둬야 함 (DC는 회사가 고른 상품 중에서)</li>
      <li>새 가입자: 상품을 안 고르면 안내 후 2주 뒤 자동으로 삼</li>
      <li>만기 후 4주간 그대로 두면 안내 후 2주 뒤 자동으로 삼</li>
      <li>원하면 기다리지 않고 바로 살 수도 있음</li>
    </ul>
  </div>
  <div class="card">
    <h2>투자 기본 원칙</h2>
    <p class="desc">많이 벌 수 있는 상품일수록 손실 위험도 큼</p>
    <div class="prin">
      <div><b>분산투자</b>성격이 다른 상품에 나눠 담기</div>
      <div><b>장기투자</b>오래 둘수록 잠깐의 등락 영향이 줄어듦</div>
      <div><b>적립식 투자</b>한 번에 넣지 않고 나눠서 넣기</div>
    </div>
  </div>
  <div class="card">
    <h2>펀드 종류별로 담을 수 있는 비율</h2>
    <table class="t et sm"><thead><tr><th>유형</th><th>투자한도</th></tr></thead><tbody>
      <tr><td class="c">채권형</td><td class="c">100%</td></tr><tr><td class="c">채권혼합형</td><td class="c">100%</td></tr>
      <tr><td class="c">주식혼합형</td><td class="c">70%</td></tr><tr><td class="c">주식형</td><td class="c">70%</td></tr></tbody></table>
    <p class="note">투기등급채권 30% 초과 채권형·주식 40% 초과 채권혼합형은 70% · 레버리지/인버스/위험평가액 40% 초과 ETF 투자 불가 · 펀드 위험등급 1(매우 높음)~6(매우 낮음)</p>
  </div>
</div>
<div class="card" style="flex:1.08">
  <h2>상품별로 담을 수 있는 비율</h2>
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

    // ───────────────────────────────── 1. 제도 개요
    {
      id: 'intro', nav: '노후준비와 연금', title: '노후준비와 퇴직연금',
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
    <p class="desc" style="margin:0 0 4px">은퇴 전 소득을 100으로 볼 때</p><div class="ratio"><div style="flex:43"><b>43%</b> 국민연금</div><div style="flex:57"><b>57%</b> 사적연금으로 채울 부분</div></div>
  </div>
  <div class="card">
    <h2>DB · DC · IRP 관계</h2>
    <p class="desc">DB · DC에 쌓은 돈은 퇴직할 때 IRP로 받음</p>
    <div class="sys">
      <div class="sbox"><b>DB</b><span>확정급여형</span><em>회사가 운용</em></div>
      <div class="sbox"><b>DC</b><span>확정기여형</span><em>근로자가 운용</em></div>
      <div class="sarw">↓ 퇴직 시</div>
      <div class="sbox irp"><b>IRP</b><span>개인형 퇴직연금</span><em>퇴직금을 받는 계좌 · 내 돈을 더 넣고 세금도 돌려받음</em></div>
    </div>
  </div>
</div>
<div class="eg g2" style="flex:1">
  <div class="card">
    <h2>DB 확정급여형 <small>Defined Benefit</small></h2>
    <div class="fx">퇴직급여 = 퇴직시점 평균임금 30일분 × 계속근로연수</div>
    <ul class="bl">
      <li>직원이 받을 돈이 미리 정해져 있음</li>
      <li>회사가 굴리고 결과도 회사가 책임</li>
      <li>평균임금: 퇴직 전 3개월 임금총액 ÷ 총일수 (근로기준법)</li>
    </ul>
  </div>
  <div class="card">
    <h2>DC 확정기여형 <small>Defined Contribution</small></h2>
    <div class="fx">퇴직급여 = Σ(매년 연간 임금총액 × 1/12) ± 운용손익</div>
    <ul class="bl">
      <li>회사는 해마다 1년치 임금의 1/12 이상을 직원 계좌에 넣음</li>
      <li>직원이 직접 굴리고 결과도 직원 몫</li>
      <li>1년치 임금에는 일한 대가로 준 돈이 모두 들어감</li>
    </ul>
  </div>
</div>`,
      init() {
        const d = [['2000', 7.2], ['2010', 10.8], ['2020', 15.7], ['2030', 25.3], ['2040', 34.3]];
        document.getElementById('agingCols').innerHTML = d.map(([y, v]) =>
          `<div class="mc"><span class="mv">${v}%</span><span class="mb" style="height:${v / 34.3 * 100}%"></span><span class="ml">${y}</span></div>`).join('');
      },
    },
  ];
  PAGES.forEach(p => p.src = p.src || SRC);
  window.EDU_PAGES = PAGES;
})();

/* 자격시험 화면 콘텐츠
 * 출처: 금융투자협회 2027년 금융투자전문인력 자격시험 일정 (공식 공고는 license.kofia.or.kr에서 재확인)
 * 일정이 바뀌면 SCHEDULE 배열만 고치면 됨
 */
(function () {
  // [자격, 회차, 접수 시작, 접수 마감, 시험일, 합격 발표]
  const SCHEDULE = [
    ['펀드투자권유대행인', 25, '2027-04-19', '2027-04-23', '2027-05-30', '2027-06-10'],
    ['펀드투자권유대행인', 26, '2027-10-18', '2027-10-22', '2027-11-28', '2027-12-09'],
  ];
  const KOFIA = 'https://license.kofia.or.kr';
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  const d = s => new Date(s + 'T00:00:00+09:00');
  const md = s => { const x = d(s); return `${x.getMonth() + 1}.${x.getDate()}(${WD[x.getDay()]})`; };
  const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
  const dday = s => Math.round((d(s) - today()) / 864e5);

  const PAGE = {
    id: 'exam2027', nav: '2027 투자권유대행인', title: '2027 펀드투자권유대행인 시험 일정',
    sub: '연 2회(5월·11월) · 금융투자협회 주관',
    src: '출처 : 금융투자협회 2027 자격시험 일정',
    html: `
<div class="eg g3" style="flex:.55">
  <div class="card"><h2>다음 원서접수</h2><div class="big" id="exNextReg">-</div><p class="desc" id="exNextRegSub"></p></div>
  <div class="card"><h2>다음 시험</h2><div class="big" id="exNextExam">-</div><p class="desc" id="exNextExamSub"></p></div>
  <div class="card"><h2>응시 안내</h2>
    <ul class="bl" style="flex:none">
      <li>응시자격 제한 없음 (누구나 응시)</li>
      <li>응시료 5만원 (2026년 기준)</li>
      <li>원서접수 선착순 마감 → 접수 첫날 신청 권장</li>
    </ul>
    <a class="exlink" href="${KOFIA}" target="_blank" rel="noopener">금융투자협회 자격시험센터 접수 ↗</a>
  </div>
</div>
<div class="eg g-exam" style="flex:1.45">
  <div class="card">
    <h2>2027년 일정</h2>
    <table class="t et ex" id="exTable"></table>
    <h2 style="margin-top:18px">합격 후 활동까지</h2>
    <div class="flow4">
      <div class="fb"><span class="n">1</span><b>시험 합격</b><em>펀드투자권유대행인</em></div>
      <div class="fb"><span class="n">2</span><b>위탁계약</b><em>투자자문사와 체결</em></div>
      <div class="fb"><span class="n">3</span><b>등록교육 이수</b><em>펀드 + 자문·일임</em></div>
      <div class="fb last"><span class="n">4</span><b>협회 등록</b><em>등록 후 투자권유 가능</em></div>
    </div>
  </div>
  <div class="stack">
    <div class="card">
      <h2>FA 소득확대와의 관계</h2>
      <ul class="bl">
        <li>투자권유대행인 = 금융투자회사와 위탁계약을 맺고 투자권유를 대행하는 개인</li>
        <li>펀드 자격 + 자문·일임 등록교육으로 투자자문계약 권유 가능</li>
        <li>퇴직연금 운용상품(TDF·펀드·ETF)과 자격 범위 일치</li>
        <li>의무화 1단계(28년) 전 27년 두 차례 시험으로 FA 자격 확보 필요</li>
      </ul>
    </div>
    <div class="card">
      <h2>준비 일정 제안</h2>
      <ul class="bl">
        <li>1~2월: 응시 FA 모집·교재 배포</li>
        <li>3~4월: 집중 학습</li>
        <li>4.19~4.23: 25회 접수 (5.30 시험)</li>
        <li>10.18~10.22: 26회 접수 (11.28 시험) · 불합격자·신규 FA 재응시</li>
      </ul>
    </div>
  </div>
</div>`,
    init() {
      const $ = id => document.getElementById(id);
      const t = today();
      const next = (idx) => SCHEDULE.filter(r => d(r[idx]) >= t).sort((a, b) => d(a[idx]) - d(b[idx]))[0];
      const reg = next(3), ex = next(4);
      if (reg) { $('exNextReg').textContent = `D-${dday(reg[2]) > 0 ? dday(reg[2]) : 0}`;
        $('exNextRegSub').textContent = `${reg[0]} ${reg[1]}회 · ${md(reg[2])} ~ ${md(reg[3])}`; }
      if (ex) { $('exNextExam').textContent = `D-${dday(ex[4])}`;
        $('exNextExamSub').textContent = `${ex[0]} ${ex[1]}회 · ${md(ex[4])}`; }
      $('exTable').innerHTML = `<thead><tr><th>자격</th><th>회차</th><th>원서접수</th><th>시험일</th><th>합격 발표</th><th>상태</th></tr></thead><tbody>` +
        SCHEDULE.map(r => {
          const done = d(r[5]) < t, isNext = ex && r === ex;
          const st = done ? '<span class="exs done">종료</span>' : isNext ? '<span class="exs next">다음 시험</span>' : '<span class="exs plan">예정</span>';
          return `<tr class="${isNext ? 'nx' : ''}"><td class="c">${r[0]}</td><td class="c">${r[1]}회</td><td class="c">${md(r[2])} ~ ${md(r[3])}</td>
            <td class="c"><b>${md(r[4])}</b></td><td class="c">${md(r[5])}</td><td class="c">${st}</td></tr>`;
        }).join('') + '</tbody>';
    },
  };
  window.EXAM_PAGES = [PAGE];
})();

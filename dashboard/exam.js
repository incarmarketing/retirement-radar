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
  const dtxt = n => n > 0 ? `D-${n}` : n === 0 ? 'D-Day' : '종료';

  const CSS = `<style>
  .xm-hero{flex:0 0 auto!important;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.35fr);padding:0!important;background:var(--navy)!important;border:0!important;color:#fff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(15,29,58,.12)}
  .xm-hero>div{padding:12px 20px;display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0}
  .xm-hero>div+div{border-left:1px solid rgba(255,255,255,.08)}
  .xm-hero>div:first-child{background:linear-gradient(120deg,#0f1d3a,#163262)}
  .xm-hero>div:nth-child(2){background:#13254a}
  .xm-k{font-size:calc(var(--fs) - 1px);color:#a9b8d3;font-weight:500}
  .xm-dd{display:flex;align-items:baseline;gap:12px;white-space:nowrap}
  .xm-dd b{font-family:var(--display);font-size:calc(var(--fs) + 14px);color:#5eead4;font-weight:800;letter-spacing:-.01em;line-height:1.1}
  .xm-dd span{font-size:var(--fs);color:#e3ebf8}
  .xm-dd em{font-style:normal;color:#7f93b8;font-size:calc(var(--fs) - 1px);margin-left:6px}
  .xm-info{display:grid;grid-template-columns:auto 1fr;gap:3px 14px;font-size:var(--fs);align-items:baseline}
  .xm-info dt{color:#7f93b8}.xm-info dd{margin:0;color:#e3ebf8}
  .xm-hero>.xm-go{background:#13254a}
  .xm-hero>.xm-go{flex-direction:row;align-items:center;justify-content:space-between;gap:12px}
  .xm-go a{flex:none;font-size:calc(var(--fs) - 1px);color:var(--navy);font-weight:700;background:#5eead4;padding:6px 12px;border-radius:7px;text-decoration:none;white-space:nowrap}
  .xm-main{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:12px;min-height:0}
  .xm-left{display:flex;flex-direction:column}
  .xm-ses{flex:1;min-height:0;display:grid;grid-template-rows:1fr 1fr;gap:10px;margin-top:10px}
  .xm-s{border:1px solid var(--line);border-radius:10px;padding:10px 20px;display:grid;grid-template-columns:9.5em minmax(0,1fr);align-items:center;gap:16px;min-height:0}
  .xm-s.nx{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);background:linear-gradient(90deg,var(--accent-soft),#fff 40%)}
  .xm-s.end{opacity:.55}
  .xm-sh{display:flex;flex-direction:column;align-items:flex-start;gap:6px}
  .xm-sh .dd{font-size:clamp(12px,1.6vh,17px);color:var(--text-secondary);font-variant-numeric:tabular-nums}
  .xm-sh .dd b{font-size:inherit;color:var(--accent)}
  .xm-sh b{font-family:var(--display);font-weight:800;font-size:clamp(19px,3.3vh,38px);line-height:1}.xm-sh small{color:var(--text-muted);font-size:calc(var(--fs) - 1px);margin-left:5px;font-weight:400}
  .xm-tl{display:grid;grid-template-columns:repeat(3,1fr);position:relative}
  .xm-tl:before{content:"";position:absolute;left:16.6%;right:16.6%;top:calc(clamp(12px,1.5vh,16px) / 2 - 1px);height:2px;background:var(--line)}
  .xm-tl>div{position:relative;display:flex;flex-direction:column;align-items:center;gap:clamp(3px,.6vh,8px);padding-top:clamp(18px,2.8vh,32px);text-align:center}
  .xm-tl>div:before{content:"";position:absolute;top:0;left:50%;margin-left:-6px;width:clamp(12px,1.5vh,16px);height:clamp(12px,1.5vh,16px);border-radius:50%;transform:translateX(calc(6px - clamp(12px,1.5vh,16px) / 2));background:#fff;border:2px solid var(--line-strong);box-sizing:border-box}
  .xm-tl>div.ex:before{background:var(--accent);border-color:var(--accent)}
  .xm-tl span{color:var(--text-muted);font-size:clamp(12px,1.8vh,19px)}
  .xm-tl em{font-style:normal;font-size:clamp(13px,2.15vh,24px);font-variant-numeric:tabular-nums;white-space:nowrap}
  .xm-tl .ex em{font-family:var(--display);font-size:clamp(18px,3.5vh,40px);font-weight:700;color:var(--accent);line-height:1.15}
  .xm-flow{flex:none;margin-top:14px}
  .xm-pts{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:8px;margin-top:6px}
  .xm-pts>div{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:baseline;font-size:clamp(13px,2vh,21px);line-height:1.5}
  .xm-pts i{font-style:normal;font-size:calc(var(--fs) - 2px);font-weight:700;color:var(--accent);background:var(--accent-soft);border-radius:4px;padding:1px 7px;white-space:nowrap}
  .xm-plan{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;margin-top:6px;position:relative}
  .xm-plan>div{display:grid;grid-template-columns:7em 1fr;gap:10px;align-items:baseline;font-size:clamp(13px,2vh,21px);line-height:1.45;padding:3px 0}
  .xm-plan b{font-family:var(--display);color:var(--accent);font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
  .xm-plan small{display:block;color:var(--text-muted);font-size:.86em}
  .xm-flow .flow4 .fb{padding:clamp(12px,1.9vh,22px) 8px}
  .xm-flow .flow4 .fb b{font-size:clamp(13px,1.7vh,18px)}
  .xm-flow .flow4 .fb em{font-size:clamp(11.5px,1.4vh,15px)}
  </style>`;

  const PAGE = {
    id: 'exam2027', nav: '2027 투자권유대행인', title: '2027 펀드투자권유대행인 시험 일정',
    sub: '연 2회(5월·11월) · 금융투자협회 주관',
    src: '출처 : 금융투자협회 2027 자격시험 일정',
    html: CSS + `
<div class="card xm-hero">
  <div><div class="xm-k">다음 원서접수</div><div class="xm-dd"><b id="xmReg">-</b><span id="xmRegSub"></span></div></div>
  <div><div class="xm-k">다음 시험</div><div class="xm-dd"><b id="xmEx">-</b><span id="xmExSub"></span></div></div>
  <div class="xm-go">
    <dl class="xm-info" style="margin:0">
      <dt>응시자격</dt><dd>제한 없음</dd>
      <dt>응시료</dt><dd>5만원 (2026년 기준)</dd>
      <dt>접수</dt><dd>선착순 마감 · 첫날 신청 권장</dd>
    </dl>
    <a href="${KOFIA}" target="_blank" rel="noopener">접수하기 ↗</a>
  </div>
</div>
<div class="xm-main">
  <div class="card xm-left">
    <h2>2027년 시험 일정</h2>
    <div class="xm-ses" id="xmSes"></div>
    <div class="xm-flow">
      <h2>합격 후 활동까지</h2>
      <div class="flow4">
        <div class="fb"><span class="n">1</span><b>시험 합격</b><em>펀드투자권유대행인</em></div>
        <div class="fb"><span class="n">2</span><b>위탁계약</b><em>투자자문사와 체결</em></div>
        <div class="fb"><span class="n">3</span><b>등록교육 이수</b><em>펀드 + 자문·일임</em></div>
        <div class="fb last"><span class="n">4</span><b>협회 등록</b><em>등록 후 투자권유 가능</em></div>
      </div>
    </div>
  </div>
  <div class="stack">
    <div class="card">
      <h2>FA 소득확대와의 관계</h2>
      <div class="xm-pts">
        <div><i>자격</i><span>금융투자회사와 위탁계약을 맺고 투자권유를 대행하는 개인</span></div>
        <div><i>범위</i><span>펀드 자격 + 자문·일임 등록교육 → 투자자문계약 권유 가능</span></div>
        <div><i>상품</i><span>퇴직연금 운용상품(TDF·펀드·ETF)과 자격 범위 일치</span></div>
        <div><i>시점</i><span>의무화 1단계(28년) 전 27년 2회 시험으로 자격 확보</span></div>
      </div>
    </div>
    <div class="card">
      <h2>준비 일정 제안</h2>
      <div class="xm-plan">
        <div><b>1~2월</b><span>응시 FA 모집 · 교재 배포</span></div>
        <div><b>3~4월</b><span>집중 학습</span></div>
        <div><b>4.19~4.23</b><span>25회 접수<small>5.30 시험 · 6.10 발표</small></span></div>
        <div><b>10.18~10.22</b><span>26회 접수<small>11.28 시험 · 불합격자·신규 FA 재응시</small></span></div>
      </div>
    </div>
  </div>
</div>`,
    init() {
      const $ = id => document.getElementById(id);
      const t = today();
      const next = (idx) => SCHEDULE.filter(r => d(r[idx]) >= t).sort((a, b) => d(a[idx]) - d(b[idx]))[0];
      const reg = next(3), ex = next(4);
      if (reg) { $('xmReg').textContent = dtxt(Math.max(dday(reg[2]), 0));
        $('xmRegSub').innerHTML = `${reg[1]}회 · ${md(reg[2])} ~ ${md(reg[3])}`; }
      else { $('xmReg').textContent = '-'; $('xmRegSub').textContent = '2027년 접수 종료'; }
      if (ex) { $('xmEx').textContent = dtxt(dday(ex[4]));
        $('xmExSub').innerHTML = `${ex[1]}회 · ${md(ex[4])}<em>발표 ${md(ex[5])}</em>`; }
      else { $('xmEx').textContent = '-'; $('xmExSub').textContent = '2027년 시험 종료'; }
      $('xmSes').innerHTML = SCHEDULE.map((r, i) => {
        const done = d(r[5]) < t, isNext = ex && r === ex;
        const st = done ? '<span class="exs done">종료</span>' : isNext ? '<span class="exs next">다음 시험</span>' : '<span class="exs plan">예정</span>';
        return `<div class="xm-s ${isNext ? 'nx' : ''} ${done ? 'end' : ''}">
          <div class="xm-sh"><div><b>${r[1]}회</b><small>${i === 0 ? '상반기' : '하반기'}</small></div>${st}
            ${done ? '' : `<div class="dd">시험까지 <b>${dtxt(dday(r[4]))}</b></div>`}</div>
          <div class="xm-tl">
            <div><span>원서접수</span><em>${md(r[2])} ~ ${md(r[3])}</em></div>
            <div class="ex"><span>시험일</span><em>${md(r[4])}</em></div>
            <div><span>합격 발표</span><em>${md(r[5])}</em></div>
          </div></div>`;
      }).join('');
    },
  };
  window.EXAM_PAGES = [PAGE];
  window.EXAM_SCHEDULE = SCHEDULE;   // 홈 D-day용
})();

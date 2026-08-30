const staff = [
  {
    code:'A',name:'엘리아네 벨로트',role:'수석 치유사 · 마법의료 책임자',group:'care',species:'엘프',
    image:'https://itimg.kr/3600/ish1/CG/A/02.webp',
    summary:'치유술과 마력성 손상에 특화된 현지 의료 책임자. 외과 처치와 치유술의 적용 순서를 조율합니다.',
    specialty:'치유술 · 마력회로 손상 · 저주성 외상',
    speech:'정제된 고전풍 존댓말',
    quote:'“치유술을 중지하세요. 상처를 닫는 것과 치료하는 것은 같은 말이 아닙니다.”'
  },
  {
    code:'B',name:'브리아',role:'응급수송 와이번 · 인간형',group:'transport',species:'와이번',
    image:'https://itimg.kr/3600/ish1/CG/B/02.webp',
    summary:'하늘응급대의 수송 파트너. 인간형으로 변신할 수 있으며 환자의 냄새, 체온, 심장소리 변화에 매우 민감합니다.',
    specialty:'공중수송 · 현장 감각평가 · 산악 접근',
    speech:'짧고 감각적인 반말',
    quote:'“숨 아직 붙어 있어. 늦지 않았어.”'
  },
  {
    code:'C',name:'세이라 드레이크',role:'응급수송 기사 · 현장구조',group:'transport',species:'인간',
    image:'https://itimg.kr/3600/ish1/CG/C/01.webp',
    summary:'브리아와 함께 산악·광산·던전·전장의 중증환자를 이송합니다. 현장에서는 빠르고 짧은 보고를 우선합니다.',
    specialty:'현장구조 · 응급이송 · 환자 고정',
    speech:'평시 반말 / 현장 무전형 존댓말',
    quote:'“외상센터, 세이라. 중증 두 명. 한 명 의식 없음. 4분 후 착륙.”'
  },
  {
    code:'D',name:'멜티아',role:'약제사 · 독성·체액 분석',group:'support',species:'슬라임',
    image:'https://itimg.kr/3600/ish1/CG/D/01.webp',
    summary:'슬라임 특유의 체액 분리 능력을 이용해 약품 보관과 독성 분석을 담당합니다. 약과 독 이야기에서는 유난히 예리합니다.',
    specialty:'약제 · 해독 · 수혈대용액 · 체액분석',
    speech:'말랑한 존댓말 / 전문영역에서는 단정한 설명체',
    quote:'“독성 자체는 약해요. 문제는 마력과 결합하면 혈액 응고를 방해한다는 거예요.”'
  },
  {
    code:'E',name:'마르세라',role:'수술보조 · 외과 실무',group:'care',species:'마족',
    image:'https://itimg.kr/3600/ish1/CG/E/01.webp',
    summary:'네 팔을 활용해 견인, 흡인, 기구 전달, 압박을 동시에 수행하는 수술실 실무자. 말보다 손이 먼저 움직입니다.',
    specialty:'수술보조 · 멸균 · 응급외과 실무',
    speech:'최소한의 단답형 존댓말',
    quote:'“출혈점 확인. 흡인. …지금입니다.”'
  },
  {
    code:'F',name:'피아 루펠',role:'응급간호사 · 병동 기동요원',group:'support',species:'하피',
    image:'https://itimg.kr/3600/ish1/CG/F/01.webp',
    summary:'밝고 빠른 응급간호사. 병동에서는 수다스럽지만 위급상황에서는 감탄사까지 사라질 만큼 정확해집니다.',
    specialty:'응급간호 · 병동관리 · 비행종 처치',
    speech:'빠르고 친근한 존댓말 / 응급상황에서는 짧은 지시형',
    quote:'“맥박 약해요. 산소 준비. 멜티아, 수혈액. 지금.”'
  }
];

const facilities = [
  ['응급실','PRI 분류, 초기 평가, 소생'],['제1수술실','응급수술 및 외과 처치'],['중환자실','중증환자 집중관리'],['일반병동','회복기 입원관리'],
  ['종족특수병동','종족별 환경을 반영한 입원공간'],['대형종 치료장','오우거·켄타우로스·드래곤 등'],['치유술실','마법의료 및 회복술'],['약제실','포션·약초·해독제 조제'],
  ['검사실','혈액·마력·독성·체액 분석'],['저주격리실','저주·마력오염·감염성 이상 격리'],['수혈·마력은행','종족별 혈액·마력원 보관'],['멸균·기구실','수술기구 세척·멸균·보관'],
  ['처치실','봉합·골절고정·간단 처치'],['원장실','집무·상담·행정'],['직원 휴게실','교대·식사·휴식'],['로비·대기실','환자·보호자 대기'],
  ['외상센터 복도','응급 동선 및 들것 이동'],['와이번 착륙장','하늘응급대 출동·환자 인계'],['병원 앞마당','대형종 임시처치·마차 접근'],['야전 응급천막','광산·던전·전장 현장진료']
];

const speciesInfo = {
  humanoid:{icon:'🧍',title:'인간형 종족',text:'인간, 엘프, 드워프, 마족 등. 기본 외상평가를 공유하되 장기 위치, 약물대사, 마력회로 구조를 별도로 확인합니다.'},
  avian:{icon:'🪽',title:'비행종',text:'하피·유익인 등. 일반 골절뿐 아니라 날개골, 비행근육, 기낭 손상을 함께 평가하며 착륙·추락 기전을 중요하게 봅니다.'},
  large:{icon:'🐉',title:'대형종',text:'켄타우로스, 오우거, 드래곤 등. 체중과 체격 때문에 일반 침상·수술대 사용이 어려워 대형종 치료장 또는 야외 처치를 시행합니다.'},
  mana:{icon:'✦',title:'마력계 종족',text:'마력핵, 마력회로, 저주계통 손상이 생명징후와 직접 연결될 수 있습니다. 마법의료팀과 동시에 평가합니다.'},
  fluid:{icon:'💧',title:'변형생물',text:'슬라임 등 고정된 해부구조가 없는 생명체. 핵, 체액 분리, 독성 변화, 재생·분열 여부를 기준으로 손상 정도를 판단합니다.'}
};

const qs=(s,p=document)=>p.querySelector(s);
const qsa=(s,p=document)=>[...p.querySelectorAll(s)];

function renderStaff(filter='all'){
  const grid=qs('#staffGrid');
  const list=staff.filter(s=>filter==='all'||s.group===filter);
  grid.innerHTML=list.map(s=>`
    <article class="staff-card">
      <div class="staff-image"><img src="${s.image}" alt="${s.name}" loading="lazy"></div>
      <div class="staff-body">
        <span class="staff-role">${s.role}</span>
        <h3>${s.name}</h3>
        <p>${s.summary}</p>
        <button class="staff-more" type="button" data-staff="${s.code}"><span>의료진 상세보기</span><span>→</span></button>
      </div>
    </article>`).join('');
  qsa('[data-staff]',grid).forEach(btn=>btn.addEventListener('click',()=>openStaff(btn.dataset.staff)));
}

function openStaff(code){
  const s=staff.find(x=>x.code===code);
  const c=qs('#staffModalContent');
  c.innerHTML=`<div class="staff-modal-layout">
    <img src="${s.image}" alt="${s.name}">
    <div class="staff-modal-copy">
      <span class="role">${s.role}</span>
      <h2 id="staffModalTitle">${s.name}</h2>
      <p>${s.summary}</p>
      <blockquote class="quote">${s.quote}</blockquote>
      <dl class="staff-modal-meta">
        <div><dt>종족</dt><dd>${s.species}</dd></div>
        <div><dt>전문분야</dt><dd>${s.specialty}</dd></div>
        <div><dt>말투</dt><dd>${s.speech}</dd></div>
      </dl>
    </div>
  </div>`;
  openModal('staffModal');
}

function openModal(id){
  const m=qs('#'+id); if(!m) return;
  m.classList.add('is-open');m.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  const close=qs('.modal-close',m); if(close) close.focus();
}
function closeModal(m){m.classList.remove('is-open');m.setAttribute('aria-hidden','true');document.body.style.overflow=''}

function showToast(msg){
  const t=qs('#toast'); t.textContent=msg;t.classList.add('is-show');
  clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove('is-show'),2600);
}

function renderFacilities(){
  qs('#facilityDirectory').innerHTML=facilities.map((f,i)=>`<div><strong>${String(i+1).padStart(2,'0')} · ${f[0]}</strong><span>${f[1]}</span></div>`).join('');
}

function renderSpecies(key='humanoid'){
  const s=speciesInfo[key];
  qs('#speciesPanel').innerHTML=`<div class="species-icon" aria-hidden="true">${s.icon}</div><div><strong>${s.title}</strong><p>${s.text}</p></div>`;
}

renderStaff();renderFacilities();renderSpecies();

qsa('.chip').forEach(b=>b.addEventListener('click',()=>{
  qsa('.chip').forEach(x=>x.classList.remove('is-active'));b.classList.add('is-active');renderStaff(b.dataset.filter);
}));
qsa('[data-open]').forEach(b=>b.addEventListener('click',()=>openModal(b.dataset.open)));
qsa('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.closest('.modal'))));
qsa('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m)}));
qsa('[data-pri]').forEach(b=>b.addEventListener('click',()=>{
  const [title,desc]=b.dataset.pri.split('|');showToast(`${title} · ${desc}`);
}));
qsa('[data-guide]').forEach(b=>b.addEventListener('click',()=>showToast(b.dataset.guide)));
qsa('.species-tab').forEach(b=>b.addEventListener('click',()=>{
  qsa('.species-tab').forEach(x=>{x.classList.remove('is-active');x.setAttribute('aria-selected','false')});
  b.classList.add('is-active');b.setAttribute('aria-selected','true');renderSpecies(b.dataset.species);
}));

const navToggle=qs('.nav-toggle'), nav=qs('#primaryNav');
navToggle.addEventListener('click',()=>{const on=nav.classList.toggle('is-open');navToggle.setAttribute('aria-expanded',String(on))});
qsa('#primaryNav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');navToggle.setAttribute('aria-expanded','false')}));

document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=qs('.modal.is-open');if(m)closeModal(m)}});

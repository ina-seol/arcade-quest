#!/usr/bin/env node
/* ARCADE QUEST — content build
   content/*.js (단일 원본) + resources/*.ts + 검증 결과 → content/generated.js 와 resources 문서(.md/.txt) 생성
   usage: node tools/build_content.js            (프로젝트 루트에서) */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
global.window = global; global.document = { querySelectorAll: () => [] };
['js/pixelart.js', 'js/blocks.js', 'content/missions.js', 'content/games.js', 'content/glossary.js', 'content/quiz.js', 'content/classroom.js']
  .forEach(f => { eval(fs.readFileSync(path.join(ROOT, f), 'utf8')); });
const W = global;
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const wr = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const RES = 'resources';

/* ---------------- all MakeCode sources */
function walk(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]); }
const tsFiles = walk(path.join(ROOT, RES)).filter(f => f.endsWith('.ts')).map(f => path.relative(path.join(ROOT, RES), f).split(path.sep).join('/')).sort();
const CODE = {}; tsFiles.forEach(f => CODE[f] = rd(RES + '/' + f));

/* highlight lines that are new compared with the previous step */
function newLines(cur, prev) {
  const set = new Map(); (prev || '').split('\n').forEach(l => set.set(l, (set.get(l) || 0) + 1));
  const out = []; cur.split('\n').forEach((l, i) => { if (set.get(l)) set.set(l, set.get(l) - 1); else if (l.trim() && !/^\s*[\.\d\s]+$/.test(l) && l.trim() !== '`, SpriteKind.Food)') out.push(i + 1); });
  return out;
}
const HL = {};
for (let i = 1; i <= 12; i++) { const p = `basic-missions/M${String(i).padStart(2, '0')}.ts`; HL[p] = newLines(CODE[p], i === 1 || i === 11 ? '' : CODE[`basic-missions/M${String(i - 1).padStart(2, '0')}.ts`]); }
['dungeon', 'galaxy'].forEach(g => { const G = g === 'dungeon' ? W.AQ_DUNGEON : W.AQ_GALAXY; let prev = ''; G.steps.forEach(s => { HL[s.file] = newLines(CODE[s.file], prev); prev = CODE[s.file]; }); });
HL['dungeon-escape/DungeonEscape_ADVANCED.ts'] = [];

/* ---------------- verification results */
const T = p => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { return null; } };
const comp = T('/home/claude/tools/verify.json') || T(path.join(ROOT, 'tools/verify.json')) || {};
const rt = T('/home/claude/tools/runtime_results.json') || T(path.join(ROOT, 'tools/runtime_results.json')) || [];
const maps = T('/home/claude/tools/maps.json') || T(path.join(ROOT, 'tools/maps.json')) || {};
const VERIFY = { version: 'pxt-arcade 4.2.1 (pxt-core 13.2.1) · 라이브 편집기 v4.1.32 확인', compile: comp, runtime: rt };

/* ---------------- text renderers */
function treeText(tree, ind = '') {
  const clean = t => t.replace(/[{}]/g, '').replace(/[«»⟪⟫]/g, '').replace(/\w+\|/g, '').replace(/\[img:(\w+)\]/g, '[그림:$1]').replace(/\[gal:([\w.]+)\]/g, '[갤러리:$1]').replace(/<([^>]+)>/g, '[$1▾]').replace(/⊕|⊖/g, '').replace(/\s+/g, ' ').trim();
  return tree.map(n => {
    let cat = n[0].replace(/^[!~^]+/, ''), c = W.AQ_CAT[cat] ? W.AQ_CAT[cat][1] : cat;
    let s = `${ind}${n[0].includes('^') ? '■' : '▪'} ${clean(n[1])}   〔${c}〕${n[0].includes('!') ? '  ← NEW' : ''}\n`;
    if (Array.isArray(n[2])) { s += treeText(n[2], ind + '    '); if (n[3]) s += `${ind}  ${n[3]}\n` + treeText(n[4] || [], ind + '    '); }
    return s;
  }).join('');
}
function guideText(g) { return g.map((x, i) => typeof x === 'string' ? `${i + 1}. ${x}` : `${i + 1}. ${x.cat ? '[' + W.AQ_CAT[x.cat][1] + '] 열기 → ' : ''}${x.block ? x.block + ' 블록' : ''}${x.where ? ' → ' + x.where.replace(/<[^>]+>/g, '') : ''}${x.edit ? '  (' + x.edit + ')' : ''}`).join('\n'); }
const fence = c => '```typescript\n' + c.trim() + '\n```';
const strip = s => String(s).replace(/<[^>]+>/g, '');

/* ---------------- classroom texts */
const SG = W.AQ_SAVE_GUIDE;
const classroomTxt = W.AQ_CLASSROOM.map(c => [
  `[ARCADE QUEST] ${c.title}`, '', c.intro, '',
  '■ 제출할 것', ...c.submit.map((s, i) => `  ${i + 1}. ${s}`), '',
  '■ 비공개 댓글 또는 첨부 문서에 아래 양식을 복사해 작성하세요', ...c.form.map(f => `  - ${f}`), '',
  '■ 저장하고 제출하는 방법', ...W.AQ_SAVE_STEPS(c).map((s, i) => `  ${i + 1}. ${s}`), `  ※ 파일 이름: ${c.file}`, '',
  '■ 제출 전 체크리스트', ...c.check.map(s => `  □ ${s}`), '',
  `※ ${SG.warn}`, '※ 공유 링크로 제출하는 경우 게임 제목·말풍선·그림에 실명, 학교, 연락처 등 개인정보를 넣지 마세요.'
].join('\n'));
classroomTxt.forEach((t, i) => wr(`${RES}/classroom/DAY0${i + 1}_assignment.txt`, t + '\n'));

function formTxt(F, kind) {
  return [`ARCADE QUEST — ${F.title} (${F.ko})`, '이름(번호): ________   날짜: ________', '',
    ...F.fields.map((f, i) => `${i + 1}. ${f[0]}${f[1] ? ' — ' + f[1] : ''}\n   ${f[2] === 'star' ? '☆☆☆☆☆ (1~5점)' : '답: '}\n`)].join('\n');
}
const gddTxt = formTxt(W.AQ_GDD), reportTxt = formTxt(W.AQ_REPORT);
wr(`${RES}/worksheets/GAME_DESIGN_DOCUMENT.txt`, gddTxt);
wr(`${RES}/worksheets/GAME_TEST_REPORT.txt`, reportTxt);
wr(`${RES}/worksheets/GOOGLE_FORMS_QUESTIONS.md`, ['# Google Forms 붙여넣기용 문항', '', '## GAME TEST REPORT (상호 평가)', '',
  ...W.AQ_REPORT.fields.map((f, i) => `${i + 1}. ${f[0]} — 유형: ${f[2] === 'star' ? '선형 배율 1~5 (1 아니다 ~ 5 매우 그렇다)' : '단답형/장문형'}${f[1] ? ' (설명: ' + f[1] + ')' : ''}`), '',
  '## GAME DESIGN DOCUMENT (설문으로 받을 경우)', '', ...W.AQ_GDD.fields.map((f, i) => `${i + 1}. ${f[0]} — 장문형${f[1] ? ' (설명: ' + f[1] + ')' : ''}`), '',
  '※ 이메일 수집은 "수집 안 함", 응답자 입력 이름은 출석번호만 받도록 설정하세요.'].join('\n') + '\n');
function formHTMLdoc(F) {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>${F.title}</title><style>body{font-family:'Malgun Gothic',sans-serif;padding:24px;max-width:900px;margin:auto}h1{font-size:22px}table{width:100%;border-collapse:collapse}td{border:1px solid #333;padding:12px;vertical-align:top}td:first-child{width:30%;font-weight:bold;background:#f5f3ee}.s{height:240px}@media print{button{display:none}}</style></head><body><button onclick="print()">🖨 인쇄</button><h1>ARCADE QUEST — ${F.title} (${F.ko})</h1><p>이름(번호): __________ &nbsp; 날짜: __________</p><table>${F.fields.map(f => `<tr><td>${f[0]}${f[1] ? `<br><small>${f[1]}</small>` : ''}</td><td class="${/스케치/.test(f[0]) ? 's' : ''}">${f[2] === 'star' ? '☆ ☆ ☆ ☆ ☆' : '&nbsp;'}</td></tr>`).join('')}</table></body></html>`;
}
wr(`${RES}/worksheets/GAME_DESIGN_DOCUMENT_print.html`, formHTMLdoc(W.AQ_GDD));
wr(`${RES}/worksheets/GAME_TEST_REPORT_print.html`, formHTMLdoc(W.AQ_REPORT));

/* ---------------- lesson plans */
const DAYTXT = ['', 'DAY 1 DEVELOPER TRAINING', 'DAY 1 DEVELOPER TRAINING', 'DAY 2 DUNGEON ESCAPE', 'DAY 2 DUNGEON ESCAPE', 'DAY 3 GALAXY DEFENDER', 'DAY 3 GALAXY DEFENDER', 'DAY 4 MY GAME STUDIO', 'DAY 4 MY GAME STUDIO', 'DAY 5 ARCADE FESTIVAL', 'DAY 5 ARCADE FESTIVAL'];
let allPlans = '# ARCADE QUEST 교수학습 지도안 (10차시)\n\n대상: 초등학교 5학년 30명 · 1차시 40분 (하루 40분 + 휴식 10분 + 40분) · 도구: MakeCode Arcade, Chromebook, Google Classroom\n\n';
W.AQ_PLANS.forEach(p => {
  const t = `## LEVEL ${String(p.level).padStart(2, '0')} — ${p.title} (${p.en})\n\n- 일차: ${DAYTXT[p.level]} · ${p.level % 2 ? '1교시' : '2교시'} (40분)\n- 핵심 개념: ${p.concepts.join(', ')}\n\n### 학습 목표\n${p.goals.map(g => '- ' + g).join('\n')}\n\n### 교수학습 과정\n\n| 시간 | 단계 | 교사·학생 활동 | 형태 |\n|---:|---|---|---|\n${p.flow.map(f => `| ${f[0]}분 | ${f[1]} | ${f[2]} | ${f[3]} |`).join('\n')}\n| **${p.flow.reduce((a, f) => a + f[0], 0)}분** | | | |\n\n### 준비물\n${p.materials.map(m => '- ' + m).join('\n')}\n\n### 평가\n${p.assess.map(m => '- ' + m).join('\n')}\n\n### 수준별 지도\n${p.diff.map(m => '- ' + m).join('\n')}\n\n### 교재 바로가기\n- index.html#s=l${p.level} (LEVEL INTRO) · index.html#s=l${p.level}g (학습 목표)\n`;
  wr(`${RES}/lesson-plans/LEVEL${String(p.level).padStart(2, '0')}_lesson_plan.md`, `# ARCADE QUEST 교수학습 지도안\n\n${t}`);
  allPlans += t + '\n---\n\n';
});
wr(`${RES}/lesson-plans/ALL_LESSON_PLANS.md`, allPlans);

/* ---------------- basic missions doc */
let md = '# 기초 코딩 미션 12종 (문제 · 블록 · 정답 · 해설)\n\n모든 정답 코드는 pxt-arcade 4.2.1 컴파일러로 컴파일·블록 변환을 검증했고, 실행 화면은 공식 Arcade 시뮬레이터 런타임으로 캡처했습니다.\n\n| 번호 | 미션 | 핵심 학습 요소 | 구분 | 차시 |\n|---|---|---|---|---|\n';
W.AQ_MISSIONS.forEach(m => md += `| ${String(m.no).padStart(2, '0')} | ${m.title} | ${m.key} | ${m.tier === 'core' ? '필수(DAY 1)' : '심화(DAY 3 / 빠른 학습자)'} | LEVEL ${String(m.level).padStart(2, '0')} |\n`);
W.AQ_MISSIONS.forEach(m => {
  md += `\n---\n\n## MISSION ${String(m.no).padStart(2, '0')}. ${m.title} — ${m.en}\n\n- **학습 목표**: ${m.goal}\n- **학생용 문제**: ${m.problem}\n- **필요한 블록 위치**: ${m.path}\n- **실행 화면**: ../../assets/images/sim/${m.result}.png\n\n### 블록 배치 순서\n${guideText(m.guide).replace(/<[^>]+>/g, '')}\n\n### 블록 구조\n\`\`\`text\n${treeText(m.tree)}\`\`\`\n\n### 교사용 정답 소스 (\`${m.code}\`)\n${fence(CODE[m.code])}\n\n### 실행 결과\n${m.resultText}\n\n### 흔히 발생하는 오류\n${m.errors.map(e => `- **${e.bug}** → ${e.fix}`).join('\n')}\n\n### 심화 미션 (BONUS QUEST)\n${m.bonus.q}\n\n\`\`\`text\n${treeText(m.bonus.a)}\`\`\`\n`;
});
md += `\n---\n\n## MONSTER SNACK HUNT 완성본 (\`basic-missions/MonsterSnackHunt_final.ts\`)\n\n\`\`\`text\n${treeText(W.AQ_SNACK_TREE)}\`\`\`\n\n${fence(CODE['basic-missions/MonsterSnackHunt_final.ts'])}\n`;
wr(`${RES}/basic-missions/README.md`, md);

/* ---------------- game docs */
function gameDoc(G, dir, extra) {
  const PF = dir === 'dungeon-escape' ? 'DungeonEscape' : 'GalaxyDefender';
  let s = `# ${G.title} — ${G.ko}\n\n${G.story}\n\n## 게임 규칙\n${G.rules.map(r => '- ' + r).join('\n')}\n\n## 오브젝트 및 변수 목록\n\n| 이름 | 종류 | 역할 | 비고 |\n|---|---|---|---|\n${G.objects.map(o => `| ${o.join(' | ')} |`).join('\n')}\n\n${extra || ''}## 제공 파일\n\n| 파일 | 내용 |\n|---|---|\n| ${PF}_START.ts | 시작 프로젝트 |\n| ${PF}_MID.ts | 중간 단계 프로젝트 |\n| ${PF}_FINAL.ts | 최종 완성 프로젝트 |\n| ${PF}_ADVANCED.ts | 심화 과제 정답 모음 |\n| steps/ | 단계별 누적 소스 (각 단계 블록과 동일) |\n\n## 단계별 블록 조립 (학생용 설명서)\n`;
  G.steps.forEach(st => { s += `\n### STEP ${st.n}. ${st.t}\n\n${guideText(st.guide)}\n\n\`\`\`text\n${treeText(st.tree)}\`\`\`\n\n<details><summary>이 단계까지의 전체 코드 (${st.file})</summary>\n\n${fence(CODE[st.file])}\n\n</details>\n`; });
  s += `\n## 블록코딩 전체 구조 (FINAL)\n\n\`\`\`text\n${treeText(W.AQ_FULLTREES[dir === 'dungeon-escape' ? 'dungeon' : 'galaxy'])}\`\`\`\n\n## 완성 게임 전체 소스 (교사 확인용)\n\n${fence(CODE[`${dir}/${PF}_FINAL.ts`])}\n\n## 학생용 심화 과제\n\n| 번호 | 과제 | 설명 | 난이도 |\n|---|---|---|---|\n${G.advanced.map(a => `| ${a.id} | ${a.t} | ${a.d} | ${a.lv} |`).join('\n')}\n\n정답: \`${PF}_ADVANCED.ts\`\n\n${fence(CODE[`${dir}/${PF}_ADVANCED.ts`])}\n\n## 교사용 오류 해결 가이드\n\n| 증상 | 원인과 해결 |\n|---|---|\n${G.debug.map(d => `| ${d[0]} | ${d[1]} |`).join('\n')}\n\n## MakeCode 프로젝트 만들기 (정확한 절차)\n\n1. https://arcade.makecode.com → **새 프로젝트** → 이름 입력 → 생성\n2. 위쪽 **JavaScript** 탭 클릭 → 기존 내용을 모두 지우고 위 소스를 붙여 넣기\n3. 시뮬레이터에서 실행 확인 → **블록** 탭으로 돌아가면 블록으로 변환됨\n4. 아래 이름 칸 옆 💾 → 게임이 담긴 **PNG 프로젝트 파일** 다운로드 → 이 PNG가 학생에게 배부할 시작/중간/완성 프로젝트 파일\n\n> 소스의 타일맵은 \`tiles.createTilemap(...)\` 데이터로 들어 있어 블록 화면에서 **회색 블록 1개**로 보입니다(정상 동작, 실행에는 문제 없음). 블록으로 지도를 고치게 하려면 해당 블록 자리에 장면 → **타일 맵 설정** 블록을 넣고 타일맵 편집기에서 설계도를 보며 그리세요.\n`;
  return s;
}
const bp = (maps.dungeon || []).map(r => '    ' + r).join('\n');
wr(`${RES}/dungeon-escape/README.md`, gameDoc(W.AQ_DUNGEON, 'dungeon-escape',
  `## 타일맵 설계도 (20×15)\n\n\`\`\`text\n${bp}\n\`\`\`\n\n| 기호 | 갤러리 타일 | 의미 |\n|---|---|---|\n${W.AQ_DUNGEON.tiles.map(t => `| \`${t[0]}\` | ${t[1]} | ${t[2]} |`).join('\n')}\n\n**경로 검증(BFS)**: 출발점(S)에서 바닥 138칸 전부 도달 가능 — 열쇠 3곳 (18,1) (5,7) (1,11), 몬스터 (9,7), 탈출 (18,13). 스테이지 2 지도(12×11)도 55칸 전부 도달 가능.\n\n`));
wr(`${RES}/galaxy-defender/README.md`, gameDoc(W.AQ_GALAXY, 'galaxy-defender',
  `## 게임 밸런스 숫자 (STEP 12)\n\n| 블록 | 의미 | 효과 |\n|---|---|---|\n${W.AQ_GALAXY.balance.map(b => `| \`${b[0]}\` | ${b[1]} | ${b[2]} |`).join('\n')}\n\n**정리·중복 처리 검증**: 적은 \`AutoDestroy\`로 화면 밖에서 자동 삭제(5초 후 생존 적 0~4개로 일정), 발사체는 화면 밖 자동 삭제, 충돌 시 적을 먼저 삭제해 체력이 1만 감소(시뮬레이터 테스트로 확인).\n\n`));

let tdoc = '# 자율 게임 제작 참고 템플릿 6종\n\n모든 템플릿은 실제 MakeCode Arcade에서 실행되는 기본 게임 엔진이며, 교재의 [▶ 플레이]로 공식 런타임에서 바로 체험할 수 있습니다. 학생은 **규칙 1가지 이상 변경 또는 새 기능 1가지 이상 추가**해야 합니다.\n\n';
W.AQ_TEMPLATES.forEach(t => {
  tdoc += `\n---\n\n## ${t.id} ${t.name} — ${t.ko}\n\n- 난이도: ${'★'.repeat(t.diff)}${'☆'.repeat(3 - t.diff)} · 예상 개발 시간: ${t.time} · 추천 학습자: ${t.who}\n- 완성 예상 화면: ../../assets/images/sim/${t.result}.png\n- 핵심 기능: ${t.feats.join(', ')}\n\n### 학생이 수정할 수 있는 변수\n| 변수 | 기본값 | 의미 |\n|---|---|---|\n${t.vars.map(v => `| ${v[0]} | ${v[1]} | ${v[2]} |`).join('\n')}\n\n### 자유롭게 추가할 수 있는 기능\n${t.ideas.map(i => '- ' + i).join('\n')}\n\n### 핵심 코딩 블록\n\`\`\`text\n${treeText(t.core)}\`\`\`\n\n### 공식 참고 자료\n${t.docs.map(d => '- ' + d).join('\n')}\n\n### 기본 게임 엔진 소스 (\`${t.file}\`)\n${fence(CODE[t.file])}\n`;
});
wr(`${RES}/game-templates/README.md`, tdoc);

/* ---------------- codebook doc */
let cdoc = '# PIXEL CODE BOOK — 코딩 개념 및 함수 사전 30\n\n학생은 교재의 블록 그림을 보고 블록으로 조립합니다. 아래 소스는 교사 확인용이며 모두 컴파일 검증했습니다.\n';
W.AQ_GLOSSARY.forEach(g => { cdoc += `\n---\n\n## ${String(g.no).padStart(2, '0')}. ${g.term} (${g.en}) · ${g.cat} · ${g.lesson}\n\n**뜻** ${g.desc}\n\n**게임에서는** ${g.use}\n\n**블록**\n\`\`\`text\n${treeText(g.tree)}\`\`\`\n\n**코드**\n${fence(g.code)}\n\n**실행 결과** ${g.result}\n\n**공식 문서** ${g.doc}\n`; });
wr(`${RES}/codebook/README.md`, cdoc);

/* ---------------- quiz + teacher answer key */
const TYPE = { mc: '객관식', predict: '코드 결과 예측', fill: '빈칸 블록 채우기', order: '블록 실행 순서 배열', bug: '잘못된 블록 찾기', rule: '게임 규칙 변경', essay: '서술형' };
let q = '# CODE CHALLENGE 20 — 문제지 (학생용)\n\n';
let key = '# CODE CHALLENGE 20 — 정답 및 해설 (교사용)\n\n> 서술형은 표현이 달라도 채점 포인트가 들어 있으면 정답으로 인정합니다.\n\n';
W.AQ_QUIZ.forEach(x => {
  const head = `## ${x.no}. [${TYPE[x.type]}] ${x.q}\n\n`;
  let body = '';
  if (x.tree) body += '```text\n' + treeText(x.tree) + '```\n\n';
  if (x.code) body += fence(x.code) + '\n\n';
  if (x.opts) body += x.opts.map((o, i) => `${'ABCD'[i]}. ${o}`).join('\n') + '\n\n';
  if (x.items) body += x.items.map(o => `- (  ) ${o}`).join('\n') + '\n\n';
  if (x.type === 'essay') body += '답: ______________________________\n\n';
  q += head + body;
  key += head + body + (x.opts ? `**정답: ${'ABCD'[x.ans]}** — ${x.why}\n\n오답 해설:\n${x.opts.map((o, i) => i === x.ans ? '' : `- ${'ABCD'[i]}: ${x.wrong[i]}`).filter(Boolean).join('\n')}\n\n` : x.items ? `**정답 순서**\n${x.items.map((o, i) => `${i + 1}. ${o}`).join('\n')}\n\n${x.why}\n\n` : `**예시 답안** ${x.sample}\n\n**채점 포인트**\n${x.keys.map(k => '- ' + k).join('\n')}\n\n`);
});
wr(`${RES}/worksheets/CODE_CHALLENGE_student.md`, q);
wr(`${RES}/teacher/CODE_CHALLENGE_answer_key.md`, key);

let ans = '# 교사용 전체 정답 모음\n\n학생 배부 자료와 분리해 보관하세요. (교재 안 정답 버튼은 수업 진행 편의 기능이며 보안 기능이 아닙니다.)\n\n## 기초 미션 12종\n';
W.AQ_MISSIONS.forEach(m => ans += `\n### M${String(m.no).padStart(2, '0')} ${m.title}\n${fence(CODE[m.code])}\n`);
ans += '\n## DUNGEON ESCAPE (FINAL)\n' + fence(CODE['dungeon-escape/DungeonEscape_FINAL.ts']) + '\n\n## GALAXY DEFENDER (FINAL)\n' + fence(CODE['galaxy-defender/GalaxyDefender_FINAL.ts']) + '\n';
wr(`${RES}/teacher/ALL_ANSWERS.md`, ans);

const TC = W.AQ_TEACHER_CHECK;
wr(`${RES}/teacher/TEACHER_CHECKLIST.md`, `# 교사용 수업 준비 체크리스트\n\n## 캠프 전\n${TC.before.map(t => '- [ ] ' + t).join('\n')}\n\n## 매일\n${TC.daily.map(t => '- [ ] ' + t).join('\n')}\n\n## 현장 문제 해결\n\n| 상황 | 해결 |\n|---|---|\n${TC.troubleshoot.map(t => `| ${t[0]} | ${t[1]} |`).join('\n')}\n\n## 일차별 과제 게시\n${W.AQ_CLASSROOM.map(c => `- [ ] DAY ${c.day}: ${c.title} (resources/classroom/DAY0${c.day}_assignment.txt)`).join('\n')}\n`);

let dbg = '# 교사용 오류 해결 가이드 (전체)\n\n## 기초 미션\n';
W.AQ_MISSIONS.forEach(m => m.errors.forEach(e => dbg += `- **M${String(m.no).padStart(2, '0')}** ${e.bug} → ${e.fix}\n`));
dbg += '\n## DUNGEON ESCAPE\n' + W.AQ_DUNGEON.debug.map(d => `- ${d[0]} → ${d[1]}`).join('\n') + '\n\n## GALAXY DEFENDER\n' + W.AQ_GALAXY.debug.map(d => `- ${d[0]} → ${d[1]}`).join('\n') + '\n\n## 템플릿에서 발견·수정한 실제 버그 사례 (수업 예시로 활용)\n- **PLATFORM ADVENTURE**: 플레이어가 용암 타일 2칸에 동시에 닿으면 타일 겹침 이벤트가 칸마다 실행되어 생명이 2 줄어드는 버그를 시뮬레이터 테스트로 발견 → "내 몸 가운데 타일이 용암일 때만" 처리하도록 수정 후 생명 -1 확인.\n';
wr(`${RES}/teacher/DEBUG_GUIDE.md`, dbg);

/* ---------------- resources list (자료실) */
const groups = [
  ['클래스룸 과제 안내문', [1, 2, 3, 4, 5].map(d => [`classroom/DAY0${d}_assignment.txt`, `DAY ${d} 과제 안내문`])],
  ['활동지', [['worksheets/GAME_DESIGN_DOCUMENT.txt', '게임 기획서 (텍스트)'], ['worksheets/GAME_DESIGN_DOCUMENT_print.html', '게임 기획서 (인쇄용)'], ['worksheets/GAME_TEST_REPORT.txt', '게임 테스트 보고서 (텍스트)'], ['worksheets/GAME_TEST_REPORT_print.html', '게임 테스트 보고서 (인쇄용)'], ['worksheets/GOOGLE_FORMS_QUESTIONS.md', 'Google Forms 문항'], ['worksheets/CODE_CHALLENGE_student.md', 'CODE CHALLENGE 문제지']]],
  ['기초 미션', [['basic-missions/README.md', '미션 12종 설명서'], ...Array.from({ length: 12 }, (_, i) => [`basic-missions/M${String(i + 1).padStart(2, '0')}.ts`, `M${String(i + 1).padStart(2, '0')} 정답 소스`]), ['basic-missions/MonsterSnackHunt_final.ts', 'MONSTER SNACK HUNT 완성']]],
  ['DUNGEON ESCAPE', [['dungeon-escape/README.md', '설명서·설계도·디버깅'], ['dungeon-escape/DungeonEscape_START.ts', '시작 프로젝트'], ['dungeon-escape/DungeonEscape_MID.ts', '중간 프로젝트'], ['dungeon-escape/DungeonEscape_FINAL.ts', '완성 프로젝트'], ['dungeon-escape/DungeonEscape_ADVANCED.ts', '심화 정답']]],
  ['GALAXY DEFENDER', [['galaxy-defender/README.md', '설명서·밸런스·디버깅'], ['galaxy-defender/GalaxyDefender_START.ts', '시작 프로젝트'], ['galaxy-defender/GalaxyDefender_MID.ts', '중간 프로젝트'], ['galaxy-defender/GalaxyDefender_FINAL.ts', '완성 프로젝트'], ['galaxy-defender/GalaxyDefender_ADVANCED.ts', '심화 정답']]],
  ['게임 템플릿', [['game-templates/README.md', '템플릿 6종 설명서'], ...W.AQ_TEMPLATES.map(t => [t.file, `${t.id} ${t.name}`])]],
  ['PIXEL CODE BOOK', [['codebook/README.md', '개념 사전 30 (문서)']]],
  ['BOARD EDITION (레트로 아케이드 보드)', [['board/BOARD_TEACHER_GUIDE.md', '보드 수업 교사 가이드·준비물·문제 해결'], ['board/BOARD_CHECK_SHEET.txt', '보드 점검표 (번호별)'], ...[1, 2, 3, 4, 5].map(d => [`board/classroom/DAY0${d}_assignment.txt`, `보드반 DAY ${d} 과제 안내문`])]],
  ['교사용', [['lesson-plans/ALL_LESSON_PLANS.md', '교수학습 지도안 10차시'], ['teacher/TEACHER_CHECKLIST.md', '수업 준비 체크리스트'], ['teacher/DEBUG_GUIDE.md', '오류 해결 가이드'], ['teacher/CODE_CHALLENGE_answer_key.md', '퀴즈 정답·해설'], ['teacher/ALL_ANSWERS.md', '전체 정답 코드']]]
];
const RESHTML = '<div class="grid2">' + groups.map(g => `<div class="card pframe dark"><h4>${g[0]}</h4><ul style="font-size:17px">${g[1].map(x => `<li><a href="resources/${x[0]}" download>${x[1]}</a> <span class="note">${x[0].split('/').pop()}</span></li>`).join('')}</ul></div>`).join('') +
  '</div><p class="note" style="margin-top:10px">.ts 파일은 교사 확인용 소스입니다 (학생은 블록으로만 수업, DAY 4 템플릿만 붙여 넣기). 학생 배부용 PNG 프로젝트 파일은 붙여 넣은 뒤 💾 저장으로 만들 수 있어요 (README 참고). 교사용 자료는 학생에게 링크하지 마세요.</p>';

/* ---------------- write generated.js */
const out = `/* AUTO-GENERATED by tools/build_content.js — 직접 수정하지 마세요 */
window.AQ_CODE = ${JSON.stringify(CODE)};
window.AQ_CODE_HL = ${JSON.stringify(HL)};
window.AQ_VERIFY = ${JSON.stringify({ version: VERIFY.version, compile: Object.fromEntries(Object.entries(comp).map(([k, v]) => [k, { c: v.compile, g: v.grayBlocks }])), runtime: rt.map(r => ({ t: r.test, r: r.result })) })};
window.AQ_MAPS = ${JSON.stringify(maps)};
window.AQ_TEXT = ${JSON.stringify({ classroom: classroomTxt, gdd: gddTxt, report: reportTxt })};
window.AQ_RESOURCES_HTML = ${JSON.stringify(RESHTML)};
`;
wr('content/generated.js', out);
console.log('ts files', tsFiles.length, '· generated.js', (out.length / 1024).toFixed(0) + 'KB');

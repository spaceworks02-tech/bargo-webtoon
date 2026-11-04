// 회차 목록 — 새 회차는 여기 한 줄만 추가하면 홈 목록과 뷰어에 자동 반영됩니다.
// pages: 원고 장수(홈 표시용). 원본은 assets/comic/<dir>/001.jpg ~ NNN.jpg
// ext: 'webp' 이면 뷰어는 tools/make_webp.py 가 잘라 만든 <dir>/001.webp ~ 조각(sizes.js 기준)을 씀
window.EPISODES = [
  {
    id: 'pilot', label: '파일럿', series: '불꽃 속의 여유', title: '첫 불의 맛',
    desc: '야근에 지친 유진, 얼떨결에 떠난 캠핑에서 처음 마주한 숯불 하나.',
    dir: '', pages: 5, ext: 'webp', thumb: 'assets/thumbs/pilot.jpg', date: '2026.07.10',
    credit: '원작 <strong>쿡캠 (주식회사 바르고)</strong> — 김선아<br>제작 <strong>창원문성대학교 웹툰그래픽과</strong> — 웹툰 제작팀 RISE<br>(2026 경남CKL 콘텐츠 창작캠프 - 복작복작팀 / 멘토 - 김영철)'
  },
  {
    id: '1', label: '1화', series: '인생은 고기서 고기까지', title: '불 피우는 법',
    desc: '번아웃으로 회사를 나온 이고기, 당근마켓 캠핑 풀세트를 사들고 무작정 떠나다.',
    dir: 'ep1', pages: 18, ext: 'webp', thumb: 'assets/thumbs/ep1.jpg', date: '2026.07.15',
    credit: '원작 <strong>쿡캠 (주식회사 바르고)</strong> — 김선아<br>제작 <strong>쿡캠 (주식회사 바르고)</strong> — 김영철'
  },
  {
    id: '2', label: '2화', series: '인생은 고기서 고기까지', title: '성공한 사람도 몰래 운다',
    desc: '투자 100억 스타트업 대표 강민준, 텐트도 못 치는 그가 이고기의 불 앞에서 처음으로 숫자 뒤의 얼굴을 꺼낸다.',
    dir: 'ep2', pages: 18, ext: 'webp', thumb: 'assets/thumbs/ep2.jpg', date: '2026.10.05',
    credit: '원작 <strong>쿡캠 (주식회사 바르고)</strong> — 김선아<br>제작 <strong>쿡캠 (주식회사 바르고)</strong> — 김영철'
  },
  {
    id: '3', label: '3화', series: '인생은 고기서 고기까지', title: '빛나지 않아도 괜찮을까',
    desc: '가사 한 줄을 못 쓰던 싱어송라이터 박해원, 고기 냄새를 따라온 밤 불 앞에서 처음으로 소리 내어 노래한다.',
    dir: 'ep3', pages: 18, ext: 'webp', thumb: 'assets/thumbs/ep3.jpg', date: '2026.10.05',
    credit: '원작 <strong>쿡캠 (주식회사 바르고)</strong> — 김선아<br>제작 <strong>쿡캠 (주식회사 바르고)</strong> — 김영철'
  },
];

// 그래옹농장 영농일지 — 네이버 블로그(blog.naver.com/graeong) 연재분. 회차 번호·제목·날짜는 블로그 기준.
// pages: assets/comic/farmNN/001.jpg ~ 005.jpg, 새 회차는 한 줄 추가 (year: 연차)
window.FARM_EPISODES = [
  { id: '1', title: "설 선물은 따뜻했고, 농막엔 샤워실이 생겼다", date: '2026.09.14', post: '224411295070', year: 1 },
  { id: '2', title: "새해 첫 숙제는, 흙 검사였다", date: '2026.10.08', post: '224435616127', year: 1 },
  { id: '3', title: "3월, 시작", date: '2026.05.25', post: '224296157754', year: 1 },
  { id: '4', title: "물이 먼저다", date: '2026.05.26', post: '224296639057', year: 1 },
  { id: '5', title: "끝낼 때까지", date: '2026.05.26', post: '224296752733', year: 1 },
  { id: '6', title: "땅에 밥을 주다", date: '2026.06.05', post: '224307321663', year: 1 },
  { id: '7', title: "뼈대를 세우다", date: '2026.06.06', post: '224307686565', year: 1 },
  { id: '8', title: "가장 진한 봄", date: '2026.06.06', post: '224307786685', year: 1 },
  { id: '9', title: "대박 나게 해주세요", date: '2026.06.06', post: '224307808472', year: 1 },
  { id: '10', title: "검은 이불을 덮다", date: '2026.06.06', post: '224307828909', year: 1 },
  { id: '11', title: "새벽까지 간다", date: '2026.06.07', post: '224308574711', year: 1 },
  { id: '12', title: "모종 오기 전에", date: '2026.06.07', post: '224308596183', year: 1 },
  { id: '13', title: "잡초야 오지 마라", date: '2026.06.07', post: '224308658211', year: 1 },
  { id: '14', title: "드디어 왔다", date: '2026.06.20', post: '224321598835', year: 1 },
  { id: '15', title: "마침내 심다", date: '2026.06.20', post: '224321636166', year: 1 },
  { id: '16', title: "봄이 끝났다", date: '2026.06.20', post: '224321671782', year: 1 },
  { id: '17', title: "손님이 온다", date: '2026.06.27', post: '224329121113', year: 1 },
  { id: '18', title: "드디어 열렸다", date: '2026.06.27', post: '224329157536', year: 1 },
  { id: '19', title: "고맙습니다", date: '2026.06.28', post: '224329420848', year: 1 },
  { id: '20', title: "첫 출하, 여름이 시작됐다", date: '2026.06.28', post: '224329438916', year: 1 },
  { id: '21', title: "이 비면 충분하다", date: '2026.06.28', post: '224329455805', year: 1 },
  { id: '22', title: "내 밭이 실험장이 됐다", date: '2026.06.28', post: '224329473018', year: 1 },
  { id: '23', title: "포크레인 기사가 되다", date: '2026.07.24', post: '224356287617', year: 1 },
  { id: '24', title: "가지는 자라고, 농막도 든든해졌다", date: '2026.07.29', post: '224361699087', year: 1 },
  { id: '25', title: "빗속에서도, 혼자가 아니다", date: '2026.07.29', post: '224361702471', year: 1 },
  { id: '26', title: "가지 수확이 절정에 이르다", date: '2026.07.29', post: '224361718865', year: 1 },
  { id: '27', title: "드넓은 밭, 세 시간의 소독", date: '2026.07.29', post: '224361745996', year: 1 },
  { id: '28', title: "놓친 가지도, 버리지 않았다", date: '2026.07.30', post: '224363286798', year: 1 },
  { id: '29', title: "이틀을 말리면 건가지가 된다", date: '2026.07.30', post: '224363289556', year: 1 },
  { id: '30', title: "가지꽃은 곱게 피고, 겨울 채비도 시작됐다", date: '2026.07.31', post: '224363371912', year: 1 },
  { id: '31', title: "가을걷이 곁에, 작은 식구가 늘었다", date: '2026.08.02', post: '224365811586', year: 1 },
  { id: '32', title: "겨울 채비는 분주하고, 강아지는 홀로 길을 걸었다", date: '2026.08.03', post: '224366619089', year: 1 },
  { id: '33', title: "첫눈은 포근했고, 차광막은 찢어졌다", date: '2026.09.14', post: '224411216113', year: 1 },
  { id: '34', title: "한 해의 끝, 가지는 겨울 식탁에 남았다", date: '2026.10.08', post: '224435617802', year: 1 },
  { id: '35', title: "두 번째 봄, 다시 3월", date: '2026.10.08', post: '224435682699', year: 2 },
  { id: '36', title: "농부, 대학원생이 되다", date: '2026.10.08', post: '224435685112', year: 2 },
  { id: '37', title: "협약서에 사인했다", date: '2026.10.08', post: '224435687555', year: 2 },
  { id: '38', title: "가지 옆자리엔, 와송이 왔다", date: '2026.10.08', post: '224435696199', year: 2 },
].map(e => ({ ...e, label: e.id + '화', series: '그래옹농장 영농일지', desc: '', dir: 'farm' + e.id.padStart(2, '0'), pages: 5, thumb: 'assets/thumbs/farm' + e.id.padStart(2, '0') + '.jpg' }));

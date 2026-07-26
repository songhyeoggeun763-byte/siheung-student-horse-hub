# 시흥 학생승마 신청 허브

빌드 도구 없는 순수 HTML/CSS/JS 정적 페이지입니다. `index.html`을 더블클릭해서 바로 열어봐도 되고, 아래처럼 배포하면 실제 URL로 공유할 수 있습니다.

## 1. 실제 값 입력하기 (`js/config.js`)

배포 전에 `js/config.js`를 열어 아래 값들을 채워주세요. 비워두면 페이지에 "구글폼 링크 연결 예정"이 계속 표시됩니다.

- `applicationFormUrl` — 학생승마 신청서 구글폼 URL
- `insuranceFormUrl` — 보험가입정보 입력 구글폼 URL
- `insuranceEmbed` — `true`로 바꾸면 보험정보 폼이 새 탭이 아니라 페이지 안에 바로 뜹니다 (구글폼 URL 끝을 `?embedded=true`로 바꿔서 넣으면 더 깔끔하게 보입니다)
- `accountBank` / `accountNumber` / `accountHolder` — 입금 안내에 표시될 실제 계좌 정보

구글폼이 아직 없다면: 구글폼(forms.google.com)에서 새 폼을 만들고 필요한 항목(이름/학교/학년, 또는 이름/학교/주민등록번호/보호자 이름/보호자 연락처)을 추가한 뒤, 우측 상단 "보내기" → 링크 아이콘에서 URL을 복사해 위 config에 붙여넣으면 됩니다.

Apple 스타일 버전(`../student-equestrian-hub-apple/`)은 별도 폴더라 `js/config.js`도 따로 있습니다 — 같은 값을 그쪽에도 똑같이 넣어주세요.

## 2. 배포하기 (계정이 필요한 단계라 직접 진행해주세요)

가장 쉬운 방법 — **Netlify Drop** (가입 없이 즉시 배포):
1. https://app.netlify.com/drop 접속
2. 이 `student-equestrian-hub` 폴더를 그대로 브라우저 창에 드래그 앤 드롭
3. 몇 초 후 `https://랜덤이름.netlify.app` 같은 실제 URL이 생성됩니다 (나중에 Netlify 계정을 만들면 이름 변경도 가능)

또는 **GitHub Pages**: 이 폴더를 GitHub 저장소에 올린 뒤 Settings → Pages에서 배포하면 `https://아이디.github.io/저장소이름` 형태의 URL이 생깁니다.

## 3. 응답 가나다순 정리 (구글폼)

구글폼 응답이 쌓이는 연결된 구글 시트에서: 이름이 있는 열을 선택 → 데이터 → 범위 정렬 → 해당 열 기준 오름차순. 시트 상단 메뉴에 정렬 규칙을 등록해두면 새 응답이 들어올 때마다 자동으로 정렬 상태를 유지할 수 있습니다.

## 폴더 구성

- `index.html`, `css/`, `js/` — Organic 디자인 시스템 스타일 버전
- `../student-equestrian-hub-apple/` — 같은 기능의 Apple 스타일(iOS 느낌) 버전

// 릴리즈 정보는 이 파일만 수정하면 됩니다. 최신 버전을 배열 맨 앞에 추가하세요.
// files: PDF는 files/ 폴더에 넣고 경로를 적습니다. 큰 설치 파일은 SharePoint 등의 링크를 적습니다.
const PRODUCTS = [
  {
    id: "smb", name: "SMB", full: "Centric PLM SMB",
    releases: [{
      version: "8.1.1", date: "2026-12", kind: "기능 릴리즈",
      summary: "기본 제공 6개, 서비스 풀 16개, 총 22개 항목이 포함된 릴리즈입니다.",
      highlights: [
        "경쟁사 스타일 검색 (CMI 라이선스 필요)",
        "QR 코드 생성·연결 (최대 1,000개 사전 생성)",
        "인증서 관리 2단계: 현황 대시보드와 만료 알림",
        "대량 일괄 편집: 여러 행의 속성을 한 번에 수정",
        "글로벌 내 대화 패널, 프로젝트·라인아이템 대화",
        "모바일: 프린트 디자인, 알림, 스타일·자재·셰이프 생성"
      ],
      links: [{name: "영문 원문 (Confluence)", url: "https://centric8.atlassian.net/wiki/x/ogF2qgE"}],
      files: [
        {name: "SMB 8.1.1 릴리즈 노트 (한국어)", file: "files/Centric_SMB_8.1.1_Release_Notes_KR.pdf", size: "137 KB"}
      ]
    }]
  },
  {
    id: "plmc", name: "PLM Connect", full: "Centric PLM Connect (PLMC)",
    // folder: 제품 탭 상단에 표시되는 SharePoint 폴더 버튼 (없으면 버튼 숨김)
    folder: {name: "설치 파일·문서 폴더 (SharePoint)", url: "https://centricsoftware.sharepoint.com/:f:/s/CentricProductDelivery/cgqkFVBzr1PeRqwO-IlnR98hEgUDkvfrmkRkHYpBysaYV5GvwA"},
    releases: [{
      version: "9.1", date: "2026-12", kind: "기능 릴리즈",
      summary: "Proofing 지원이 추가되었고, ICad Workspace Connect 오류 로그, macOS ARM64 설치 프로그램, 신규 플랫폼 지원이 포함된 릴리즈입니다.",
      highlights: [
        "Proofing 지원(신규): 작업 중인 아트워크의 Proofing 상태를 디자인 화면에서 바로 확인",
        "ICad Workspace Connect 오류 로그(신규): 체크인마다 파일별 오류 원인과 해결 방법 제공",
        "로컬라이제이션 전용 설치 프로그램(신규): 서버에 PLM Connect를 설치하지 않고 현지화 가능",
        "macOS ARM64 네이티브 설치 프로그램 제공",
        "신규 지원 버전: SOLIDWORKS PDM 2026, Browzwear VStitcher/Lotta 2026.3, Adobe Illustrator 2027",
        "Adobe Connect: 연결된 객체의 문서를 보는 읽기 전용 Documents 탭 추가"
      ],
      note: "업그레이드 권장 대상: Proofing 사용 팀(특히 패키지 디자이너), ICad Workspace Connect 사용자, ARM64 Mac 사용자, Illustrator 2027·SOLIDWORKS PDM 2026·Browzwear 2026.3 사용자, 통일된 검색·필터 레이아웃을 원하는 모든 PLMC 사용자. 알려진 이슈: Mac에서 Illustrator 파일을 빨간 X로 한꺼번에 닫으면 PLMC가 멈출 수 있습니다(Illustrator 원인, Adobe에 접수됨). 해결 전까지는 PLMC 사용 중 이 방법을 쓰지 마세요.",
      details: [
        {title: "그 밖의 개선 사항", items: [
          "[Hub·전체 커넥터] 자재·스타일 탭에 Centric PLM의 현지화 이름을 표시하고, 긴 이름은 줄바꿈 (PLMC-9404, 9401)",
          "[Hub·전체 커넥터] OneDrive 및 서버 경로에 있는 파일 체크인 지원 (PLMC-9384)",
          "[Hub·전체 커넥터] 저해상도·다중 모니터에서도 커넥터와 체크인 마법사 창이 잘리지 않도록 개선 (PLMC-9399)",
          "[Adobe Connect] 읽기 전용 Documents 탭: 체크인 때 내보낸 문서 포함, 연결된 객체의 모든 문서 목록 (PLMC-8570)",
          "[Adobe Connect] 체크인 중 아트보드를 추가·삭제·이름 변경하면 마법사를 새로고침해 반영 (PLMC-8531, 8589)",
          "[Adobe Connect] New Style·Style Copy의 Recent Collections: 최근 스타일을 만든 컬렉션, 즐겨찾기, 최근 방문 순으로 표시하고 중복·삭제·접근 불가 컬렉션은 숨김 (PLMC-9501, 9502)",
          "[ICad Workspace Connect] Image Intents 필터가 켜져 있어도 Unassigned 탭에서 회색 처리된 Files 섹션을 펼쳐 파일명 확인 (PLMC-9283)",
          "[PDMC] Manage Link to Update 대화상자에 자재·스타일의 현지화 이름 표시 (PLMC-9402)"
        ]},
        {title: "주요 버그 수정", items: [
          "Enumlist가 표시 이름 대신 저장된 값으로 보이던 문제 (PLMC-6819)",
          "대용량 AI 파일을 \"All Layers\" Image Intents로 새 위치에 체크인할 때 TypeError가 나던 문제 (PLMC-9376)",
          "Centric HST(Aspera) 업로드가 끝에서 오류를 내고 HTML로 다시 업로드되던 문제 (PLMC-9385)",
          "Keycloak 26.1.2 업그레이드 후 Illustrator의 PLMC OAuth 로그인이 브라우저 오류 페이지로 가던 문제 (PLMC-9411)",
          "VStitcher를 다른 언어로 설정해도 Browzwear Connect의 Image Intents 페이지가 영문 뷰 이름을 표시하던 문제 (PLMC-7058)",
          "첫 체크인에서 컬러웨이와 아트보드 매칭이 설정되지 않던 문제 (PLMC-9345)",
          "Data Sheets/BOM 페이지에서 New from Material 선택 시 Actions 메뉴가 대화상자 위에 남던 문제 (PLMC-9371)",
          "통합 체크인에서 컬러 스펙을 고른 뒤에도 자재 필드를 수정할 수 있던 문제 (PLMC-9392)",
          "Restrict Edit가 켜진 Boolean 속성의 초기값 True가 False로 생성되던 문제 (PLMC-9400)",
          "Hub의 Last Visited·Recently Visited가 목록 보기에서만 표시되도록 수정 (PLMC-9483)",
          "AdC 체크인의 Existing PLM Object 검색창이 천천히 입력할 때 포커스를 잃어 Illustrator 단축키가 실행되던 문제 (PLMC-9636)",
          "Hub의 Attribute Mapping Generator 메뉴가 Help·Logout과 겹치던 문제 (PLMC-9388)",
          "한글 등 외국어 문자가 있는 .ai 파일을 체크인하면 Illustrator가 파일을 여러 개 열던 문제 (PLMC-9575)"
        ]}
      ],
      links: [
        {name: "영문 Release Notes (Confluence)", url: "https://centric8.atlassian.net/wiki/spaces/CSGS/pages/7695597634"},
        {name: "영문 Release Summary (Confluence)", url: "https://centric8.atlassian.net/wiki/spaces/CSGS/pages/7696091328"},
        {name: "릴리즈 공지 (SharePoint)", url: "https://centricsoftware.sharepoint.com/sites/PLMCTeam/SitePages/PLM-Connect-9.1.0-Released---Proofing-And-More-For-Adobe-Connect.aspx"}
      ],
      files: [
        {name: "PLMC 9.1 릴리즈 노트 (한국어)", file: "files/Centric_PLMC_9.1_Release_Notes_KR.pdf", size: "91 KB"}
      ]
    }, {
      version: "9.0", pending: true, date: "", kind: "상세 노트 준비 중",
      summary: "PLMC 9.0 기능 소개 자료(Brown Bag Session)와 문서 작업 현황은 아래 Confluence 원문에서 확인할 수 있습니다. 한국어 릴리즈 노트는 준비되는 대로 이 카드에 추가됩니다.",
      highlights: [],
      links: [{name: "9.0 기능 소개 (Confluence)", url: "https://centric8.atlassian.net/wiki/x/A4RYbwE"}],
      files: []
    }, {
      version: "8.1.1", date: "2026-12", kind: "유지보수 릴리즈",
      summary: "Adobe Connect 체크인, 아트보드, Image Intents, Copy Style 관련 버그 7건을 수정했습니다. PLMC 8.0 이상 Adobe Connect 사용 환경, 특히 Copy 관련 기능 사용 환경은 업그레이드를 권장합니다.",
      highlights: [
        "후속 체크인 시 아트보드 썸네일이 표시되지 않던 문제 수정",
        "아트보드 이름 변경 후 재체크인 시 잘못된 이미지가 표시되던 문제 수정",
        "Copy Style 실행 시 Image Intents·라벨·대상 컨텍스트 전달 오류 수정",
        "긴 파일명·외국어 문자가 포함된 Illustrator 파일 체크인 오류 수정"
      ],
      note: "8.1 문서는 8.1.1에도 유효합니다. Windows·Mac용 8.1.0 - 8.1.1 설치 파일이 제공됩니다.",
      files: [
        {name: "PLMC 8.1.1 릴리즈 노트 (한국어)", file: "files/Centric_PLMC_8.1.1_Release_Notes_KR.pdf", size: "66 KB"}
      ]
    }]
  }
];

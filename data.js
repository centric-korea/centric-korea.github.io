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
      files: [
        {name: "SMB 8.1.1 릴리즈 노트 (한국어)", file: "files/Centric_SMB_8.1.1_Release_Notes_KR.pdf", size: "137 KB"}
      ]
    }]
  },
  {
    id: "plmc", name: "PLM Connect", full: "Centric PLM Connect (PLMC)",
    releases: [{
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

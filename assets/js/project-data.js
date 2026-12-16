window.portfolioProjects = [
  {
    "key": "interm",
    "title": "인터엠향 ISLS",
    "subtitle": "여러 오디오 장치를 웹에서 설정하고 제어하는 관리 시스템",
    "badge": "장치 관리 웹 시스템",
    "product": "인터엠향 제품",
    "overview": "장치를 등록하고 상태를 확인하며, 건물 도면에서 제어 대상을 골라 재생 파일과 실행 조건을 설정하는 웹 시스템입니다. 관리 화면과 PHP 서버, 외부 제어용 REST API를 연결해 파일 전송·이벤트 저장·상태 표시를 구현했습니다.",
    "problem": "도면에서 고른 장치·채널과 실제 서버 저장값이 어긋나지 않게 맞추고, 대용량 파일 전송이나 비동기 초기화 중 화면이 멈추지 않도록 흐름을 다듬었습니다.",
    "skills": [
      "PHP",
      "JavaScript",
      "jQuery",
      "REST API",
      "MariaDB",
      "SQLite",
      "WebSocket",
      "Canvas"
    ]
  },
  {
    "key": "hanwha",
    "title": "한화향 ISLS",
    "subtitle": "외부 장치 연동과 설정·파일 처리를 연결한 관리 시스템",
    "badge": "한화비전 연동형 제품",
    "product": "한화향 제품",
    "overview": "한화향 제품의 외부 장치 API(SUNAPI)와 MQTT 메시지 설정, 서버 중계 파일 처리를 개발했습니다. PHP 서버 로직과 관리 화면, DB·파일 저장에서 예외가 생겼을 때 처리 흐름이 끊기지 않게 정리했습니다.",
    "problem": "외부 API 요청이나 설정 변경이 DB 저장·장치 적용·응답으로 이어질 때 중간 실패가 나면 일부 값만 남는 문제가 있었습니다. 중복 조회를 없애고 실패 시 원복과 오류 응답이 정확히 전달되도록 고쳤습니다.",
    "skills": [
      "PHP",
      "JavaScript",
      "SUNAPI",
      "MariaDB",
      "SQLite",
      "JSON",
      "MQTT",
      "Linux"
    ]
  },
  {
    "key": "shared-api",
    "title": "API와 실시간 통신",
    "subtitle": "API 응답 인코딩, 문자열 처리, WebSocket 메시지와 장치 간 통신을 다룬 사례입니다."
  },
  {
    "key": "shared-data",
    "title": "저장과 데이터 일관성",
    "subtitle": "여러 값을 안전하게 묶어 저장하고, 목록과 내보내기 파일의 데이터가 어긋나지 않게 고친 사례입니다."
  },
  {
    "key": "shared-control",
    "title": "웹 화면과 장치 제어",
    "subtitle": "도면 편집, 제어 대상 선택, 입력 상태가 실제 장치 제어 명령으로 정확히 이어지게 다듬은 사례입니다."
  },
  {
    "key": "shared-media",
    "title": "파일 전송과 오디오 처리",
    "subtitle": "직접·중계 파일 전송 구조와 오디오 업로드, 음성 생성·변환·샘플 처리를 다룹니다."
  },
  {
    "key": "shared-operations",
    "title": "시스템 운영과 유지보수",
    "subtitle": "기동·백업·순환 로그부터 네트워크·보안 설정, 장치 모드 연동까지 다룹니다."
  },
  {
    "key": "shared",
    "title": "Engineering Cases",
    "subtitle": "한화향·인터엠향의 추가 사례와 공통 구현"
  },
  {
    "key": "php-migration",
    "title": "ISLS 공통 PHP 5.6 → 8.5 전환 및 보안 강화",
    "subtitle": "인터엠향·한화향 공통 레거시 서버의 버전 업그레이드와 보안 취약점 개선",
    "badge": "공통 보안·현대화",
    "product": "인터엠향·한화향 공통",
    "overview": "PHP 5.6.33에서 8.5로 옮기는 과정에서 두 제품이 공유하는 화면과 API의 호환성을 확인했습니다. 인터엠향 8.5.13 코드에서는 정적 분석으로 수정 대상을 좁히고, 방송 버튼을 저장한 뒤 실제 변경된 DB 행을 대조했습니다.",
    "problem": "PHP 5.6에서 Warning이나 암묵적 타입 변환으로 넘어가던 코드가 PHP 8.5에서는 Fatal Error·TypeError로 즉시 중단됩니다. 여기에 문자열 조합 SQL 쿼리와 미검증 출력·경로·명령 인자 등 레거시 보안 취약점까지 함께 개선하면서 기존 장치 관리 기능과 API 입출력 규칙을 유지해야 했습니다.",
    "skills": [
      "PHP 8.5",
      "PHPCompatibility",
      "PHPStan",
      "PDO Prepared Statement",
      "CDP",
      "Playwright",
      "AI 협업"
    ]
  },
  {
    "key": "shared-performance",
    "title": "조감도·방송 목록 성능과 DB 설계",
    "subtitle": "구역 탐색부터 SQL 실행 계획과 k6 동시 조회까지, 화면이 느려지는 구간을 나눠 확인했습니다."
  }
];

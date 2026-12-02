export interface CaseStudy {
  id: string;
  context: string;
  title: string;
  lead: string;
  diagram: {
    caption: string;
    lanes: Array<{ label: string; steps: Array<{ title: string; text: string }> }>;
    note: string;
  };
  problem: string;
  solution: string;
  result: string;
  consideration: string;
  evidence?: Array<{ label: string; href: string }>;
  performance?: boolean;
}

export const workCases: CaseStudy[] = [
  {
    id: "content-version",
    context: "호텔신라 · 콘텐츠 데이터 설계",
    title: "수정본과 배포본의 조회 기준을 단순화했습니다",
    lead: "버전을 판단하던 여러 값을 정리하고, 관리자와 사용자가 어떤 내용을 봐야 하는지 기준을 나눴습니다.",
    diagram: {
      caption: "콘텐츠 버전 관리 변경 전후",
      lanes: [
        { label: "변경 전", steps: [
          { title: "콘텐츠 버전 추가", text: "새 버전은 새 행으로 저장" },
          { title: "여러 값으로 버전 판단", text: "이전 버전 관계 · 현재 버전 · 배포 · 관리자 노출" },
          { title: "화면별 조회 조건", text: "수정본과 배포본을 구분하기 위해 여러 조건 해석" }
        ] },
        { label: "변경 후", steps: [
          { title: "콘텐츠 ID + 버전 번호", text: "같은 콘텐츠의 버전들을 복합키로 식별" },
          { title: "관리자: 최신 수정본", text: "같은 콘텐츠에서 가장 높은 버전 조회" },
          { title: "사용자: 현재 배포본", text: "배포 시 이전 배포본 해제, 새 버전 공개" }
        ] }
      ],
      note: "실무 설계를 설명하기 위한 개념도입니다. 변경 전후 모두 새 버전을 별도 행으로 저장했습니다."
    },
    problem: "기존 구조에서는 이전 버전 관계, 현재 버전, 배포 여부, 관리자 노출 여부 등을 함께 해석해야 했습니다. 동료들이 최신 수정본과 배포본을 조회하는 조건을 작성할 때 어려움을 겪었고, 같은 콘텐츠를 보는 기준부터 정리할 필요가 있었습니다.",
    solution: "콘텐츠 ID와 버전 번호를 복합키로 사용하고 배포 여부를 별도로 관리하는 방식을 제안했습니다. 배포 후 수정하면 새 버전을 추가하고, 관리자는 최신 버전, 사용자는 현재 배포 중인 버전을 조회하도록 했습니다. 새 버전을 배포할 때는 기존 배포본을 해제했습니다.",
    result: "버전 관리용 컬럼을 5개에서 3개로 정리했습니다. 동료들과 논의하고 개발이사의 검토를 거쳐 실제 업무에 반영했으며, 이후 버전 관리가 필요한 콘텐츠의 테이블 설계를 맡았습니다.",
    consideration: "컬럼 수를 줄이는 것보다 조회 규칙을 분명히 하는 데 목적을 뒀습니다. 관리자 수정과 사용자 공개 시점을 구분하는 정책은 유지했습니다."
  },
  {
    id: "biztalk-module",
    context: "호텔신라 · 공통 연동",
    title: "업무마다 흩어진 알림 호출을 공통화했습니다",
    lead: "예약·결제·변경·취소 알림이 같은 호출 규칙을 사용하도록 비즈톡 모듈과 실제 호출부를 함께 전환했습니다.",
    diagram: {
      caption: "개별 비즈톡 호출을 공통 모듈로 전환한 흐름",
      lanes: [
        { label: "변경 전", steps: [
          { title: "각 업무의 알림 처리", text: "예약 · 결제 · 변경 · 취소" },
          { title: "업무별 비즈톡 호출 코드", text: "각 호출부가 외부 API 연동 처리" },
          { title: "비즈톡 API", text: "알림톡 · 대체 문자 발송" }
        ] },
        { label: "변경 후", steps: [
          { title: "템플릿 코드 + 치환값 Map", text: "업무에서는 발송에 필요한 값 전달" },
          { title: "공통 발송 모듈", text: "템플릿 조회 · 문구 치환 · 브랜드별 발신 정보" },
          { title: "발송과 결과 확인", text: "비즈톡 연동 · 주기적 발송이력 갱신" }
        ] }
      ],
      note: "발송 결과 조회와 이력 갱신을 구현했습니다. 실패 건 자체 재발송은 담당하지 않았으며, 대체 문자는 비즈톡에서 처리했습니다."
    },
    problem: "업무마다 비즈톡 API를 호출하는 코드가 따로 있었습니다. 새 알림을 연결할 때도 외부 연동 코드를 각 업무에서 다뤄야 했고, 템플릿과 치환값을 전달하는 방식을 공통으로 사용할 수 있게 바꾸고자 했습니다.",
    solution: "템플릿 코드와 치환할 문자열을 key, 실제 값을 value로 담은 Map을 공통 메서드에 전달하도록 구성했습니다. 템플릿 등록·수정 기능과 브랜드별 발신 정보 선택을 구현하고, 공통 모듈을 만드는 데서 끝내지 않고 24종 알림의 호출부도 직접 연결했습니다.",
    result: "새 알림은 외부 API 호출 코드를 반복 작성하지 않고 공통 메서드에 필요한 값을 전달해 연결할 수 있게 됐습니다. 발송 결과를 주기적으로 조회해 관리자가 알림톡과 대체 문자의 성공·실패 이력을 확인하도록 했습니다.",
    consideration: "예약·결제 등 업무 상태의 판단은 각 업무에 남기고, 템플릿 처리와 외부 발송 연동을 공통 모듈에서 담당하도록 나눴습니다."
  }
];

export const sadariCases: CaseStudy[] = [
  {
    id: "reading-query",
    context: "사다리 · 조회 성능",
    title: "기간별 반복 조회를 19회에서 2회로 줄였습니다",
    lead: "같은 데이터를 기간만 바꿔 읽던 흐름을 통합하고, 응답 일치 여부와 부하 조건별 성능을 함께 확인했습니다.",
    diagram: {
      caption: "독서 요약의 조회 경로 변경 전후",
      lanes: [
        { label: "변경 전", steps: [
          { title: "주·월·연 데이터", text: "독서량 · 목표 · 달성 현황" },
          { title: "집계 15회 + 목록 4회", text: "기간별로 같은 데이터를 반복 조회" },
          { title: "독서 요약 응답", text: "대상 로직 SQL 최대 19회" }
        ] },
        { label: "변경 후", steps: [
          { title: "CTE + 조건부 집계", text: "기간별 집계를 한 번에 조회" },
          { title: "목록 1회 조회·분류", text: "현재 읽는 책과 현재 연도 완료 도서" },
          { title: "동일한 응답 반환", text: "집계 1회 + 목록 1회 = 2회" }
        ] }
      ],
      note: "19회 → 2회는 개선 대상 로직의 SQL 횟수입니다. 공통 프로필 통계 조회를 포함한 전체 API 경로는 20회 → 3회입니다."
    },
    problem: "마이페이지는 주·월·연 독서량과 목표, 이전 기간 비교, 달성 현황을 한 번에 보여줍니다. 기존에는 기간별 집계와 도서 목록을 따로 조회해 같은 데이터를 반복해서 읽고 있었습니다. 호출 흐름을 따라가며 집계 15회와 목록 4회가 실행되는 지점을 확인했습니다.",
    solution: "기준 기간을 CTE로 정의하고 조건부 집계로 기간별 수치를 한 행에 반환했습니다. 도서 목록은 한 번만 조회한 뒤 Java에서 기간별로 분류했습니다. 개선 전 구조를 재현한 서버와 현재 서버를 같은 개발 DB에 연결해 응답 본문과 측정 결과를 비교했습니다.",
    result: "대상 로직의 SQL을 최대 19회에서 2회로 줄였습니다. 개발 환경 100 VU 부하테스트에서 평균 응답시간은 51.3%, P95는 49.4% 감소했습니다. 응답 본문 크기와 해시도 비교해 조회 통합 전후 결과가 같은지 검증했습니다.",
    consideration: "왕복 횟수를 줄이는 대신 집계 SQL이 복잡해지고 목록 분류에 애플리케이션 메모리를 사용합니다. 목록 범위를 제한했으며, 개발 환경의 측정값을 운영 성능으로 해석하지 않았습니다.",
    performance: true,
    evidence: [
      { label: "측정 조건과 결과", href: "https://github.com/hwaiplay/sadari/blob/main/docs/performance/my-page-reading-summary-optimization.md" },
      { label: "k6 테스트 스크립트", href: "https://github.com/hwaiplay/sadari/blob/main/scripts/performance/monthly-reading-summary.k6.js" }
    ]
  },
  {
    id: "admin-outbox",
    context: "사다리 · 관리자 연동",
    title: "회원 상태 변경이 서버 사이에서 유실되지 않게 했습니다",
    lead: "관리자에서 정지·해제를 저장한 사실과 사용자 서버에 반영된 사실을 구분했습니다.",
    diagram: {
      caption: "관리자 상태 변경과 사용자 서버 반영 흐름",
      lanes: [
        { label: "변경 저장", steps: [
          { title: "관리자 정지·해제 요청", text: "회원 상태 변경" },
          { title: "같은 DB 트랜잭션", text: "회원 상태와 Outbox 이벤트 함께 저장" },
          { title: "커밋 또는 롤백", text: "이벤트 저장 실패 시 상태 변경도 롤백" }
        ] },
        { label: "반영 처리", steps: [
          { title: "사용자 서버가 이벤트 소비", text: "처리할 변경 이벤트 조회" },
          { title: "최신 상태로 Redis 갱신", text: "이벤트의 과거 값 대신 현재 DB 상태 확인" },
          { title: "성공한 이벤트만 삭제", text: "실패 건은 보존하고 다음 실행에서 재시도" }
        ] }
      ],
      note: "DB 저장 성공과 사용자 서버 반영 완료는 서로 다른 시점입니다. 관리자에서 반영 여부를 확인하도록 구성했습니다."
    },
    problem: "사용자 API와 관리자 서비스가 분리돼 있어, 관리자 DB의 회원 상태만 바꿔서는 사용자 서버의 Redis 상태까지 함께 갱신되지 않습니다. 상태를 저장한 직후 연동에 실패하면 처리해야 할 변경 자체를 잃을 수 있어, 반영할 작업을 남기는 구조가 필요했습니다.",
    solution: "회원 상태 변경과 Outbox 이벤트를 같은 DB 트랜잭션에 저장했습니다. 사용자 서버는 이벤트를 소비하며 최신 DB 상태를 기준으로 Redis를 갱신하고, 성공한 이벤트만 삭제합니다. 반영에 실패한 이벤트는 남겨 다음 실행에서 다시 처리하도록 했습니다.",
    result: "이벤트 저장에 실패하면 회원 상태 변경도 롤백되고, Redis 반영에 실패하면 재처리할 이벤트가 보존되도록 구현했습니다. 오래된 이벤트가 현재 회원 상태를 덮어쓰지 않도록 최신 상태를 읽으며, 관리자 화면에서도 반영 여부를 확인할 수 있습니다.",
    consideration: "즉시 동기화가 아니라 재처리를 전제로 한 구조입니다. 상태 변경 저장과 사용자 서버 반영 사이에 지연이 있을 수 있어 두 완료 시점을 구분했습니다.",
    evidence: [{ label: "사용자·관리자 연동 설계", href: "https://github.com/hwaiplay/sadari/blob/main/docs/portfolio/admin-user-integration.md" }]
  },
  {
    id: "dictionary-cache",
    context: "사다리 · 캐시와 동시성",
    title: "사전 캐시를 갱신하는 동안에도 완성된 데이터만 읽게 했습니다",
    lead: "반복 DB 조회를 줄이면서, 캐시 만료 시 여러 요청이 동시에 갱신하는 상황도 처리했습니다.",
    diagram: {
      caption: "비속어 사전 조회와 캐시 교체 흐름",
      lanes: [
        { label: "일반 요청", steps: [
          { title: "현재 캐시 확인", text: "만료되지 않은 탐색기 사용" },
          { title: "입력 정규화·탐색", text: "Aho-Corasick + 허용어 사전" },
          { title: "검증 결과 반환", text: "요청마다 사전 DB를 조회하지 않음" }
        ] },
        { label: "만료 시", steps: [
          { title: "잠금 후 만료 재확인", text: "synchronized와 이중 확인" },
          { title: "한 스레드가 새 캐시 생성", text: "사전 조회 후 탐색기를 별도로 완성" },
          { title: "완성된 참조로 교체", text: "volatile로 교체한 캐시를 다른 요청에 공개" }
        ] }
      ],
      note: "생성 중인 캐시를 공유하지 않습니다. 갱신 잠금에 진입한 요청도 만료를 다시 확인해 중복 생성을 피합니다."
    },
    problem: "닉네임·독후감·댓글·문의에서 같은 비속어 사전을 사용합니다. 요청마다 사전을 읽으면 DB 조회가 반복되고, 캐시 만료 시 여러 스레드가 동시에 다시 읽을 수 있습니다. 탐색기 생성 중의 상태를 다른 요청이 읽지 않도록 하는 것도 필요했습니다.",
    solution: "사전과 Aho-Corasick 탐색기를 JVM 메모리에 캐시했습니다. 만료되면 synchronized 구간에서 만료 여부를 다시 확인해 한 스레드만 새 캐시를 만들도록 했습니다. 새 탐색기를 별도로 완성한 다음 volatile 참조를 교체하며, 정규화와 허용어 사전으로 우회 표현과 오탐을 함께 처리했습니다.",
    result: "일반 요청은 사전 DB 조회와 갱신 잠금 없이 캐시를 사용하도록 구성했습니다. 동시 만료 요청의 중복 사전 조회를 제어하고, 다른 요청에는 완성된 캐시만 공개하도록 했습니다. 입력 검증도 여러 기능에서 공통으로 사용합니다.",
    consideration: "JVM별 로컬 캐시이므로 인스턴스 간 즉시 동기화를 보장하지 않습니다. 사전 변경은 캐시 유효기간인 최대 10분 뒤 반영될 수 있습니다.",
    evidence: [
      { label: "비속어 검증 구현", href: "https://github.com/hwaiplay/sadari/blob/main/src/main/java/org/our/sadari/global/common/service/BadWordDetectionService.java" },
      { label: "검증 테스트", href: "https://github.com/hwaiplay/sadari/blob/main/src/test/java/org/our/sadari/global/common/service/BadWordDetectionServiceTest.java" }
    ]
  }
];

export const initialAppForm = {
  title: "",
  href: "",
  intro: "",
  usage: "",
  author: "",
  image: "",
};

export const workflowCards = [
  {
    title: "Spec Navigator",
    tag: "검색",
    href: "",
    author: "C&M Biz. Team",
    usage: "모델 조건을 입력하고 표준 답변 초안을 확인합니다.",
    image: "/assets/generated/app-spec-navigator.png",
    copy: "모델명, 전압, 냉매, 용량 조건을 자연어로 조회하고 표준 답변을 만듭니다.",
  },
  {
    title: "RFQ Brief Builder",
    tag: "영업",
    href: "",
    author: "C&M Biz. Team",
    usage: "고객 요구사항을 붙여 넣고 제안 구조를 정리합니다.",
    image: "/assets/generated/app-rfq-brief.png",
    copy: "고객 요구사항을 제품군, 사양, 리스크, 후속 질문으로 나눠 제안 초안을 만듭니다.",
  },
  {
    title: "Claim Insight",
    tag: "품질",
    href: "",
    author: "C&M Biz. Team",
    usage: "이슈 증상을 입력하고 원인 후보와 점검 항목을 검토합니다.",
    image: "/assets/generated/app-claim-insight.png",
    copy: "소음, 진동, 효율, 기동 불량 이슈를 원인 후보와 확인 항목으로 구조화합니다.",
  },
  {
    title: "Motor Match",
    tag: "C&M",
    href: "",
    author: "C&M Biz. Team",
    usage: "모터 사양과 컴프레서 제어 관점을 함께 비교합니다.",
    image: "/assets/generated/app-motor-match.png",
    copy: "청소기와 세탁기 모터 사양을 컴프레서 제어 지식과 함께 비교합니다.",
  },
];

export const familyOverviewCards = [
  {
    title: "제품 포트폴리오",
    eyebrow: "Samsung Business Compressor",
    image: "/assets/references/samsung-compressor-home.jpg",
    copy: "삼성 글로벌 비즈니스 컴프레서 랜딩은 Reciprocating, Rotary, Scroll 세 축으로 포트폴리오를 소개하고 적용처 중심으로 분기합니다.",
    points: ["Reciprocating / Rotary / Scroll", "Applications 구조로 탐색", "Business landing overview"],
  },
  {
    title: "Unitary 적용처",
    eyebrow: "Rotary & Scroll",
    image: "/assets/references/samsung-compressor-unitary.jpg",
    copy: "공식 페이지는 unitary와 heat pump 문맥에서 고효율, compact size, eco-friendly refrigerant, specification 흐름으로 성능 포인트를 정리합니다.",
    points: ["High efficiency", "Compact size", "R454B 등 저 GWP 냉매"],
  },
  {
    title: "Special for Reciprocating",
    eyebrow: "Ultra micro applications",
    image: "/assets/references/samsung-compressor-special-recipro.jpg",
    copy: "특수 응용 페이지는 ultra micro reciprocating compressor와 와인셀러, 쇼케이스, under-counter 같은 compact refrigeration 시나리오를 전면에 둡니다.",
    points: ["Ultra micro size", "Compact appliance fit", "Low-temp / niche cooling"],
  },
];

export const applicationHighlights = [
  {
    title: "Portfolio map",
    copy: "랜딩 첫 단계에서는 제품군 자체보다 어떤 application으로 이어지는지가 더 중요합니다. 따라서 C&M 허브에서도 제품군과 적용처를 함께 노출해야 합니다.",
    metric: "Refrigerator / Air Conditioner / Unitary / Heat Pump / Special",
  },
  {
    title: "Efficiency story",
    copy: "Unitary 페이지는 Rotary와 Scroll의 부분 부하, 고속 영역, 친환경 냉매 전환을 비교하며 영업과 기술 설명의 기준 문장을 제공합니다.",
    metric: "High efficiency + Eco-friendly refrigerant",
  },
  {
    title: "Compact story",
    copy: "Special reciprocating 페이지는 ultra micro 크기, 경량화, 협소한 설치 환경 적합성을 보여줘 소형 냉장 응용 제안에 직접 연결됩니다.",
    metric: "91 mm / 1.8 kg class messaging",
  },
];

export const sourceLinks = [
  {
    label: "Samsung Business Global Compressor",
    href: "https://www.samsung.com/global/business/compressor/",
  },
  {
    label: "Rotary & Scroll Compressor for Unitary",
    href: "https://www.samsung.com/global/business/compressor/applications/unitary/",
  },
  {
    label: "Reciprocating Compressor for Special Applications",
    href: "https://www.samsung.com/global/business/compressor/applications/special-recipro/",
  },
  {
    label: "Digital Inverter Compressor Newsroom",
    href: "https://news.samsung.com/global/how-the-digital-inverter-compressor-has-transformed-the-modern-refrigerator",
  },
];

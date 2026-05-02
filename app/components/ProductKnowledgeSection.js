import { applicationHighlights, familyOverviewCards } from "../content";

export default function ProductKnowledgeSection() {
  return (
    <section className="sectionFog" id="families">
      <div className="sectionIntro split">
        <div>
          <p className="eyebrow">Samsung compressor summary</p>
          <h2>공식 랜딩의 흐름을 고객, 시장, 메시지 관점에서 재정리한 제품 지식 맵.</h2>
        </div>
        <p>
          공식 삼성 비즈니스 컴프레서 페이지는 제품군 소개와 application 분기를 함께 보여줍니다. 여기서는 그 구조를 요약해
          영업, RFQ, 기술 질의 응답에 바로 쓸 수 있는 기준 화면으로 정리했습니다.
        </p>
      </div>

      <div className="familyGrid familyOverviewGrid">
        {familyOverviewCards.map((card) => (
          <article className="featureCard familyOverviewCard" key={card.title}>
            <div className="productImage familyReferenceImage">
              <img src={card.image} alt={`${card.title} 삼성 공식 페이지 참고 이미지`} />
            </div>
            <div className="cardCopy familyOverviewCopy">
              <p className="eyebrow">{card.eyebrow}</p>
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
              <ul className="familyPointList">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="familySummaryPanel">
        <div className="familySummaryIntro">
          <p className="eyebrow">What matters for C&amp;M</p>
          <h3>제품군보다 중요한 것은 적용처와 설명 포인트입니다.</h3>
        </div>
        <div className="familySummaryGrid">
          {applicationHighlights.map((item) => (
            <article className="familySummaryCard" key={item.title}>
              <h4>{item.title}</h4>
              <p>{item.copy}</p>
              <span>{item.metric}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

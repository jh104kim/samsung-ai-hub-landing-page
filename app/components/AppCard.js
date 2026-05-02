function AppCardBody({ card }) {
  return (
    <div className="appCardBody">
      <small>{card.tag}</small>
      <h3>{card.title}</h3>
      <p>{card.copy}</p>
      <dl>
        <div>
          <dt>사용방법</dt>
          <dd>{card.usage}</dd>
        </div>
        <div>
          <dt>작성자</dt>
          <dd>{card.author}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function AppCard({ card, index, onCompose }) {
  const cardKey = `${card.title}-${index}`;
  const hasLink = Boolean(card.href);

  return (
    <article className={`appCard ${hasLink ? "hasLink" : "isStatic"}`} key={cardKey}>
      <div className="appCardMedia">
        <img src={card.image} alt={`${card.title} 카드뉴스 이미지`} />
        <button
          className="cardLaunchButton"
          type="button"
          aria-label={`${card.title} 기반으로 새 앱 작성 팝업 열기`}
          onClick={() => onCompose(card.title)}
        >
          <span aria-hidden="true">↗</span>
        </button>
      </div>
      {hasLink ? (
        <a className="appCardLink" href={card.href} target="_blank" rel="noreferrer">
          <AppCardBody card={card} />
        </a>
      ) : (
        <AppCardBody card={card} />
      )}
    </article>
  );
}

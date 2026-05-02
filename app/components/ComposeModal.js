export default function ComposeModal({
  context,
  form,
  onClose,
  onFieldChange,
  onImageChange,
  onSubmit,
}) {
  return (
    <div className="composeModal" role="dialog" aria-modal="true" aria-labelledby="compose-title" onClick={onClose}>
      <div className="composeModalPanel" onClick={(event) => event.stopPropagation()}>
        <div className="composeModalTop">
          <div className="composeHeader">
            <span aria-hidden="true">↗</span>
            <div>
              <strong id="compose-title">앱 작성</strong>
              <p>{context ? `${context} 카드에서 새 앱 작성을 시작합니다.` : "팀 앱 링크와 소개를 입력하세요."}</p>
            </div>
          </div>
          <button className="composeCloseButton" type="button" aria-label="작성 팝업 닫기" onClick={onClose}>
            ×
          </button>
        </div>

        <form className="composePanel composePanelModal" onSubmit={onSubmit}>
          <label>
            <span>앱 이름</span>
            <input value={form.title} onChange={(event) => onFieldChange("title", event.target.value)} placeholder="예: Spec Navigator" />
          </label>
          <label>
            <span>연결 IP 링크</span>
            <input value={form.href} onChange={(event) => onFieldChange("href", event.target.value)} placeholder="http://192.168.0.10:3001" required />
          </label>
          <label>
            <span>앱소개 입력</span>
            <input value={form.intro} onChange={(event) => onFieldChange("intro", event.target.value)} placeholder="앱이 해결하는 업무를 입력" />
          </label>
          <label>
            <span>사용방법 입력</span>
            <input value={form.usage} onChange={(event) => onFieldChange("usage", event.target.value)} placeholder="사용 흐름을 짧게 입력" />
          </label>
          <label>
            <span>작성자 입력</span>
            <input value={form.author} onChange={(event) => onFieldChange("author", event.target.value)} placeholder="작성자" />
          </label>
          <label className="imageInput">
            <span>이미지 추가</span>
            <input type="file" accept="image/*" onChange={onImageChange} />
          </label>
          <button className="buyButton composeButton" type="submit">카드 작성</button>
        </form>
      </div>
    </div>
  );
}

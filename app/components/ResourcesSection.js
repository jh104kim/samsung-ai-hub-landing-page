import { sourceLinks } from "../content";

export default function ResourcesSection() {
  return (
    <section className="sectionFog resources" id="resources">
      <div className="sectionIntro split">
        <div>
          <p className="eyebrow">Resources</p>
          <h2>참고한 공개 리소스.</h2>
        </div>
        <p>
          제품군 구조와 용어는 공개 삼성 컴프레서 페이지를 참고했습니다. 랜딩 페이지 이미지는 외부 이미지를 복제하지 않고
          Codex가 로컬에서 생성한 PNG 자산입니다.
        </p>
      </div>
      <div className="resourceList">
        {sourceLinks.map((source) => (
          <a href={source.href} target="_blank" rel="noreferrer" key={source.href}>
            <span>{source.label}</span>
            <small>열기</small>
          </a>
        ))}
      </div>
    </section>
  );
}

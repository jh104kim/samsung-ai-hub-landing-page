"use client";

import { useEffect, useMemo, useState } from "react";
import AppCard from "./components/AppCard";
import ComposeModal from "./components/ComposeModal";
import ProductKnowledgeSection from "./components/ProductKnowledgeSection";
import ResourcesSection from "./components/ResourcesSection";
import { initialAppForm, workflowCards } from "./content";

const normalizeHref = (href) => {
  const trimmed = href.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `http://${trimmed}`;
};

export default function Home() {
  const [form, setForm] = useState(initialAppForm);
  const [createdCards, setCreatedCards] = useState([]);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeContext, setComposeContext] = useState("");

  const visibleCards = useMemo(() => [...createdCards, ...workflowCards], [createdCards]);

  useEffect(() => {
    if (!isComposeOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsComposeOpen(false);
      }
    };

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isComposeOpen]);

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const openCompose = (cardTitle) => {
    setComposeContext(cardTitle);
    setForm((current) => ({
      ...current,
      title: current.title || cardTitle,
    }));
    setIsComposeOpen(true);
  };

  const closeCompose = () => {
    setIsComposeOpen(false);
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    updateForm("image", URL.createObjectURL(file));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const href = normalizeHref(form.href);
    if (!href) return;

    setCreatedCards((cards) => [
      {
        title: form.title.trim() || "새 팀 앱",
        tag: "작성",
        href,
        image: form.image || "/assets/generated/app-training-studio.png",
        copy: form.intro.trim() || "앱 소개가 아직 입력되지 않았습니다.",
        usage: form.usage.trim() || "사용방법이 아직 입력되지 않았습니다.",
        author: form.author.trim() || "작성자 미입력",
      },
      ...cards,
    ]);
    setForm(initialAppForm);
    setComposeContext("");
    closeCompose();
  };

  return (
    <main>
      <nav className="globalNav" aria-label="전체 탐색">
        <a className="globalBrand" href="#hero" aria-label="Compressor AI Hub 홈">
          AI Hub
        </a>
        <div className="globalLinks">
          <a href="#apps">Apps</a>
          <a href="#families">Products</a>
          <a href="#resources">Resources</a>
        </div>
        <a className="buyButton navBuy" href="#apps">시작하기</a>
      </nav>

      <nav className="productNav" aria-label="페이지 섹션 탐색">
        <strong>Samsung C&amp;M AI Hub</strong>
        <div>
          <a href="#apps">AI apps</a>
          <a href="#families">Products</a>
          <a href="#resources">Sources</a>
        </div>
      </nav>

      <section className="hero" id="hero">
        <div className="heroCopy">
          <p className="productName">C&M Biz. Team</p>
          <h1>Compressor and Motor intelligence, unified with AX.</h1>
          <p className="heroLead">
            가정용 Recipro, Rotary, Scroll 컴프레서와 청소기/세탁기 모터 업무 지식을 연결하는 팀 전용 AI 앱 허브입니다.
          </p>
          <a className="buyButton heroBuy" href="#apps">AI 앱 시작하기</a>
        </div>
        <div className="heroImage" aria-label="Samsung digital inverter scroll compressor와 digital inverter motor를 함께 보여주는 히어로 이미지">
          <img src="/assets/generated/hero-samsung-photo.png" alt="Samsung digital inverter scroll compressor와 digital inverter motor 제품을 함께 보여주는 실사형 히어로 이미지" />
        </div>
      </section>

      <section className="sectionWhite appBuilder" id="apps">
        <div className="sectionIntro appIntro">
          <div>
            <p className="eyebrow">AI apps</p>
            <h2>C&amp;M AI Hub App</h2>
            <p className="appIntroSubcopy">C&amp;M 개발자 제작 Useful Apps</p>
          </div>
        </div>

        <div className="cardNewsGrid">
          {visibleCards.map((card, index) => (
            <AppCard card={card} index={index} key={`${card.title}-${index}`} onCompose={openCompose} />
          ))}
        </div>

        {isComposeOpen ? (
          <ComposeModal
            context={composeContext}
            form={form}
            onClose={closeCompose}
            onFieldChange={updateForm}
            onImageChange={handleImageChange}
            onSubmit={handleSubmit}
          />
        ) : null}
      </section>

      <ProductKnowledgeSection />
      <ResourcesSection />
    </main>
  );
}

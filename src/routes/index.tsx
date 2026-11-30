import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CHECKOUT_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
} from "../config/links";
import capturedCSS from "../styles/pages/index.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Energisa Solar | Equipamentos e soluções de energia" },
      { name: "description", content: "Equipamentos e soluções em energia solar em Florianópolis, Santa Catarina. Solicite seu orçamento gratuito pelo WhatsApp." },
      { property: "og:title", content: "Energisa Solar | Equipamentos e soluções de energia" },
      { property: "og:description", content: "Equipamentos e soluções em energia solar em Florianópolis, Santa Catarina. Solicite seu orçamento gratuito pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: "https://energisasolarsc.vercel.app/og-energisa-solar.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://energisasolarsc.vercel.app/og-energisa-solar.jpg" },
    ],
    links: [{ rel: "preload", as: "image", href: "/images/energisa-hero-01.jpg" }],
  }),
  staticData: { importedDocument: { html: { "className": "DsqLKa_variable", "lang": "pt-BR" }, body: {  } } },
  component: Index,
});

function Index() {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(true);

  return (
    <>
      <style>{capturedCSS}</style>
            <div hidden />
      <ImportedHeader />
      <div>
        <ImportedSection />
        <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out", backgroundColor: "rgb(255, 255, 255)", borderTop: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
          <div className={"\x63ontainer section-pad"}>
            <div className="sobre-mvv">
              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: "700", color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>01.</p>
                <h3 className="titulo-secao" style={{ marginBottom: "0.75rem" }}>Missão</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-primary)", lineHeight: "1.7" }}>
                  <span>Atenção e proximidade no atendimento aos clientes, buscando compreender suas necessidades e apresentar soluções adequadas.</span>
                </p>
              </div>
              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: "700", color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>02.</p>
                <h3 className="titulo-secao" style={{ marginBottom: "0.75rem" }}>Visão</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-primary)", lineHeight: "1.7" }}>
                  <span>Valorização de materiais de qualidade e atenção aos equipamentos utilizados nas soluções de energia solar.</span>
                </p>
              </div>
              <div>
                <p style={{ fontSize: "0.75rem", fontWeight: "700", color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>03.</p>
                <h3 className="titulo-secao" style={{ marginBottom: "0.75rem" }}>Valores</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--color-primary)", lineHeight: "1.7" }}>
                  <span>Comprometimento, honestidade e profissionalismo, características destacadas pelos clientes nas avaliações da empresa.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out", backgroundColor: "rgb(255, 255, 255)", borderTop: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
          <div className={"\x63ontainer section-pad"}>
            <div className="sobre-2col">
              <div>
                <h2 id="sobre" className="titulo-secao" style={{ marginBottom: "1.25rem" }}>Sobre a Energisa Solar</h2>
                <p style={{ fontSize: "0.95rem", color: "var(--color-primary)", lineHeight: "1.7" }}>A Energisa Solar é uma empresa do segmento de equipamentos e soluções de energia, localizada no Centro de Florianópolis, em Santa Catarina. Seu trabalho está relacionado a sistemas fotovoltaicos, equipamentos e instalações de energia solar, buscando oferecer atendimento próximo, materiais de qualidade e profissionalismo. Entre em contato para conhecer as opções disponíveis e solicitar um orçamento gratuito.</p>
              </div>
              <div style={{ borderRadius: "6px", overflow: "hidden" }}>
                <div style={{ position: "relative", width: "100%", overflow: "hidden", aspectRatio: "4 / 3" }}>
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "1", transition: "opacity 0.7s" }} alt="Vista aérea de instalação de painéis solares" loading="lazy" decoding="async" src="/images/energisa-sobre-01.jpg" />
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.7s" }} alt="Técnico instalando a estrutura dos painéis solares" loading="lazy" decoding="async" src="/images/energisa-sobre-02.jpg" />
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.7s" }} alt="Inversor solar instalado na parede" loading="lazy" decoding="async" src="/images/energisa-sobre-03.jpg" />
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "1", transition: "opacity 0.7s" }} alt="Painéis solares organizados junto ao jardim" loading="lazy" decoding="async" src="/images/energisa-sobre-04.jpg" />
                  <div style={{ position: "absolute", bottom: "0.75rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.4rem", zIndex: "2" }}>
                    <button style={{ width: "20px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgb(255, 255, 255)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 1" data-site-import-responsive="64" />
                    <button style={{ width: "7px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.55)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 2" />
                    <button style={{ width: "7px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.55)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 3" />
                    <button style={{ width: "20px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgb(255, 255, 255)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out", backgroundColor: "rgb(255, 255, 255)", borderTop: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
          <div className={"\x63ontainer section-pad"}>
            <div className="sobre-2col">
              <div style={{ borderRadius: "6px", overflow: "hidden" }}>
                <div style={{ position: "relative", width: "100%", overflow: "hidden", aspectRatio: "4 / 3" }}>
                  <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "contain", color: "transparent", opacity: "1", transition: "opacity 0.7s" }} alt="Logotipo da Energisa Solar" loading="lazy" decoding="async" src="/logo-energisa-solar.png" />
                </div>
              </div>
              <div>
                <h2 id="solucoes" className="titulo-secao" style={{ marginBottom: "1.25rem" }}>Soluções em energia solar</h2>
                <p style={{ fontSize: "0.95rem", color: "var(--color-primary)", lineHeight: "1.7" }}>
                  A Energisa Solar trabalha com equipamentos e soluções relacionados à energia solar. Conheça opções de painéis solares, inversores e componentes utilizados em sistemas fotovoltaicos. Entre em contato para conhecer as opções disponíveis e solicitar um orçamento gratuito.
                </p>
                <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "1.25rem", padding: "0.75rem 1.5rem", borderRadius: "6px", backgroundColor: "var(--color-primary)", color: "white", fontWeight: "700", textDecoration: "none" }}>Quero solicitar meu orçamento gratuito</a>
              </div>
            </div>
          </div>
        </div>
        <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out" } as CSSProperties}>
          <div className="sobre-evento">
            <div style={{ position: "relative", width: "100%", overflow: "hidden", height: "100%" }}>
              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "1", transition: "opacity 0.7s" }} alt="Fileira de painéis solares em uma encosta" loading="lazy" decoding="async" src="/images/energisa-destaque-01.jpg" />
              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.7s" }} alt="Painéis solares instalados em telhado metálico" loading="lazy" decoding="async" src="/images/energisa-destaque-02.jpg" />
              <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.7s" }} alt="Instalação de painéis solares em laje com vista da cidade" loading="lazy" decoding="async" src="/images/energisa-destaque-03.jpg" />
              <div style={{ position: "absolute", bottom: "0.75rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.4rem", zIndex: "2" }}>
                <button style={{ width: "20px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgb(255, 255, 255)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 1" data-site-import-responsive="93" />
                <button style={{ width: "7px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.55)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 2" />
                <button style={{ width: "7px", height: "7px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.55)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label="Ir para foto 3" />
              </div>
            </div>
          </div>
        </div>
        <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out", padding: "4rem 0px", backgroundColor: "rgb(255, 255, 255)", borderTop: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
          <div className={"\x63ontainer"}>
            <h2 id="projetos" className="titulo-secao" style={{ marginBottom: "2rem" }}>Projetos e instalações</h2>
            <div className="trein-grid">
              <div style={{ perspective: "1000px", cursor: "pointer" } as CSSProperties}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", transformStyle: "preserve-3d", transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)", transform: "rotateY(0deg)" } as CSSProperties}>
                  <div style={{ position: "absolute", inset: "0px", backfaceVisibility: "hidden", borderRadius: "6px", overflow: "hidden", backgroundColor: "rgb(255, 255, 255)", border: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Trilhos e microinversores de um sistema fotovoltaico" draggable="false" loading="lazy" decoding="async" src="/images/energisa-projeto-01.jpg" />
                  </div>
                  <div style={{ position: "absolute", inset: "0px", backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: "6px", backgroundColor: "var(--color-accent)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.5rem", gap: "1rem" } as CSSProperties}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(255, 255, 255, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)" }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                    </div>
                    <p style={{ fontSize: "1rem", fontWeight: "700", color: "rgb(255, 255, 255)", lineHeight: "1.3", margin: "0px", textAlign: "center" }}>Instalações fotovoltaicas</p>
                  </div>
                </div>
              </div>
              <div style={{ perspective: "1000px", cursor: "pointer" } as CSSProperties}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", transformStyle: "preserve-3d", transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)", transform: "rotateY(0deg)" } as CSSProperties}>
                  <div style={{ position: "absolute", inset: "0px", backfaceVisibility: "hidden", borderRadius: "6px", overflow: "hidden", backgroundColor: "rgb(255, 255, 255)", border: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Vista aérea de instalação fotovoltaica" draggable="false" loading="lazy" decoding="async" src="/images/energisa-projeto-02.jpg" />
                  </div>
                  <div style={{ position: "absolute", inset: "0px", backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: "6px", backgroundColor: "var(--color-accent)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.5rem", gap: "1rem" } as CSSProperties}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(255, 255, 255, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)" }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M3 21h18" />
                        <path d="M5 21V7l7-4 7 4v14" />
                        <path d="M9 21v-4h6v4" />
                        <rect x="10" y="10" width="1.5" height="1.5" />
                        <rect x="12.5" y="10" width="1.5" height="1.5" />
                        <rect x="10" y="14" width="1.5" height="1.5" />
                        <rect x="12.5" y="14" width="1.5" height="1.5" />
                      </svg>
                    </div>
                    <p style={{ fontSize: "1rem", fontWeight: "700", color: "rgb(255, 255, 255)", lineHeight: "1.3", margin: "0px", textAlign: "center" }}>Estruturas para painéis solares</p>
                  </div>
                </div>
              </div>
              <div style={{ perspective: "1000px", cursor: "pointer" } as CSSProperties}>
                <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 1", transformStyle: "preserve-3d", transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)", transform: "rotateY(0deg)" } as CSSProperties}>
                  <div style={{ position: "absolute", inset: "0px", backfaceVisibility: "hidden", borderRadius: "6px", overflow: "hidden", backgroundColor: "rgb(255, 255, 255)", border: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Painéis solares instalados com vista para o mar" draggable="false" loading="lazy" decoding="async" src="/images/energisa-projeto-03.jpg" />
                  </div>
                  <div style={{ position: "absolute", inset: "0px", backfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: "6px", backgroundColor: "var(--color-accent)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "1.5rem", gap: "1rem" } as CSSProperties}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "50%", backgroundColor: "rgba(255, 255, 255, 0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)" }}>
                      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                      </svg>
                    </div>
                    <p style={{ fontSize: "1rem", fontWeight: "700", color: "rgb(255, 255, 255)", lineHeight: "1.3", margin: "0px", textAlign: "center" }}>Sistemas de energia solar</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out", backgroundColor: "rgb(255, 255, 255)", borderTop: "1px solid rgb(229, 231, 235)" } as CSSProperties}>
          <div className={"\x63ontainer section-pad"}>
            <div className="atuacao-grid">
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.25rem" }}>
                <h2 id="localizacao" className="titulo-secao">Onde estamos</h2>
                <p style={{ fontSize: "0.95rem", color: "var(--color-primary)", lineHeight: "1.7" }}>
                  A Energisa Solar está localizada no Centro de Florianópolis, em Santa Catarina. Entre em contato para conhecer nossas soluções e solicitar um orçamento.
                </p>
                <div>
                  <p style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", marginBottom: "0.75rem" }}>Orçamento gratuito pelo WhatsApp</p>
                  <a href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", padding: "0.75rem 2rem", borderRadius: "6px", backgroundColor: "var(--color-secondary)", color: "rgb(255, 255, 255)", fontSize: "1rem", fontWeight: "700", textDecoration: "none" }}>Quero solicitar meu orçamento</a>
                </div>
              </div>
              <div className="atuacao-mapa">
                <iframe title="Localização da Energisa Solar em Florianópolis" src={GOOGLE_MAPS_EMBED_URL} width="100%" height="400" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ border: "0px", borderRadius: "6px", minHeight: "300px" }} />
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", marginTop: "0.75rem", color: "var(--color-primary)", fontWeight: "700" }}>Abrir no Google Maps</a>
                
              </div>
            </div>
          </div>
        </div>

      </div>
      <ImportedFooter />
      {whatsAppOpen && <div style={{ position: "fixed", bottom: "calc(90px + 5rem)", right: "1.5rem", zIndex: "49", animation: "0.3s ease-out 0s 1 normal none running wppFadeUp", transition: "bottom 0.3s" } as CSSProperties}>
        <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "12px 12px 0px", padding: "0.75rem 1rem", boxShadow: "rgba(0, 0, 0, 0.12) 0px 4px 20px", maxWidth: "220px", position: "relative" }}>
          <button style={{ position: "absolute", top: "-8px", left: "-8px", width: "20px", height: "20px", borderRadius: "50%", backgroundColor: "var(--color-gray)", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "10px", lineHeight: "1", padding: "0px" } as CSSProperties} onClick={() => setWhatsAppOpen(false)} aria-label="Fechar mensagem do WhatsApp">✕</button>
          <p style={{ fontSize: "0.7rem", fontWeight: "700", color: "rgb(37, 211, 102)", marginBottom: "0.25rem" }}>Energisa Solar</p>
          <p style={{ fontSize: "0.875rem", color: "var(--color-dark)", margin: "0px", lineHeight: "1.4" }}>Olá! Como podemos ajudar com seu orçamento? 👋</p>
          <div style={{ position: "absolute", bottom: "-8px", right: "12px", width: "0px", height: "0px", borderLeft: "8px solid transparent", borderRight: "0px solid transparent", borderTop: "8px solid rgb(255, 255, 255)" } as CSSProperties} />
        </div>
      </div>}
      <button onClick={() => window.open(CHECKOUT_URL, "_blank", "noopener,noreferrer")} aria-expanded={whatsAppOpen} style={{ position: "fixed", bottom: "calc(90px + 1.5rem)", right: "1.5rem", zIndex: "50", width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "rgb(37, 211, 102)", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "rgba(37, 211, 102, 0.4) 0px 4px 12px", transition: "transform 0.2s, bottom 0.3s" } as CSSProperties} aria-label="Solicitar orçamento pelo WhatsApp">
        <svg width="28" height="28" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </button>
      {!cookieAccepted && <div className="cookie-banner [bottom:0px]" role="alert" aria-live="polite">
        <p className="cookie-texto">Este site utiliza cookies para melhorar sua experiência. <a className="underline" href="#localizacao">Entre em contato</a>.</p>
        <button className="cookie-btn [cursor:pointer]" onClick={() => setCookieAccepted(true)}>Entendi</button>
      </div>}
    </>
  );
}


function ImportedHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const light = !scrolled && !mobileOpen;
  const navColor = light ? "rgb(255, 255, 255)" : "var(--color-primary)";
  const links = [
    ["#inicio", "Início"],
    ["#sobre", "Sobre"],
    ["#solucoes", "Soluções"],
    ["#projetos", "Projetos"],
    ["#localizacao", "Localização"],
  ] as const;

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const navLink = (href: string, label: string) => (
    <a
      key={href}
      className="nav-link-hover"
      onClick={() => setMobileOpen(false)}
      style={{
        display: "block",
        fontSize: "0.875rem",
        fontWeight: href === "#inicio" ? "700" : "600",
        color: href === "#inicio" ? "var(--color-accent)" : navColor,
        textDecoration: "none",
        transition: "color 0.2s",
      }}
      href={href}
    >
      {label}
    </a>
  );

  return (
    <header
      style={{
        backgroundColor: light ? "transparent" : "rgb(255, 255, 255)",
        borderBottom: light ? "1px solid transparent" : "1px solid rgba(0, 0, 0, 0.07)",
        position: "fixed",
        top: "0px",
        left: "0px",
        right: "0px",
        zIndex: "100",
        transition: "background-color 0.5s ease-in-out, border-color 0.5s ease-in-out",
      } as CSSProperties}
    >
      <div className="container">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          <a
            style={{ display: "flex", alignItems: "center", flexShrink: "0", textDecoration: "none" }}
            aria-label="Energisa Solar — início"
            href="#inicio"
          >
            <img src="/logo-energisa-solar.png" alt="Energisa Solar" style={{ display: "block", width: "auto", height: "42px", maxWidth: "220px", objectFit: "contain" }} />
          </a>
          <nav className="nav-desktop" style={{ alignItems: "center", gap: "1.5rem" }}>
            {links.map(([href, label]) => navLink(href, label))}
            <a
              style={{ padding: "0.5rem 1rem", borderRadius: "0.375rem", fontSize: "0.875rem", fontWeight: "700", color: "rgb(255, 255, 255)", backgroundColor: "var(--color-primary)", textDecoration: "none", whiteSpace: "nowrap" }}
              href={CHECKOUT_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Solicitar orçamento
            </a>
          </nav>
          <button
            className="nav-hamburguer"
            onClick={() => setMobileOpen((open) => !open)}
            style={{ padding: "0.5rem", background: "none", border: "0", cursor: "pointer", alignItems: "center", justifyContent: "center" }}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
          >
            <svg style={{ width: "24px", height: "24px", color: navColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="nav-mobile-menu" style={{ borderTop: "1px solid rgb(240,240,240)", padding: "1rem 1rem 1.5rem", flexDirection: "column", backgroundColor: "rgb(255,255,255)" }}>
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              style={{ display: "block", fontSize: "0.9375rem", fontWeight: "600", color: "var(--color-primary)", textDecoration: "none", padding: "0.75rem 0.5rem", borderBottom: "1px solid var(--color-gray-light)" }}
            >
              {label}
            </a>
          ))}
          <a href={CHECKOUT_URL} rel="noopener noreferrer" target="_blank" style={{ marginTop: "1rem", display: "block", textAlign: "center", padding: "0.625rem 1rem", borderRadius: "6px", fontSize: "0.9rem", fontWeight: "700", color: "rgb(255,255,255)", backgroundColor: "var(--color-secondary)", textDecoration: "none" }}>
            Solicitar orçamento pelo WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

function ImportedSection() {
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => current === 0 ? 1 : 0), 6000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <section id="inicio" style={{ position: "relative", height: "100svh", minHeight: "500px", display: "flex", alignItems: "center", overflow: "hidden", backgroundColor: "rgb(26, 26, 26)" }}>
      <img className="hero-img" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent", opacity: slide === 0 ? "1" : "0", transition: "opacity 0.8s" } as CSSProperties} alt="Sistema de energia solar em residência com telhado vermelho" decoding="async" fetchPriority="high" loading="eager" src="/images/energisa-hero-01.jpg" />
      <img className="hero-img" style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", objectPosition: "center center", color: "transparent", opacity: slide === 1 ? "1" : "0", transition: "opacity 0.8s" } as CSSProperties} alt="Painéis solares com vista panorâmica da cidade" loading="lazy" decoding="async" src="/images/energisa-hero-02.jpg" />
      <div className="hero-overlay-mobile" style={{ position: "absolute", inset: "0px", backgroundColor: "rgba(0, 0, 0, 0.35)", zIndex: "1" }} />
      <div className="hero-section-wrap" style={{ position: "relative", zIndex: "2", width: "100%", height: "100%", display: "flex", alignItems: "center" }}>
        <div className="hero-content" style={{ width: "100%", maxWidth: "680px", margin: "0px auto", textAlign: "center", padding: "0px 1.25rem" }}>
          <p style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", fontWeight: "400", color: "rgb(255, 255, 255)", lineHeight: "1.2", marginBottom: "1.25rem" }}>
            <span>Energia solar para </span>
            <strong>transformar</strong>
            <span> sua forma de</span>
            <br />
            <strong>consumir energia.</strong>
          </p>
          <p style={{ fontSize: "clamp(0.9rem, 2vw, 1.1rem)", color: "rgba(255, 255, 255, 0.85)", lineHeight: "1.7", margin: "0px" }}>Equipamentos e soluções em energia solar com atendimento em Florianópolis.</p>
          <a className="energisa-cta" href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer">Quero solicitar meu orçamento gratuito</a>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.5rem", zIndex: "2" }}>
        {[0, 1].map((item) => <button key={item} onClick={() => setSlide(item)} style={{ width: slide === item ? "24px" : "8px", height: "8px", borderRadius: "4px", border: "0", backgroundColor: slide === item ? "rgb(255,255,255)" : "rgba(255,255,255,0.5)", cursor: "pointer", padding: "0px", transition: "0.3s" } as CSSProperties} aria-label={`Ir para slide ${item + 1}`} aria-pressed={slide === item} />)}
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer style={{ backgroundColor: "var(--color-primary)", color: "rgb(255, 255, 255)" }}>
      <div className={"\x63ontainer"} style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="footer-grid">
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Navegação</p>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#inicio">Início</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#sobre">Sobre</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#solucoes">Soluções</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#projetos">Projetos</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#localizacao">Localização</a>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Contato</p>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer">WhatsApp: (48) 99108-8678</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#localizacao">Av. Hercílio Luz, 639, sala 1104</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram: @energisasolarsc</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href={CHECKOUT_URL} target="_blank" rel="noopener noreferrer">Solicitar orçamento pelo WhatsApp</a>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Soluções</p>
            <div className="footer-solucoes">
              <div className="footer-solucoes-col">
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#solucoes">Equipamentos solares</a>
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#solucoes">Painéis e inversores</a>
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#solucoes">Componentes fotovoltaicos</a>
              </div>
              <div className="footer-solucoes-col">
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#solucoes">Orçamento gratuito</a>
              </div>
            </div>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Siga a Energisa Solar</p>
            <div style={{ display: "flex", gap: "0.625rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a className="footer-social-icon [flex-shrink:0]" aria-label="Instagram da Energisa Solar" href={INSTAGRAM_URL} rel="noopener noreferrer" target="_blank">
                <svg style={{ width: "20px", height: "20px", fill: "var(--color-primary)", display: "block" }} viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              
              
              
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-bottom-lado" style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", margin: "0px" }}>© 2026 Energisa Solar. Todos os direitos reservados.</p>
          <a style={{ display: "inline-flex", alignItems: "center" }} aria-label="Energisa Solar — início" href="#inicio">
            <img src="/logo-energisa-solar.png" alt="Energisa Solar" style={{ display: "block", width: "auto", height: "34px", maxWidth: "190px", objectFit: "contain" }} />
          </a>
          <div className="footer-bottom-lado direita" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/fale-conosco.css?raw";

export const Route = createFileRoute("/fale-conosco")({
  head: () => ({ meta: [{ title: "Fale Conosco | Viener" }] }),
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
      <div style={{ backgroundColor: "var(--color-light)", minHeight: "80vh" }}>
        <div className={"\x63ontainer section-pad"}>
          <div style={{ marginBottom: "2rem" }}>
            <h1 className="titulo-hero" style={{ marginBottom: "0.5rem" }}>Entre em <strong style={{ color: "var(--color-accent)" }}>contato!</strong></h1>
            <p className="texto-body">Nossa equipe está pronta para ajudar você a encontrar a melhor solução em energia solar.</p>
          </div>
          <div className="fale-grid">
            <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out, transform 500ms ease-out" } as CSSProperties}>
              <div className="fale-form-sticky">
                <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", padding: "1.5rem", boxShadow: "rgba(0, 0, 0, 0.06) 0px 1px 4px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Nome completo *</label>
                      <input style={{ width: "100%", padding: "0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(26, 26, 26)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit" }} type="text" placeholder="Seu nome completo" defaultValue="" />
                    </div>
                    <div className="lead-row-2">
                      <div>
                        <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Telefone *</label>
                        <input style={{ width: "100%", padding: "0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(26, 26, 26)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit" }} type="tel" placeholder="(00) 00000-0000" defaultValue="" />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>E-mail *</label>
                        <input style={{ width: "100%", padding: "0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(26, 26, 26)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit" }} type="email" placeholder="seu@email.com" defaultValue="" />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Você é *</label>
                      <div style={{ position: "relative", width: "100%" }}>
                        <button style={{ width: "100%", padding: "0.625rem 2.25rem 0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(118, 118, 118)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit", textAlign: "left", cursor: "pointer", opacity: "1", transition: "border-color 0.15s" } as CSSProperties} type="button">Selecione...</button>
                        <svg style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%) rotate(0deg)", pointerEvents: "none", transition: "transform 0.2s" }} width="14" height="14" fill="none" stroke="#767676" strokeWidth="2.5" viewBox="0 0 24 24">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Com qual setor deseja falar? *</label>
                      <div style={{ display: "flex", gap: "0.75rem" }}>
                        <button className="setor-btn [cursor:pointer] [font-family:inherit]" type="button">Comercial</button>
                        <button className="setor-btn [cursor:pointer] [font-family:inherit]" type="button">Suporte Técnico</button>
                        <button className="setor-btn [cursor:pointer] [font-family:inherit]" type="button">Recepção</button>
                      </div>
                    </div>
                    <div className="lead-row-estado">
                      <div>
                        <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Estado *</label>
                        <div style={{ position: "relative", width: "100%" }}>
                          <button style={{ width: "100%", padding: "0.625rem 2.25rem 0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(118, 118, 118)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit", textAlign: "left", cursor: "pointer", opacity: "1", transition: "border-color 0.15s" } as CSSProperties} type="button">UF</button>
                          <svg style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%) rotate(0deg)", pointerEvents: "none", transition: "transform 0.2s" }} width="14" height="14" fill="none" stroke="#767676" strokeWidth="2.5" viewBox="0 0 24 24">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Cidade *</label>
                        <div style={{ position: "relative", width: "100%" }}>
                          <button style={{ width: "100%", padding: "0.625rem 2.25rem 0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(118, 118, 118)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit", textAlign: "left", cursor: "not-allowed", opacity: "0.6", transition: "border-color 0.15s" } as CSSProperties} type="button" disabled>Selecione o estado primeiro</button>
                          <svg style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%) rotate(0deg)", pointerEvents: "none", transition: "transform 0.2s" }} width="14" height="14" fill="none" stroke="#767676" strokeWidth="2.5" viewBox="0 0 24 24">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-primary)", marginBottom: "0.375rem" }}>Mensagem *</label>
                      <textarea style={{ width: "100%", padding: "0.625rem 0.875rem", borderRadius: "6px", border: "1.5px solid rgb(229, 231, 235)", fontSize: "0.875rem", color: "rgb(26, 26, 26)", outline: "none", boxSizing: "border-box", backgroundColor: "rgb(255, 255, 255)", fontFamily: "inherit", minHeight: "100px", resize: "vertical" }} placeholder="Como podemos ajudar?" />
                    </div>
                    <button style={{ width: "100%", padding: "0.875rem", borderRadius: "6px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgb(37, 211, 102)", color: "rgb(255, 255, 255)", fontSize: "0.875rem", fontWeight: "700", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" } as CSSProperties}><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>Enviar e continuar no WhatsApp</button>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out 150ms, transform 500ms ease-out 150ms" } as CSSProperties}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", height: "100%" }}>
                <div style={{ flex: "1 1 0%", minHeight: "260px" }}>
                  <div style={{ position: "relative", width: "100%", height: "100%", minHeight: "260px", borderRadius: "6px", overflow: "hidden" }}>
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "1", transition: "opacity 0.8s" }} alt="Viener Solar" loading="lazy" decoding="async" sizes="(min-width: 768px) 50vw, 100vw" srcSet="/site-assets/b609fddb9c7b5cb4.webp 384w, /site-assets/692ce5f3b8b130d6.webp 640w, /site-assets/93146f0ebd34a977.webp 750w, /site-assets/a5e3a5902338c4c2.webp 828w, /site-assets/8295a5838c50c6b8.webp 1080w, /site-assets/d076aba643385b7e.webp 1200w, /site-assets/d6f6b1bd6f050b23.webp 1920w, /site-assets/d6f6b1bd6f050b23.webp 2048w, /site-assets/d6f6b1bd6f050b23.webp 3840w" src="/site-assets/d6f6b1bd6f050b23.webp" />
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.8s" }} alt="Viener Solar" loading="lazy" decoding="async" sizes="(min-width: 768px) 50vw, 100vw" srcSet="/site-assets/b484cd5249afba75.webp 384w, /site-assets/ad2251c2a533c344.webp 640w, /site-assets/891e930d4e5fdc50.webp 750w, /site-assets/df379f4b949bc27d.webp 828w, /site-assets/5bb1936b3bb6f06b.webp 1080w, /site-assets/5ece331dc06f8292.webp 1200w, /site-assets/504814b7fe31b962.webp 1920w, /site-assets/504814b7fe31b962.webp 2048w, /site-assets/504814b7fe31b962.webp 3840w" src="/site-assets/504814b7fe31b962.webp" />
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.8s" }} alt="Viener Solar" loading="lazy" decoding="async" sizes="(min-width: 768px) 50vw, 100vw" srcSet="/site-assets/68bf1fb94708b65c.webp 384w, /site-assets/d0a4e94f857077a4.webp 640w, /site-assets/734905c31ac79cfa.webp 750w, /site-assets/7d1e752e78388ac7.webp 828w, /site-assets/701d6c4cf1b8e804.webp 1080w, /site-assets/6e527d714f6d26b6.webp 1200w, /site-assets/88012f93c9c7180c.webp 1920w, /site-assets/88012f93c9c7180c.webp 2048w, /site-assets/88012f93c9c7180c.webp 3840w" src="/site-assets/88012f93c9c7180c.webp" />
                    <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent", opacity: "0", transition: "opacity 0.8s" }} alt="Viener Solar" loading="lazy" decoding="async" sizes="(min-width: 768px) 50vw, 100vw" srcSet="/site-assets/e457481225a6d180.webp 384w, /site-assets/7ca15c0f07e00243.webp 640w, /site-assets/0e1d88e1d84892d7.webp 750w, /site-assets/3fbb59f704c3fd37.webp 828w, /site-assets/e559be3286c2b5d9.webp 1080w, /site-assets/049d7ecb397e9715.webp 1200w, /site-assets/81c1c4210ede1f4a.webp 1920w, /site-assets/81c1c4210ede1f4a.webp 2048w, /site-assets/81c1c4210ede1f4a.webp 3840w" src="/site-assets/81c1c4210ede1f4a.webp" />
                    <div style={{ position: "absolute", inset: "0px", background: "linear-gradient(to top, rgba(0, 0, 0, 0.3) 0%, transparent 60%)" }} />
                    <div style={{ position: "absolute", bottom: "1rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "6px", zIndex: "2" }}>
                      <button style={{ width: "20px", height: "8px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgb(255, 255, 255)", cursor: "pointer", padding: "0px", transition: "width 0.3s" } as CSSProperties} />
                      <button style={{ width: "8px", height: "8px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.4)", cursor: "pointer", padding: "0px", transition: "width 0.3s" } as CSSProperties} />
                      <button style={{ width: "8px", height: "8px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.4)", cursor: "pointer", padding: "0px", transition: "width 0.3s" } as CSSProperties} />
                      <button style={{ width: "8px", height: "8px", borderRadius: "4px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "rgba(255, 255, 255, 0.4)", cursor: "pointer", padding: "0px", transition: "width 0.3s" } as CSSProperties} />
                    </div>
                  </div>
                </div>
                <div className="cards-info">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", padding: "1.25rem 1rem", boxShadow: "rgba(0, 0, 0, 0.06) 0px 1px 4px", textAlign: "center" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "rgb(37, 211, 102)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0px auto 0.625rem" }}>
                      <svg width="18" height="18" fill="#ffffff" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <p style={{ fontSize: "0.875rem", fontWeight: "700", color: "var(--color-primary)", marginBottom: "0.25rem" }}>WhatsApp</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", lineHeight: "1.5" }}>Atendimento rápido pelo WhatsApp</p>
                  </div>
                  <a className="card-contatos-link no-underline" style={{ textAlign: "center" }} href="/contatos">
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0px auto 0.625rem" }}>
                      <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </div>
                    <p style={{ fontSize: "0.875rem", fontWeight: "700", color: "var(--color-primary)", marginBottom: "0.25rem" }}>Contatos</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", lineHeight: "1.5" }}>Conheça outros setores</p>
                    <span className="card-contatos-botao">Ver contatos</span>
                  </a>
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", padding: "1.25rem 1rem", boxShadow: "rgba(0, 0, 0, 0.06) 0px 1px 4px", textAlign: "center" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0px auto 0.625rem" }}>
                      <svg width="18" height="18" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <p style={{ fontSize: "0.875rem", fontWeight: "700", color: "var(--color-primary)", marginBottom: "0.25rem" }}>Horário</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", lineHeight: "1.5" }}>Seg a Sex: 07:30 às 11:45 - 13:15 às 17:30</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ImportedFooter />
      {!cookieAccepted && <div className="cookie-banner [bottom:0px]" role="alert" aria-live="polite">
        <p className="cookie-texto">Este site utiliza cookies e coleta dados de navegação para melhorar sua experiência. Nenhum dado pessoal sensível é coletado. <a className="underline" href="/politica-de-privacidade">Saiba mais</a>.</p>
        <button className="cookie-btn [cursor:pointer]" onClick={() => setCookieAccepted(true)}>Entendi</button>
      </div>}
    </>
  );
}

function ImportedHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = false;
  const active = "/fale-conosco";
  const light = home && !scrolled && !mobileOpen;
  const navColor = light ? "rgb(255, 255, 255)" : "var(--color-primary)";
  const links = [
    ["/", "Home"], ["/equipamentos", "Equipamentos"], ["/blog", "Blog"],
    ["/fale-conosco", "Fale Conosco"], ["/trabalhe-conosco", "Trabalhe Conosco"],
  ];
  const solutions = [["/solucoes/finame", "Finame"], ["/solucoes/on-grid", "On-grid"], ["/solucoes/off-grid", "Off-grid"], ["/solucoes/hibrido", "Híbrido"], ["/solucoes/bess", "BESS"]];
  useEffect(() => {
    if (!home) return;
    const update = () => setScrolled(window.scrollY > 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);
  const navLink = (href: string, label: string) => (
    <a key={href} className="nav-link-hover" onClick={() => setMobileOpen(false)} style={{ display: "block", fontSize: "0.875rem", fontWeight: active === href ? "700" : "600", color: active === href ? "var(--color-accent)" : navColor, textDecoration: "none", transition: "color 0.2s" } as CSSProperties} href={href}>{label}</a>
  );
  return (
    <header style={{ backgroundColor: light ? "transparent" : "rgb(255, 255, 255)", borderBottom: light ? "1px solid transparent" : "1px solid rgba(0, 0, 0, 0.07)", position: home ? "fixed" : "sticky", top: "0px", left: "0px", right: "0px", zIndex: "100", transition: "background-color 0.5s ease-in-out, border-color 0.5s ease-in-out" } as CSSProperties}>
      <div className={"\x63ontainer"}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          <a style={{ display: "flex", alignItems: "center", flexShrink: "0" }} aria-label="Viener Solar — página inicial" href="/">
            <svg style={{ height: "36px", width: "auto", flexShrink: "0" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 171.09 119.94"><path fill="#fd7210" d="M55.99,118.08h64.47c16.87-32.72,33.75-65.45,50.62-98.17h-64.47c-16.87,32.72-33.75,65.45-50.62,98.17" /><path fill="#fbba15" d="M115.09,101.21H50.62C33.75,68.48,16.87,35.76,0,3.03h64.47c16.87,32.73,33.75,65.45,50.62,98.18" /></svg>
          </a>
          <nav className="nav-desktop" style={{ alignItems: "center", gap: "1.5rem" }}>
            {links.slice(0, 2).map(([href, label]) => navLink(href as string, label as string))}
            <button className="nav-link-hover" onClick={() => setSolutionsOpen((open) => !open)} aria-expanded={solutionsOpen} style={{ display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.875rem", fontWeight: "600", color: solutionsOpen ? "var(--color-accent)" : navColor, background: "none", border: "0", cursor: "pointer", padding: "0px" } as CSSProperties}>Soluções<svg style={{ width: "16px", height: "16px", transform: solutionsOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg></button>
            {links.slice(2).map(([href, label]) => navLink(href as string, label as string))}
            <a style={{ padding: "0.5rem 1rem", borderRadius: "0.375rem", fontSize: "0.875rem", fontWeight: "700", color: "rgb(255, 255, 255)", backgroundColor: "var(--color-primary)", textDecoration: "none", whiteSpace: "nowrap" }} href="https://plataforma.viener.com.br" rel="noopener noreferrer" target="_blank">Plataforma</a>
          </nav>
          <button className="nav-hamburguer" onClick={() => setMobileOpen((open) => !open)} style={{ padding: "0.5rem", background: "none", border: "0", cursor: "pointer", alignItems: "center", justifyContent: "center" }} aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={mobileOpen}>
            <svg style={{ width: "24px", height: "24px", color: navColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
          </button>
        </div>
      </div>
      {solutionsOpen && <div className="solutions-bar" style={{ position: "absolute", top: "64px", left: "0", right: "0", padding: "0.75rem 3rem", backgroundColor: light ? "rgba(255,255,255,0.12)" : "rgb(255,255,255)", borderTop: "1px solid rgba(128,128,128,0.2)", justifyContent: "space-between", gap: "1rem", boxShadow: light ? "none" : "0 4px 12px rgba(0,0,0,0.06)" } as CSSProperties}>{solutions.map(([href,label]) => <a key={href} href={href} onClick={() => setSolutionsOpen(false)} style={{ color: light ? "white" : "var(--color-primary)", fontSize: "0.875rem", textDecoration: "none" }}>{label}</a>)}</div>}
      {mobileOpen && <div className="nav-mobile-menu" style={{ borderTop: "1px solid rgb(240,240,240)", padding: "1rem 1rem 1.5rem", flexDirection: "column", backgroundColor: "rgb(255,255,255)" }}>
        {links.map(([href,label]) => <a key={href} href={href} onClick={() => setMobileOpen(false)} style={{ display: "block", fontSize: "0.9375rem", fontWeight: "600", color: active === href ? "var(--color-accent)" : "var(--color-primary)", textDecoration: "none", padding: "0.75rem 0.5rem", borderBottom: "1px solid var(--color-gray-light)" }}>{label}</a>)}
        <div style={{ borderBottom: "1px solid var(--color-gray-light)" }}><p style={{ fontSize: "0.9375rem", fontWeight: "600", color: "var(--color-primary)", padding: "0.75rem 0.5rem 0.5rem" }}>Soluções</p><div style={{ paddingLeft: "1rem", paddingBottom: "0.75rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>{solutions.map(([href,label]) => <a key={href} href={href} style={{ display: "block", fontSize: "0.875rem", fontWeight: "600", color: "var(--color-gray)", textDecoration: "none", padding: "0.35rem 0" }}>{label}</a>)}</div></div>
        <a href="https://plataforma.viener.com.br" rel="noopener noreferrer" target="_blank" style={{ marginTop: "1rem", display: "block", textAlign: "center", padding: "0.625rem 1rem", borderRadius: "6px", fontSize: "0.9rem", fontWeight: "700", color: "rgb(255,255,255)", backgroundColor: "var(--color-secondary)", textDecoration: "none" }}>Plataforma</a>
      </div>}
    </header>
  );
}

function ImportedFooter() {
  return (
    <footer style={{ backgroundColor: "var(--color-primary)", color: "rgb(255, 255, 255)" }}>
      <div className={"\x63ontainer"} style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
        <div className="footer-grid">
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Navegação</p>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/">Home</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/equipamentos">Equipamentos</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/blog">Blog</a>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Contatos</p>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/contatos">Contatos</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#">Fale conosco</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/trabalhe-conosco">Trabalhe conosco</a>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Soluções</p>
            <div className="footer-solucoes">
              <div className="footer-solucoes-col">
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/solucoes/on-grid">On-grid</a>
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/solucoes/off-grid">Off-grid</a>
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/solucoes/hibrido">Híbrido</a>
              </div>
              <div className="footer-solucoes-col">
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/solucoes/bess">BESS</a>
                <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/solucoes/finame">Finame</a>
              </div>
            </div>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Siga a Viener</p>
            <div style={{ display: "flex", gap: "0.625rem", justifyContent: "center", flexWrap: "wrap" }}>
              <a className="footer-social-icon [flex-shrink:0]" aria-label="Instagram" href="https://www.instagram.com/vienersolar/" rel="noopener noreferrer" target="_blank">
                <svg style={{ width: "20px", height: "20px", fill: "var(--color-primary)", display: "block" }} viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a className="footer-social-icon [flex-shrink:0]" aria-label="YouTube" href="https://www.youtube.com/@VienerSolar" rel="noopener noreferrer" target="_blank">
                <svg style={{ width: "20px", height: "20px", fill: "var(--color-primary)", display: "block" }} viewBox="0 0 24 24">
                  <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
                </svg>
              </a>
              <a className="footer-social-icon [flex-shrink:0]" aria-label="Facebook" href="https://www.facebook.com/vienersolar/" rel="noopener noreferrer" target="_blank">
                <svg style={{ width: "20px", height: "20px", fill: "var(--color-primary)", display: "block" }} viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a className="footer-social-icon [flex-shrink:0]" aria-label="LinkedIn" href="https://br.linkedin.com/company/vienersolar" rel="noopener noreferrer" target="_blank">
                <svg style={{ width: "20px", height: "20px", fill: "var(--color-primary)", display: "block" }} viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-bottom-lado" style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.65)", margin: "0px" }}>© 2026 Viener. Todos os direitos reservados.</p>
          <a style={{ display: "inline-flex" }} aria-label="Viener Solar — página inicial" href="/">
            <svg style={{ height: "28px", width: "auto" }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 704.42 119.94">
              <polygon fill="#ffffff" points="274.5 118.08 246.86 2.27 271.45 2.27 291.29 95.53 298.24 95.53 317.74 2.27 342.32 2.27 315.19 118.08 274.5 118.08" />
              <path fill="#ffffff" d="M354.02,2h22.72v19.33h-22.72V2ZM354.02,31.3h22.55v86.78h-22.55V31.3Z" />
              <path fill="#ffffff" d="M425.95,119.94c-9.38,0-16.82-1.58-22.3-4.75-5.48-3.16-9.41-7.97-11.78-14.41-2.37-6.44-3.56-14.52-3.56-24.25,0-10.51,1.5-19.1,4.49-25.77,2.99-6.67,7.37-11.61,13.14-14.84,5.76-3.22,12.89-4.83,21.37-4.83,12.55,0,22.01,3.17,28.4,9.5,6.39,6.33,9.58,16.33,9.58,30.01l-1.02,12.55h-53.24c.11,6.33,1.41,11.08,3.9,14.24,2.48,3.17,6.78,4.75,12.89,4.75,3.5,0,7.35-.09,11.53-.25,4.18-.17,8.33-.37,12.46-.59,4.12-.23,7.66-.45,10.6-.68l.51,15.77c-2.83.45-6.39.96-10.68,1.53-4.3.57-8.73,1.04-13.31,1.44-4.58.39-8.9.59-12.97.59M411.02,68.74h31.71c0-7.69-1.22-13.06-3.65-16.11-2.43-3.05-6.36-4.58-11.78-4.58s-9.36,1.59-12.12,4.75c-2.77,3.17-4.15,8.48-4.15,15.94Z" />
              <path fill="#ffffff" d="M476.98,118.08V32.96h22.55v5.43c1.81-1.13,4.01-2.23,6.61-3.31,2.6-1.07,5.34-2,8.22-2.8,2.88-.79,5.68-1.19,8.39-1.19,7.91,0,14.04,1.39,18.4,4.15,4.35,2.77,7.43,7.29,9.24,13.56,1.81,6.27,2.71,14.67,2.71,25.18v44.08h-22.72v-42.9c0-5.88-.34-10.6-1.02-14.16-.68-3.56-1.98-6.13-3.9-7.71-1.92-1.58-4.75-2.37-8.48-2.37-2.03,0-4.15.2-6.36.59-2.2.4-4.3.93-6.27,1.61-1.98.68-3.59,1.36-4.83,2.03v62.9h-22.55Z" />
              <path fill="#ffffff" d="M602.42,119.94c-9.38,0-16.82-1.58-22.3-4.75-5.48-3.16-9.41-7.97-11.78-14.41-2.37-6.44-3.56-14.52-3.56-24.25,0-10.51,1.5-19.1,4.49-25.77,2.99-6.67,7.37-11.61,13.14-14.84,5.77-3.22,12.89-4.83,21.36-4.83,12.55,0,22.01,3.17,28.4,9.5,6.39,6.33,9.58,16.33,9.58,30.01l-1.02,12.55h-53.24c.11,6.33,1.41,11.08,3.9,14.24,2.49,3.17,6.78,4.75,12.89,4.75,3.5,0,7.35-.09,11.53-.25,4.18-.17,8.33-.37,12.46-.59,4.12-.23,7.66-.45,10.6-.68l.51,15.77c-2.83.45-6.39.96-10.68,1.53-4.3.57-8.73,1.04-13.31,1.44-4.58.39-8.9.59-12.97.59M587.5,68.74h31.71c0-7.69-1.22-13.06-3.65-16.11-2.43-3.05-6.36-4.58-11.78-4.58s-9.35,1.59-12.12,4.75c-2.77,3.17-4.15,8.48-4.15,15.94Z" />
              <path fill="#ffffff" d="M653.93,118.08V32.96h22.55v10c1.92-1.47,4.29-3.02,7.12-4.66,2.83-1.64,5.91-3.16,9.24-4.58,3.33-1.41,6.53-2.34,9.58-2.8v21.87c-2.94.45-6.05,1.22-9.33,2.29-3.28,1.08-6.36,2.23-9.24,3.48-2.88,1.24-5.34,2.37-7.38,3.39v56.12h-22.55Z" />
              <path fill="#ec7220" d="M55.99,118.08h64.47c16.87-32.72,33.75-65.45,50.62-98.17h-64.47c-16.87,32.72-33.75,65.45-50.62,98.17" />
              <path fill="#f9b81a" d="M115.09,101.21H50.62C33.75,68.48,16.87,35.76,0,3.03h64.47c16.87,32.73,33.75,65.45,50.62,98.18" />
            </svg>
          </a>
          <div className="footer-bottom-lado direita" aria-hidden="true" />
        </div>
      </div>
    </footer>
  );
}

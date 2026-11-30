import { Children, cloneElement, isValidElement, useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blog.css?raw";

export const Route = createFileRoute("/blog")({
  beforeLoad: () => { throw redirect({ to: "/" }); },
  head: () => ({ meta: [{ title: "Blog | Viener" }, { name: "description", content: "Notícias, conteúdos técnicos e oportunidades para integradores e profissionais de energia solar." }, { property: "og:title", content: "Blog | Viener" }, { property: "og:description", content: "Notícias, conteúdos técnicos e oportunidades para integradores e profissionais de energia solar." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  staticData: { importedDocument: { html: { "className": "DsqLKa_variable", "lang": "pt-BR" }, body: {  } } },
  component: Index,
});

function Index() {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(true);
  const [category, setCategory] = useState("Todas as categorias");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  return (
    <>
      <style>{capturedCSS}</style>
      <div hidden />
      <ImportedHeader />
      <div className={"\x63ontainer"} style={{ paddingTop: "1.5rem", paddingBottom: "3rem" }}>
        <h1 className="titulo-hero [animation:0.5s_ease-out_0s_1_normal_both_running_fadeUp]" style={{ marginBottom: "1.5rem", transform: "translateY(0px)", opacity: "1" }}>Blog</h1>
        <h2 style={{ fontSize: "1.4rem", fontWeight: "700", color: "var(--color-primary)", marginBottom: "1rem" }}>Destaques</h2>
        <div className="blog-destaques-grid min-h-[380px]">
          <div className="destaque-principal">
            <a className="destaque-card" style={{ position: "relative", display: "block", width: "100%", height: "100%", borderRadius: "10px", textDecoration: "none", backgroundColor: "var(--color-primary)", transition: "box-shadow 0.2s, transform 0.2s" } as CSSProperties} href="/blog/como-o-integrador-pode-usar-as-tendencias-de-marketing-solar">
              <div style={{ position: "absolute", inset: "0px", borderRadius: "10px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Como o integrador pode usar as tendências de marketing solar" decoding="async" sizes="(min-width: 1024px) 55vw, 100vw" srcSet="/site-assets/44ad2436d51c6aa0.webp 384w, /site-assets/cf899c51ad7a2594.webp 640w, /site-assets/d3dc1e2c86a066ec.webp 750w, /site-assets/ab0106b46b48efde.webp 828w, /site-assets/da9577c46d984dd1.webp 1080w, /site-assets/820f8871c68ee58c.webp 1200w, /site-assets/dfd17c568eea9fa7.webp 1920w, /site-assets/dfd17c568eea9fa7.webp 2048w, /site-assets/dfd17c568eea9fa7.webp 3840w" src="/site-assets/dfd17c568eea9fa7.webp" />
                <div style={{ position: "absolute", inset: "0px", background: "linear-gradient(to top, rgba(20, 32, 26, 0.92) 0%, rgba(20, 32, 26, 0.55) 45%, rgba(20, 32, 26, 0.1) 100%)" }} />
              </div>
              <div className="dc-overlay" style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", padding: "1.75rem" }}>
                <span style={{ display: "inline-block", padding: "0.2rem 0.65rem", borderRadius: "6px", backgroundColor: "var(--color-secondary)", color: "rgb(255, 255, 255)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.6rem" }}>Apoio ao Integrador</span>
                <h3 className="dc-title swap" style={{ color: "rgb(255, 255, 255)", fontSize: "1.6rem", fontWeight: "700", lineHeight: "1.3", margin: "0px" }}>Como o integrador pode usar as tendências de marketing solar</h3>
                <p className="dc-resumo" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "0.9rem", lineHeight: "1.45" }}>O cliente pesquisa, compara e desconfia antes de pedir orçamento. A gente mostra as tendências de marketing que mais ajudam o integrador a ser encontrado, lembrado e escolhido na hora da decisão.</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.85)", marginTop: "0.3rem" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>14 de outubro de 2026</span>
                </div>
              </div>
            </a>
          </div>
          <div className="destaque-sec destaque-sec-1">
            <a className="destaque-card" style={{ position: "relative", display: "block", width: "100%", height: "100%", borderRadius: "10px", textDecoration: "none", backgroundColor: "var(--color-primary)", transition: "box-shadow 0.2s, transform 0.2s" } as CSSProperties} href="/blog/outubro-rosa-tarde-de-autoconhecimento-para-as-mulheres-da-viener">
              <div style={{ position: "absolute", inset: "0px", borderRadius: "10px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Outubro Rosa: tarde de autoconhecimento para as mulheres da Viener" loading="lazy" decoding="async" sizes="(min-width: 1024px) 35vw, 100vw" srcSet="/site-assets/3bbdacc339919c1c.webp 256w, /site-assets/980953c4d17fdccb.webp 384w, /site-assets/e02a4c56a4089ef4.webp 640w, /site-assets/1cdefab6877e1264.webp 750w, /site-assets/21547935db9ff0a8.webp 828w, /site-assets/472456812f143691.webp 1080w, /site-assets/c0346d17c19d7f78.webp 1200w, /site-assets/54d64c95fb6f6fec.webp 1920w, /site-assets/54d64c95fb6f6fec.webp 2048w, /site-assets/54d64c95fb6f6fec.webp 3840w" src="/site-assets/54d64c95fb6f6fec.webp" />
                <div style={{ position: "absolute", inset: "0px", background: "linear-gradient(to top, rgba(20, 32, 26, 0.92) 0%, rgba(20, 32, 26, 0.55) 45%, rgba(20, 32, 26, 0.1) 100%)" }} />
              </div>
              <div className="dc-overlay" style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", padding: "1.1rem" }}>
                <span style={{ display: "inline-block", padding: "0.2rem 0.65rem", borderRadius: "6px", backgroundColor: "var(--color-secondary)", color: "rgb(255, 255, 255)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.6rem" }}>DNA</span>
                <h3 className="dc-title swap" style={{ color: "rgb(255, 255, 255)", fontSize: "1.05rem", fontWeight: "700", lineHeight: "1.3", margin: "0px" }}>Outubro Rosa: tarde de autoconhecimento para as mulheres da Viener</h3>
                <p className="dc-resumo" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "0.8rem", lineHeight: "1.45" }}>Outubro Rosa na Viener foi tarde de conversa sobre autoconhecimento com a estudante de psicologia Juliana Assoni, e todas as mulheres da empresa participaram. Veja por que cuidar de quem faz a Viener acontecer também muda o atendimento que chega até você.</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.85)", marginTop: "0.3rem" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>06 de outubro de 2026</span>
                </div>
              </div>
            </a>
          </div>
          <div className="destaque-sec destaque-sec-2">
            <a className="destaque-card" style={{ position: "relative", display: "block", width: "100%", height: "100%", borderRadius: "10px", textDecoration: "none", backgroundColor: "var(--color-primary)", transition: "box-shadow 0.2s, transform 0.2s" } as CSSProperties} href="/blog/viener-conecta-como-ele-continua-mesmo-apos-o-encerramento-do-evento">
              <div style={{ position: "absolute", inset: "0px", borderRadius: "10px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Viener Conecta: Como ele continua, mesmo após o encerramento do evento" loading="lazy" decoding="async" sizes="(min-width: 1024px) 35vw, 100vw" srcSet="/site-assets/ed879e792d03e278.webp 256w, /site-assets/06f3b125b75b140e.webp 384w, /site-assets/bbeca323410500f4.webp 640w, /site-assets/3402912d7c03af7e.webp 750w, /site-assets/66d6a382fe831aca.webp 828w, /site-assets/b7b322d81adb70bf.webp 1080w, /site-assets/f4e4267ccb4f326a.webp 1200w, /site-assets/2933a079cf0fffbb.webp 1920w, /site-assets/2933a079cf0fffbb.webp 2048w, /site-assets/2933a079cf0fffbb.webp 3840w" src="/site-assets/2933a079cf0fffbb.webp" />
                <div style={{ position: "absolute", inset: "0px", background: "linear-gradient(to top, rgba(20, 32, 26, 0.92) 0%, rgba(20, 32, 26, 0.55) 45%, rgba(20, 32, 26, 0.1) 100%)" }} />
              </div>
              <div className="dc-overlay" style={{ position: "absolute", left: "0px", right: "0px", bottom: "0px", padding: "1.1rem" }}>
                <span style={{ display: "inline-block", padding: "0.2rem 0.65rem", borderRadius: "6px", backgroundColor: "var(--color-secondary)", color: "rgb(255, 255, 255)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.6rem" }}>Apoio ao Integrador</span>
                <h3 className="dc-title swap" style={{ color: "rgb(255, 255, 255)", fontSize: "1.05rem", fontWeight: "700", lineHeight: "1.3", margin: "0px" }}>Viener Conecta: Como ele continua, mesmo após o encerramento do evento</h3>
                <p className="dc-resumo" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "0.8rem", lineHeight: "1.45" }}>O Viener Conecta omeçou como um evento e funcionou tão bem que virou programa permanente. Toda semana um integrador diferente passa pela Viener para aprender a dimensionar sistemas híbridos com nosso suporte técnico. Quer participar do Conecta? Leia o artigo completo e venha até nós!</p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.85)", marginTop: "0.3rem" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>22 de setembro de 2026</span>
                </div>
              </div>
            </a>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1.4rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px" }}>Todas as notícias</h2>
          <div style={{ width: "100%", maxWidth: "220px", position: "relative", zIndex: "50" }}>
            <button style={{ width: "100%", padding: "0.75rem 2.5rem 0.75rem 1rem", borderRadius: "10px", border: "1.5px solid rgb(229, 231, 235)", outline: "none", fontSize: "0.95rem", backgroundColor: "rgb(255, 255, 255)", color: "var(--color-primary)", fontWeight: "400", boxSizing: "border-box", cursor: "pointer", textAlign: "left", transition: "border-color 0.2s", fontFamily: "inherit" } as CSSProperties} type="button" onClick={() => setCategoriesOpen((open) => !open)} aria-expanded={categoriesOpen}>{category}</button>
            <svg style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%) rotate(0deg)", pointerEvents: "none", transition: "transform 0.2s" }} width="14" height="14" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            {categoriesOpen && <div style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", right: "0", backgroundColor: "white", borderRadius: "10px", border: "1.5px solid var(--color-secondary)", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: "9999", overflow: "hidden" }}>{["Todas as categorias", "Mercado e Oportunidades", "Apoio ao Integrador", "DNA", "Educação Técnica", "Produtos e Especificações"].map((item) => <button key={item} type="button" onClick={() => { setCategory(item); setCategoriesOpen(false); }} style={{ width: "100%", padding: "0.75rem 1rem", border: "0", backgroundColor: category === item ? "var(--color-secondary)" : "white", color: category === item ? "white" : "var(--color-primary)", fontSize: "0.875rem", textAlign: "left", cursor: "pointer", fontFamily: "inherit" }}>{item}</button>)}</div>}
          </div>
        </div>
        <FilteredBlogGrid category={category}>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/como-o-integrador-pode-usar-as-tendencias-de-marketing-solar">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Como o integrador pode usar as tendências de marketing solar" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/beb5d35c26f45dff.webp 256w, /site-assets/44ad2436d51c6aa0.webp 384w, /site-assets/cf899c51ad7a2594.webp 640w, /site-assets/d3dc1e2c86a066ec.webp 750w, /site-assets/ab0106b46b48efde.webp 828w, /site-assets/da9577c46d984dd1.webp 1080w, /site-assets/820f8871c68ee58c.webp 1200w, /site-assets/dfd17c568eea9fa7.webp 1920w, /site-assets/dfd17c568eea9fa7.webp 2048w, /site-assets/dfd17c568eea9fa7.webp 3840w" src="/site-assets/dfd17c568eea9fa7.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Apoio ao Integrador</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Como o integrador pode usar as tendências de marketing solar</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>O cliente pesquisa, compara e desconfia antes de pedir orçamento. A gente mostra as tendências de marketing que mais ajudam o integrador a ser encontrado, lembrado e escolhido na hora da decisão.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>14 de outubro de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/outubro-rosa-tarde-de-autoconhecimento-para-as-mulheres-da-viener">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Outubro Rosa: tarde de autoconhecimento para as mulheres da Viener" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/3bbdacc339919c1c.webp 256w, /site-assets/980953c4d17fdccb.webp 384w, /site-assets/e02a4c56a4089ef4.webp 640w, /site-assets/1cdefab6877e1264.webp 750w, /site-assets/21547935db9ff0a8.webp 828w, /site-assets/472456812f143691.webp 1080w, /site-assets/c0346d17c19d7f78.webp 1200w, /site-assets/54d64c95fb6f6fec.webp 1920w, /site-assets/54d64c95fb6f6fec.webp 2048w, /site-assets/54d64c95fb6f6fec.webp 3840w" src="/site-assets/54d64c95fb6f6fec.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>DNA</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Outubro Rosa: tarde de autoconhecimento para as mulheres da Viener</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>Outubro Rosa na Viener foi tarde de conversa sobre autoconhecimento com a estudante de psicologia Juliana Assoni, e todas as mulheres da empresa participaram. Veja por que cuidar de quem faz a Viener acontecer também muda o atendimento que chega até você.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>06 de outubro de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/viener-conecta-como-ele-continua-mesmo-apos-o-encerramento-do-evento">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Viener Conecta: Como ele continua, mesmo após o encerramento do evento" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/ed879e792d03e278.webp 256w, /site-assets/06f3b125b75b140e.webp 384w, /site-assets/bbeca323410500f4.webp 640w, /site-assets/3402912d7c03af7e.webp 750w, /site-assets/66d6a382fe831aca.webp 828w, /site-assets/b7b322d81adb70bf.webp 1080w, /site-assets/f4e4267ccb4f326a.webp 1200w, /site-assets/2933a079cf0fffbb.webp 1920w, /site-assets/2933a079cf0fffbb.webp 2048w, /site-assets/2933a079cf0fffbb.webp 3840w" src="/site-assets/2933a079cf0fffbb.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Apoio ao Integrador</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Viener Conecta: Como ele continua, mesmo após o encerramento do evento</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>O Viener Conecta omeçou como um evento e funcionou tão bem que virou programa permanente. Toda semana um integrador diferente passa pela Viener para aprender a dimensionar sistemas híbridos com nosso suporte técnico. Quer participar do Conecta? Leia o artigo completo e venha até nós!</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>22 de setembro de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/antes-de-chegar-ao-limite-quando-cuidar-tambem-e-uma-forma-de-estar-presente">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Antes de chegar ao limite: quando cuidar também é uma forma de estar presente" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/479d427ebd7c4a14.webp 256w, /site-assets/f02a679e61593635.webp 384w, /site-assets/2af008f9f5d76cc2.webp 640w, /site-assets/73419f27f2e56e5e.webp 750w, /site-assets/1962f7dc64f2588f.webp 828w, /site-assets/6790b87d9b938a05.webp 1080w, /site-assets/8fab0fd4c8bd73cb.webp 1200w, /site-assets/0d12c86648560ecc.webp 1920w, /site-assets/0d12c86648560ecc.webp 2048w, /site-assets/0d12c86648560ecc.webp 3840w" src="/site-assets/0d12c86648560ecc.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>DNA</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Antes de chegar ao limite: quando cuidar também é uma forma de estar presente</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>E se a gente aprendesse a cuidar de si antes de chegar ao limite? Na Viener, a gente reuniu todo o time para conversar sobre saúde mental, autocuidado e o que significa realmente estar presente para o outro. Uma reflexão que vai além do Setembro Amarelo.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Francieli Provenzi Bianchet" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/ef1be2480b041490.webp 640w, /site-assets/e289af274f35b2b3.webp 750w, /site-assets/6daa569ade83b0e1.webp 828w, /site-assets/d91e594877bc3290.webp 1080w, /site-assets/b70d7e11f11f280f.webp 1200w, /site-assets/130b0a66840034da.webp 1920w, /site-assets/130b0a66840034da.webp 2048w, /site-assets/130b0a66840034da.webp 3840w" src="/site-assets/130b0a66840034da.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>11 de setembro de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/a-sua-uma-distribuidora-defende-o-mercado-e-as-pautas-do-setor-solar">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="A sua distribuidora defende o mercado e as pautas do setor solar?" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/a60bd3c8a943d1be.webp 256w, /site-assets/5a3f5ca1aaad64f1.webp 384w, /site-assets/cc737741d402efd8.webp 640w, /site-assets/455bea03aff0a15f.webp 750w, /site-assets/b227d34e342d7844.webp 828w, /site-assets/d811a9e61efbe58b.webp 1080w, /site-assets/506c69e3508011c2.webp 1200w, /site-assets/ad26131eec6e8569.webp 1920w, /site-assets/ad26131eec6e8569.webp 2048w, /site-assets/ad26131eec6e8569.webp 3840w" src="/site-assets/ad26131eec6e8569.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Apoio ao Integrador</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>A sua distribuidora defende o mercado e as pautas do setor solar?</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>Você trabalha com uma distribuidora que só vende equipamento? Fica sozinho quando as coisas mudam no mercado. A Viener acompanha as pautas do setor porque sabe que isso protege você. Quando regulação muda, quando prazo muda, quando crédito muda, a gente já está conversando sobre como resolver.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>28 de agosto de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/10-frases-que-voce-pode-usar-para-fechar-venda-de-energia-solar">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="10 Frases que você pode usar para fechar venda de energia solar" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/c56cb8a8238276a0.webp 256w, /site-assets/7105b936229ea927.webp 384w, /site-assets/b8abb69f7f7bee83.webp 640w, /site-assets/5ff1e72cbb466f86.webp 750w, /site-assets/e77159aad7f405e1.webp 828w, /site-assets/458f9d9ba9812370.webp 1080w, /site-assets/1fa004a06a79490f.webp 1200w, /site-assets/c4228897c34294c6.webp 1920w, /site-assets/c4228897c34294c6.webp 2048w, /site-assets/c4228897c34294c6.webp 3840w" src="/site-assets/c4228897c34294c6.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Apoio ao Integrador</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>10 Frases que você pode usar para fechar venda de energia solar</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>10 frases que você integrador deve usar para fechar venda de energia solar. Não são script, são ferramentas de consultoria que transformam dúvida em decisão. Veja quais funcionam em cada momento da venda.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>18 de agosto de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/como-usar-o-finame-para-viabilizar-projetos-solares">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Como usar o FINAME para viabilizar projetos solares" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/14ee59dca758e450.webp 256w, /site-assets/117a7010b99cfeea.webp 384w, /site-assets/f2b180f5997fb923.webp 640w, /site-assets/65190f9d86fc3f97.webp 750w, /site-assets/e52097836359f951.webp 828w, /site-assets/ba3d484ae92fb409.webp 1080w, /site-assets/ba3d484ae92fb409.webp 1200w, /site-assets/ba3d484ae92fb409.webp 1920w, /site-assets/ba3d484ae92fb409.webp 2048w, /site-assets/ba3d484ae92fb409.webp 3840w" src="/site-assets/ba3d484ae92fb409.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Mercado e Oportunidades</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Como usar o FINAME para viabilizar projetos solares</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>O cliente aprovou o projeto, mas travou no investimento? FINAME é uma alternativa de financiamento real para sistemas solares com equipamentos nacionais credenciados. A Viener trabalha com MINASOL e LIVOLTEK para esses cenários.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Bruna Elisa Provenzi" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/302417fa0019f740.webp 640w, /site-assets/9034bdc87e5adeda.webp 750w, /site-assets/55cffc56a147d260.webp 828w, /site-assets/fd88434c65dedcf0.webp 1080w, /site-assets/e850a51da6c070c6.webp 1200w, /site-assets/d79da87aae5bd711.webp 1920w, /site-assets/d79da87aae5bd711.webp 2048w, /site-assets/d79da87aae5bd711.webp 3840w" src="/site-assets/d79da87aae5bd711.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>14 de agosto de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/plano-safra-202627-e-energia-solar-uma-oportunidade-real-para-quem-trabalha-com-produtor-rural">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Plano Safra 2026/27 e energia solar: uma oportunidade real para quem trabalha com produtor rural" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/4d08a7e7ea30d0c1.webp 256w, /site-assets/299b9a6e8d9f68a1.webp 384w, /site-assets/da0601190de768cd.webp 640w, /site-assets/a1b11a669c956826.webp 750w, /site-assets/1a352f4adecc1022.webp 828w, /site-assets/f9c38ebe53368deb.webp 1080w, /site-assets/f9c38ebe53368deb.webp 1200w, /site-assets/f9c38ebe53368deb.webp 1920w, /site-assets/f9c38ebe53368deb.webp 2048w, /site-assets/f9c38ebe53368deb.webp 3840w" src="/site-assets/f9c38ebe53368deb.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Mercado e Oportunidades</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Plano Safra 2026/27 e energia solar: uma oportunidade real para quem trabalha com produtor rural</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>Se você trabalha com integradores em área rural, essa é a hora certa de conversar sobre sistemas off-grid e híbrido. O crédito tem taxas e prazos pensados para o setor, o que torna o payback mais rápido e atrai os produtores.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Eduarda Gabriela Strapazzon" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/0a6e56da977bfdd3.webp 640w, /site-assets/3e1173606836cb91.webp 750w, /site-assets/6bab3de5d365f8af.webp 828w, /site-assets/31e0404bca776482.webp 1080w, /site-assets/882142a8da06bbcd.webp 1200w, /site-assets/93bac4f2b0dcba0e.webp 1920w, /site-assets/93bac4f2b0dcba0e.webp 2048w, /site-assets/93bac4f2b0dcba0e.webp 3840w" src="/site-assets/93bac4f2b0dcba0e.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>12 de agosto de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/o-que-mudou-com-a-nova-nr-1-e-como-a-viener-se-preparou">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="O que mudou com a nova NR-1 e como a Viener se preparou?" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/134d2321b7f331ce.webp 256w, /site-assets/684a8a7cc35f337d.webp 384w, /site-assets/9123c8f4c2364ef2.webp 640w, /site-assets/e031d7567f14b529.webp 750w, /site-assets/95693b611f28f248.webp 828w, /site-assets/14be7cf68f20aacf.webp 1080w, /site-assets/14be7cf68f20aacf.webp 1200w, /site-assets/14be7cf68f20aacf.webp 1920w, /site-assets/14be7cf68f20aacf.webp 2048w, /site-assets/14be7cf68f20aacf.webp 3840w" src="/site-assets/14be7cf68f20aacf.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>DNA</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>O que mudou com a nova NR-1 e como a Viener se preparou?</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>A nova NR-1 amplia o olhar sobre a segurança e a saúde no trabalho ao incluir os fatores de riscos psicossociais no Gerenciamento de Riscos Ocupacionais (GRO).
      Na prática, temas como sobrecarga, assédio, conflitos, falta de autonomia e pressão excessiva passam a receber ainda mais atenção.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Francieli Provenzi Bianchet" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/ef1be2480b041490.webp 640w, /site-assets/e289af274f35b2b3.webp 750w, /site-assets/6daa569ade83b0e1.webp 828w, /site-assets/d91e594877bc3290.webp 1080w, /site-assets/b70d7e11f11f280f.webp 1200w, /site-assets/130b0a66840034da.webp 1920w, /site-assets/130b0a66840034da.webp 2048w, /site-assets/130b0a66840034da.webp 3840w" src="/site-assets/130b0a66840034da.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>12 de agosto de 2026</span>
                </div>
              </div>
            </div>
          </a>
          <a className="blog-post-card" style={{ textDecoration: "none", display: "block" }} href="/blog/tarifa-branca-uma-nova-oportunidade-para-energia-fotovoltaica">
            <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px", border: "1px solid var(--color-gray-light)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
              <div style={{ width: "100%", aspectRatio: "4 / 3", backgroundColor: "var(--color-light)", position: "relative", flexShrink: "0", borderRadius: "8px 8px 0px 0px", overflow: "hidden" }}>
                <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Tarifa Branca: uma nova oportunidade para energia fotovoltaica" loading="lazy" decoding="async" sizes="(min-width: 768px) 33vw, 100vw" srcSet="/site-assets/1569024ef8c1a83a.webp 256w, /site-assets/ca0968a3e125ab0f.webp 384w, /site-assets/7d46730208988a04.webp 640w, /site-assets/325dc3fe20b20745.webp 750w, /site-assets/1138fa3b5b3cda4c.webp 828w, /site-assets/7cee817c0e766e31.webp 1080w, /site-assets/75959ca1bfacee13.webp 1200w, /site-assets/04b7caaaa02ef50d.webp 1920w, /site-assets/04b7caaaa02ef50d.webp 2048w, /site-assets/04b7caaaa02ef50d.webp 3840w" src="/site-assets/04b7caaaa02ef50d.webp" />
              </div>
              <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.2rem", flex: "1 1 0%" }}>
                <span style={{ display: "inline-block", alignSelf: "flex-start", padding: "0.2rem 0.65rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.7rem", fontWeight: "700", marginBottom: "0.15rem" } as CSSProperties}>Apoio ao Integrador</span>
                <h3 className="card-title swap" style={{ fontSize: "1rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", height: "67px" }}>Tarifa Branca: uma nova oportunidade para energia fotovoltaica</h3>
                <p className="card-resumo" style={{ fontSize: "0.82rem", color: "var(--color-primary)", lineHeight: "1.45" }}>Se você trabalha com integradores em área rural, essa é a hora certa de conversar sobre sistemas off-grid e híbrido. O crédito tem taxas e prazos pensados para o setor, o que torna o payback mais rápido e atrai os produtores.</p>
                <div style={{ marginTop: "0px", paddingTop: "0.2rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "var(--color-primary)", fontWeight: "400" }}>
                  <div style={{ position: "relative", display: "inline-flex" }}>
                    <div style={{ width: "26px", height: "26px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: "0", backgroundColor: "var(--color-secondary)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "0.75rem", fontWeight: "700" }}>
                      <img style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", objectFit: "cover", color: "transparent" }} alt="Igor Mateus Manica" loading="lazy" decoding="async" sizes="100vw" srcSet="/site-assets/02bbab795aba46d4.webp 640w, /site-assets/4d9c45d69af9f4ec.webp 750w, /site-assets/29d6511d4d4eba10.webp 828w, /site-assets/689a91faaa37c9c9.webp 1080w, /site-assets/766287fe70d02050.webp 1200w, /site-assets/78bcc5067c8dde2f.webp 1920w, /site-assets/78bcc5067c8dde2f.webp 2048w, /site-assets/78bcc5067c8dde2f.webp 3840w" src="/site-assets/78bcc5067c8dde2f.webp" />
                    </div>
                  </div>
                  <span>•</span>
                  <span>12 de agosto de 2026</span>
                </div>
              </div>
            </div>
          </a>
        </FilteredBlogGrid>
        <div style={{ backgroundColor: "var(--color-secondary)", borderRadius: "12px", padding: "1.25rem 1.5rem" }}>
          <div className="blog-newsletter-inner" style={{ display: "flex", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexShrink: "0" }}>
              <svg style={{ flexShrink: "0" }} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span style={{ color: "rgb(255, 255, 255)", fontSize: "1rem", fontWeight: "400" }}>Receba as <strong style={{ fontWeight: "700" }}>notícias</strong> do blog em <strong style={{ fontWeight: "700" }}>primeira mão</strong></span>
            </div>
            <form className="blog-newsletter-form" style={{ display: "flex", gap: "0.5rem" }}>
              <input style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: "0" }} type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" name="site" defaultValue="" />
              <input style={{ padding: "0.55rem 0.8rem", borderRadius: "6px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", fontSize: "0.82rem", fontFamily: "inherit", color: "var(--color-primary)", fontWeight: "600" } as CSSProperties} type="text" placeholder="Nome" required name="nome" defaultValue="" />
              <input style={{ padding: "0.55rem 0.8rem", borderRadius: "6px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", fontSize: "0.82rem", fontFamily: "inherit", color: "var(--color-primary)", fontWeight: "600" } as CSSProperties} type="email" placeholder="E-mail" required name="email" defaultValue="" />
              <button style={{ padding: "0.55rem 1.25rem", borderRadius: "6px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", backgroundColor: "var(--color-primary)", color: "rgb(255, 255, 255)", fontWeight: "700", fontSize: "0.82rem", cursor: "pointer", opacity: "1", fontFamily: "inherit" } as CSSProperties} type="submit">Enviar</button>
            </form>
          </div>
        </div>
      </div>
      <ImportedFooter />
      {whatsAppOpen && <div style={{ position: "fixed", bottom: "calc(90px + 5rem)", right: "1.5rem", zIndex: "49", animation: "0.3s ease-out 0s 1 normal none running wppFadeUp", transition: "bottom 0.3s" } as CSSProperties}>
        <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "12px 12px 0px", padding: "0.75rem 1rem", boxShadow: "rgba(0, 0, 0, 0.12) 0px 4px 20px", maxWidth: "220px", position: "relative" }}>
          <button style={{ position: "absolute", top: "-8px", left: "-8px", width: "20px", height: "20px", borderRadius: "50%", backgroundColor: "var(--color-gray)", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "rgb(255, 255, 255)", fontSize: "10px", lineHeight: "1", padding: "0px" } as CSSProperties} onClick={() => setWhatsAppOpen(false)} aria-label="Fechar mensagem do WhatsApp">✕</button>
          <p style={{ fontSize: "0.7rem", fontWeight: "700", color: "rgb(37, 211, 102)", marginBottom: "0.25rem" }}>Viener Solar</p>
          <p style={{ fontSize: "0.875rem", color: "var(--color-dark)", margin: "0px", lineHeight: "1.4" }}>Olá! Como posso ajudar? 👋</p>
          <div style={{ position: "absolute", bottom: "-8px", right: "12px", width: "0px", height: "0px", borderLeft: "8px solid transparent", borderRight: "0px solid transparent", borderTop: "8px solid rgb(255, 255, 255)" } as CSSProperties} />
        </div>
      </div>}
      <button onClick={() => setWhatsAppOpen((open) => !open)} aria-expanded={whatsAppOpen} style={{ position: "fixed", bottom: "calc(90px + 1.5rem)", right: "1.5rem", zIndex: "50", width: "56px", height: "56px", borderRadius: "50%", backgroundColor: "rgb(37, 211, 102)", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "rgba(37, 211, 102, 0.4) 0px 4px 12px", transition: "transform 0.2s, bottom 0.3s" } as CSSProperties} aria-label="Fale conosco pelo WhatsApp">
        <svg width="28" height="28" fill="white" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </button>
      {!cookieAccepted && <div className="cookie-banner [bottom:0px]" role="alert" aria-live="polite">
        <p className="cookie-texto">Este site utiliza cookies e coleta dados de navegação para melhorar sua experiência. Nenhum dado pessoal sensível é coletado. <a className="underline" href="/politica-de-privacidade">Saiba mais</a>.</p>
        <button className="cookie-btn [cursor:pointer]" onClick={() => setCookieAccepted(true)}>Entendi</button>
      </div>}
    </>
  );
}


function blogNodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(blogNodeText).join(" ");
  if (isValidElement<{ children?: ReactNode }>(node)) return blogNodeText(node.props.children);
  return "";
}
function FilteredBlogGrid({ category, children }: { category: string; children: ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gridAutoRows: "min-content", alignItems: "start", gap: "1.25rem", marginBottom: "2rem" } as CSSProperties}>{Children.map(children, (child) => {
    if (!isValidElement<{ children?: ReactNode; style?: CSSProperties }>(child)) return child;
    const visible = category === "Todas as categorias" || blogNodeText(child).includes(category);
    return cloneElement(child, { style: { ...child.props.style, display: visible ? "block" : "none" } });
  })}</div>;
}

function ImportedHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = false;
  const active = "/blog";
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
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#">Blog</a>
          </div>
          <div className="footer-col">
            <p style={{ fontSize: "0.78rem", fontWeight: "800", color: "rgb(255, 255, 255)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.875rem" }}>Contatos</p>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/contatos">Contatos</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/fale-conosco">Fale conosco</a>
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

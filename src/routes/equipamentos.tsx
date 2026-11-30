import { Children, cloneElement, isValidElement, useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/equipamentos.css?raw";

export const Route = createFileRoute("/equipamentos")({
  beforeLoad: () => { throw redirect({ to: "/" }); },
  head: () => ({ meta: [{ title: "Equipamentos | Viener" }, { name: "description", content: "Explore o catálogo Viener de painéis, inversores, baterias, estruturas e equipamentos para energia solar." }, { property: "og:title", content: "Equipamentos | Viener" }, { property: "og:description", content: "Explore o catálogo Viener de painéis, inversores, baterias, estruturas e equipamentos para energia solar." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  staticData: { importedDocument: { html: { "className": "DsqLKa_variable", "lang": "pt-BR" }, body: {  } } },
  component: Index,
});

function Index() {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas as categorias");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  return (
    <>
      <style>{capturedCSS}</style>
      <div hidden />
      <ImportedHeader />
      <div style={{ backgroundColor: "var(--color-light)", minHeight: "80vh" }}>
        <div className={"\x63ontainer section-pad"}>
          <h1 className="titulo-hero [animation:0.5s_ease-out_0s_1_normal_both_running_fadeUp]" style={{ marginBottom: "1.5rem", transform: "translateY(0px)", opacity: "1" }}>Equipamentos</h1>
          <div className="equip-filtros">
            <div style={{ flex: "2 1 0%", position: "relative" }}>
              <svg style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)", color: "var(--color-gray)", pointerEvents: "none" }} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input style={{ width: "100%", padding: "0.75rem 1rem 0.75rem 2.6rem", borderRadius: "10px", border: "1.5px solid rgb(229, 231, 235)", outline: "none", fontSize: "0.95rem", backgroundColor: "rgb(255, 255, 255)", color: "var(--color-primary)", boxSizing: "border-box", transition: "border-color 0.2s", fontFamily: "inherit" } as CSSProperties} type="text" placeholder="Buscar equipamento..." value={query} onChange={(event) => setQuery(event.target.value)} />
            </div>
            <div style={{ minWidth: "200px", position: "relative", flex: "1 1 0%", zIndex: "50" }}>
              <button style={{ width: "100%", padding: "0.75rem 2.5rem 0.75rem 1rem", borderRadius: "10px", border: "1.5px solid rgb(229, 231, 235)", outline: "none", fontSize: "0.95rem", backgroundColor: "rgb(255, 255, 255)", color: "var(--color-gray)", boxSizing: "border-box", cursor: "pointer", textAlign: "left", transition: "border-color 0.2s", fontFamily: "inherit" } as CSSProperties} type="button" onClick={() => setCategoriesOpen((open) => !open)} aria-expanded={categoriesOpen}>{category}</button>
              <svg style={{ position: "absolute", right: "0.875rem", top: "50%", transform: "translateY(-50%) rotate(0deg)", pointerEvents: "none", transition: "transform 0.2s" }} width="14" height="14" fill="none" stroke="var(--color-gray)" strokeWidth="2.5" viewBox="0 0 24 24">
                <polyline points="6 9 12 15 18 9" />
              </svg>
              {categoriesOpen && <div style={{ position: "absolute", top: "calc(100% + 6px)", left: "0", right: "0", backgroundColor: "white", borderRadius: "10px", border: "1.5px solid var(--color-secondary)", boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: "9999", overflow: "hidden" }}>{["Todas as categorias", "Painel", "Inversor", "StringBox", "Estrutura", "Cabos", "Bateria", "EPM", "BESS", "Outros"].map((item) => <button key={item} type="button" onClick={() => { setCategory(item); setCategoriesOpen(false); }} style={{ width: "100%", padding: "0.75rem 1rem", border: "0", backgroundColor: category === item ? "var(--color-secondary)" : "white", color: category === item ? "white" : "var(--color-primary)", fontSize: "0.875rem", fontWeight: category === item ? "700" : "400", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>{item}</button>)}</div>}
            </div>
          </div>
          <div style={{ opacity: "1", transform: "translateY(0px)", transition: "opacity 500ms ease-out 160ms, transform 500ms ease-out 160ms", position: "relative", zIndex: "1" } as CSSProperties}>
            <EquipmentGrid query={query} category={category}>
              <div className="equip-card-wrapper" style={{ animationDelay: "0ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/dah-solar-dhn-66z16dg">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Módulo Dah Solar Bifacial 620W" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ae8635cb58041bdf.webp 256w, /site-assets/a72b7aac951afd30.webp 384w, /site-assets/f971b6785e96f31f.webp 640w, /site-assets/7afba7f7844053a8.webp 750w, /site-assets/7ea3b445db452afb.webp 828w, /site-assets/88c202cb2850da01.webp 1080w, /site-assets/88c202cb2850da01.webp 1200w, /site-assets/88c202cb2850da01.webp 1920w, /site-assets/88c202cb2850da01.webp 2048w, /site-assets/88c202cb2850da01.webp 3840w" src="/site-assets/88c202cb2850da01.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Painel</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Módulo Dah Solar Bifacial 620W</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>DHN-66Z16/DG</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "40ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/gokin-solar-gk-4-66htbd-620m-f">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Módulo Gokin Solar Bifacial 620W" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/4dff2d7294235b0f.webp 256w, /site-assets/5f0f2c833418676e.webp 384w, /site-assets/c8ded663301d9c62.webp 640w, /site-assets/73fa3430015026d6.webp 750w, /site-assets/d10c06c62bc2c818.webp 828w, /site-assets/9eb05f3caa53e8e6.webp 1080w, /site-assets/9eb05f3caa53e8e6.webp 1200w, /site-assets/9eb05f3caa53e8e6.webp 1920w, /site-assets/9eb05f3caa53e8e6.webp 2048w, /site-assets/9eb05f3caa53e8e6.webp 3840w" src="/site-assets/9eb05f3caa53e8e6.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Painel</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Módulo Gokin Solar Bifacial 620W</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GK-4-66HTBD-620M-F</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "80ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/minasol-ms-b-610">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Módulo Minasol Bifacial 610W Nacional" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ae8635cb58041bdf.webp 256w, /site-assets/a72b7aac951afd30.webp 384w, /site-assets/f971b6785e96f31f.webp 640w, /site-assets/7afba7f7844053a8.webp 750w, /site-assets/7ea3b445db452afb.webp 828w, /site-assets/88c202cb2850da01.webp 1080w, /site-assets/88c202cb2850da01.webp 1200w, /site-assets/88c202cb2850da01.webp 1920w, /site-assets/88c202cb2850da01.webp 2048w, /site-assets/88c202cb2850da01.webp 3840w" src="/site-assets/88c202cb2850da01.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Painel</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Módulo Minasol Bifacial 610W Nacional</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>MS-B-610</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "120ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/dyness-d36lxc-5-220v-512kwh-36kw-off-grid">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="ALL-IN-ONE Dyness AquaVolt-LV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/d8b456482fefa0f7.webp 256w, /site-assets/09741e98a857054c.webp 384w, /site-assets/0c23d5c42c629d70.webp 640w, /site-assets/30058fdc27991719.webp 750w, /site-assets/e2d90db30326a9eb.webp 828w, /site-assets/c951786342faa88e.webp 1080w, /site-assets/c951786342faa88e.webp 1200w, /site-assets/c951786342faa88e.webp 1920w, /site-assets/c951786342faa88e.webp 2048w, /site-assets/c951786342faa88e.webp 3840w" src="/site-assets/c951786342faa88e.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>ALL-IN-ONE Dyness AquaVolt-LV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>(D3,6LXC-5) 220V 5,12kWh 3,6kW OFF-GRID</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "160ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/auxsol-asn-4sl-g2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Auxsol Mono 220V 4kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/8ebd5773ac764b01.webp 256w, /site-assets/2823a967b1789d3a.webp 384w, /site-assets/7c0cf1a63ce84f4e.webp 640w, /site-assets/cab82418eb997abf.webp 750w, /site-assets/709f449220fe5182.webp 828w, /site-assets/41e35a3a5d10ddfb.webp 1080w, /site-assets/41e35a3a5d10ddfb.webp 1200w, /site-assets/41e35a3a5d10ddfb.webp 1920w, /site-assets/41e35a3a5d10ddfb.webp 2048w, /site-assets/41e35a3a5d10ddfb.webp 3840w" src="/site-assets/41e35a3a5d10ddfb.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Auxsol Mono 220V 4kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-4SL-G2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "200ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/auxsol-asn-6sl-g2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Auxsol Mono 220V 6kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/8ebd5773ac764b01.webp 256w, /site-assets/2823a967b1789d3a.webp 384w, /site-assets/7c0cf1a63ce84f4e.webp 640w, /site-assets/cab82418eb997abf.webp 750w, /site-assets/709f449220fe5182.webp 828w, /site-assets/41e35a3a5d10ddfb.webp 1080w, /site-assets/41e35a3a5d10ddfb.webp 1200w, /site-assets/41e35a3a5d10ddfb.webp 1920w, /site-assets/41e35a3a5d10ddfb.webp 2048w, /site-assets/41e35a3a5d10ddfb.webp 3840w" src="/site-assets/41e35a3a5d10ddfb.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Auxsol Mono 220V 6kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-6SL-G2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "240ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/auxsol-asn-3sl">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Auxsol Mono 3K" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9b5a9746d4af77e4.webp 256w, /site-assets/b8c119279ce0e41f.webp 384w, /site-assets/b333fb18aaf6b0cf.webp 640w, /site-assets/b6de2b7ebd1f4507.webp 750w, /site-assets/5e8c34be0c95aaba.webp 828w, /site-assets/ef10cfc922b870f3.webp 1080w, /site-assets/ef10cfc922b870f3.webp 1200w, /site-assets/ef10cfc922b870f3.webp 1920w, /site-assets/ef10cfc922b870f3.webp 2048w, /site-assets/ef10cfc922b870f3.webp 3840w" src="/site-assets/ef10cfc922b870f3.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Auxsol Mono 3K</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-3SL-G2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "280ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/auxsol-asn-75sl">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Auxsol Mono 7,5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ebaca9dc75d1f0f4.webp 256w, /site-assets/0fa074c643e4f62d.webp 384w, /site-assets/63782f78d642542f.webp 640w, /site-assets/f0541c81f6cd98c7.webp 750w, /site-assets/ee77f4b1d399eda0.webp 828w, /site-assets/dad6c91b59907d66.webp 1080w, /site-assets/dad6c91b59907d66.webp 1200w, /site-assets/dad6c91b59907d66.webp 1920w, /site-assets/dad6c91b59907d66.webp 3840w" src="/site-assets/dad6c91b59907d66.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Auxsol Mono 7,5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-7,5SL-G2-PRO</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "320ms", transform: "translateY(1.77636e-15px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/auxsol-asn-15tl-g2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Auxsol Tri 380V 15kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/142913b80b6cffc1.webp 256w, /site-assets/3932ef8c26657958.webp 384w, /site-assets/0dce3e84fec30789.webp 3840w" src="/site-assets/0dce3e84fec30789.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Auxsol Tri 380V 15kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-15TL-G2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "360ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/auxsol-asn-25tl">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Auxsol Tri 380V 25kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a9dd3fb53a5c8140.webp 384w, /site-assets/3a875e61a594b9ac.webp 3840w" src="/site-assets/3a875e61a594b9ac.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Auxsol Tri 380V 25kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-25TL</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "400ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/deye-sun-12ksg04lp3-eu">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Deye Híbrido Tri 12kW BAT LV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/e964aa5ee73089c0.webp 384w, /site-assets/c42765406e969c88.webp 3840w" src="/site-assets/c42765406e969c88.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Deye Híbrido Tri 12kW BAT LV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SUN-12KSG04LP3-EU</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "440ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/deye-sun-15k-sg05lp3-eu-sm2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Deye Híbrido Tri 380V 15kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/aa1d05d8b57dc34a.webp 384w, /site-assets/0b937c602527f1cd.webp 3840w" src="/site-assets/0b937c602527f1cd.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Deye Híbrido Tri 380V 15kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SUN-15K-SG05LP3-EU-SM2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "480ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/deye-sun-105k-g02p1-eu-cm2-p">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Deye Mono 10kW 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/427ce236105b1559.webp 384w, /site-assets/42747d783724790f.webp 3840w" src="/site-assets/42747d783724790f.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Deye Mono 10kW 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SUN-10,5K-G02P1-EU-CM2-P</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "520ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/deye-sun-40k-g03">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Deye Tri 40kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/0fa0fe0a97fc6d94.webp 384w, /site-assets/8c8e82415ae6423d.webp 3840w" src="/site-assets/8c8e82415ae6423d.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Deye Tri 40kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SUN-40K-G03</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "560ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/deye-sun-60k-g">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Deye Tri 60K" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/cb1bfa7e9c0114db.webp 384w, /site-assets/86c3c3d2fe71f0c2.webp 3840w" src="/site-assets/86c3c3d2fe71f0c2.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Deye Tri 60K</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SUN-60K-G</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "600ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt1-10kt2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Livoltek Mono 10kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/078d338c663238cf.webp 384w, /site-assets/79aa1adcea98c44f.webp 3840w" src="/site-assets/79aa1adcea98c44f.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Livoltek Mono 10kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT1-10KT2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "640ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt1-6kd2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Livoltek Mono 6kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ad34b134dbd9a656.webp 384w, /site-assets/0fd8ce738c7e4514.webp 3840w" src="/site-assets/0fd8ce738c7e4514.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Livoltek Mono 6kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT1-6KD2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "680ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt1-7k5t2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Livoltek Mono 7.5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/078d338c663238cf.webp 384w, /site-assets/79aa1adcea98c44f.webp 3840w" src="/site-assets/79aa1adcea98c44f.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Livoltek Mono 7.5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT1-7K5T2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "720ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt3-15kd1">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Livoltek Tri 15kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/f6a3d1733fca06b5.webp 384w, /site-assets/16f5790589a057bb.webp 3840w" src="/site-assets/16f5790589a057bb.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Livoltek Tri 15kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT3-15KD1</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "760ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt3-20kd1">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Livoltek Tri 20kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/f6a3d1733fca06b5.webp 384w, /site-assets/16f5790589a057bb.webp 3840w" src="/site-assets/16f5790589a057bb.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Livoltek Tri 20kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT3-20KD1</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "800ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt3-25kd1">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Livoltek Tri 25kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/f6a3d1733fca06b5.webp 384w, /site-assets/16f5790589a057bb.webp 3840w" src="/site-assets/16f5790589a057bb.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Livoltek Tri 25kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT3-25KD1</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "840ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/nansen-asn-10sl">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Nansen Mono 10kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/3957e2567996f6b3.webp 384w, /site-assets/24d9b9f4987c6c19.webp 3840w" src="/site-assets/24d9b9f4987c6c19.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Nansen Mono 10kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-10SL</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "880ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/nansen-asn-75sl">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Nansen Mono 7.5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/6ee602bd23d47af4.webp 384w, /site-assets/827bec99583ca39b.webp 3840w" src="/site-assets/827bec99583ca39b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Nansen Mono 7.5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>ASN-7.5SL</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "920ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/sofar-75ktlx-g3">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Sofar Tri 75kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/6025a131c7640a46.webp 384w, /site-assets/ee2513f038bc166c.webp 3840w" src="/site-assets/ee2513f038bc166c.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Sofar Tri 75kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>75KTLX-G3</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "960ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh1p5k-l-plus">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Mono 5kW 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a80bfcc81014acb3.webp 384w, /site-assets/04794b8e9d3504ee.webp 3840w" src="/site-assets/04794b8e9d3504ee.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Mono 5kW 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH1P5K-L-PLUS</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1000ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh1p5k-l-plus-1">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Mono 7.5kW 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/fd99210314811c22.webp 384w, /site-assets/9d24c6e78f1489fe.webp 3840w" src="/site-assets/9d24c6e78f1489fe.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Mono 7.5kW 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH1P5K-L-PLUS</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1040ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh2p75k02-sv-yd-l">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido SPLIT PHASE 7.5kW BAT LV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/45e00a3b3adfb1a4.webp 384w, /site-assets/49cc0c47635783ad.webp 3840w" src="/site-assets/49cc0c47635783ad.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido SPLIT PHASE 7.5kW BAT LV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH2P7.5K02-SV-YD-L BAT LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1080ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p100k10-nv-yd-h">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 100kW BAT HV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9c07d4ab15ff18fc.webp 384w, /site-assets/2836025a1fc872ba.webp 3840w" src="/site-assets/2836025a1fc872ba.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 100kW BAT HV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P100K10-NV-YD-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1120ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-s6-eh3p10k2-lv-yd-l">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 10kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/1a9d94ce72e2e742.webp 384w, /site-assets/7c15d09042581700.webp 3840w" src="/site-assets/7c15d09042581700.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 10kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P10K2-LV-YD-L</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1160ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p15k-h-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 15kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/b77b41cfd34034e8.webp 384w, /site-assets/564d46857e7d1064.webp 3840w" src="/site-assets/564d46857e7d1064.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 15kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P15K-H-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1200ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p25k-h-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 25kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/b77b41cfd34034e8.webp 384w, /site-assets/564d46857e7d1064.webp 3840w" src="/site-assets/564d46857e7d1064.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 25kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P25K-H-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1240ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p35k-h-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 35kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/b77b41cfd34034e8.webp 384w, /site-assets/564d46857e7d1064.webp 3840w" src="/site-assets/564d46857e7d1064.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 35kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P35K-H-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1280ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p375k-h-bat-hv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 37.5kW BAT HV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/24310688fc6a33b7.webp 384w, /site-assets/1d070bb3e11b5ce0.webp 3840w" src="/site-assets/1d070bb3e11b5ce0.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 37.5kW BAT HV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P37,5K-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1320ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p30k-h-bat-hv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 380V 30K BAT HV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/24310688fc6a33b7.webp 384w, /site-assets/1d070bb3e11b5ce0.webp 3840w" src="/site-assets/1d070bb3e11b5ce0.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 380V 30K BAT HV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P30K-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1360ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p75k10-nv-yd-h">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 75K BAT HV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9c07d4ab15ff18fc.webp 384w, /site-assets/2836025a1fc872ba.webp 3840w" src="/site-assets/2836025a1fc872ba.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 75K BAT HV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P75K10-NV-YD-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1400ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p75k10-lv-yd-h">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 75kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/81ac917303a5b2c2.webp 384w, /site-assets/ee5c1253d0a1c64d.webp 3840w" src="/site-assets/ee5c1253d0a1c64d.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 75kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P75K10-LV-YD-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1440ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-s6-eh3p7k2-lv-yd-l">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Híbrido Tri 7K LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/1a9d94ce72e2e742.webp 384w, /site-assets/7c15d09042581700.webp 3840w" src="/site-assets/7c15d09042581700.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Híbrido Tri 7K LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P7K2-LV-YD-L</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1480ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr1p10k03-nv-nd">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Mono 10kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/1f81b20e011073bd.webp 384w, /site-assets/7c4bd9d45ff6cd3a.webp 3840w" src="/site-assets/7c4bd9d45ff6cd3a.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Mono 10kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR1P10K03-NV-ND</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1520ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr1p3k-m">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Mono 3kW Mini" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a07cb861cdc73d9e.webp 384w, /site-assets/84a908cc6e8911ec.webp 3840w" src="/site-assets/84a908cc6e8911ec.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Mono 3kW Mini</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR1P3K-M</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1560ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr1p4k-s">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Mono 4kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/06581f4ac97c5c00.webp 384w, /site-assets/22585170962969b8.webp 3840w" src="/site-assets/22585170962969b8.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Mono 4kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR1P4K-S</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1600ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr1p5k-s">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Mono 5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/442e32db59eabc3b.webp 384w, /site-assets/dd717cb4339cc872.webp 3840w" src="/site-assets/dd717cb4339cc872.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Mono 5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR1P5K-S</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1640ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr1p6k-s">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Mono 6kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/06581f4ac97c5c00.webp 384w, /site-assets/22585170962969b8.webp 3840w" src="/site-assets/22585170962969b8.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Mono 6kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR1P6K-S</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1680ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr1p75k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Mono 7.5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/fb325439f16697c3.webp 384w, /site-assets/ccf656871781e3a2.webp 3840w" src="/site-assets/ccf656871781e3a2.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Mono 7.5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR1P7.5K2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1720ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gc110k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 110kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/250f8f9143c6b6cb.webp 384w, /site-assets/a0efe03d5253db18.webp 3840w" src="/site-assets/a0efe03d5253db18.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 110kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GC110K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1760ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gr3p15k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 15kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9c7ff1916f85cfc9.webp 384w, /site-assets/4f5fe151dc3ab3f2.webp 3840w" src="/site-assets/4f5fe151dc3ab3f2.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 15kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GR3P15K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1800ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc15k-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 15kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ff105ebfcc0ee870.webp 384w, /site-assets/74d04ce9e42a036f.webp 3840w" src="/site-assets/74d04ce9e42a036f.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 15kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC15K-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1840ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gr3p17k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 17kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/db1a990199c3c6e1.webp 384w, /site-assets/9021f4fbe9e2d759.webp 3840w" src="/site-assets/9021f4fbe9e2d759.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 17kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GR3P17K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1880ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gr3p20k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 20kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/2653669b3c1976d8.webp 384w, /site-assets/c387a862497933a9.webp 3840w" src="/site-assets/c387a862497933a9.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 20kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GR3P20K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1920ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc25k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 25kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a109fb4ab9ab1da3.webp 384w, /site-assets/f41b6e401878999c.webp 3840w" src="/site-assets/f41b6e401878999c.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 25kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC25K(21A)</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "1960ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-solis-25k-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 25kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a742ea8c09c02c8d.webp 384w, /site-assets/780f037d55b69349.webp 3840w" src="/site-assets/780f037d55b69349.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 25kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SOLIS-25K-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2000ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc30k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 30kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/4b91311f19cf6729.webp 384w, /site-assets/cced23f12a9d630c.webp 3840w" src="/site-assets/cced23f12a9d630c.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 30kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC30K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2040ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gc3p375k04-nv-nd">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 35.5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/6b369e7bb1e7cccf.webp 384w, /site-assets/18ec5c47aa4ff066.webp 3840w" src="/site-assets/18ec5c47aa4ff066.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 35.5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GC3P37,5K04-NV-ND</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2080ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc375k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 37.5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/dd6fc605f7a832f2.webp 384w, /site-assets/77a66f193fb9b9b9.webp 3840w" src="/site-assets/77a66f193fb9b9b9.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 37.5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC37.5K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2120ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc375k-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 37.5kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a742ea8c09c02c8d.webp 384w, /site-assets/780f037d55b69349.webp 3840w" src="/site-assets/780f037d55b69349.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 37.5kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC37.5K-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2160ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc50k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 50kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/3069243b74319dc9.webp 384w, /site-assets/3f099196c4793068.webp 3840w" src="/site-assets/3f099196c4793068.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 50kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC50K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2200ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gc50k-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 50kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/bdcfc7e16ecf060f.webp 384w, /site-assets/b6d345c9596b26d7.webp 3840w" src="/site-assets/b6d345c9596b26d7.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 50kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GC50K-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2240ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gr3p60k05-nv-nd">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 60kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/c3790923be41a6c2.webp 384w, /site-assets/480e308b5d47f27d.webp 3840w" src="/site-assets/480e308b5d47f27d.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 60kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GR3P60K05-NV-ND</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2280ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s5-gc60k">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 60kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/3069243b74319dc9.webp 384w, /site-assets/3f099196c4793068.webp 3840w" src="/site-assets/3f099196c4793068.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 60kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S5-GC60K</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2320ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-solis-75k-5g-pro">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 75kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/fede27ad9e7d74a4.webp 384w, /site-assets/9feccfa4e92cf37f.webp 3840w" src="/site-assets/9feccfa4e92cf37f.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 75kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SOLIS-75K-5G-PRO</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2360ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-gc75k-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Solis Tri 75kW LV 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/e6d3387e1bfdd63a.webp 384w, /site-assets/68d9e51a193fc0f1.webp 3840w" src="/site-assets/68d9e51a193fc0f1.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Solis Tri 75kW LV 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-GC75K-LV</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2400ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-upinv3000-48-220">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Unipower Off Grid Mono 3kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/cb156597933ddf72.webp 384w, /site-assets/f45c577c384d60ad.webp 3840w" src="/site-assets/f45c577c384d60ad.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Unipower Off Grid Mono 3kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>UPINV3000-48-220</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2440ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-upinv5000-48-220">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Inversor Unipower Off Grid Mono 5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/0610b5216ed88425.webp 384w, /site-assets/b7a9213c1f2b6d22.webp 3840w" src="/site-assets/b7a9213c1f2b6d22.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Inversor Unipower Off Grid Mono 5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>UPINV5000-48-220</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2480ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/livoltek-gt1-5kd2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Invesor Livoltek Mono 5kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ad34b134dbd9a656.webp 384w, /site-assets/0fd8ce738c7e4514.webp 3840w" src="/site-assets/0fd8ce738c7e4514.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Invesor Livoltek Mono 5kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>GT1-5KD2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2520ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/deye-sun-m225g4-eu-q0-i">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Micro Inversor Deye Mono 2.25kW" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/19a2449fe4c6814e.webp 384w, /site-assets/b9ac6d9a4ed83ca8.webp 3840w" src="/site-assets/b9ac6d9a4ed83ca8.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Micro Inversor Deye Mono 2.25kW</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>SUN-M225G4-EU-Q0-I</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2560ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p125k10-nv-yd-h-bat-hv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Solis Híbrido Tri 125kW BAT HV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9c07d4ab15ff18fc.webp 384w, /site-assets/2836025a1fc872ba.webp 3840w" src="/site-assets/2836025a1fc872ba.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Solis Híbrido Tri 125kW BAT HV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P125K10-NV-YD-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2600ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-s6-eh3p50k-h-bat-hv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Solis Híbrido Tri 380V 50K BAT HV" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/24310688fc6a33b7.webp 384w, /site-assets/1d070bb3e11b5ce0.webp 3840w" src="/site-assets/1d070bb3e11b5ce0.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Solis Híbrido Tri 380V 50K BAT HV</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>S6-EH3P50K-H</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2640ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-45kw48kwh-120v">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Unipower Home Slim 4,5kW/4,8kWh 120V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a95bb88c3bd17e5e.webp 384w, /site-assets/823267bdcc0b000b.webp 3840w" src="/site-assets/823267bdcc0b000b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Unipower Home Slim 4,5kW/4,8kWh 120V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>4,5kW/4,8kWh 120V</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2680ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-5kw48kwh-220v">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Unipower Home Slim 5kW/4,8kWh 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a95bb88c3bd17e5e.webp 384w, /site-assets/823267bdcc0b000b.webp 3840w" src="/site-assets/823267bdcc0b000b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Unipower Home Slim 5kW/4,8kWh 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>5kW/4,8kWh 220V</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2720ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-5kw96kwh-220v">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Unipower Home Slim 5kW/9,6kWh 220V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a95bb88c3bd17e5e.webp 384w, /site-assets/823267bdcc0b000b.webp 3840w" src="/site-assets/823267bdcc0b000b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Inversor</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Unipower Home Slim 5kW/9,6kWh 220V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>5kW/9,6kWh 220V</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2760ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-2e2s-1040vcc-32a-ip65">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="String Box 2E 2S" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ad8e86eab85318f4.webp 384w, /site-assets/a7807265bf29669b.webp 3840w" src="/site-assets/a7807265bf29669b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>StringBox</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>String Box 2E 2S</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>2E2S 1040Vcc 32A IP65</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2800ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-3e3s-1040vcc-32a-ip65">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="String Box 3E 3S" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/b19f5c8fdb19b963.webp 384w, /site-assets/c3719394b616e081.webp 3840w" src="/site-assets/c3719394b616e081.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>StringBox</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>String Box 3E 3S</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>3E3S 1040Vcc 32A IP65</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2840ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-4e2s-1040vcc-20a-ip65">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="String Box 4E 2S" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ad8e86eab85318f4.webp 384w, /site-assets/a7807265bf29669b.webp 3840w" src="/site-assets/a7807265bf29669b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>StringBox</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>String Box 4E 2S</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>4E2S 1040Vcc 20A IP65</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2880ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/pratyc-carport">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Carport p/ 2 vagas 15 módulos" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/8672992891092e6b.webp 384w, /site-assets/a5f5131f8b86e65c.webp 3840w" src="/site-assets/a5f5131f8b86e65c.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Carport p/ 2 vagas 15 módulos</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Carport</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2920ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-solo-para-8-modulos-1134mm">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Estrutura Solo Aço Galv. Completa" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/d87aba70b7384e90.webp 384w, /site-assets/e6322e87865f21df.webp 3840w" src="/site-assets/e6322e87865f21df.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Estrutura Solo Aço Galv. Completa</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Solo para 8 Módulos 1134mm</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "2960ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-3035mm-h2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Grampo Final 30/35mm P/ Perfil H2" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/1deb8ce36b23684b.webp 384w, /site-assets/ca2ab0a100ee9b26.webp 3840w" src="/site-assets/ca2ab0a100ee9b26.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Grampo Final 30/35mm P/ Perfil H2</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>30/35mm H2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3000ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-h2">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Grampo Intermediário P/ Perfil H2" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/29c17ba91e9b37c4.webp 384w, /site-assets/02e69b58e3edd138.webp 3840w" src="/site-assets/02e69b58e3edd138.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Grampo Intermediário P/ Perfil H2</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>H2</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3040ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-autobrocante-100mm">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Parafuso Autobrocante 100mm" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/fb15ce0eba5afcff.webp 384w, /site-assets/84b1cb00de823924.webp 3840w" src="/site-assets/84b1cb00de823924.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Parafuso Autobrocante 100mm</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Autobrocante 100mm</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3080ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-base-madeira">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Parafuso Haste P/ Telhado Base Mdeira " loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9b19c1a4dee8cfd3.webp 384w, /site-assets/552fa328bca0352d.webp 3840w" src="/site-assets/552fa328bca0352d.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Parafuso Haste P/ Telhado Base Mdeira </p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Base Madeira</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3120ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-base-metalica">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Parafuso Haste P/ Telhado Bse Metálica " loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/964f816b3ea0cd38.webp 384w, /site-assets/65cf3afbc475bb18.webp 3840w" src="/site-assets/65cf3afbc475bb18.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Parafuso Haste P/ Telhado Bse Metálica </p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Base Metálica</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3160ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-estrutura">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Suporte Kalhetão" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/9b4ea1d7c2333210.webp 384w, /site-assets/53f65b2c1f0578f1.webp 3840w" src="/site-assets/53f65b2c1f0578f1.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Suporte Kalhetão</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Estrutura</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3200ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-estrutura-telhado">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Suporte L P/ Telhado" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/eedddc96c9b92a32.webp 384w, /site-assets/033d781894102a92.webp 3840w" src="/site-assets/033d781894102a92.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Estrutura</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Suporte L P/ Telhado</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Estrutura Telhado</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3240ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-4mm">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Cabo Solar 4mm Preto" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/afefb0e3001ae949.webp 384w, /site-assets/19cf0177a61034e2.webp 3840w" src="/site-assets/19cf0177a61034e2.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Cabos</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Cabo Solar 4mm Preto</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>4mm</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3280ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-4mm-1">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Cabo Solar 4mm Vermelho" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a80e7faaa23bbeec.webp 384w, /site-assets/aa4268ddc211cc0d.webp 3840w" src="/site-assets/aa4268ddc211cc0d.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Cabos</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Cabo Solar 4mm Vermelho</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>4mm</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3320ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-6mm">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Cabo Solar 6mm Preto" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/afefb0e3001ae949.webp 384w, /site-assets/19cf0177a61034e2.webp 3840w" src="/site-assets/19cf0177a61034e2.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Cabos</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Cabo Solar 6mm Preto</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>6mm</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3360ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-6mm-1">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Cabo Solar 6mm Vermelho" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/a80e7faaa23bbeec.webp 384w, /site-assets/aa4268ddc211cc0d.webp 3840w" src="/site-assets/aa4268ddc211cc0d.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Cabos</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Cabo Solar 6mm Vermelho</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>6mm</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3400ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/dyness-lv-dl5of-512kwh-512v-100ah">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Bateria Dyness LV DL5.OF 5,12kWh 51,2V 100Ah" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/4fa8bf824357ff78.webp 384w, /site-assets/208417a578aabe53.webp 3840w" src="/site-assets/208417a578aabe53.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Bateria</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Bateria Dyness LV DL5.OF 5,12kWh 51,2V 100Ah</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>LV DL5.OF 5,12kWh 51,2V 100Ah</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3440ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-uplfp48-100iw">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Bateria de Lítio Unipower 100Ah 48V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/89a899d0af39de14.webp 384w, /site-assets/357fb017e9392253.webp 3840w" src="/site-assets/357fb017e9392253.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Bateria</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Bateria de Lítio Unipower 100Ah 48V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>UPLFP48-100IW</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3480ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/unipower-uplfp48-100-3u-en-estacionaria-lv">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Bateria de Lítio Unipower 100Ah 48V" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/071948539433ea38.webp 384w, /site-assets/a086ab4395cad822.webp 3840w" src="/site-assets/a086ab4395cad822.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Bateria</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Bateria de Lítio Unipower 100Ah 48V</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>UPLFP48-100 3U EN</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3520ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-evercore-100kwh">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="BESS Solis Evercore 100kWh" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/978e29b9d50dc7b2.webp 384w, /site-assets/eea84df7e1c896ae.webp 3840w" src="/site-assets/eea84df7e1c896ae.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>BESS</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>BESS Solis Evercore 100kWh</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Evercore 100kWh</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3560ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-evercore-120kwh">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="BESS Solis Evercore 120kWh" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/978e29b9d50dc7b2.webp 384w, /site-assets/eea84df7e1c896ae.webp 3840w" src="/site-assets/eea84df7e1c896ae.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>BESS</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>BESS Solis Evercore 120kWh</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Evercore 120kWh</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3600ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-evercore-261kwh">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="BESS Solis Evercore 261kWh" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/978e29b9d50dc7b2.webp 384w, /site-assets/eea84df7e1c896ae.webp 3840w" src="/site-assets/eea84df7e1c896ae.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>BESS</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>BESS Solis Evercore 261kWh</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Evercore 261kWh</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3640ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-solis-epm3-5g-pro">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="EPM Solis Tri Pro" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/6947111d86f9cae5.webp 384w, /site-assets/02782b63a1824ebf.webp 3840w" src="/site-assets/02782b63a1824ebf.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>EPM</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>EPM Solis Tri Pro</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Solis-EPM3-5G-PRO</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3680ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-mc4">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Conector Solar MC4" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/ea0b6e7c6ddf34e8.webp 384w, /site-assets/2dd9d7807e5b453b.webp 3840w" src="/site-assets/2dd9d7807e5b453b.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Outros</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Conector Solar MC4</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Mc4</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3720ms", transform: "translateY(0px)", opacity: "1" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/viener-gaveta-6-unidades">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Estrutura Rack para até 6 Baterias" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/fff967e4a06b7626.webp 384w, /site-assets/d2c94db28ac4d923.webp 3840w" src="/site-assets/d2c94db28ac4d923.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Outros</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Estrutura Rack para até 6 Baterias</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Gaveta 6 unidades</p>
                    </div>
                  </div>
                </a>
              </div>
              <div className="equip-card-wrapper" style={{ animationDelay: "3760ms", transform: "translateY(16px)", opacity: "8.52652e-29" } as CSSProperties}>
                <a style={{ textDecoration: "none", display: "flex", height: "100%" }} href="/equipamentos/solis-wifi">
                  <div style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "6px", overflow: "hidden", border: "1px solid rgb(229, 231, 235)", cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s", display: "flex", flexDirection: "column", width: "100%" } as CSSProperties}>
                    <div style={{ width: "100%", aspectRatio: "1 / 1", backgroundColor: "rgb(255, 255, 255)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flexShrink: "0" }}>
                      <img style={{ color: "transparent", width: "100%", height: "100%", objectFit: "contain", padding: "1rem" }} alt="Logger Wifi Solis" loading="lazy" width="400" height="400" decoding="async" sizes="(min-width: 768px) 25vw, 50vw" srcSet="/site-assets/8ca016aba8568319.webp 384w, /site-assets/e378d0ed6ffbb119.webp 3840w" src="/site-assets/e378d0ed6ffbb119.webp" />
                    </div>
                    <div style={{ height: "1px", backgroundColor: "rgb(229, 231, 235)", flexShrink: "0" }} />
                    <div style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flex: "1 1 0%", gap: "0.5rem" }}>
                      <span style={{ display: "inline-block", padding: "0.25rem 0.75rem", borderRadius: "6px", border: "1px solid var(--color-secondary)", color: "var(--color-secondary)", fontSize: "0.75rem", fontWeight: "700" } as CSSProperties}>Outros</span>
                      <p style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--color-primary)", margin: "0px", lineHeight: "1.3", flex: "1 1 0%", display: "flex", alignItems: "center", justifyContent: "center" }}>Logger Wifi Solis</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--color-gray)", margin: "0px" }}>Wifi</p>
                    </div>
                  </div>
                </a>
              </div>
            </EquipmentGrid>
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


function nodeText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join(" ");
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children);
  return "";
}
function EquipmentGrid({ query, category, children }: { query: string; category: string; children: ReactNode }) {
  const term = query.trim().toLocaleLowerCase("pt-BR");
  return <div className="equip-grid">{Children.map(children, (child) => {
    if (!isValidElement<{ children?: ReactNode; style?: CSSProperties }>(child)) return child;
    const text = nodeText(child).toLocaleLowerCase("pt-BR");
    const visible = (!term || text.includes(term)) && (category === "Todas as categorias" || text.includes(category.toLocaleLowerCase("pt-BR")));
    return cloneElement(child, { style: { ...child.props.style, display: visible ? "block" : "none" } });
  })}</div>;
}

function ImportedHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = false;
  const active = "/equipamentos";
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
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="#">Equipamentos</a>
            <a style={{ display: "block", fontSize: "0.875rem", color: "rgb(255, 255, 255)", textDecoration: "none", marginBottom: "0.5rem" }} href="/blog">Blog</a>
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

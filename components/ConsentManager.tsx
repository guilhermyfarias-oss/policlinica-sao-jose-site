"use client";
import { useEffect, useState } from "react";

type Consent = { necessary: true; analytics: boolean; marketing: boolean; updatedAt: string };
const KEY = "psj_privacy_consent_v1";

export default function ConsentManager() {
  const [choice, setChoice] = useState<Consent | null>(null);
  const [show, setShow] = useState(false);
  const [details, setDetails] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setChoice(JSON.parse(saved) as Consent);
      else setShow(true);
    } catch { setShow(true); }
  }, []);
  function save(analytics: boolean, marketing: boolean) {
    const next: Consent = { necessary: true, analytics, marketing, updatedAt: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(next));
    setChoice(next); setShow(false); setDetails(false);
    window.dispatchEvent(new CustomEvent("psj-consent-updated", { detail: next }));
  }
  if (!show) return <button className="privacy-settings-trigger" onClick={() => { setShow(true); setDetails(true); }}>Preferências de privacidade</button>;
  return <div className="consent-backdrop" role="dialog" aria-modal="true" aria-labelledby="consent-title">
    <section className="consent-panel">
      <span className="consent-kicker">SUA PRIVACIDADE IMPORTA</span>
      <h2 id="consent-title">Você escolhe como seus dados serão utilizados.</h2>
      <p>Utilizamos recursos essenciais para o funcionamento do site. Com sua autorização, também poderemos usar métricas de navegação para melhorar a experiência. Comunicações promocionais dependem de autorização própria, opcional e separada.</p>
      {details && <div className="consent-options">
        <label><input type="checkbox" checked disabled/> <span><b>Essenciais</b><small>Necessários para segurança e funcionamento do site.</small></span></label>
        <label><input id="analytics-consent" type="checkbox" defaultChecked={choice?.analytics ?? false}/> <span><b>Métricas</b><small>Estatísticas de uso e desempenho, sem registrar informações sobre consultas ou exames.</small></span></label>
        <label><input id="marketing-consent" type="checkbox" defaultChecked={choice?.marketing ?? false}/> <span><b>Marketing</b><small>Permite recursos de publicidade e medição de campanhas, quando implementados e identificados nesta política.</small></span></label>
      </div>}
      <div className="consent-actions">
        <button className="consent-secondary" onClick={() => save(false, false)}>Recusar opcionais</button>
        {details ? <button className="consent-primary" onClick={() => save((document.getElementById("analytics-consent") as HTMLInputElement).checked, (document.getElementById("marketing-consent") as HTMLInputElement).checked)}>Salvar escolhas</button> : <button className="consent-primary" onClick={() => setDetails(true)}>Personalizar</button>}
        {!details && <button className="consent-primary" onClick={() => save(true, true)}>Aceitar opcionais</button>}
      </div>
      <a href="/privacidade">Leia nossa Política de Privacidade</a>
    </section>
  </div>;
}

"use client";
import { FormEvent, useState } from "react";

export default function NewsletterCapture() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setStatus("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const params = new URLSearchParams(window.location.search);
    const consent = localStorage.getItem("psj_privacy_consent_v1");
    const payload = {
      name: String(data.get("name") || ""), email: String(data.get("email") || ""), phone: String(data.get("phone") || ""),
      marketingConsent: data.get("marketing") === "on", privacyConsent: true,
      source: params.get("utm_source"), medium: params.get("utm_medium"), campaign: params.get("utm_campaign"),
      term: params.get("utm_term"), content: params.get("utm_content"), referrer: document.referrer || null,
      consentSnapshot: consent ? JSON.parse(consent) : null, website: String(data.get("website") || "")
    };
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!response.ok) throw new Error("Não foi possível registrar agora.");
      form.reset(); setStatus("Cadastro recebido. Obrigado por acompanhar a Policlínica São José!");
    } catch { setStatus("Não foi possível concluir o cadastro. Tente novamente mais tarde."); }
    finally { setBusy(false); }
  }
  return <section className="newsletter-section" aria-labelledby="newsletter-title">
    <div className="newsletter-copy"><span className="eyebrow">FIQUE POR PERTO</span><h2 id="newsletter-title">Receba novidades da <em>Policlínica São José.</em></h2><p>Se desejar, deixe seus contatos para receber informações institucionais, novidades e campanhas da clínica. A autorização é opcional e pode ser cancelada a qualquer momento.</p></div>
    <form className="newsletter-form" onSubmit={submit}>
      <input name="name" placeholder="Seu nome" autoComplete="name" maxLength={100} required aria-label="Seu nome"/>
      <input name="email" type="email" placeholder="Seu e-mail" autoComplete="email" maxLength={200} aria-label="Seu e-mail"/>
      <input name="phone" type="tel" placeholder="WhatsApp com DDD" autoComplete="tel" maxLength={20} aria-label="WhatsApp com DDD"/>
      <label className="marketing-check"><input type="checkbox" name="marketing" required/><span>Autorizo a Policlínica São José a utilizar meus dados de contato para enviar novidades, informações institucionais e ofertas de serviços por WhatsApp, SMS ou e-mail. Sei que posso cancelar essa autorização a qualquer momento.</span></label>
      <label className="honeypot" aria-hidden="true">Não preencha<input name="website" tabIndex={-1} autoComplete="off"/></label>
      <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Enviando…" : "Quero receber novidades"}</button>
      <small>Ao enviar, você confirma que leu a <a href="/privacidade">Política de Privacidade</a>. Não informe dados de saúde neste formulário.</small>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  </section>;
}

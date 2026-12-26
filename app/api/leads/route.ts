import { NextRequest, NextResponse } from "next/server";

const clean = (value: unknown, max = 200) => typeof value === "string" ? value.trim().slice(0, max) : null;
const allowedSource = (value: unknown) => clean(value, 120)?.replace(/[^a-zA-Z0-9 _.-]/g, "") || null;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Honeypot silencioso para reduzir spam automatizado.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });
    const name = clean(body.name, 100);
    const email = clean(body.email, 200)?.toLowerCase();
    const phone = clean(body.phone, 20);
    if (!name || (!email && !phone) || !body.privacyConsent || !body.marketingConsent) {
      return NextResponse.json({ error: "Dados obrigatórios ou autorização ausentes." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceKey) return NextResponse.json({ error: "Cadastro temporariamente indisponível." }, { status: 503 });

    const record = {
      name, email, phone, marketing_consent: true, privacy_notice_version: "2026-12-08-v1",
      consent_text_version: "marketing-v1", consented_at: new Date().toISOString(),
      utm_source: allowedSource(body.source), utm_medium: allowedSource(body.medium),
      utm_campaign: allowedSource(body.campaign), referrer_host: (() => { try { return body.referrer ? new URL(body.referrer).hostname.slice(0, 180) : null; } catch { return null; } })(),
      consent_method: "website_form"
    };
    const response = await fetch(`${supabaseUrl}/rest/v1/marketing_leads`, {
      method: "POST", headers: { "Content-Type": "application/json", apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, Prefer: "return=minimal" },
      body: JSON.stringify(record), cache: "no-store"
    });
    if (!response.ok) return NextResponse.json({ error: "Não foi possível salvar o cadastro." }, { status: 502 });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch { return NextResponse.json({ error: "Requisição inválida." }, { status: 400 }); }
}

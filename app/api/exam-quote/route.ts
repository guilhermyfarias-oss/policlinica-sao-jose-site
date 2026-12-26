import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Proteção básica por instância. Em produção de maior volume, complementar com WAF/rate limit persistente.
const requests = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 8;

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();

const rawPrices = process.env.EXAM_PRICES_JSON;
let prices: Record<string, number> = {};
try {
  prices = rawPrices ? JSON.parse(rawPrices) as Record<string, number> : {};
} catch {
  prices = {};
}
const priceIndex = new Map(
  Object.entries(prices).map(([name, value]) => [normalize(name), Number(value)])
);

const aliases: Record<string, string> = {
  "EPSTEIN BARR IGG VCA": "EPSTEIN BARR ANTICORPOS IGG VCA",
  "EPSTEIN BARR IGM VCA": "EPSTEIN BARR ANTICORPOS IGM VCA",
  "FTA ABS IGG": "FTA ABS ANTICORPOS IGG",
  "FTA ABS IGM": "FTA ABS ANTICORPOS IGM",
  "IGE ESP F1 CLARA DE OVO": "IGE ESP F1 ALIMENTOS CLARA DE OVO",
  "IGE ESP F2 LEITE DE VACA": "IGE ESP F2 ALIMENTOS LEITE DE VACA",
  "IGE ESP F75 GEMA DE OVO": "IGE ESP F75 ALIMENTOS GEMA DE OVO",
  "IGE ESP F79 GLUTEN": "IGE ESP F79 ALIMENTOS GLUTEN",
  "TOXOPLASMOSE IGG": "TOXOPLASMOSE IGG ANTICORPOS",
  "TOXOPLASMOSE IGM": "TOXOPLASMOSE IGM ANTICORPOS"
};

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const now = Date.now();
    const previous = requests.get(forwarded);
    if (previous && previous.resetAt > now && previous.count >= MAX_REQUESTS) {
      return NextResponse.json({ error: "Muitas solicitações. Aguarde um minuto e tente novamente." }, { status: 429 });
    }
    if (!previous || previous.resetAt <= now) requests.set(forwarded, { count: 1, resetAt: now + WINDOW_MS });
    else requests.set(forwarded, { count: previous.count + 1, resetAt: previous.resetAt });

    const body = await request.json();
    const name = clean(body.name, 100);
    const phone = clean(body.phone, 25);
    const selected: string[] = Array.isArray(body.exams)
      ? (body.exams as unknown[]).filter((x: unknown): x is string => typeof x === "string").slice(0, 40).map((x: string) => x.trim().slice(0, 140))
      : [];

    if (!name || !phone || selected.length === 0) {
      return NextResponse.json({ error: "Informe seu nome, WhatsApp e selecione pelo menos um exame." }, { status: 400 });
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return NextResponse.json({ error: "Informe um número de WhatsApp válido com DDD." }, { status: 400 });
    }

    if (!rawPrices || Object.keys(prices).length === 0) {
      return NextResponse.json({ error: "Orçamento online temporariamente indisponível. Fale com nossa equipe pelo WhatsApp." }, { status: 503 });
    }

    let total = 0;
    const unavailable: string[] = [];
    for (const exam of selected) {
      const key = normalize(exam);
      const price = priceIndex.get(key) ?? priceIndex.get(aliases[key] || "");
      if (typeof price !== "number" || !Number.isFinite(price)) unavailable.push(exam);
      else total += price;
    }

    const examLines = selected.map((exam: string, i: number) => `${i + 1}. ${exam}`).join("\n");
    const message = unavailable.length
      ? `Olá, me chamo ${name}. Fiz a seleção pelo site da Policlínica São José dos seguintes exames:\n${examLines}\n\nGostaria de confirmar a disponibilidade e receber o orçamento dos exames que precisam de conferência pela equipe: ${unavailable.join(", ")}. Meu WhatsApp para retorno é ${phone}.`
      : `Olá, me chamo ${name}. Fiz o orçamento pelo site da Policlínica São José dos seguintes exames:\n${examLines}\n\nValor total: R$ ${total.toFixed(2).replace(".", ",")}.\nGostaria de saber se posso realizar esses exames hoje. Meu WhatsApp para retorno é ${phone}.`;

    const url = `https://wa.me/5583921452929?text=${encodeURIComponent(message)}`;
    return NextResponse.json({ url, needsManualReview: unavailable.length > 0 });
  } catch {
    return NextResponse.json({ error: "Não foi possível gerar o orçamento. Tente novamente." }, { status: 400 });
  }
}

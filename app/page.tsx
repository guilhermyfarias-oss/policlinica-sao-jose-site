"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Stethoscope, FlaskConical, Clock3, House, MapPin, Activity, HeartPulse, Heart, UserRound, Brain, Microscope, TestTube, ScanSearch, Baby, Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import doctors from "../data/doctors.json";
import { faq } from "../data/faq";
import { fx } from "../lib/fx";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/dancing-script/700.css";
import "./home.css";

const wa = (m: string) => `https://wa.me/5583921452929?text=${encodeURIComponent(m)}`;
const ext = { target: "_blank", rel: "noopener noreferrer" };
const address = "Av. Liberdade, 2157, Sesi, Bayeux - PB, 58111-400";
const specs = [["Ortopedia e Traumatologia", Activity], ["Ginecologia e Obstetrícia", HeartPulse], ["Clínica Geral", Stethoscope], ["Pediatria", Heart], ["Psicologia", UserRound], ["Psiquiatria", Brain]] as const;
const services = [
  ["consultas", "Consultas médicas", "Atendimento em diferentes especialidades, com acolhimento.", Stethoscope, "Olá! Acessei o site da Policlínica São José e gostaria de agendar uma consulta.", "Agendar consulta"],
  ["exames", "Exames laboratoriais", "A partir das 06h, de segunda a sexta.", TestTube, "Olá! Acessei o site da Policlínica São José e gostaria de saber quais exames laboratoriais vocês realizam e seus valores.", "Consultar exames e valores"],
  ["biopsia", "Biópsias", "Consulte procedimentos, condições e orientações.", Microscope, "Olá! Gostaria de saber sobre a realização de biópsia na Policlínica São José.", "Informações sobre biópsias"],
  ["toxicologico", "Exame toxicológico", "Para CNH e concursos, conforme os requisitos aplicáveis.", FlaskConical, "Olá! Tenho interesse em realizar o exame toxicológico na Policlínica São José. Gostaria de informações sobre valores e atendimento.", "Informações sobre toxicológico"],
  ["citologico", "Exame citológico", "Receba orientações sobre a realização do exame.", ScanSearch, "Olá! Gostaria de informações sobre a realização do exame citológico na Policlínica São José.", "Consultar informações e valores"],
  ["sexagem_fetal", "Sexagem fetal", "Descubra o sexo do seu bebê, com orientação da nossa equipe.", Baby, "Olá! Gostaria de saber sobre o exame de sexagem fetal na Policlínica São José. Poderiam me informar os valores e orientações?", "Consultar sexagem fetal"],
  ["coleta_domiciliar", "Coleta domiciliar", "Disponibilidade conforme o seu endereço. Consulte a equipe.", House, "Olá! Gostaria de consultar a coleta domiciliar para o meu endereço.", "Consultar coleta domiciliar"],
] as const;
const nav = [["inicio","Início"],["especialidades","Especialidades"],["exames","Exames"],["estrutura","Nossa estrutura"],["localizacao","Localização"]];

const gallery = [["g13","Fachada"],["g20","Recepção com a marca da clínica"],["g18","Recepção"],["g19","Sala de espera"],["g15","Espaço de espera"],["g7","Corredor de atendimento"],["g9","Consultório"],["g11","Consultório"],["g10","Consultório"],["g12","Consultório com maca"]];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [photo, setPhoto] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => fx(), []);
  const track = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest("a");
    if (!a || !a.href.match(/flexonsys|duartedias|wa\.me|share\.google|#exames|^tel:/)) return;
    const w = window as unknown as { dataLayer?: object[] };
    w.dataLayer?.push({ event: a.dataset.ev || (a.href.includes("share.google") ? "click_como_chegar" : a.href.includes("#exames") ? "click_exames" : "click_whatsapp"), item: a.dataset.item, secao: a.closest("section")?.id || "geral" });
  };
  const W = ({ m, ev, children, c = "h-btn" }: { m: string; ev?: string; c?: string; children: React.ReactNode }) =>
    <a className={c} data-ev={ev} href={wa(m)} {...ext}><FaWhatsapp aria-hidden="true"/>{children}</a>;
  return (
<main className="h" onClick={track}>
<div className="h-progress" aria-hidden="true"/>
<header className="h-head"><div className="h-top"><div className="h-track"><div><span>Segunda a sexta: 06h às 17h</span><span>Exames a partir das 06h</span><span>Coleta domiciliar sob consulta</span><a href="https://wa.me/5583921452929?text=Ol%C3%A1%21%20Acessei%20o%20site%20da%20Policl%C3%ADnica%20S%C3%A3o%20Jos%C3%A9%20e%20gostaria%20de%20falar%20com%20a%20equipe%20de%20atendimento." target="_blank" rel="noopener noreferrer" data-ev="click_whatsapp_topo">WhatsApp (83) 92145-2929</a></div><div aria-hidden="true"><span>Segunda a sexta: 06h às 17h</span><span>Exames a partir das 06h</span><span>Coleta domiciliar sob consulta</span><span>WhatsApp (83) 92145-2929</span></div></div></div><a href="#inicio" className="h-brand"><Image src="/images/logo.png" alt="Policlínica São José" width={170} height={51} priority/><span>Saúde que acolhe.<br/>Cuidado que transforma.</span></a>
<nav className={menu ? "h-nav open" : "h-nav"}>{nav.map(([i,t]) => <a key={i} href={`#${i}`} onClick={() => setMenu(false)}>{t}</a>)}<a className="h-nav-book" href="https://clinica.flexonsys.com.br/agendar.php?c=315dff3b791b" target="_blank" rel="noopener noreferrer" data-ev="click_agendamento_online">Agendar online</a><a href="https://duartediaslaboratorios.com.br/#resultados" target="_blank" rel="noopener noreferrer" data-ev="click_resultados">Resultado de exames</a></nav>
<a className="h-btn h-cta" href="https://clinica.flexonsys.com.br/agendar.php?c=315dff3b791b" target="_blank" rel="noopener noreferrer" data-ev="click_agendamento_online">Agendar online</a>
<button className="h-burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></header>

<section className="h-hero" id="inicio"><div className="h-copy"><h1>Clínica médica e exames laboratoriais <em>em Bayeux – PB</em></h1>
<p>Consultas médicas em diferentes áreas da saúde e exames laboratoriais com atendimento humanizado, praticidade e acolhimento em cada etapa do cuidado.</p>
<div className="h-actions"><a className="h-btn" href="https://clinica.flexonsys.com.br/agendar.php?c=315dff3b791b" target="_blank" rel="noopener noreferrer" data-ev="click_agendamento_online">Agendar online</a><W m="Olá! Gostaria de solicitar um orçamento de exames." ev="click_orcamento" c="h-btn ghost">Solicitar orçamento de exames</W></div>
<p className="h-addr"><MapPin size={16}/> Av. Liberdade, 2157, Sesi, Bayeux/PB</p></div>
<div className="h-shot"><div data-par><Image src="/images/fachada-policlinica.png" alt="Fachada da Policlínica São José" fill priority sizes="(max-width:800px) 100vw, 55vw"/></div></div></section>

<ul className="h-strip">{([[Stethoscope,"Consultas em diversas especialidades"],[FlaskConical,"Exames laboratoriais"],[Clock3,"Atendimento a partir das 6h"],[House,"Coleta domiciliar"]] as const).map(([I,t]) => <li data-r key={t}><i><I/></i>{t}</li>)}</ul>

<section className="h-sec h-about"><div className="h-frame" data-r><div data-par><Image src="/images/g20.webp" alt="Recepção da Policlínica São José" fill sizes="(max-width:800px) 100vw, 50vw"/></div></div>
<div data-r><h2>Um lugar para cuidar da sua saúde com mais praticidade.</h2><p>A Policlínica São José reúne diferentes atendimentos e serviços de saúde em um só lugar, com o compromisso de oferecer acolhimento, organização e praticidade.</p><p className="h-sign">Saúde que acolhe. Cuidado que transforma.</p></div></section>

<section className="h-sec" id="exames"><h2 data-r>Consultas e exames na Policlínica São José</h2><div className="h-services">{services.map(([e,t,d,I,m,cta]) => <article data-r key={e} className={e === "toxicologico" ? "hot" : ""}><i><I/></i><h3>{t}</h3><p>{d}</p><div className="h-card-actions">{e !== "coleta_domiciliar" && <a className="h-book" href="https://clinica.flexonsys.com.br/agendar.php?c=315dff3b791b" target="_blank" rel="noopener noreferrer" data-ev="click_agendamento_online" data-item={e}>Agendar online</a>}<W m={m} ev={`click_${e}`} c="h-link">{cta}</W></div></article>)}</div>
<p className="h-more" data-r>Não encontrou o exame que procura? <a href={wa("Olá! Gostaria de consultar outros exames disponíveis na Policlínica São José.")} {...ext}>Fale com nosso atendimento</a></p></section>

<div className="h-results"><div><h2>Já fez seu exame?</h2><p>Acesse o resultado no site do laboratório parceiro, Duarte Dias, com a chave e a senha do seu protocolo.</p></div><a className="h-btn" href="https://duartediaslaboratorios.com.br/#resultados" target="_blank" rel="noopener noreferrer" data-ev="click_resultados">Ver resultado de exame</a></div>

<section className="h-duo"><div className="dark" data-r><Clock3 size={40}/><h2>Exames laboratoriais a partir das 6h da manhã</h2><p>De segunda a sexta.</p><b aria-hidden="true">6h</b></div>
<div className="light" data-r><House size={40}/><h2>Coleta domiciliar</h2><p>Não precisa sair de casa para cuidar da sua saúde. Consulte a disponibilidade no seu endereço.</p><W m="Olá! Gostaria de saber como funciona a coleta domiciliar da Policlínica São José e se há disponibilidade para meu endereço." ev="click_coleta_domiciliar">Consultar coleta domiciliar</W></div></section>

<section className="h-sec" id="especialidades"><h2 data-r>Encontre o cuidado que você precisa.</h2><div className="h-specs">{specs.map(([n,I]) => <a data-r key={n} data-ev="click_especialidade" data-item={n} href={wa(`Olá! Gostaria de consultar a agenda de ${n}.`)} {...ext}><I/><b>{n}</b><small>Consultar agenda</small></a>)}</div></section>

<section className="h-sec h-team" id="equipe"><h2 data-r>Conheça nossos profissionais</h2><div className="h-docs">{doctors.map(d => <article data-r key={d.registration}><div><Image src={`/images/${d.photo}.webp`} alt={`Foto de ${d.name}`} fill sizes="180px"/></div><h3>{d.name}</h3><p>{d.areas.join(", ")}</p><a className="h-book" href="https://clinica.flexonsys.com.br/agendar.php?c=315dff3b791b" target="_blank" rel="noopener noreferrer" data-ev="click_agendamento_online">Agendar online</a><small>{d.registration}</small><details><summary>Sobre</summary>{d.bio}</details><a href={wa(`Olá! Gostaria de informações sobre a agenda de ${d.name}.`)} {...ext}>Consultar agenda</a></article>)}</div></section>

<section className="h-sec" id="estrutura"><h2 data-r>Nossa estrutura</h2><div className="h-gallery">{gallery.map(([f,alt],n) => <button data-r key={f} type="button" aria-label={`Ampliar: ${alt}`} onClick={() => { setPhoto(n); box.current?.showModal(); }}><Image src={`/images/${f}.webp`} alt={alt} fill sizes="(max-width:800px) 50vw, 25vw"/></button>)}</div>
<dialog ref={box} className="h-box" aria-label="Foto ampliada"><img src={`/images/${gallery[photo][0]}.webp`} alt={gallery[photo][1]}/><div><button type="button" onClick={() => setPhoto((photo+gallery.length-1)%gallery.length)}>Anterior</button><button type="button" onClick={() => box.current?.close()}>Fechar</button><button type="button" onClick={() => setPhoto((photo+1)%gallery.length)}>Próxima</button></div></dialog></section>

<section className="h-sec h-info" id="localizacao"><div data-r><h2>Dúvidas frequentes</h2>{faq.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
<div data-r><h2>Onde estamos</h2><p>{address}</p><p>Segunda a sexta: 06h às 17h</p>
<a className="h-maplink" data-ev="click_localizacao" href="https://share.google/IAJ9FWsBRhUDDgeop" {...ext}><MapPin size={18}/>Abrir a Policlínica no Google Maps</a>
<iframe title="Mapa da Policlínica São José" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent("Policlínica São José, "+address)}&output=embed`}/>
<div className="h-actions"><a className="h-btn ghost" data-ev="click_como_chegar" href="https://share.google/IAJ9FWsBRhUDDgeop" {...ext}><MapPin size={16}/>Como chegar</a><W m="Olá! Vim pelo site e gostaria de informações.">Falar pelo WhatsApp</W></div></div></section>

<section className="h-final" data-r><div><h2>Sua saúde merece atenção e cuidado.</h2><p>Estamos prontos para receber você.</p></div><W m="Olá! Gostaria de informações sobre os atendimentos e serviços da Policlínica São José." c="h-btn white">Falar com a Policlínica</W></section>

<footer className="h-foot"><Image src="/images/logo.png" alt="Policlínica São José" width={200} height={60}/><p>{address}<br/><a href="tel:+558321771163" data-ev="click_telefone">(83) 2177-1163</a> · (83) 92145-2929</p><p>Segunda a sexta: 06h às 17h</p><p className="h-legal">Policlinica Sao Jose PB LTDA · CNPJ 68.290.918/0001-56<br/>Diretor técnico: Dr. Francisco Richard Nixon de Macedo Campos · CRM/PB 5103</p><p><a href="https://www.instagram.com/policlinicasaojosepb/" {...ext}>@policlinicasaojosepb</a><br/><a href="https://duartediaslaboratorios.com.br/#resultados" target="_blank" rel="noopener noreferrer" data-ev="click_resultados">Resultado de exames</a><br/><a href="https://clinica.flexonsys.com.br/agendar.php?c=315dff3b791b" target="_blank" rel="noopener noreferrer" data-ev="click_agendamento_online">Agendar online</a><br/><a href="/privacidade">Política de privacidade</a><br/><a href="/termos">Termos de uso</a></p></footer>
<a className="h-float" href={wa("Olá! Acessei o site da Policlínica São José e gostaria de falar com a equipe de atendimento.")} {...ext} aria-label="Fale com a Policlínica São José pelo WhatsApp" data-ev="click_whatsapp_flutuante"><span className="h-balloon">Precisa de atendimento? Fale conosco!</span><span className="h-wa"><FaWhatsapp aria-hidden="true"/></span></a>
</main>);
}

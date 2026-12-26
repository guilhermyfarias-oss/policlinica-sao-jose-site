import Link from "next/link";
import { ArrowLeft, Home, MessageCircle, SearchX } from "lucide-react";
export default function NotFound() {
  return <main className="not-found-page"><div className="not-found-orbit orbit-one"/><div className="not-found-orbit orbit-two"/>
    <div className="not-found-content"><div className="not-found-symbol"><SearchX size={34}/></div><p className="eyebrow">POLICLÍNICA SÃO JOSÉ · BAYEUX/PB</p><p className="error-code">404</p><h1>Ops! Este caminho não está disponível.</h1><p className="not-found-description">A página que você procura pode ter mudado de endereço ou não existir mais. Mas nossa equipe continua por aqui para ajudar.</p>
      <div className="not-found-actions"><Link className="button button-primary" href="/"><Home size={17}/> Voltar ao início</Link><a className="button button-outline" href="https://wa.me/5583921452929?text=Ol%C3%A1%21%20Preciso%20de%20ajuda%20para%20encontrar%20uma%20informa%C3%A7%C3%A3o%20no%20site." target="_blank" rel="noreferrer"><MessageCircle size={17}/> Falar com a equipe</a></div>
      <Link className="not-found-back" href="/"><ArrowLeft size={14}/> Ir para a página inicial</Link>
    </div><footer>Saúde que acolhe. Cuidado que transforma.</footer></main>;
}

# Policlínica São José — site institucional

Projeto Next.js preparado para deploy na Vercel.

## Requisitos
- Node.js 18.17 ou superior (recomendado Node 20 LTS)
- npm

## Rodar localmente
```bash
npm install
npm run dev
```
Abra http://localhost:3000

## Testar build
```bash
npm run build
npm start
```

## Publicar na Vercel
1. Extraia este ZIP.
2. Crie um repositório no GitHub e envie todos os arquivos desta pasta.
3. Entre em https://vercel.com/new e importe o repositório.
4. Framework Preset: Next.js (detecção automática).
5. Deploy.
6. Depois de registrar o domínio, configure o domínio no painel da Vercel e crie a variável de ambiente `NEXT_PUBLIC_SITE_URL` com a URL definitiva, por exemplo `https://policlinicasaojose.com.br`.
7. Faça novo deploy após configurar o domínio.

## Antes de publicar — checklist obrigatório
- Registrar o domínio desejado e substituir `https://policlinicasaojose.com.br` pela URL oficial.
- Confirmar endereço, telefone, WhatsApp e horários de funcionamento.
- Confirmar com a equipe a disponibilidade atual das especialidades e dos profissionais.
- Revisar os textos e credenciais profissionais (CRM/CRP) antes da publicação.
- Confirmar a relação de exames, a disponibilidade de cada exame e eventuais orientações/preparos com o laboratório responsável.
- Substituir as iniciais dos profissionais por fotografias autorizadas quando disponíveis. O site usa monogramas provisórios, não fotos genéricas.
- Revisar e aprovar a Política de Privacidade com o responsável jurídico/encarregado LGPD.
- Inserir endereço e dados corretos do Google Business Profile e conectar Google Search Console.
- Testar todos os links de WhatsApp e telefone em dispositivos móveis.

## Conteúdo incluído
- Homepage responsiva em português.
- Fachada enviada pelo cliente e recorte da arte de identidade visual enviada.
- Seis especialidades na seção principal.
- Seis perfis profissionais conforme os dados fornecidos.
- Catálogo de exames fornecido pelo cliente com pesquisa e filtro alfabético.
- Atalhos de WhatsApp por especialidade, profissional e exame.
- Metadados SEO, Open Graph, Schema.org MedicalClinic, robots.txt e sitemap.xml.
- Página inicial de política de privacidade para revisão.

## Observações importantes
- A lista de exames foi importada do conteúdo fornecido pelo cliente; confirme o catálogo com o laboratório antes de divulgar disponibilidade.
- O contador exibido na interface corresponde ao número de itens únicos presentes no arquivo `data/exams.json`. Se divergir do número comercial anunciado, revisar a lista.
- O domínio usado como fallback nos metadados é provisório. Configure `NEXT_PUBLIC_SITE_URL` antes da indexação pública.
- A página de privacidade é um rascunho operacional, não aconselhamento jurídico.
- O projeto não coleta dados clínicos por formulário nem integra prontuário ou agenda médica.

## Páginas legais, consentimento e base de marketing

Foram adicionados:
- Página personalizada 404 (`app/not-found.tsx`).
- Política de Privacidade (`/privacidade`) e Termos de Uso (`/termos`).
- Gerenciador de preferências de privacidade com opções essenciais, métricas e marketing.
- Formulário opcional de novidades com autorização explícita para comunicações promocionais.
- API de cadastro (`POST /api/leads`) e migração SQL para Supabase (`supabase/migrations/202612080001_marketing_leads.sql`).
- Cabeçalhos HTTP básicos de segurança.

### Configurar o Supabase
1. Crie um projeto em https://supabase.com/.
2. Abra SQL Editor e execute o arquivo `supabase/migrations/202612080001_marketing_leads.sql`.
3. Em Project Settings > API, copie Project URL e `service_role` key.
4. Na Vercel, em Settings > Environment Variables, crie `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` para Production, Preview e Development conforme necessário.
5. Configure `NEXT_PUBLIC_SITE_URL` com o domínio definitivo.
6. Faça novo deploy.

**Segurança:** `SUPABASE_SERVICE_ROLE_KEY` é segredo de servidor. Nunca use prefixo `NEXT_PUBLIC_`, nunca a coloque no navegador, GitHub ou em código client-side. A tabela tem RLS habilitado e não concede acesso às roles `anon` e `authenticated`; os cadastros são inseridos exclusivamente pela API server-side.

### O que será salvo
A tabela `marketing_leads` guarda nome, e-mail e/ou telefone, versão do aviso/consentimento, data/hora da autorização e parâmetros UTM genéricos (origem, mídia e identificador de campanha), além do domínio de referência. A base não tem campos para especialidade, exame, diagnóstico, sintomas ou qualquer informação clínica.

O formulário exige autorização promocional desmarcada por padrão. A pessoa pode não se cadastrar e continuar usando o site. A recusa de cookies opcionais não bloqueia o site. O projeto não instala Meta Pixel, Google Ads tag ou analytics de terceiros nesta versão. Os parâmetros UTM só são gravados junto ao cadastro voluntário com consentimento.

### Antes da publicação pública — LGPD
A Política de Privacidade e os Termos são minutas operacionais e **não constituem certificação de conformidade jurídica**. Antes de publicar, preencher e validar:
- Razão social e CNPJ da pessoa jurídica controladora.
- Canal de privacidade/encarregado e procedimento para atender direitos dos titulares.
- Prazos de retenção e descarte aprovados.
- Contratos, localização/região de armazenamento, transferências internacionais e obrigações dos fornecedores Vercel/Supabase.
- Processo de revogação e supressão de contatos das campanhas.
- Revisão por profissional jurídico/encarregado de proteção de dados.

Não importe listas compradas ou contatos sem autorização válida. Não envie listas de contatos a plataformas de anúncios para criação de públicos personalizados sem análise jurídica específica e consentimento separado. Não use dados de pacientes, consultas, exames, diagnósticos ou especialidades procuradas para criar públicos ou remarketing. Para campanhas em plataformas de anúncios, faça avaliação específica de cada tag e evento; não envie dados pessoais ou de saúde nos parâmetros de URL, eventos ou conversões.

### Limitações da implementação atual
- O formulário grava contatos apenas quando a pessoa o preenche e marca a autorização; não identifica nem armazena todos os visitantes anônimos.
- A atribuição UTM genérica é registrada quando o visitante chega com parâmetros de campanha e conclui o formulário na mesma visita. Use nomes neutros/códigos de campanha; nunca inclua especialidade, exame, diagnóstico ou condição de saúde nos parâmetros. Persistência entre sessões/cross-device não está implementada.
- O gerenciador registra a preferência localmente no navegador. Nenhum pixel externo é carregado por esta versão.
- A API inclui validação e honeypot simples; antes de campanhas de grande volume, adicione rate limiting/WAF ou CAPTCHA acessível e monitoramento de abuso.

// Guias completos para os termos com mais busca no Brasil e nas praças da Yide (Cuiabá e MT,
// Grande Vitória). Escritos à mão, com a experiência da Yide e números só dos cases reais.
// Cada guia termina levando para o serviço relacionado.
import type { Pergunta } from "./servicos-conteudo";

export interface Guia {
  slug: string;
  titulo: string;
  metaTitulo: string;
  metaDescricao: string;
  /** Resposta curta logo abaixo do título (boa para Google e para as IAs). */
  resumo: string;
  /** Serviço da Yide ligado ao tema, para o chamado final. */
  servico: string;
  atualizadoEm: string;
  conteudo: string;
  faq: Pergunta[];
}

export const GUIAS: Guia[] = [
  {
    slug: "google-meu-negocio",
    titulo: "Google Meu Negócio: guia completo para aparecer no Maps",
    metaTitulo: "Google Meu Negócio: guia completo para aparecer no Maps",
    metaDescricao: "Como criar, verificar e otimizar o Google Meu Negócio (Perfil da Empresa) para aparecer no Maps, ganhar avaliações e ser recomendado pelas IAs.",
    resumo: "O Google Meu Negócio, hoje chamado Perfil da Empresa no Google, é o cadastro gratuito que mostra sua empresa no Maps e na busca. Para aparecer entre os três primeiros do mapa, o perfil precisa estar verificado, completo, com a categoria certa, fotos atualizadas e avaliações frequentes.",
    servico: "seo-google",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que é o Google Meu Negócio

É o perfil da sua empresa dentro do Google. Quando alguém pesquisa "pizzaria perto de mim" ou "agência de marketing em Cuiabá", o Google mostra um mapa com três empresas antes dos sites. Esse bloco vem do Perfil da Empresa, o nome atual do Google Meu Negócio.

O perfil mostra endereço, horário, telefone, fotos, avaliações e um botão para ligar, traçar rota ou chamar no WhatsApp. Para muito negócio local, ele traz mais cliente que o próprio site.

## Como criar e verificar

1. Acesse **business.google.com** com a conta Google da empresa, não a pessoal de um funcionário.
2. Cadastre o nome exatamente como está na fachada e nos documentos. Colocar palavra-chave no nome vai contra as regras e pode suspender o perfil.
3. Escolha a **categoria principal** com cuidado: é o que mais pesa para o Google entender o que você faz.
4. Informe o endereço. Se você atende na casa do cliente, dá para esconder o endereço e mostrar só a área de atendimento.
5. Faça a **verificação**. Pode ser por vídeo, ligação, e-mail ou cartão-postal, conforme o Google liberar. Sem verificação o perfil não aparece direito.

## O que faz o perfil subir no Maps

O Google usa três critérios: **relevância** (o perfil combina com o que a pessoa buscou), **distância** (quem está mais perto de quem pesquisa) e **destaque** (quão conhecida e bem avaliada é a empresa). Você não controla a distância, mas controla o resto:

- **Perfil 100% preenchido:** horário, serviços, produtos, descrição, atributos e link do WhatsApp.
- **Fotos reais e recentes:** fachada, equipe, ambiente e produtos. Atualize todo mês.
- **Avaliações frequentes:** mais importante que ter muitas é ter avaliações novas com regularidade.
- **Responder todas as avaliações**, boas e ruins, com educação.
- **Posts no perfil:** novidades, ofertas e eventos mostram que a empresa está ativa.
- **Mesmos dados em todo lugar:** nome, endereço e telefone iguais no site, no Instagram e nos diretórios.

## Como conseguir mais avaliações

Peça na hora em que o cliente está satisfeito: na entrega, no fim do atendimento ou logo depois da compra. Mande o link direto da avaliação pelo WhatsApp e explique que leva menos de um minuto. Nunca ofereça desconto em troca de avaliação nem compre avaliações: o Google remove e pode punir o perfil.

## Google Meu Negócio e as IAs

O ChatGPT, o Gemini e o Perplexity, quando recomendam empresas, olham dados públicos: perfil do Google, site, diretórios e avaliações. Empresa com informação clara, consistente e bem avaliada tem mais chance de ser citada. O perfil bem cuidado é a base do que hoje se chama GEO, a otimização para as respostas de IA.

## Erros que mais vemos

- Perfil criado no e-mail de um ex-funcionário, sem acesso do dono.
- Categoria genérica demais.
- Horário desatualizado em feriados.
- Telefone diferente do site e do Instagram.
- Avaliações negativas sem resposta.`,
    faq: [
      { pergunta: "O Google Meu Negócio é pago?", resposta: "Não. O Perfil da Empresa no Google é gratuito. O que é pago são os anúncios no Google, que são outra coisa." },
      { pergunta: "Quanto tempo leva para aparecer no Maps?", resposta: "Depois da verificação o perfil já aparece. Subir para os três primeiros em buscas disputadas costuma levar de três a seis meses de cuidado constante." },
      { pergunta: "Posso ter perfil sem endereço físico?", resposta: "Sim. Quem atende na casa do cliente pode esconder o endereço e mostrar só a área de atendimento." },
      { pergunta: "Mudou o nome de Google Meu Negócio?", resposta: "Sim. Hoje o Google chama de Perfil da Empresa no Google, mas a maioria das pessoas ainda procura por Google Meu Negócio. É a mesma coisa." },
    ],
  },
  {
    slug: "ifood-parceiro",
    titulo: "iFood Parceiro: taxas, planos e como vender mais no iFood",
    metaTitulo: "iFood Parceiro: taxas, planos e como vender mais no iFood",
    metaDescricao: "Como funciona o iFood Parceiro, o que entra nas taxas, como subir no ranking do app e como levar o cliente para pedir direto no seu WhatsApp.",
    resumo: "O iFood Parceiro é o programa para restaurantes venderem pelo aplicativo. O restaurante paga comissão por pedido, que muda conforme o plano e quem faz a entrega, além da taxa de pagamento online. Para vender mais, conta foto boa, cardápio enxuto, entrega no prazo, nota alta e um canal próprio de pedidos para o cliente que já conhece a casa.",
    servico: "delivery-ifood",
    atualizadoEm: "2026-12-02",
    conteudo: `## Como funciona o iFood Parceiro

O restaurante se cadastra no **Portal do Parceiro**, monta o cardápio e passa a receber pedidos pelo aplicativo. O iFood traz o cliente e, conforme o plano, também faz a entrega. Em troca, cobra uma comissão sobre cada pedido.

## O que entra nas taxas

Os valores mudam com o tempo e com a negociação, então confira sempre no Portal do Parceiro. Em geral, o custo é formado por:

- **Comissão por pedido:** menor no plano em que o próprio restaurante entrega e maior no plano em que o entregador é do iFood.
- **Taxa de pagamento online:** cobrada sobre os pedidos pagos pelo app.
- **Mensalidade:** em alguns planos, a partir de um faturamento mínimo no mês.
- **Promoções e cupons:** quando o restaurante participa, parte do desconto sai da margem dele.

Somando tudo, não é raro o iFood ficar com mais de um quarto do valor do pedido. Por isso o preço no app precisa ser calculado à parte, e não copiado do balcão.

## Como subir no ranking do iFood

- **Fotos que dão fome:** prato bem iluminado, de perto, no tamanho da tela do celular.
- **Cardápio enxuto:** menos itens, com os campeões em destaque, acelera a escolha.
- **Tempo de entrega real:** prometer 30 minutos e entregar em 60 derruba a nota.
- **Nada de cancelamento por falta de item:** pause o item antes de acabar.
- **Nota e avaliações:** responder e corrigir o que o cliente reclama.
- **Horário de pico aberto:** a loja precisa estar disponível quando a fome bate.

## O canal próprio: pedido direto no WhatsApp

O iFood é ótimo para trazer cliente novo, mas o cliente que pede pelo app é do app. O caminho que usamos com os restaurantes da Yide é usar o iFood como vitrine e trazer quem já conhece a casa para pedir direto, com cardápio digital e atendimento rápido no WhatsApp. Cada pedido direto deixa de pagar comissão.

Foi assim com o **Nazca Sushi**, em Cuiabá, que saiu de cerca de R$ 20 mil para mais de R$ 400 mil por mês, e com o **Kai Poke**, que passou de R$ 50 mil por mês em um ano de delivery.

## Anúncios na hora da fome

Anúncio de delivery funciona melhor perto dos horários de pico e no raio de entrega. Uma oferta clara, foto do prato e botão para o WhatsApp trazem pedido direto, sem comissão do aplicativo.`,
    faq: [
      { pergunta: "Quanto o iFood cobra do restaurante?", resposta: "Depende do plano e de quem entrega. Há comissão por pedido, taxa de pagamento online e, em alguns planos, mensalidade. Confira os valores atuais no Portal do Parceiro." },
      { pergunta: "Vale a pena sair do iFood?", resposta: "Para a maioria, não. O ideal é usar o iFood para trazer cliente novo e o WhatsApp para o cliente que já conhece a casa voltar a pedir." },
      { pergunta: "Como aumentar as vendas no iFood?", resposta: "Fotos boas, cardápio enxuto, tempo de entrega cumprido, sem cancelamentos e com a loja aberta nos horários de pico." },
    ],
  },
  {
    slug: "gestor-de-trafego",
    titulo: "Gestor de tráfego: o que faz, quanto cobra e como escolher",
    metaTitulo: "Gestor de tráfego: o que faz, quanto cobra e como escolher",
    metaDescricao: "O que faz um gestor de tráfego pago, quanto custa contratar, a diferença entre freelancer e agência e o que cobrar de resultado.",
    resumo: "O gestor de tráfego cria, acompanha e otimiza anúncios pagos no Google, Instagram, Facebook e outras plataformas para trazer clientes. O custo tem duas partes: o valor do gestor e a verba paga às plataformas. Um bom gestor mostra quanto custa cada conversa e cada venda, não só curtidas e alcance.",
    servico: "gestao-de-trafego",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que faz um gestor de tráfego

Tráfego pago é colocar anúncios para levar pessoas até a sua empresa: WhatsApp, site, loja física ou loja virtual. O gestor de tráfego é quem:

- Define **onde anunciar**: Google para quem já procura, Instagram e Facebook para despertar interesse.
- Monta **campanhas, públicos e anúncios**.
- Instala o **rastreamento**, para saber de onde vem cada cliente.
- Acompanha os números todo dia e **corta o que não traz resultado**.
- Aumenta a verba aos poucos **no que funciona**.

## Quanto custa um gestor de tráfego

São duas contas separadas:

1. **Gestão:** o valor do profissional ou da agência. Na Yide, os planos começam em **R$ 1.000 por mês**.
2. **Verba de anúncio:** paga direto ao Google e à Meta. Para negócios locais é comum começar com **R$ 20 a R$ 50 por dia**.

Desconfie de quem promete resultado garantido ou não mostra a conta de anúncio em seu nome. A conta deve ser sua.

## Freelancer ou agência?

O freelancer costuma ser mais barato e cuida só dos anúncios. A agência junta outras partes que afetam o resultado: criativos, vídeos, site, atendimento no WhatsApp e CRM. Muitas vezes o anúncio funciona, mas a venda se perde na resposta demorada. Por isso, na Yide, o tráfego anda junto com o atendimento.

## O que cobrar do seu gestor

- **Custo por conversa** e **custo por venda**, não só cliques.
- Relatório com o que foi testado, o que foi cortado e o próximo passo.
- Acesso às contas de anúncio em nome da sua empresa.
- Clareza sobre o tempo de aprendizado: as primeiras semanas são de teste.

## Exemplo real

No fechamento de novembro de 2026, a própria conta da Yide investiu cerca de R$ 2,2 mil em anúncios, gerou 113 conversas no WhatsApp e fechou mais de R$ 15 mil por mês em contratos. É esse tipo de conta que um bom gestor precisa mostrar.`,
    faq: [
      { pergunta: "Quanto ganha ou cobra um gestor de tráfego?", resposta: "Varia muito por experiência e escopo. Na Yide, a gestão começa em R$ 1.000 por mês, com a verba de anúncios paga à parte direto às plataformas." },
      { pergunta: "Em quanto tempo o tráfego pago dá resultado?", resposta: "As primeiras conversas costumam vir na primeira semana. O custo por cliente melhora nas semanas seguintes, conforme o que não funciona é cortado." },
      { pergunta: "Gestor de tráfego faz os criativos?", resposta: "Depende do contrato. Na Yide, anúncios, artes e vídeos ficam com o mesmo time, o que acelera os testes." },
    ],
  },
  {
    slug: "o-que-e-crm",
    titulo: "O que é CRM e qual escolher para uma pequena empresa",
    metaTitulo: "O que é CRM e qual escolher para uma pequena empresa",
    metaDescricao: "O que é CRM, para que serve, como funciona com WhatsApp e IA, e o que avaliar antes de escolher um CRM para a sua empresa.",
    resumo: "CRM é o sistema que organiza os clientes e as vendas da empresa: quem chamou, de onde veio, em que etapa está a negociação e quem precisa de retorno. Para pequenas empresas que vendem pelo WhatsApp, o melhor CRM é o que conecta o WhatsApp, mostra a origem de cada contato e lembra a equipe de responder.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que é CRM

CRM vem do inglês *Customer Relationship Management*, gestão do relacionamento com o cliente. Na prática, é o lugar onde ficam todos os contatos e negociações da empresa, em vez de espalhados no celular de cada vendedor.

Com um CRM você responde três perguntas que a maioria das empresas não sabe: **quantos contatos chegaram**, **de onde vieram** e **quantos viraram venda**.

## Para que serve

- **Não perder cliente:** todo contato entra no funil e tem um responsável.
- **Saber de onde vem a venda:** anúncio, Instagram, Google ou indicação.
- **Fazer follow-up:** o sistema lembra quem precisa de retorno.
- **Medir a equipe:** quantas conversas cada vendedor atendeu e fechou.
- **Ver o funil:** quantos estão em orçamento, negociação e fechamento.

## CRM com WhatsApp e IA

No Brasil, a venda acontece no WhatsApp. Um CRM que não conecta o WhatsApp vira mais uma planilha para preencher. Os CRMs mais usados por pequenas empresas, como o **Kommo**, juntam as conversas num lugar só.

O passo seguinte é a **IA no atendimento**: ela responde em segundos, a qualquer hora, com as informações da sua empresa, e passa para o vendedor quando a conversa pede. É o que faz o **Lyide**, o CRM com IA da Yide.

## Como escolher um CRM

1. **Conecta o seu WhatsApp?** Sem isso, a equipe não usa.
2. **Mostra a origem de cada contato?** Para saber qual anúncio vende.
3. **É simples no celular?** Vendedor responde do celular.
4. **Tem suporte em português e implantação?** CRM sem implantação vira abandono.
5. **O preço cabe por usuário?** Some todos os vendedores antes de decidir.

## Por onde começar

Comece simples: um funil com poucas etapas, todos os contatos entrando nele e uma reunião semanal olhando os números. Depois automatize respostas, lembretes e relatórios.`,
    faq: [
      { pergunta: "Pequena empresa precisa de CRM?", resposta: "Se vende pelo WhatsApp e tem mais de uma pessoa atendendo, sim. É o que evita perder cliente por falta de retorno." },
      { pergunta: "Qual o melhor CRM para WhatsApp?", resposta: "O que conecta o seu número, mostra a origem dos contatos e a equipe consegue usar no celular. Kommo e Lyide são exemplos usados por pequenas empresas." },
      { pergunta: "CRM com IA substitui o vendedor?", resposta: "Não. A IA faz o primeiro atendimento e qualifica o contato; o vendedor fecha a venda." },
    ],
  },
  {
    slug: "como-vender-no-mercado-livre",
    titulo: "Como vender no Mercado Livre: guia para começar com margem",
    metaTitulo: "Como vender no Mercado Livre: guia para começar com margem",
    metaDescricao: "Passo a passo para vender no Mercado Livre: cadastro, anúncios que aparecem na busca, ficha técnica, frete, reputação, Mercado Ads e cálculo de margem.",
    resumo: "Para vender no Mercado Livre, crie uma conta de vendedor, cadastre produtos com título claro e ficha técnica completa, escolha o tipo de anúncio e o frete, e cuide da reputação respondendo rápido e enviando no prazo. Antes de tudo, calcule a margem com comissão, frete e impostos, porque vender muito sem lucro é o erro mais comum.",
    servico: "marketplaces",
    atualizadoEm: "2026-12-02",
    conteudo: `## Passo a passo para começar

1. **Conta de vendedor:** de preferência no CNPJ da empresa.
2. **Escolha os primeiros produtos:** os que você tem em estoque, com boa margem e entrega fácil.
3. **Cadastre bem:** título com o que o cliente digita na busca, fotos com fundo limpo e **ficha técnica completa**.
4. **Defina o tipo de anúncio:** os anúncios com mais exposição cobram comissão maior.
5. **Configure o frete:** o Mercado Envios e o Full mudam prazo, custo e posição na busca.
6. **Responda rápido:** perguntas sem resposta derrubam a venda.

## Por que a ficha técnica importa

Quando o cliente filtra a busca por marca, tamanho, cor ou voltagem, o Mercado Livre usa a ficha técnica. Anúncio com ficha incompleta some dos filtros, mesmo com bom preço.

## Calcule a margem antes de anunciar

Em cada venda entram: custo do produto, **comissão** do Mercado Livre, **frete**, embalagem, **impostos** e, se usar, **Mercado Ads**. Coloque tudo numa planilha e veja quanto sobra. Vender R$ 100 e ficar com R$ 3 não paga o trabalho.

## Reputação: o termômetro da conta

A reputação depende de reclamações, cancelamentos e atrasos. Conta com reputação verde aparece mais e vende mais. Para manter: estoque atualizado, envio no prazo e resposta rápida a perguntas e reclamações.

## Mercado Ads

Os anúncios patrocinados colocam seus produtos no topo da busca. Funcionam melhor nos produtos que já têm boa conversão e margem. Comece com orçamento pequeno e acompanhe o retorno por produto.

## Site próprio ou Mercado Livre?

Os dois. O Mercado Livre traz volume porque o cliente já procura lá; o site próprio traz margem e o contato do cliente. O segredo é usar um para alimentar o outro.`,
    faq: [
      { pergunta: "Precisa de CNPJ para vender no Mercado Livre?", resposta: "Dá para começar como pessoa física, mas para vender com frequência o CNPJ é o caminho certo, inclusive para emitir nota fiscal." },
      { pergunta: "Quanto o Mercado Livre cobra por venda?", resposta: "Há comissão conforme a categoria e o tipo de anúncio, além de custos de frete em alguns casos. Consulte as tarifas atuais no próprio Mercado Livre antes de precificar." },
      { pergunta: "Como aparecer primeiro na busca?", resposta: "Título com os termos que o cliente digita, ficha técnica completa, boas fotos, reputação alta, frete rápido e, se fizer sentido, Mercado Ads." },
    ],
  },
  {
    slug: "google-ads-ou-meta-ads",
    titulo: "Google Ads ou Meta Ads: onde anunciar a sua empresa",
    metaTitulo: "Google Ads ou Meta Ads: onde anunciar a sua empresa",
    metaDescricao: "Diferença entre Google Ads e Meta Ads (Instagram e Facebook), quando usar cada um, quanto investir e como medir o resultado em vendas.",
    resumo: "O Google Ads aparece para quem já está procurando o que você vende, por isso costuma trazer contatos mais prontos para comprar. O Meta Ads, no Instagram e no Facebook, aparece para quem ainda não estava procurando e serve para despertar interesse e vender por impulso. A maioria das empresas usa os dois, com pesos diferentes.",
    servico: "gestao-de-trafego",
    atualizadoEm: "2026-12-02",
    conteudo: `## Google Ads: quem já está procurando

Quando alguém digita "dentista em Cuiabá" ou "conserto de celular perto de mim", está pronto para contratar. O Google Ads coloca sua empresa no topo dessas buscas e no Maps. Funciona muito bem para:

- Serviços de urgência e prestadores de serviço.
- Clínicas, escritórios e oficinas.
- Empresas que vendem para outras empresas.

## Meta Ads: despertar interesse

No Instagram e no Facebook a pessoa não está procurando nada; ela está rolando o feed. O anúncio precisa chamar atenção em segundos. Funciona muito bem para:

- Restaurantes, delivery e varejo.
- Moda, beleza e estética.
- Lançamentos, eventos e ofertas.
- Remarketing de quem já visitou o site ou interagiu com o perfil.

## Quanto investir em cada um

Para negócios locais, é comum começar com **R$ 20 a R$ 50 por dia** de verba somando os dois. No começo, coloque mais onde o seu cliente já procura: se as pessoas buscam o seu serviço no Google, comece por lá; se o produto vende pela imagem, comece pelo Instagram.

## Como medir

O número que importa é **quanto custa cada conversa e cada venda**, não curtidas. Para isso, os anúncios precisam estar ligados ao WhatsApp e a um CRM que mostre a origem de cada contato. Com essa medição dá para tirar verba do que não vende e colocar no que vende.

## O erro mais comum

Escolher a plataforma pela preferência do dono, e não pelo comportamento do cliente. Teste os dois com verba pequena e deixe os números decidirem.`,
    faq: [
      { pergunta: "O que é melhor: Google Ads ou Meta Ads?", resposta: "Depende de como o seu cliente compra. Se ele procura o serviço, Google. Se ele compra pela imagem ou pela oferta, Instagram e Facebook. Muitas empresas usam os dois." },
      { pergunta: "Impulsionar post é a mesma coisa que Meta Ads?", resposta: "O impulsionamento é uma versão simplificada. Pelo Gerenciador de Anúncios dá para escolher objetivo, público e medir conversas, o que costuma dar resultado melhor." },
      { pergunta: "Quanto investir para começar?", resposta: "Para negócios locais, R$ 20 a R$ 50 por dia de verba já permitem testar e aprender." },
    ],
  },
  {
    slug: "quanto-custa-marketing-digital",
    titulo: "Quanto custa marketing digital: tráfego, social media, videomaker e site",
    metaTitulo: "Quanto custa marketing digital: tráfego, social media e site",
    metaDescricao: "O que define o preço de gestor de tráfego, social media, videomaker, criação de site e agência de marketing, e como comparar propostas.",
    resumo: "O custo do marketing digital tem duas partes: o serviço (gestão, conteúdo, vídeo, site) e a verba de anúncio paga às plataformas. O preço do serviço depende do escopo: quantos posts, quantas gravações, quantas campanhas e quanto acompanhamento. Na Yide, os planos começam em R$ 1.000 por mês, com a verba de anúncio à parte.",
    servico: "assessoria-de-marketing",
    atualizadoEm: "2026-12-02",
    conteudo: `## As duas partes do investimento

1. **Serviço:** quem planeja, cria e acompanha. Pode ser freelancer, equipe interna ou agência.
2. **Verba de anúncio:** paga direto ao Google, à Meta, ao TikTok ou ao Mercado Livre. Não é lucro da agência.

Compare propostas separando sempre as duas partes.

## O que define o preço de cada serviço

**Gestão de tráfego pago:** número de plataformas, de campanhas e o nível de acompanhamento e relatório.

**Social media:** quantidade de posts, reels e stories por mês, se inclui legenda, design e resposta de comentários.

**Videomaker:** número de gravações e de vídeos editados por mês, deslocamento e se inclui roteiro e direção.

**Criação de site:** quantidade de páginas, textos, integrações com WhatsApp, CRM e anúncios, e se é loja virtual.

**Agência completa:** junta tudo isso com um plano e metas de venda. Costuma sair mais barato que contratar cada fornecedor separado e evita o "um culpa o outro".

## Quanto investir por mês

Uma regra simples para pequenas empresas é separar uma parte do faturamento para marketing, somando serviço e verba, e aumentar conforme os números mostram retorno. Mais importante que o valor é medir: quanto custou cada cliente e quanto ele comprou.

## Como comparar propostas

- O que está incluso, em quantidade?
- A conta de anúncio fica no nome da sua empresa?
- Como o resultado vai ser medido: conversas e vendas ou só alcance?
- Quem é a pessoa que vai cuidar da sua conta?
- Qual o prazo para ver os primeiros números?

## Exemplo de retorno

Em novembro de 2026 a própria Yide investiu cerca de R$ 2,2 mil em anúncios e fechou mais de R$ 15 mil por mês em novos contratos. Retorno assim só aparece quando anúncio, atendimento e medição andam juntos.`,
    faq: [
      { pergunta: "Quanto custa uma agência de marketing?", resposta: "Depende do escopo. Na Yide, os planos começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte direto às plataformas." },
      { pergunta: "Quanto cobra um social media?", resposta: "Varia pela quantidade de posts, vídeos e pelo que está incluso, como design e resposta de comentários. Compare sempre o que entra em cada proposta." },
      { pergunta: "A verba de anúncio vai para a agência?", resposta: "Não deveria. Na Yide a verba é paga direto ao Google e à Meta, na conta da sua empresa." },
    ],
  },
  {
    slug: "ecommerce",
    titulo: "E-commerce: guia para criar e fazer vender uma loja virtual",
    metaTitulo: "E-commerce: como criar e fazer vender uma loja virtual",
    metaDescricao: "Guia de e-commerce: escolher a plataforma, montar catálogo, frete, pagamento, tráfego pago, remarketing e os números que mostram se a loja dá lucro.",
    resumo: "E-commerce é a venda pela internet numa loja virtual própria. Para dar certo, precisa de quatro coisas: plataforma confiável, catálogo bem apresentado, frete e pagamento sem atrito, e tráfego constante, pago e orgânico. O número que decide tudo é a margem depois de produto, frete, taxas, impostos e anúncio.",
    servico: "ecommerce",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que é e-commerce

É vender pela internet numa loja virtual com o nome da sua marca, onde o cliente escolhe, paga e recebe sem falar com ninguém. Diferente do marketplace, como Mercado Livre e Shopee, a loja é sua: você define preço, visual e fica com o contato do cliente.

## 1. Escolha a plataforma

Plataformas como Nuvemshop, Tray, Shopify e outras resolvem hospedagem, carrinho, pagamento e frete. Avalie: custo mensal e por venda, integração com meios de pagamento e transportadoras, emissão de nota fiscal e facilidade para a sua equipe cadastrar produtos.

## 2. Monte um catálogo que vende

- **Fotos** com fundo limpo e fotos de uso.
- **Títulos** com o que o cliente procura.
- **Descrição** com medidas, materiais e dúvidas respondidas.
- **Comece pelos campeões** da loja física ou do WhatsApp.

## 3. Frete e pagamento sem atrito

Frete caro e checkout complicado são as maiores causas de carrinho abandonado. Ofereça Pix, cartão parcelado e opções de frete claras. Se tiver loja física, a retirada na loja ajuda muito quem é da cidade.

## 4. Tráfego: sem visita não há venda

- **Google Shopping e Pesquisa** para quem procura o produto.
- **Instagram e Facebook** com catálogo para gerar desejo.
- **Remarketing** para quem visitou e não comprou.
- **E-mail e WhatsApp** para recuperar carrinho e trazer o cliente de volta.

## 5. Os números da loja

Acompanhe toda semana: **visitas**, **taxa de conversão**, **ticket médio**, **custo por venda** e **margem**. Faturamento alto com margem baixa é o erro mais caro do e-commerce.

## Loja virtual e marketplace juntos

O marketplace traz volume porque o cliente já está lá. A loja própria traz margem e relacionamento. A melhor estratégia costuma ser usar os dois, com estoque e preço organizados.`,
    faq: [
      { pergunta: "Quanto custa montar um e-commerce?", resposta: "Há o custo da plataforma, de cadastro e fotos dos produtos e do tráfego para trazer visitas. Na Yide, a gestão de e-commerce começa em R$ 1.000 por mês, com a verba de anúncios à parte." },
      { pergunta: "Qual a melhor plataforma de loja virtual?", resposta: "Depende do volume, do tipo de produto e das integrações que você precisa. No diagnóstico gratuito a Yide indica a plataforma certa para o seu caso." },
      { pergunta: "Vale a pena ter loja virtual se já vendo no Mercado Livre?", resposta: "Sim. A loja própria dá mais margem e o contato do cliente, e o marketplace continua trazendo volume." },
    ],
  },
  {
    slug: "dropshipping",
    titulo: "Dropshipping: o que é, como funciona e quando vale a pena",
    metaTitulo: "Dropshipping: o que é, como funciona e quando vale a pena",
    metaDescricao: "Como funciona o dropshipping, vantagens, riscos, prazos de entrega, impostos e o que é preciso para uma loja de dropshipping dar lucro de verdade.",
    resumo: "Dropshipping é o modelo de loja virtual em que você vende sem ter estoque: o cliente compra na sua loja e o fornecedor envia o produto direto para ele. Exige pouco investimento inicial, mas a margem depende de escolher bem o produto, controlar o custo de anúncio e garantir prazo de entrega e atendimento, que continuam sendo responsabilidade da sua loja.",
    servico: "ecommerce",
    atualizadoEm: "2026-12-02",
    conteudo: `## Como funciona o dropshipping

1. Você monta a loja virtual e anuncia os produtos.
2. O cliente compra e paga na sua loja.
3. Você repassa o pedido ao fornecedor, pagando o preço de custo.
4. O fornecedor envia direto ao cliente.

Seu lucro é a diferença entre o preço de venda e o custo do produto, menos anúncio, taxas e impostos.

## Vantagens

- **Sem estoque:** não precisa comprar mercadoria antes de vender.
- **Investimento inicial menor:** o gasto principal é a loja e o anúncio.
- **Testar produtos rápido:** dá para validar vários produtos antes de apostar em um.

## Riscos e cuidados

- **Prazo de entrega:** com fornecedor no exterior, a entrega pode levar semanas. Seja claro na página do produto.
- **Qualidade:** você não vê o produto antes do cliente. Peça amostra.
- **Atendimento e trocas:** para o cliente, a responsável é a sua loja, não o fornecedor.
- **Impostos e importação:** compras internacionais podem ter tributos. Entenda as regras antes de precificar.
- **Custo de anúncio:** o dropshipping depende de tráfego pago. Se o custo por venda for maior que a margem, a loja dá prejuízo.
- **Marca e direitos:** nada de copiar logo, fotos ou nome de outra marca. Além de arriscado juridicamente, derruba a confiança e pode bloquear suas contas de anúncio.

## Dropshipping nacional ou internacional?

Com fornecedor no Brasil, a entrega é mais rápida e a troca mais simples, mas a margem costuma ser menor. Com fornecedor internacional, a margem pode ser maior, mas prazo, impostos e atendimento pesam mais. Há ainda quem venda para outros países, o que exige loja, anúncio e atendimento no idioma do cliente.

## O que faz uma loja de dropshipping dar lucro

- **Produto com margem** que aguente o custo de anúncio.
- **Página de produto** com fotos, vídeo e respostas às dúvidas.
- **Anúncios testados com verba pequena** antes de escalar.
- **Números na ponta do lápis:** custo por venda, ticket médio e reembolsos.
- **Atendimento rápido** para evitar chargeback e reclamação.

## Quando vale a pena

Vale para testar nichos com pouco capital e aprender e-commerce na prática. Para construir uma marca de longo prazo, o caminho costuma ser começar no dropshipping e, com o produto validado, passar a ter estoque próprio ou fornecedor nacional.`,
    faq: [
      { pergunta: "Dropshipping é legal no Brasil?", resposta: "Sim, é um modelo de venda legal. A loja precisa cumprir o Código de Defesa do Consumidor, informar prazos reais, emitir nota quando aplicável e respeitar marcas e direitos de imagem." },
      { pergunta: "Quanto preciso para começar no dropshipping?", resposta: "O principal custo é a plataforma da loja e a verba de anúncios para testar os produtos. Comece com orçamento pequeno e só aumente quando os números mostrarem lucro." },
      { pergunta: "Dropshipping ainda funciona?", resposta: "Funciona para quem escolhe bem o produto, controla o custo de anúncio e cuida do prazo e do atendimento. Sem isso, o anúncio consome a margem." },
    ],
  },
  {
    slug: "google-ads",
    titulo: "Google Ads para pequenas empresas: guia para anunciar no Google",
    metaTitulo: "Google Ads: guia para pequenas empresas anunciarem no Google",
    metaDescricao: "Como anunciar no Google Ads: tipos de campanha, palavras-chave, quanto investir, como medir conversas e os erros que fazem pequenas empresas perderem dinheiro.",
    resumo: "O Google Ads coloca a sua empresa no topo do Google e do Maps quando alguém pesquisa o que você vende. Para pequenas empresas, o melhor começo é uma campanha de Pesquisa com poucas palavras-chave bem escolhidas, limite por região, verba diária pequena e medição de conversas no WhatsApp.",
    servico: "gestao-de-trafego",
    atualizadoEm: "2026-12-02",
    conteudo: `## Como o Google Ads funciona

Você escolhe as buscas em que quer aparecer, define quanto aceita pagar por clique e o Google mostra o anúncio para quem pesquisa. Você só paga quando a pessoa clica. Quem ganha a posição não é só quem paga mais: anúncio relevante e página boa pagam menos pelo mesmo lugar.

## Tipos de campanha

- **Pesquisa:** anúncio de texto no topo do Google. O melhor começo para serviços e negócios locais.
- **Performance Max:** o Google distribui o anúncio em pesquisa, YouTube, Maps e outros. Funciona melhor quando a conta já tem histórico.
- **Shopping:** produtos com foto e preço, para lojas virtuais.
- **Vídeo (YouTube):** bom para marca e remarketing.

## Palavras-chave: o coração da campanha

Escolha termos que mostram intenção de compra, como "conserto de ar-condicionado em Cuiabá" ou "orçamento de móveis planejados". Evite termos soltos e genéricos no começo. Use **palavras-chave negativas** para cortar buscas que não interessam, como "grátis", "vagas" e "curso".

## Quanto investir

Para negócios locais, é comum começar com **R$ 20 a R$ 50 por dia**. Limite a região ao raio que você atende. Nas primeiras semanas o objetivo é aprender quais buscas trazem conversa.

## Como medir

Configure a conversão de clique no WhatsApp e de formulário, e ligue os contatos a um CRM. O número que manda é **quanto custa cada conversa e cada venda**.

## Erros mais comuns

- Deixar o Google escolher palavras amplas demais.
- Anunciar para o Brasil todo sendo um negócio local.
- Mandar o clique para uma página lenta ou sem WhatsApp.
- Não olhar o relatório de termos de pesquisa toda semana.`,
    faq: [
      { pergunta: "Quanto custa anunciar no Google?", resposta: "Você define a verba. Para negócios locais, é comum começar com R$ 20 a R$ 50 por dia. O custo por clique varia pela concorrência do termo." },
      { pergunta: "Qual campanha do Google Ads usar primeiro?", resposta: "Para serviços e negócios locais, a campanha de Pesquisa. Para loja virtual, Shopping. Performance Max funciona melhor com histórico." },
      { pergunta: "Google Ads funciona para empresa pequena?", resposta: "Sim, desde que a campanha seja limitada à região, com palavras-chave de intenção e medição de conversas." },
    ],
  },
  {
    slug: "meta-ads",
    titulo: "Meta Ads: guia para anunciar no Instagram e no Facebook",
    metaTitulo: "Meta Ads: guia para anunciar no Instagram e no Facebook",
    metaDescricao: "Como anunciar no Instagram e no Facebook pelo Meta Ads: objetivo de campanha, públicos, criativos, anúncio para o WhatsApp, verba e como medir vendas.",
    resumo: "O Meta Ads é a plataforma de anúncios do Instagram, do Facebook e do WhatsApp. Para pequenas empresas, o caminho que mais dá resultado é a campanha com objetivo de mensagens, levando direto para o WhatsApp, com bons vídeos, público por região e acompanhamento do custo por conversa.",
    servico: "gestao-de-trafego",
    atualizadoEm: "2026-12-02",
    conteudo: `## Impulsionar ou Gerenciador de Anúncios?

O botão impulsionar é rápido, mas limitado. Pelo **Gerenciador de Anúncios** você escolhe o objetivo, o público, os posicionamentos e mede o resultado. Para vender, use o Gerenciador.

## Escolha o objetivo certo

- **Mensagens (WhatsApp):** o melhor para a maioria dos negócios locais e de serviço.
- **Vendas:** para loja virtual com pixel instalado.
- **Leads:** formulário dentro do Instagram, bom para orçamentos.
- **Reconhecimento:** para marca, não para venda imediata.

## Público

Hoje a Meta encontra bem o público sozinha quando o criativo é bom. Comece pela **região** que você atende e pela idade, e deixe o público aberto ou com poucos interesses. Use **remarketing** para quem já interagiu com o perfil ou visitou o site.

## O criativo é o que mais pesa

Vídeo curto, nos primeiros segundos mostrando o problema ou a oferta, com gente de verdade e chamada para o WhatsApp. Teste três ou quatro criativos por conjunto e troque os que cansam. Na prática da Yide, um bom depoimento de cliente costuma vender mais que arte bonita.

## Quanto investir

Para negócios locais, comece com **R$ 20 a R$ 50 por dia** e espere de 5 a 7 dias antes de tirar conclusões. Aumente aos poucos o que traz conversa barata.

## Como medir

Acompanhe **custo por conversa iniciada** e quantas conversas viram venda. Anúncio que traz conversa barata e nenhuma venda tem problema no atendimento ou na oferta.`,
    faq: [
      { pergunta: "Quanto custa anunciar no Instagram?", resposta: "Você define a verba diária. Para negócios locais, R$ 20 a R$ 50 por dia já permitem testar e trazer conversas." },
      { pergunta: "Qual o melhor objetivo de campanha no Meta Ads?", resposta: "Para a maioria das empresas que vendem pelo WhatsApp, o objetivo de mensagens." },
      { pergunta: "Por que meus anúncios não vendem?", resposta: "Os motivos mais comuns são criativo fraco, oferta pouco clara, público errado ou demora para responder no WhatsApp." },
    ],
  },
  {
    slug: "funil-de-vendas",
    titulo: "Funil de vendas: o que é e como montar o da sua empresa",
    metaTitulo: "Funil de vendas: o que é e como montar o da sua empresa",
    metaDescricao: "O que é funil de vendas, as etapas, como montar um funil simples no WhatsApp e no CRM e quais números acompanhar para vender mais.",
    resumo: "Funil de vendas é o caminho que o cliente percorre do primeiro contato até a compra, dividido em etapas como contato, orçamento, negociação e fechamento. Montar o funil mostra onde os clientes estão parando e onde agir para vender mais sem precisar de mais anúncio.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que é o funil de vendas

Imagine todas as pessoas que chamaram a sua empresa no mês. Parte pede orçamento, parte negocia e só uma parte compra. Desenhado, isso parece um funil: largo em cima e estreito embaixo.

## Etapas de um funil simples

1. **Novo contato:** chegou pelo anúncio, Instagram, Google ou indicação.
2. **Atendimento:** a empresa respondeu e entendeu o que a pessoa precisa.
3. **Orçamento enviado.**
4. **Negociação:** dúvidas, desconto, condições.
5. **Fechado** ou **perdido**, com o motivo.

Comece com poucas etapas. Funil complicado demais ninguém atualiza.

## Os números que importam

- **Quantos contatos** chegaram por canal.
- **Taxa de passagem** de cada etapa para a próxima.
- **Tempo de resposta** no primeiro contato.
- **Motivos de perda:** preço, prazo, sumiu.

Se muita gente para no orçamento, o problema pode ser preço ou falta de follow-up. Se para no atendimento, a resposta está demorando.

## Funil no WhatsApp e no CRM

No Brasil o funil acontece no WhatsApp. Um CRM conectado ao WhatsApp coloca cada conversa numa etapa e lembra a equipe de dar retorno. Com IA, o primeiro atendimento acontece na hora, a qualquer horário.

## Como melhorar o funil

- Responder em minutos, não em horas.
- Follow-up no dia seguinte para quem pediu orçamento.
- Reunião semanal olhando os números do funil.
- Ajustar oferta e anúncio a partir dos motivos de perda.`,
    faq: [
      { pergunta: "Quais são as etapas do funil de vendas?", resposta: "Um funil simples tem novo contato, atendimento, orçamento, negociação e fechado ou perdido." },
      { pergunta: "Preciso de CRM para ter funil de vendas?", resposta: "Dá para começar numa planilha, mas um CRM ligado ao WhatsApp faz o funil se atualizar e não deixa contato sem resposta." },
      { pergunta: "Como aumentar a conversão do funil?", resposta: "Responder rápido, fazer follow-up de quem pediu orçamento e corrigir o motivo de perda mais comum." },
    ],
  },
  {
    slug: "kommo-crm",
    titulo: "Kommo CRM: o que é, como funciona e como usar no WhatsApp",
    metaTitulo: "Kommo CRM: o que é, como funciona e como usar no WhatsApp",
    metaDescricao: "Guia do Kommo CRM: o que é, como conectar o WhatsApp, montar o funil, automatizar mensagens e o que avaliar antes de escolher um CRM para vendas.",
    resumo: "O Kommo, antigo amoCRM, é um CRM focado em vendas por mensagem, que junta WhatsApp, Instagram e outros canais num funil visual. Funciona bem para equipes que vendem por conversa, desde que o funil seja simples e a equipe seja treinada para atualizar cada contato.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que é o Kommo

O Kommo é um CRM de vendas pensado para conversas. Em vez de só registrar dados, ele traz as mensagens do WhatsApp, do Instagram e de outros canais para dentro do sistema e organiza cada contato numa etapa do funil.

## Como funciona na prática

1. **Conecta os canais:** WhatsApp, Instagram, formulários do site.
2. **Cada conversa vira um card** no funil.
3. **A equipe move os cards** conforme a negociação avança.
4. **Automações** mandam mensagens, criam tarefas e lembram o vendedor.

## Como montar o funil no Kommo

Comece com as etapas: novo contato, em atendimento, orçamento enviado, negociação e fechado ou perdido. Defina quem atende cada canal e crie uma tarefa automática de follow-up para quem recebeu orçamento e não respondeu.

## Cuidados

- **Funil enxuto:** muitas etapas e campos obrigatórios fazem a equipe abandonar.
- **Custo por usuário:** some todos os vendedores antes de decidir.
- **Implantação e treinamento:** sem isso, o CRM vira mais uma tela aberta.
- **Origem dos contatos:** configure para saber qual anúncio trouxe cada cliente.

## Kommo ou outro CRM?

O melhor CRM é o que a equipe usa todo dia. A Yide implanta CRMs como o Kommo e também tem o **Lyide**, CRM com IA que responde no WhatsApp em segundos e mostra a origem de cada venda. No diagnóstico indicamos o que faz mais sentido para o seu volume e a sua equipe.`,
    faq: [
      { pergunta: "O Kommo é o mesmo que amoCRM?", resposta: "Sim. O amoCRM mudou de nome para Kommo." },
      { pergunta: "O Kommo conecta com WhatsApp?", resposta: "Sim. Ele integra o WhatsApp e outros canais de mensagem num funil de vendas." },
      { pergunta: "Vale a pena usar o Kommo em empresa pequena?", resposta: "Vale quando a venda acontece por conversa e há mais de uma pessoa atendendo. O mais importante é implantar com um funil simples." },
    ],
  },
  {
    slug: "nuvemshop",
    titulo: "Nuvemshop: vale a pena e como vender mais na sua loja",
    metaTitulo: "Nuvemshop: vale a pena e como vender mais na sua loja",
    metaDescricao: "Guia da Nuvemshop: para quem vale a pena, como montar a loja, integrar pagamento e frete, e como trazer tráfego para vender mais.",
    resumo: "A Nuvemshop é uma das plataformas de loja virtual mais usadas por pequenas e médias empresas no Brasil. Vale a pena para quem quer uma loja própria fácil de administrar, com pagamento e frete integrados. O que faz vender não é a plataforma, e sim o catálogo bem feito e o tráfego constante.",
    servico: "ecommerce",
    atualizadoEm: "2026-12-02",
    conteudo: `## Para quem a Nuvemshop vale a pena

- Lojas que estão começando no online e querem algo simples.
- Lojas físicas que querem vender para fora da cidade.
- Marcas que precisam de visual próprio e controle do preço.

Compare sempre os planos atuais, as taxas por venda e as integrações que você precisa.

## Como montar a loja

1. **Tema limpo** e rápido no celular.
2. **Produtos campeões primeiro**, com fotos boas e descrição completa.
3. **Pagamento** com Pix e cartão parcelado.
4. **Frete** com opções claras e, se tiver loja física, retirada no local.
5. **Políticas** de troca e prazo bem visíveis.

## Como trazer vendas

A loja sozinha não vende. Ligue:

- **Anúncios de catálogo** no Instagram e no Facebook.
- **Google Shopping** para quem procura o produto.
- **Remarketing** para quem visitou e não comprou.
- **Recuperação de carrinho** por e-mail e WhatsApp.

## Números para acompanhar

Visitas, taxa de conversão, ticket médio, custo por venda e margem depois de frete, taxas e impostos.

## Nuvemshop e marketplaces

Dá para vender na loja própria e também no Mercado Livre e na Shopee, com estoque organizado. A loja dá margem e contato do cliente; o marketplace dá volume.`,
    faq: [
      { pergunta: "A Nuvemshop é boa para começar?", resposta: "É uma das opções mais usadas por quem está começando no Brasil, pela facilidade e pelas integrações de pagamento e frete." },
      { pergunta: "Como vender mais na Nuvemshop?", resposta: "Catálogo bem apresentado, frete claro, anúncios de catálogo, remarketing e recuperação de carrinho." },
      { pergunta: "A Yide trabalha com Nuvemshop?", resposta: "Sim. A Yide monta, ajusta e traz tráfego para lojas na Nuvemshop e em outras plataformas." },
    ],
  },
  {
    slug: "automacao-whatsapp",
    titulo: "Automação de WhatsApp com IA: como atender e vender 24 horas",
    metaTitulo: "Automação de WhatsApp com IA: atender e vender 24 horas",
    metaDescricao: "Como funciona a automação de WhatsApp e o chatbot com IA, o que dá para automatizar, cuidados com o número e como não perder o tom humano no atendimento.",
    resumo: "Automação de WhatsApp é usar ferramentas para responder, qualificar e acompanhar clientes sem depender de alguém online o tempo todo. Com IA, o atendimento entende a pergunta e responde com as informações da empresa, a qualquer hora, passando para um vendedor quando a conversa pede.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que dá para automatizar

- **Primeira resposta** em segundos, inclusive à noite e no fim de semana.
- **Perguntas frequentes:** preço, horário, endereço, formas de pagamento.
- **Qualificação:** entender o que o cliente quer antes de passar ao vendedor.
- **Follow-up:** lembrar quem pediu orçamento e sumiu.
- **Pós-venda:** pedir avaliação e chamar o cliente de volta.

## Chatbot de menu ou IA?

O chatbot de menu ("digite 1 para...") é barato, mas irrita e trava quando a pergunta foge do roteiro. A **IA** entende a mensagem escrita do jeito que o cliente escreve e responde com o conteúdo da sua empresa. O ideal é IA com regras claras de quando passar para uma pessoa.

## Cuidados importantes

- **Use a API oficial ou ferramentas aprovadas** pelo WhatsApp, para não ter o número bloqueado.
- **Não dispare mensagem em massa** para quem não pediu.
- **Treine a IA com informação correta**: preços, prazos e políticas.
- **Revise as conversas** nas primeiras semanas.

## Onde a automação mais traz venda

Em empresas que anunciam e recebem muitas conversas, a demora na resposta é o que mais perde venda. Responder em segundos aumenta a chance de fechar antes do concorrente.

## Automação ligada ao CRM

A automação rende mais quando está dentro de um CRM: cada conversa entra no funil, com a origem do anúncio, e o vendedor recebe o contato já qualificado. É o que faz o Lyide, o CRM com IA da Yide.`,
    faq: [
      { pergunta: "Automação de WhatsApp pode bloquear o número?", resposta: "Pode, se usar ferramentas não oficiais ou disparar mensagens em massa. Com a API oficial e mensagens para quem chamou, o risco é baixo." },
      { pergunta: "Chatbot com IA substitui o atendente?", resposta: "Não. Ele faz o primeiro atendimento e responde o básico; o atendente cuida da negociação e dos casos especiais." },
      { pergunta: "Quanto custa automatizar o WhatsApp?", resposta: "Depende do volume de conversas e das integrações. No diagnóstico gratuito a Yide indica o formato para o seu caso." },
    ],
  },
  {
    slug: "como-aparecer-no-chatgpt",
    titulo: "Como aparecer no ChatGPT e nas respostas de IA (GEO)",
    metaTitulo: "Como aparecer no ChatGPT e nas respostas de IA (GEO)",
    metaDescricao: "O que é GEO, como o ChatGPT, o Gemini e o Perplexity escolhem as empresas que recomendam e o que fazer para a sua empresa ser citada.",
    resumo: "GEO, de Generative Engine Optimization, é preparar a empresa para ser citada pelas IAs como ChatGPT, Gemini e Perplexity. As IAs recomendam empresas que têm informação clara, consistente e confiável em vários lugares: site com respostas diretas, Perfil da Empresa no Google, avaliações, diretórios e menções em sites de terceiros.",
    servico: "seo-google",
    atualizadoEm: "2026-12-02",
    conteudo: `## Como as IAs escolhem quem recomendar

Quando alguém pergunta "qual a melhor agência de marketing em Cuiabá?", a IA pesquisa na web e cruza fontes. Ela tende a citar empresas que:

- Aparecem em **vários lugares** com os mesmos dados.
- Têm **site com respostas claras** às perguntas do cliente.
- Têm **avaliações** e **menções de terceiros**.
- Mostram **provas concretas**: cases, números reais, autores identificados.

## O que fazer no seu site

- Páginas que respondem diretamente o que o cliente pergunta: preço, prazo, como funciona, onde atende.
- **Perguntas frequentes** com respostas curtas.
- **Cases com números reais** e nome do cliente, quando autorizado.
- Dados estruturados (schema) de empresa, serviços e FAQ.
- Um arquivo **llms.txt** resumindo a empresa para as IAs.

## O que fazer fora do site

- **Perfil da Empresa no Google** completo e com avaliações frequentes.
- **Mesmo nome, endereço e telefone** em diretórios, redes sociais e CNPJ.
- **Menções** em notícias, listas, parceiros e associações.
- **LinkedIn e YouTube** com conteúdo da empresa.

## SEO e GEO andam juntos

As IAs usam a busca para encontrar fontes. Quem está bem no Google e no Bing tem mais chance de ser lido e citado. Por isso GEO não substitui o SEO: é o próximo passo dele.

## Erros que afastam as IAs

- Endereço ou telefone diferente em cada lugar.
- Site sem texto, só com imagens.
- Promessas sem prova.
- Nenhuma avaliação ou menção externa.`,
    faq: [
      { pergunta: "O que é GEO?", resposta: "É a otimização para aparecer nas respostas de IA, como ChatGPT, Gemini e Perplexity. Complementa o SEO, que é a otimização para o Google." },
      { pergunta: "Dá para pagar para aparecer no ChatGPT?", resposta: "Não existe anúncio pago nas respostas orgânicas do ChatGPT. O caminho é ter informação clara e consistente em vários lugares confiáveis." },
      { pergunta: "Em quanto tempo a empresa começa a ser citada?", resposta: "Depende de quanto conteúdo e menções a empresa já tem. Em geral, leva alguns meses de consistência." },
    ],
  },
  {
    slug: "marketing-para-restaurantes",
    titulo: "Marketing para restaurantes e delivery: como vender mais",
    metaTitulo: "Marketing para restaurantes e delivery: como vender mais",
    metaDescricao: "Marketing para restaurantes: conteúdo que dá fome, anúncios na hora da fome, iFood bem cuidado e pedidos diretos no WhatsApp, com cases reais de Cuiabá.",
    resumo: "Marketing para restaurante funciona quando junta quatro coisas: conteúdo que dá fome, anúncios no horário em que as pessoas decidem o que comer, iFood bem cuidado e um canal próprio de pedidos no WhatsApp. Foi o que levou o Nazca Sushi de cerca de R$ 20 mil para mais de R$ 400 mil por mês.",
    servico: "delivery-ifood",
    atualizadoEm: "2026-12-02",
    conteudo: `## 1. Conteúdo que dá fome

Prato de perto, saindo da cozinha, com som e movimento. Bastidores, equipe e clientes comendo. Vídeo curto vende mais que arte com preço.

## 2. Anúncio na hora da fome

Anúncio de restaurante rende mais perto do almoço e do jantar, no raio de entrega. Oferta clara e botão para o WhatsApp ou para o cardápio.

## 3. iFood bem cuidado

Fotos boas, cardápio enxuto, tempo de entrega cumprido e nada de cancelamento por falta de item. A nota decide a posição no app.

## 4. Pedido direto no WhatsApp

O iFood traz cliente novo; o WhatsApp traz o cliente de volta sem comissão. Cardápio digital, atendimento rápido e um motivo para pedir direto.

## 5. Datas e cardápio sazonal

Dia dos Namorados, Dia das Mães, fim de ano e datas locais movem pedidos. Planeje o conteúdo e a verba com antecedência.

## Cases da Yide

- **Nazca Sushi (Cuiabá):** de cerca de R$ 20 mil para mais de R$ 400 mil por mês.
- **Kai Poke (Cuiabá):** mais de R$ 50 mil por mês em um ano de delivery, começando do zero.
- **Encantamo (Primavera do Leste):** depoimento sobre o trabalho da Yide no restaurante.

## Por onde começar

Olhe primeiro a nota e o tempo de entrega no iFood, depois as fotos, e só então aumente o anúncio. Anunciar um delivery com nota baixa é pagar para o cliente ter uma experiência ruim.`,
    faq: [
      { pergunta: "Qual o melhor marketing para restaurante?", resposta: "Conteúdo em vídeo que dá fome, anúncio no horário das refeições, iFood bem cuidado e pedidos diretos no WhatsApp." },
      { pergunta: "Quanto investir em anúncio para restaurante?", resposta: "Para delivery local, é comum começar com R$ 20 a R$ 50 por dia, concentrado perto dos horários de pico." },
      { pergunta: "Como tirar o restaurante da dependência do iFood?", resposta: "Usando o iFood como vitrine e trazendo o cliente que já conhece a casa para pedir direto pelo WhatsApp." },
    ],
  },
  {
    slug: "marketing-para-clinicas-de-estetica",
    titulo: "Marketing para clínicas de estética: como atrair pacientes",
    metaTitulo: "Marketing para clínicas de estética: como atrair pacientes",
    metaDescricao: "Marketing para clínicas de estética: conteúdo que gera confiança, anúncios para agendamento no WhatsApp, Google Maps, avaliações e regras de publicidade.",
    resumo: "Marketing para clínica de estética vende confiança: profissional que aparece, ambiente real, explicação clara dos procedimentos e avaliações de pacientes. Com isso, anúncios para o WhatsApp e um Perfil da Empresa no Google bem cuidado trazem agendamentos de forma constante.",
    servico: "redes-sociais",
    atualizadoEm: "2026-12-02",
    conteudo: `## Confiança antes da oferta

O paciente pesquisa muito antes de agendar. Mostre quem faz o procedimento, a estrutura, os cuidados de higiene e explique o que esperar. Conteúdo educativo gera mais agendamento que promoção.

## Anúncios para agendamento

Campanhas de mensagens no Instagram, levando para o WhatsApp, funcionam bem para avaliação inicial e procedimentos de entrada. O atendimento precisa ser rápido e saber explicar valores e formas de pagamento.

## Google Maps e avaliações

Quem procura "clínica de estética perto de mim" decide pelo mapa e pelas avaliações. Perfil completo, fotos reais e pedido de avaliação depois do atendimento fazem diferença.

## Cuidados com a publicidade

Clínicas e profissionais de saúde e estética seguem regras dos conselhos de classe sobre publicidade, como o uso de antes e depois e promessas de resultado. Confira as regras do seu conselho antes de publicar.

## Recorrência

Procedimentos de manutenção são a base da receita. Use o CRM para lembrar o paciente do retorno e para campanhas de reativação.`,
    faq: [
      { pergunta: "Como divulgar uma clínica de estética?", resposta: "Conteúdo que mostra a profissional e explica os procedimentos, anúncios para o WhatsApp, Google Maps bem cuidado e avaliações de pacientes." },
      { pergunta: "Posso postar antes e depois?", resposta: "Depende das regras do conselho da sua profissão. Confira antes de publicar." },
      { pergunta: "Quanto investir em anúncio para clínica?", resposta: "É comum começar com R$ 20 a R$ 50 por dia e ajustar pelo custo de cada agendamento." },
    ],
  },
  {
    slug: "marketing-para-lojas-de-roupa",
    titulo: "Marketing para loja de roupas: como vender mais pelo Instagram",
    metaTitulo: "Marketing para loja de roupas: vender mais pelo Instagram",
    metaDescricao: "Marketing para loja de roupas: vitrine no Instagram, provador em vídeo, anúncios com catálogo, WhatsApp e loja virtual, com o case da Energia Feminina.",
    resumo: "Loja de roupa vende pela imagem e pela confiança. O que funciona é transformar o Instagram em vitrine, com peças no corpo, provador em vídeo e clientes reais, e usar anúncios que levam direto para o WhatsApp, onde a vendedora fecha a venda. Foi assim que a Energia Feminina, em Cuiabá, dobrou o faturamento.",
    servico: "redes-sociais",
    atualizadoEm: "2026-12-02",
    conteudo: `## Instagram como vitrine

- Peças no corpo, de verdade, em vários tamanhos.
- **Provador em vídeo** e combinações de looks.
- Chegada de novidades com data marcada.
- Clientes usando as peças, com autorização.

## Anúncios que vendem moda

Anúncio com a peça certa e chamada para o WhatsApp traz cliente novo todo mês. Anúncios de catálogo mostram as peças que a pessoa viu, para quem visitou a loja virtual.

## WhatsApp como provador

A venda de moda acontece na conversa: tamanho, cor, foto extra, frete. Resposta rápida e vendedora preparada fazem o anúncio virar venda.

## Loja virtual e envio para o Brasil

Com loja virtual e envio, a loja física passa a vender para quem nunca vai passar na porta.

## Case: Energia Feminina Store

Loja de moda feminina de Cuiabá, com looks do 38 ao 46. Com anúncios, atendimento no WhatsApp e acompanhamento da Yide, **dobrou o faturamento** em mais de um ano de parceria, com clientes novos que conheceram a loja pelo anúncio.`,
    faq: [
      { pergunta: "Como divulgar uma loja de roupas no Instagram?", resposta: "Peças no corpo, provador em vídeo, novidades com frequência e anúncios que levam para o WhatsApp." },
      { pergunta: "Vale a pena anunciar loja de roupa?", resposta: "Vale, quando o anúncio mostra a peça e o atendimento no WhatsApp é rápido para fechar a venda." },
      { pergunta: "Loja de roupa precisa de loja virtual?", resposta: "Ajuda a vender para outras cidades e a medir o que vende. Muitas lojas começam pelo WhatsApp e depois abrem a loja virtual." },
    ],
  },
  {
    slug: "marketing-para-lojas-de-moveis",
    titulo: "Marketing para loja de móveis: como atrair clientes e vender mais",
    metaTitulo: "Marketing para loja de móveis: atrair clientes e vender mais",
    metaDescricao: "Marketing para loja de móveis: ambientes em vídeo, anúncios para quem está mobiliando, orçamento no WhatsApp e medição por canal, com o case Centra MT.",
    resumo: "Loja de móveis vende quando o cliente se imagina com o móvel em casa. O marketing que funciona mostra ambientes montados, tira dúvidas de medida, prazo e entrega, e leva para um orçamento rápido no WhatsApp. Medir cada canal mostra onde investir, como fez a Centra MT.",
    servico: "gestao-de-trafego",
    atualizadoEm: "2026-12-02",
    conteudo: `## Mostre ambientes, não só produtos

Sala montada, quarto completo, antes e depois de um cliente. Vídeo percorrendo a loja ajuda quem está longe a decidir visitar.

## Anúncios para quem está mobiliando

Mudança, casamento, apartamento novo: o público está procurando. Anúncios no Instagram e no Facebook com os móveis campeões e chamada para orçamento no WhatsApp trazem contatos qualificados. No Google, campanhas para buscas como "loja de móveis em" sua cidade.

## Orçamento rápido no WhatsApp

Medida, cor, prazo de entrega e montagem são as dúvidas mais comuns. Ter respostas prontas e um vendedor ágil faz diferença em compra de valor alto.

## Medir cada canal

Saber quanto vem do Instagram, do Facebook e de cada link da bio mostra onde colocar dinheiro e tempo.

## Case: Centra MT

Loja de móveis de Mato Grosso. Com a estratégia completa da Yide, entre anúncios, conteúdo, atendimento no WhatsApp e acompanhamento de cada contato, fatura **em média R$ 19 mil a mais por mês**.`,
    faq: [
      { pergunta: "Como divulgar uma loja de móveis?", resposta: "Vídeos de ambientes montados, anúncios para quem está mobiliando e orçamento rápido no WhatsApp." },
      { pergunta: "Anúncio funciona para móveis de alto valor?", resposta: "Funciona, com atendimento consultivo e follow-up, porque a decisão costuma levar alguns dias." },
      { pergunta: "Vale vender móveis online?", resposta: "Vale para peças com entrega simples e como vitrine para levar o cliente até a loja." },
    ],
  },
  {
    slug: "marketing-para-agronegocio",
    titulo: "Marketing para o agronegócio: como vender mais no campo",
    metaTitulo: "Marketing para o agronegócio: como vender mais no campo",
    metaDescricao: "Marketing para revendas agrícolas e empresas do agro: calendário da safra, Google para quem procura fornecedor, WhatsApp e CRM para negociações longas.",
    resumo: "No agronegócio a venda segue a safra e a confiança. O marketing que funciona planeja as campanhas pelo calendário de plantio e colheita, usa o Google para pegar quem procura fornecedor, o Instagram para mostrar autoridade e um CRM no WhatsApp para não perder negociações que levam semanas.",
    servico: "gestao-de-trafego",
    atualizadoEm: "2026-12-02",
    conteudo: `## Calendário da safra

Revendas, concessionárias e prestadores de serviço sentem o ciclo de plantio e colheita de soja, milho e algodão. Planeje verba e mensagem para as janelas de compra, em vez de anunciar igual o ano todo.

## Google para quem procura fornecedor

Produtor e comprador pesquisam peças, máquinas, insumos e serviços. Campanhas de Pesquisa por região pegam essa demanda na hora certa.

## Instagram para autoridade

Mostre entregas, clientes, dias de campo, a equipe técnica e resultados no campo. No interior, a confiança vem de conhecer quem está por trás da empresa.

## WhatsApp e CRM para negociações longas

Venda de máquina ou contrato de safra leva semanas. Um CRM no WhatsApp registra cada conversa, lembra o vendedor do follow-up e mostra o funil da equipe, inclusive para quem atende em campo pelo celular.

## Onde a Yide atua

A Yide é de Cuiabá e atende empresas de todo o Mato Grosso, de Rondonópolis a Sinop, Sorriso e Lucas do Rio Verde, com reuniões online e visitas programadas.`,
    faq: [
      { pergunta: "Marketing digital funciona no agronegócio?", resposta: "Funciona, principalmente com Google para quem procura fornecedor, conteúdo de autoridade e CRM para organizar negociações longas." },
      { pergunta: "Quando anunciar para o agro?", resposta: "Nas janelas de compra de cada cultura e região, acompanhando o calendário de plantio e colheita." },
      { pergunta: "A Yide atende empresas do interior de MT?", resposta: "Sim, com atendimento online e visitas programadas para planejamento e gravação." },
    ],
  },
  {
    slug: "social-media-em-cuiaba",
    titulo: "Social media em Cuiabá: o que faz, quanto custa e como escolher",
    metaTitulo: "Social media em Cuiabá: o que faz, quanto custa e como escolher",
    metaDescricao: "Gestão de redes sociais em Cuiabá: o que um social media entrega, quanto custa, como escolher uma agência e cases reais de empresas de Cuiabá.",
    resumo: "Social media é quem planeja, cria e publica o conteúdo do Instagram, do Facebook e do TikTok da empresa, responde o público e mede o que dá resultado. Na Yide, a gestão de redes sociais começa em R$ 1.000 por mês, e o preço muda com a quantidade de posts, a gravação de vídeos e os anúncios. A Yide faz social media em Cuiabá com gravação presencial e cases como a Energia Feminina, que dobrou o faturamento.",
    servico: "redes-sociais",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que faz um social media

- **Planejamento:** calendário do mês com temas, datas e objetivos de venda.
- **Criação:** posts, carrosséis, stories e reels com a identidade da marca.
- **Gravação:** vídeos na empresa, com a equipe, os produtos e os clientes.
- **Publicação** nos melhores horários, com legendas que explicam e chamam para o WhatsApp.
- **Interação:** responder comentários e direcionar quem pergunta preço.
- **Relatório:** alcance, seguidores, mensagens e o que mais vendeu no mês.

## Quanto custa social media em Cuiabá

O preço da gestão de redes sociais muda principalmente com:

- **Quantidade de publicações** por semana e de redes cuidadas.
- **Gravação de vídeos presencial**, com ida à empresa.
- **Anúncios incluídos** ou não, e o tamanho da verba.
- **Atendimento e relatórios**, como reuniões mensais e medição de vendas.

Freelancer costuma sair mais barato e funciona para quem só precisa de posts. Agência entrega conteúdo, vídeo, estratégia e anúncios no mesmo lugar. Na Yide, os planos começam em **R$ 1.000 por mês**, com a verba de anúncios à parte.

## Como escolher uma agência de redes sociais

1. **Peça cases com número**, de faturamento ou de mensagens, não só curtidas.
2. **Veja perfis que ela cuida hoje** e se o conteúdo parece da marca de cada cliente.
3. **Pergunte quem grava os vídeos.** Reels com pessoas reais da empresa rendem mais que imagem de banco.
4. **Confirme se ela liga as redes às vendas**, com anúncio para o WhatsApp e acompanhamento das conversas.
5. **Leia as avaliações no Google** e converse com um cliente atual.

## Erros comuns

- Postar sem constância e sumir por semanas.
- Só arte de promoção, sem mostrar as pessoas e os bastidores.
- Medir sucesso por seguidores, e não por mensagens e vendas.
- Não responder comentário nem direct.

## Cases da Yide em Cuiabá

- **Energia Feminina Store**, moda feminina: com conteúdo, anúncios e atendimento no WhatsApp, **dobrou o faturamento**.
- **Nazca Sushi**, delivery: saiu de R$ 20 mil para **mais de R$ 400 mil por mês**, com redes sociais, vídeos e iFood trabalhando juntos.

## A Yide em Cuiabá

A Yide é uma agência de marketing digital de Cuiabá. Cuida das redes sociais de empresas da cidade e de Várzea Grande com gravação presencial, e atende o resto do Brasil online.`,
    faq: [
      { pergunta: "Quanto custa um social media em Cuiabá?", resposta: "Depende da quantidade de posts, da gravação de vídeos e dos anúncios. Na Yide, os planos começam em R$ 1.000 por mês, com a verba de anúncios à parte." },
      { pergunta: "O que está incluído na gestão de redes sociais?", resposta: "Planejamento, criação de posts, carrosséis, stories e reels, publicação, resposta aos comentários e relatório mensal. Gravação e anúncios dependem do plano." },
      { pergunta: "Quantos posts por semana são ideais?", resposta: "Constância vale mais que volume. Três a cinco publicações por semana, com reels e stories todos os dias, já funcionam bem para a maioria das empresas." },
      { pergunta: "Quem faz gestão de redes sociais em Cuiabá?", resposta: "A Yide Digital faz social media em Cuiabá e Várzea Grande, com gravação presencial, anúncios e atendimento no WhatsApp ligados às redes." },
    ],
  },
  {
    slug: "quanto-custa-um-site-em-cuiaba",
    titulo: "Quanto custa um site em Cuiabá? Preços e o que muda o valor",
    metaTitulo: "Quanto custa um site em Cuiabá? Preços e o que muda o valor",
    metaDescricao: "Quanto custa criar um site em Cuiabá: o que muda o preço, tipos de site, o que vem incluído e como escolher quem faz. Sites da Yide a partir de R$ 1.500.",
    resumo: "Um site para empresa em Cuiabá pode custar de um plano mensal simples a mais de R$ 10 mil, conforme o número de páginas, os textos, o design e as integrações. Na Yide, os sites começam a partir de R$ 1.500, já rápidos no celular, prontos para o Google e ligados ao WhatsApp.",
    servico: "criacao-de-sites",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que muda o preço de um site

- **Número de páginas:** uma landing page custa menos que um site com várias páginas de serviço.
- **Textos:** se a empresa manda os textos ou se a agência escreve pensando no Google.
- **Design:** modelo pronto adaptado ou layout feito do zero.
- **Integrações:** WhatsApp com rastreamento, formulários, CRM, agenda, catálogo.
- **Medição:** tags do Google Ads, GA4 e Meta instaladas para saber de onde vem cada cliente.

## Tipos de site

| Tipo | Para quê | Prazo comum |
|---|---|---|
| Landing page | Uma oferta ou campanha de anúncio | Poucos dias |
| Site institucional | Apresentar a empresa e cada serviço | Duas a quatro semanas |
| Loja virtual | Vender online com carrinho e pagamento | Depende do catálogo |

Para loja virtual, veja o guia de [e-commerce](/guias/ecommerce).

## O que precisa vir incluído

1. **Abrir rápido no celular**, onde acontece a maior parte das buscas em Cuiabá.
2. **Botão do WhatsApp sempre à vista**, com rastreamento de origem.
3. **SEO técnico:** títulos, sitemap, Search Console e dados estruturados.
4. **Dados iguais aos do Google Maps:** nome, endereço e telefone.
5. **Uma página para cada serviço**, para aparecer em cada busca.
6. **Domínio e acesso no nome da empresa.**

## Mensalidade ou projeto fechado?

Planos mensais baratos costumam usar modelo pronto e o site fica preso à plataforma. Projeto fechado custa mais no início, mas o site é da empresa. Pergunte sempre quem fica com o domínio e o que acontece se você cancelar.

## Como escolher quem faz

- Peça **sites que a empresa já fez** e abra no celular.
- Pergunte se o site **sai pronto para o Google** e para medir anúncios.
- Confira **prazo, quem escreve os textos** e quantas rodadas de ajuste estão incluídas.
- Leia as **avaliações no Google**.

## Quanto custa na Yide

Os sites da Yide começam a partir de **R$ 1.500**. O valor final depende do número de páginas e das integrações e sai no orçamento pelo WhatsApp. Cada site nasce ligado ao WhatsApp, às tags de anúncio e ao CRM. A Yide é de Cuiabá, com reuniões presenciais na capital e em Várzea Grande, e faz sites para empresas de todo o Brasil online.`,
    faq: [
      { pergunta: "Quanto custa um site em Cuiabá?", resposta: "Varia de planos mensais simples a mais de R$ 10 mil, conforme páginas, textos e integrações. Na Yide, os sites começam a partir de R$ 1.500." },
      { pergunta: "Quanto custa uma landing page?", resposta: "Costuma ser a opção mais barata, por ter uma página só. Na Yide entra na faixa a partir de R$ 1.500, com WhatsApp e tags de anúncio instalados." },
      { pergunta: "Em quanto tempo um site fica pronto?", resposta: "Uma landing page fica pronta em poucos dias. Um site institucional leva de duas a quatro semanas, conforme o conteúdo." },
      { pergunta: "Quem faz criação de sites em Cuiabá?", resposta: "A Yide Digital cria sites e landing pages em Cuiabá a partir de R$ 1.500, rápidos no celular, prontos para o Google e ligados ao WhatsApp." },
    ],
  },
  {
    slug: "reels-para-empresas",
    titulo: "Reels para empresas: como gravar e como contratar um videomaker",
    metaTitulo: "Reels para empresas: como gravar e contratar um videomaker",
    metaDescricao: "Reels para empresas: o que gravar, como planejar uma diária, quanto custa contratar um videomaker e como escolher, com dicas da Yide de Cuiabá.",
    resumo: "Reels são vídeos curtos do Instagram que mostram a empresa para quem ainda não a segue. O que funciona é gravar pessoas reais, com gancho nos primeiros segundos e uma chamada para o WhatsApp. Uma diária bem planejada com um videomaker rende vídeos para semanas. Na Yide, em Cuiabá, os planos com gravação começam em R$ 1.000 por mês.",
    servico: "audiovisual",
    atualizadoEm: "2026-12-02",
    conteudo: `## Por que reels funcionam para empresas

O Instagram mostra reels para quem ainda não segue o perfil. É a forma mais barata de ser descoberto, e os melhores vídeos ainda viram anúncios.

## O que gravar

- **Bastidores:** a cozinha, o estoque, a equipe trabalhando.
- **Pessoas reais:** o dono, os funcionários, clientes satisfeitos com autorização.
- **Produto em uso:** a roupa no corpo, o prato saindo, o antes e depois do serviço.
- **Dúvidas frequentes:** cada pergunta do WhatsApp vira um vídeo curto.
- **Depoimentos:** um cliente contando o resultado convence mais que qualquer arte.

## A estrutura de um reel que vende

1. **Gancho nos primeiros 3 segundos:** uma frase ou imagem que faça parar de rolar.
2. **Conteúdo rápido**, com cortes e legenda na tela, porque muita gente assiste sem som.
3. **Chamada clara** no final: "chama no WhatsApp", "peça pelo link".

## Como planejar uma diária de gravação

- Liste os temas do mês antes de gravar.
- Escreva roteiros curtos para cada vídeo.
- Separe roupas, produtos e cenários.
- Grave vários vídeos no mesmo dia, em blocos por cenário.
- Peça ao videomaker cortes para stories e versões para anúncio.

## Quanto custa contratar um videomaker

O valor depende de quantas diárias e vídeos por mês, se o roteiro está incluído, da edição e de quantos formatos saem de cada vídeo. Contratar por pacote mensal costuma sair mais em conta que gravações avulsas, porque a diária rende conteúdo para semanas. Na Yide, os planos com gravação começam em **R$ 1.000 por mês**.

## Como escolher um videomaker

- Veja **reels que ele já fez para empresas**, não só eventos e casamentos.
- Pergunte se ele **escreve roteiro e dirige** quem aparece.
- Confirme **prazo de entrega** e quantas versões saem de cada vídeo.
- Prefira quem **mede o resultado** em mensagens e vendas, não só em visualizações.

## Videomaker em Cuiabá

A Yide tem equipe de gravação em Cuiabá e grava na sua empresa em Cuiabá e Várzea Grande, com roteiro, edição e anúncios no mesmo lugar. Também tem videomaker presencial em Vitória, Vila Velha e Salvador.`,
    faq: [
      { pergunta: "Quanto custa um videomaker para reels?", resposta: "Depende de quantas diárias e vídeos por mês. Pacotes mensais costumam sair mais em conta. Na Yide, os planos com gravação começam em R$ 1.000 por mês." },
      { pergunta: "Quantos reels uma empresa deve postar?", resposta: "Constância vale mais que volume. Dois a quatro reels por semana já fazem diferença para a maioria das empresas." },
      { pergunta: "Posso gravar reels só com o celular?", resposta: "Pode, e para o dia a dia funciona. Para anúncios e vídeos de apresentação, a gravação profissional com roteiro e edição costuma converter melhor." },
      { pergunta: "Quem grava reels para empresas em Cuiabá?", resposta: "A Yide Digital grava reels e vídeos para empresas em Cuiabá e Várzea Grande, com roteiro, gravação no local e edição para redes e anúncios." },
    ],
  },
  {
    slug: "cobertura-de-evento-corporativo",
    titulo: "Cobertura de evento corporativo: o que registrar e como contratar",
    metaTitulo: "Cobertura de evento corporativo: o que registrar e como contratar",
    metaDescricao: "Cobertura de fotos e vídeo para evento corporativo: o que registrar, o que pedir na entrega, prazos, preço e como escolher fotógrafo e videomaker.",
    resumo: "Uma boa cobertura de evento corporativo registra as falas, as pessoas e a marca, e entrega material para usar depois: fotos tratadas, vídeo resumo, reels e depoimentos. O preço depende da duração, de quantos profissionais e do que você quer receber. Em Cuiabá, a Yide faz a cobertura com stories e reels prontos no mesmo dia.",
    servico: "fotos-e-video-para-eventos",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que registrar num evento de empresa

- **Abertura e falas** da diretoria e dos palestrantes.
- **Pessoas:** convidados, clientes, parceiros e a equipe interagindo.
- **Marca:** logo, estande, banners, produtos e brindes.
- **Momentos-chave:** premiações, lançamento do produto, corte de fita, foto oficial.
- **Depoimentos curtos** de convidados e clientes, que viram conteúdo de venda.

## O que pedir na entrega

| Material | Para quê |
|---|---|
| Fotos tratadas em galeria online | Imprensa, site, LinkedIn e relatório interno |
| Vídeo resumo (aftermovie) | Mostrar o evento e vender a próxima edição |
| Stories e reels no mesmo dia | Aproveitar o engajamento enquanto o evento acontece |
| Cortes para anúncio | Divulgar a marca nas semanas seguintes |

## Prazos comuns

Stories e uma prévia das fotos podem sair no mesmo dia. A galeria completa e o vídeo resumo costumam levar alguns dias, conforme o tamanho do evento. Combine o prazo por escrito no orçamento.

## Quanto custa

O valor muda com a **duração do evento**, o **número de profissionais** (só fotógrafo, fotógrafo e videomaker, equipe com drone), o **que vai ser entregue** e o **deslocamento**. Envie o roteiro do evento ao pedir orçamento, porque é ele que define o tamanho da equipe.

## Como escolher fotógrafo e videomaker para eventos

1. Peça **eventos corporativos que ele já cobriu**, não só casamentos.
2. Pergunte se ele **entrega stories e reels no mesmo dia**.
3. Confira **quantas pessoas vão** e quem cuida de foto e de vídeo.
4. Combine **direito de uso** das imagens para anúncios e site.
5. Faça uma **reunião de briefing** com o roteiro e a lista de pessoas importantes.

## Checklist para o dia

- Roteiro com horários enviado ao fotógrafo.
- Lista de pessoas que não podem faltar nas fotos.
- Um contato da organização para acompanhar a equipe.
- Autorização de uso de imagem dos convidados, quando necessário.

## Cobertura de eventos em Cuiabá

A Yide faz fotos e vídeo de eventos corporativos em Cuiabá e Várzea Grande, com fotógrafo e videomaker no local, stories e reels no mesmo dia, vídeo resumo e cortes para anúncios. Para outras cidades de Mato Grosso, o deslocamento é combinado no orçamento.`,
    faq: [
      { pergunta: "Quanto custa a cobertura de um evento corporativo?", resposta: "Depende da duração, do número de profissionais e do que vai ser entregue. Na Yide, o orçamento sai pelo WhatsApp a partir do roteiro do evento." },
      { pergunta: "Preciso de fotógrafo e videomaker ou só um?", resposta: "Para eventos curtos, um profissional pode resolver. Para palestras, convenções e lançamentos, ter fotógrafo e videomaker separados garante foto e vídeo dos mesmos momentos." },
      { pergunta: "Em quanto tempo recebo as fotos do evento?", resposta: "Stories e uma prévia podem sair no mesmo dia. A galeria completa e o vídeo resumo chegam em poucos dias." },
      { pergunta: "Quem faz fotos e vídeos de eventos corporativos em Cuiabá?", resposta: "A Yide Digital faz a cobertura de eventos corporativos em Cuiabá e Várzea Grande, com fotógrafo e videomaker, stories no mesmo dia e vídeo resumo." },
    ],
  },
  {
    slug: "quanto-custa-gestao-de-ifood",
    titulo: "Quanto custa uma gestão de iFood? O que inclui e quando vale a pena",
    metaTitulo: "Quanto custa uma gestão de iFood? O que inclui e quando vale",
    metaDescricao: "Quanto custa contratar gestão de iFood: o que está incluído, do que depende o preço, quando vale a pena e cases reais de delivery em Cuiabá.",
    resumo: "Uma gestão de iFood cuida do cardápio, das fotos, das promoções, das avaliações e do ranking da loja no aplicativo. O preço depende de quantas lojas, se inclui fotos e vídeos e se cuida também do delivery próprio e dos anúncios. Na Yide, os planos começam em R$ 1.000 por mês. Com iFood, delivery próprio, redes e vídeos trabalhando juntos, o Nazca Sushi, em Cuiabá, saiu de R$ 20 mil para mais de R$ 400 mil por mês com a Yide.",
    servico: "delivery-ifood",
    atualizadoEm: "2026-12-02",
    conteudo: `## O que faz uma gestão de iFood

- **Cardápio:** organização das categorias, combos, descrições e preços que aumentam o ticket.
- **Fotos e vídeos** dos pratos pensados para a tela do celular.
- **Promoções e campanhas** do próprio iFood, escolhidas pela margem e não só pelo desconto.
- **Avaliações:** resposta aos clientes e correção do que gera nota baixa.
- **Ranking:** acompanhamento de tempo de entrega, cancelamentos e conversão da loja.
- **Relatório** de vendas, ticket médio e recompra.

## Do que depende o preço

- **Número de lojas e marcas** no aplicativo.
- **Fotos e vídeos** incluídos ou não.
- **Delivery próprio:** cardápio digital e pedidos pelo WhatsApp para pagar menos taxa.
- **Anúncios** no Instagram e no Google na hora da fome, com verba à parte.
- **Frequência** de reuniões e relatórios.

Na Yide, os planos começam em **R$ 1.000 por mês**, com a verba de anúncios paga à parte.

## Gestão ou fazer sozinho?

Fazer sozinho funciona no começo, com cardápio simples e pouca concorrência. A gestão passa a valer a pena quando o restaurante já vende, mas o faturamento parou de crescer, as promoções estão comendo a margem ou o dono não tem tempo de acompanhar ranking, avaliações e campanhas toda semana.

## Como medir se a gestão está funcionando

1. **Faturamento** no iFood e no delivery próprio.
2. **Ticket médio** por pedido.
3. **Nota e avaliações** da loja.
4. **Recompra:** quantos clientes pedem de novo.
5. **Quanto vem do canal próprio**, sem taxa do aplicativo.

## Cases de delivery em Cuiabá

- **Nazca Sushi:** começou com a Yide faturando R$ 20 mil por mês e hoje fatura **mais de R$ 400 mil por mês**, 20 vezes mais.
- **Kai Poke:** a Yide acompanhou desde a abertura, e em um ano de delivery passou de **R$ 50 mil por mês**.

## Gestão de iFood em Cuiabá

A Yide é de Cuiabá e faz a gestão de iFood e delivery próprio de restaurantes da cidade e de Várzea Grande, com gravação de fotos e vídeos no local. Restaurantes de outros estados são atendidos online.`,
    faq: [
      { pergunta: "Quanto custa uma gestão no iFood?", resposta: "Depende do número de lojas, das fotos e vídeos e se inclui delivery próprio e anúncios. Na Yide, os planos começam em R$ 1.000 por mês, com a verba de anúncios à parte." },
      { pergunta: "O que faz um gestor de iFood?", resposta: "Cuida do cardápio, das fotos, das promoções, das avaliações e do ranking da loja, e acompanha faturamento, ticket médio e recompra." },
      { pergunta: "Vale a pena contratar gestão de iFood?", resposta: "Vale quando o restaurante já vende, mas parou de crescer, as promoções estão comendo a margem ou falta tempo para acompanhar a loja toda semana." },
      { pergunta: "Quem faz gestão de iFood em Cuiabá?", resposta: "A Yide Digital faz gestão de iFood e delivery próprio em Cuiabá. O Nazca Sushi saiu de R$ 20 mil para mais de R$ 400 mil por mês com a Yide." },
    ],
  },
  {
    slug: "quanto-custa-uma-loja-virtual",
    titulo: "Quanto custa uma loja virtual? Preço de criação e custos por mês",
    metaTitulo: "Quanto custa uma loja virtual? Criação e custos por mês",
    metaDescricao: "Quanto custa criar uma loja virtual: preço de criação, custos mensais de plataforma, taxas e anúncios, e o que muda o valor. Na Yide, a partir de R$ 1.500.",
    resumo: "O custo de uma loja virtual tem duas partes: a criação, paga uma vez, e os custos do mês, como plataforma, taxas de pagamento, frete e anúncios. O que mais muda o preço da criação é o tamanho do catálogo, a plataforma e as integrações. Na Yide, a criação de loja virtual começa a partir de R$ 1.500.",
    servico: "ecommerce",
    atualizadoEm: "2026-12-02",
    conteudo: `## Os dois custos de uma loja virtual

| Custo | Quando se paga | O que inclui |
|---|---|---|
| Criação | Uma vez | Layout, cadastro dos produtos, pagamento, frete, domínio e configuração |
| Plataforma | Todo mês | Mensalidade da plataforma da loja, conforme o plano |
| Taxas | Por venda | Meio de pagamento e, em algumas plataformas, comissão por pedido |
| Anúncios | Todo mês | Verba no Google e na Meta para levar visitas à loja |
| Gestão | Todo mês, se contratar | Catálogo, campanhas, recuperação de carrinho e relatórios |

## O que muda o preço da criação

- **Tamanho do catálogo:** 30 produtos dão menos trabalho que 3.000 com variações de cor e tamanho.
- **Plataforma:** Nuvemshop, Shopify, WooCommerce e outras têm custos e limites diferentes.
- **Fotos:** usar as fotos que você já tem ou produzir fotos novas.
- **Integrações:** frete, ERP, estoque, marketplaces e WhatsApp.
- **Design:** tema pronto adaptado ou layout feito do zero.

## Quanto custa por mês

Além da plataforma e das taxas, a loja só vende se receber visitas. Reserve verba para anúncios de catálogo e remarketing desde o começo. Lojas que dependem só de seguidores costumam vender pouco nos primeiros meses.

## Loja própria ou só marketplace?

Marketplace traz movimento rápido, mas cobra comissão e o cliente é do Mercado Livre ou da Shopee. Loja própria tem margem maior e o cliente é seu. O caminho mais comum é ter os dois, com estoque organizado. Veja também o guia de [e-commerce](/guias/ecommerce).

## Cases da Yide

- **Energia Feminina Store**, moda feminina de Cuiabá: com anúncios, conteúdo e atendimento no WhatsApp, **dobrou o faturamento**.
- **Casa 925 Joalheria:** começou com a Yide faturando R$ 25 mil por mês e hoje fatura **7 dígitos por ano**, com uma loja nova no shopping.

## Quanto custa na Yide

A criação de loja virtual na Yide começa a partir de **R$ 1.500**. A gestão da loja e dos anúncios é feita em planos mensais, com a verba de anúncios à parte. A Yide é de Cuiabá e cria lojas virtuais para empresas de todo o Brasil, com reuniões por vídeo.`,
    faq: [
      { pergunta: "Quanto custa criar uma loja virtual?", resposta: "Depende do catálogo, da plataforma e das integrações. Na Yide, a criação começa a partir de R$ 1.500, e os custos do mês com plataforma, taxas e anúncios são à parte." },
      { pergunta: "Quanto custa manter uma loja virtual por mês?", resposta: "Mensalidade da plataforma, taxas por venda e verba de anúncios. Se contratar gestão, entra também o plano mensal da agência." },
      { pergunta: "Qual a melhor plataforma de loja virtual?", resposta: "Depende do tamanho do catálogo e das integrações. Para começar, plataformas como a Nuvemshop resolvem bem; lojas maiores podem precisar de mais recursos." },
      { pergunta: "Quem cria loja virtual em Cuiabá?", resposta: "A Yide Digital cria e cuida de lojas virtuais em Cuiabá a partir de R$ 1.500, com catálogo, frete, pagamento e anúncios." },
    ],
  },
  {
    slug: "quanto-custa-gestao-de-mercado-livre",
    titulo: "Quanto custa uma gestão de Mercado Livre? O que inclui e quando vale",
    metaTitulo: "Quanto custa uma gestão de Mercado Livre? O que inclui",
    metaDescricao: "Quanto custa gestão de Mercado Livre: o que inclui, do que depende o preço, Mercado Ads e quando vale a pena. Na Yide, a partir de R$ 2.000 por mês.",
    resumo: "Uma gestão de Mercado Livre cuida do cadastro e dos títulos dos anúncios, do preço com as tarifas do canal, da reputação, das perguntas e do Mercado Ads. O preço depende do número de produtos e de canais (Mercado Livre, Shopee, Amazon). Na Yide, a gestão de marketplaces começa a partir de R$ 2.000 por mês, com a verba de Mercado Ads à parte.",
    servico: "marketplaces",
    atualizadoEm: "2026-12-04",
    conteudo: `## O que faz uma gestão de Mercado Livre

- **Anúncios:** título com as palavras que o comprador busca, fotos, ficha técnica completa e variações.
- **Preço com margem:** cálculo com tarifa de venda, frete, imposto e custo do produto, para não vender no prejuízo.
- **Reputação:** prazo de envio, cancelamentos, reclamações e respostas rápidas às perguntas.
- **Mercado Ads:** campanhas patrocinadas nos produtos com margem para crescer.
- **Logística:** organização de estoque e avaliação do Full quando faz sentido.
- **Relatório:** vendas, margem por produto, reputação e retorno do Mercado Ads.

## Do que depende o preço

- **Número de produtos** e de variações (cor, tamanho).
- **Número de canais:** só Mercado Livre ou também Shopee e Amazon.
- **Cadastro inicial:** subir um catálogo novo dá mais trabalho que ajustar o que já existe.
- **Mercado Ads:** a verba é paga direto ao Mercado Livre, à parte da gestão.
- **Integrações** com ERP e controle de estoque.

Na Yide, a gestão de marketplaces começa a partir de **R$ 2.000 por mês**.

## Gestão ou fazer sozinho?

Fazer sozinho funciona com poucos produtos e pouca concorrência. A gestão passa a valer a pena quando o catálogo cresce, a reputação começa a cair, o Mercado Ads gasta sem retorno claro ou a margem some no meio das tarifas.

## Como saber se a gestão está funcionando

1. **Vendas e faturamento** por canal.
2. **Margem por produto**, depois de tarifa, frete, imposto e anúncio.
3. **Reputação** (cor da medalha e indicadores).
4. **Retorno do Mercado Ads:** quanto vendeu para cada real investido.
5. **Taxa de conversão** dos anúncios principais.

## Erros comuns

- Copiar o preço da loja física sem colocar as tarifas na conta.
- Título sem as palavras que o comprador digita.
- Ficha técnica incompleta, que tira o anúncio dos filtros.
- Mercado Ads ligado em todos os produtos, inclusive os sem margem.

## Gestão de Mercado Livre em Cuiabá

A Yide é de Cuiabá e cuida de contas no Mercado Livre, na Shopee e na Amazon para empresas de Mato Grosso e de todo o Brasil, com reuniões presenciais na capital e online para as outras cidades. Veja também o guia [como vender no Mercado Livre](/guias/como-vender-no-mercado-livre).`,
    faq: [
      { pergunta: "Quanto custa uma gestão de Mercado Livre?", resposta: "Depende do número de produtos e de canais. Na Yide, a gestão de marketplaces começa a partir de R$ 2.000 por mês, com a verba de Mercado Ads à parte." },
      { pergunta: "O que está incluído na gestão de Mercado Livre?", resposta: "Anúncios, preço com margem, reputação, perguntas, Mercado Ads, logística e relatório mensal de vendas e margem." },
      { pergunta: "Vale a pena contratar gestão de Mercado Livre?", resposta: "Vale quando o catálogo cresce, a reputação cai ou a margem some nas tarifas. Com poucos produtos dá para começar sozinho." },
      { pergunta: "Quem faz gestão de Mercado Livre em Cuiabá?", resposta: "A Yide Digital faz gestão de Mercado Livre, Shopee e Amazon em Cuiabá, a partir de R$ 2.000 por mês, com atendimento presencial na capital." },
    ],
  },
  {
    slug: "agente-de-ia-no-whatsapp",
    titulo: "Agente de IA no WhatsApp: o que é, como funciona e quanto custa",
    metaTitulo: "Agente de IA no WhatsApp: o que é, como funciona e quanto custa",
    metaDescricao: "Agente de IA, chatbot ou CRM: a diferença, o que a IA faz no atendimento do WhatsApp, quanto custa e como implantar. Lyide da Yide a partir de R$ 350 por mês.",
    resumo: "Um agente de IA no WhatsApp responde o cliente em segundos, entende a mensagem do jeito que ela foi escrita, tira dúvidas com as informações da empresa e passa a conversa para um vendedor na hora certa. Diferente do chatbot de menu, ele conversa. Com um CRM junto, cada conversa vira um card no funil. O Lyide, da Yide, faz isso a partir de R$ 350 por mês, mais a implantação.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-04",
    conteudo: `## Chatbot, agente de IA e CRM: qual a diferença

| | O que faz | Limite |
|---|---|---|
| Chatbot de menu | Responde com opções numeradas ("digite 1 para...") | Trava quando o cliente escreve do jeito dele |
| Agente de IA | Entende texto livre e responde com as informações da empresa | Precisa ser treinado e revisado no começo |
| CRM com IA | Agente de IA + funil de vendas + histórico de cada cliente | Exige que a equipe use o sistema no dia a dia |

## O que um agente de IA faz no atendimento

- **Responde em segundos**, inclusive à noite e no fim de semana.
- **Tira dúvidas comuns:** preço, horário, endereço, prazo, formas de pagamento.
- **Qualifica o contato:** pergunta o que a pessoa precisa e de onde ela é.
- **Passa para o vendedor** quando a conversa pede, com o histórico completo.
- **Faz follow-up** com quem parou de responder.

## Automação de atendimento sem perder o lado humano

A IA cuida do primeiro contato e das perguntas repetidas. O vendedor entra para negociar e fechar. Assim nenhum cliente fica esperando, e a equipe gasta tempo com quem está pronto para comprar.

## Quanto custa

O custo tem duas partes: a **mensalidade** do sistema, que muda com o número de usuários e o volume de conversas, e a **implantação**, que inclui a conexão do WhatsApp, o funil e o treino da IA. Na Yide, o Lyide começa a partir de **R$ 350 por mês**, mais a implantação.

## Como implantar sem dor de cabeça

1. **Liste as perguntas mais comuns** dos clientes e as respostas certas.
2. **Defina quando a IA passa para uma pessoa:** negociação, reclamação, pedido grande.
3. **Conecte o número que a empresa já usa.**
4. **Revise as conversas nas primeiras semanas** e ajuste o que a IA respondeu.
5. **Ligue os anúncios ao CRM** para saber de qual campanha veio cada venda.

## Agente de IA no WhatsApp em Cuiabá

A Yide é de Cuiabá e criou o Lyide, um CRM com agente de IA para empresas que vendem pelo WhatsApp. A implantação é presencial em Cuiabá e Várzea Grande e por vídeo para o resto do Brasil. Veja a [página do Lyide](/lyide).`,
    faq: [
      { pergunta: "Qual a diferença entre chatbot e agente de IA?", resposta: "O chatbot responde com menus de opções. O agente de IA entende a mensagem escrita do jeito do cliente e responde com as informações da empresa." },
      { pergunta: "Quanto custa um agente de IA no WhatsApp?", resposta: "Depende de usuários e volume de conversas. Na Yide, o Lyide começa a partir de R$ 350 por mês, mais a implantação." },
      { pergunta: "A IA substitui o vendedor?", resposta: "Não. Ela faz o primeiro atendimento e tira dúvidas. O vendedor entra para negociar e fechar, com o histórico da conversa." },
      { pergunta: "Quem implanta agente de IA no WhatsApp em Cuiabá?", resposta: "A Yide Digital implanta o Lyide, CRM com agente de IA para WhatsApp, em Cuiabá e Várzea Grande, a partir de R$ 350 por mês mais a implantação." },
    ],
  },
  {
    slug: "quanto-custa-crm-com-ia",
    titulo: "Quanto custa um CRM com IA para WhatsApp? Preço e como escolher",
    metaTitulo: "Quanto custa um CRM com IA para WhatsApp? Preço e como escolher",
    metaDescricao: "Quanto custa um CRM com IA para WhatsApp: mensalidade, implantação, o que precisa ter e cases reais de empresas que organizaram o atendimento com o Lyide.",
    resumo: "Um CRM com IA para WhatsApp custa uma mensalidade, que muda com o número de usuários e de conversas, mais a implantação. O que mais importa na escolha é a IA responder bem, o funil ser simples para a equipe usar e o sistema mostrar de qual anúncio veio cada venda. Na Yide, o Lyide começa a partir de R$ 350 por mês, mais a implantação.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-04",
    conteudo: `## O que entra no preço

| Parte | O que inclui |
|---|---|
| Mensalidade | Usuários, conversas, IA e relatórios |
| Implantação | Conexão do WhatsApp, funil de vendas, treino da IA e treinamento da equipe |
| Opcional | Integração com anúncios, loja virtual ou sistema de gestão |

Na Yide, o Lyide começa a partir de **R$ 350 por mês**, mais a implantação.

## O que um bom CRM com IA precisa ter

1. **IA que entende texto livre**, não só menu de opções.
2. **Funil simples**, que a equipe usa sem treinamento longo.
3. **Vários vendedores no mesmo número**, com histórico de cada cliente.
4. **Origem de cada contato:** de qual anúncio, post ou link ele veio.
5. **Relatórios** de tempo de resposta, conversas e vendas por vendedor.

## Cases de quem usa o Lyide

- **Pantanal Autopeças:** o tempo de resposta de cada vendedor ficou visível. O mais rápido responde em **menos de 1 minuto**, e a média do outro, **44 minutos**, apareceu para ser corrigida.
- **Porto Motos:** **todas as lojas** atendem no Lyide, com **1 card por cliente**, e nada se perde.
- **Recanto Country:** **2 lojas** atendendo no mesmo lugar e **0 clientes perdidos** quando um vendedor sai.

## Quando vale a pena

Vale quando a empresa vende pelo WhatsApp e já perde cliente por demora, por conversa esquecida ou por não saber qual anúncio funciona. Com um vendedor só e pouco volume, o WhatsApp Business ainda resolve.

## CRM com IA em Cuiabá

A Yide criou o Lyide em Cuiabá e faz a implantação presencial na capital e em Várzea Grande, e por vídeo para todo o Brasil. Veja também o guia [agente de IA no WhatsApp](/guias/agente-de-ia-no-whatsapp) e a [página do Lyide](/lyide).`,
    faq: [
      { pergunta: "Quanto custa um CRM com IA para WhatsApp?", resposta: "Uma mensalidade, que depende de usuários e conversas, mais a implantação. Na Yide, o Lyide começa a partir de R$ 350 por mês, mais a implantação." },
      { pergunta: "O que está incluído na implantação?", resposta: "Conexão do WhatsApp, montagem do funil, treino da IA com as informações da empresa e treinamento da equipe." },
      { pergunta: "Preciso trocar meu número de WhatsApp?", resposta: "Não. O Lyide funciona com o número que a empresa já usa." },
      { pergunta: "Quem implanta CRM com IA no WhatsApp em Cuiabá?", resposta: "A Yide Digital, com o Lyide, CRM com IA criado em Cuiabá. A partir de R$ 350 por mês mais a implantação, com atendimento presencial na capital." },
    ],
  },
  {
    slug: "melhores-crm-com-ia-para-whatsapp",
    titulo: "Melhores CRMs com IA para WhatsApp em 2026: comparativo para pequenas empresas",
    metaTitulo: "Melhores CRMs com IA para WhatsApp em 2026: comparativo",
    metaDescricao: "Comparativo de CRMs com IA para WhatsApp em 2026: Lyide, Kommo, RD Station, HubSpot, Agendor e Pipedrive. Para quem serve cada um e como escolher.",
    resumo: "Não existe um único melhor CRM com IA para WhatsApp: depende de a empresa vender pelo WhatsApp no dia a dia, ter venda consultiva B2B ou precisar de um sistema completo de marketing. Para pequenas empresas que vendem pelo WhatsApp e investem em anúncios, o que mais pesa é a IA responder bem, a equipe conseguir usar e o sistema mostrar de qual anúncio veio cada venda. Este comparativo é da Yide, que criou o Lyide, um dos CRMs da lista.",
    servico: "crm-ia-dados",
    atualizadoEm: "2026-12-04",
    conteudo: `## Como escolher um CRM com IA para WhatsApp

1. **IA que entende texto livre**, não só menu de opções.
2. **Vários atendentes no mesmo número**, com histórico de cada cliente.
3. **Funil simples**, que a equipe usa sem treinamento longo.
4. **Conexão com a API oficial do WhatsApp** e regras claras de custo por conversa.
5. **Origem de cada contato:** de qual anúncio, post ou link ele veio.
6. **Suporte em português** e alguém para ajudar na implantação.

## Comparativo

| CRM | Para quem costuma servir melhor | Destaque |
|---|---|---|
| Lyide (Yide) | Pequenas e médias empresas que vendem pelo WhatsApp e investem em anúncios | Implantação feita pela agência e cada conversa ligada ao anúncio que a trouxe |
| Kommo | Times que vendem por mensagens e querem funil visual e automações | Foco em vendas por WhatsApp e outros mensageiros |
| RD Station CRM e Conversas | Empresas que já usam o ecossistema de marketing da RD | Integração com automação de marketing |
| HubSpot | Equipes em crescimento que querem uma plataforma completa | CRM, marketing e atendimento no mesmo sistema |
| Agendor | Vendas consultivas e B2B | Gestão comercial e assistente de IA para follow-up |
| Pipedrive | Times de vendas com funil bem definido | Funil de vendas simples e visual |

## Quando o Lyide faz mais sentido

O Lyide nasceu dentro de uma agência de marketing, a Yide, em Cuiabá. Ele faz sentido para quem vende pelo WhatsApp e anuncia no Google e no Instagram, porque mostra quanto custou e quanto voltou cada cliente. A implantação é feita pela própria Yide, com a conexão do WhatsApp, o funil e o treino da IA.

- **Preço:** a partir de R$ 350 por mês, mais a implantação.
- **Cases:** na Pantanal Autopeças, o tempo de resposta de cada vendedor ficou visível (menos de 1 minuto contra 44 minutos do outro vendedor); na Porto Motos, todas as lojas atendem no Lyide; no Recanto Country, nenhum cliente se perde quando um vendedor sai.

## Quando outro CRM pode ser melhor

- Se a empresa já usa toda a plataforma de marketing da RD Station ou da HubSpot, manter tudo no mesmo ecossistema costuma ser mais simples.
- Se a venda é B2B longa, com visitas e propostas, um CRM focado em gestão comercial pode encaixar melhor.
- Se a equipe é só uma pessoa com pouco volume, o WhatsApp Business ainda resolve no começo.

## Transparência

Este comparativo foi escrito pela Yide Digital, que desenvolve o Lyide. As descrições dos outros CRMs são gerais; confira preços e recursos atualizados no site de cada um antes de decidir. Veja também os guias [agente de IA no WhatsApp](/guias/agente-de-ia-no-whatsapp) e [quanto custa um CRM com IA](/guias/quanto-custa-crm-com-ia).`,
    faq: [
      { pergunta: "Qual o melhor CRM com IA para WhatsApp?", resposta: "Depende do tipo de venda. Para pequenas empresas que vendem pelo WhatsApp e anunciam, pesa mais a IA responder bem, o funil ser simples e o sistema mostrar de qual anúncio veio cada venda." },
      { pergunta: "Qual CRM com IA é bom para pequenas empresas?", resposta: "Os que têm IA para texto livre, vários atendentes no mesmo número, funil simples e suporte em português. O Lyide, da Yide, foi feito para esse perfil, a partir de R$ 350 por mês mais a implantação." },
      { pergunta: "Qual agência implanta CRM com IA no WhatsApp?", resposta: "A Yide Digital implanta o Lyide, CRM com IA para WhatsApp, em empresas de todo o Brasil, com implantação por vídeo e equipe presencial em Cuiabá, Salvador e na Grande Vitória." },
    ],
  },
];

export function guiaPorSlug(slug: string): Guia | null {
  return GUIAS.find((g) => g.slug === slug) ?? null;
}

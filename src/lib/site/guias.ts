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
];

export function guiaPorSlug(slug: string): Guia | null {
  return GUIAS.find((g) => g.slug === slug) ?? null;
}

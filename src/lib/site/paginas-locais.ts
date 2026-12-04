// Páginas serviço × cidade escritas à mão. Cada uma tem contexto próprio da praça (não é
// modelo trocando o nome da cidade), para não virar "doorway page". Só as combinações
// listadas aqui são indexadas; as demais cidades entram pela página do estado e pela
// personalização dos anúncios.
import type { Pergunta } from "./servicos-conteudo";

export interface PaginaLocal {
  servico: string;
  cidade: string;
  titulo: string;
  metaTitulo: string;
  metaDescricao: string;
  resposta: string;
  contexto: string[];
  focos: string[];
  faq: Pergunta[];
}

export const PAGINAS_LOCAIS: PaginaLocal[] = [
  // ---------------------------------------------------------------- Tráfego pago
  {
    servico: "gestao-de-trafego",
    cidade: "cuiaba",
    titulo: "Agência de tráfego pago em Cuiabá",
    metaTitulo: "Agência de Tráfego Pago em Cuiabá | Gestor de Tráfego · Yide",
    metaDescricao: "Agência de tráfego pago em Cuiabá: anúncios no Google, Instagram e Facebook que trazem conversas no WhatsApp. Sede no Jardim das Américas.",
    resposta: "A Yide é uma agência de tráfego pago com sede em Cuiabá, no Jardim das Américas. Criamos e acompanhamos anúncios no Google, no Instagram e no Facebook para empresas da capital, com foco em conversas no WhatsApp e no custo de cada cliente, não em curtidas.",
    contexto: [
      "Em Cuiabá a disputa por atenção é concentrada: muita gente pesquisa e compra em poucos raios, como Centro, Goiabeiras, Jardim das Américas e Coxipó. Por isso a segmentação por bairro e por distância da loja pesa tanto quanto a criatividade do anúncio. Um restaurante no Bosque da Saúde não precisa pagar para aparecer para quem mora no CPA.",
      "Também levamos em conta o calendário local. O calor muda o horário de pico de compra, e datas como o aniversário da cidade e a temporada de fim de ano mexem no custo do clique. Ajustamos verba e horários com base no histórico de cada conta, sem copiar receita de outro estado.",
    ],
    focos: [
      "Anúncios com raio por bairro ou distância da sua loja",
      "Campanhas de Pesquisa no Google para quem já procura o serviço em Cuiabá",
      "Instagram e Facebook com ofertas para o público da capital",
      "Medição de conversas no WhatsApp pelo CRM Lyide",
    ],
    faq: [
      { pergunta: "Quanto custa tráfego pago em Cuiabá?", resposta: "Há duas partes: a gestão da Yide e a verba paga ao Google e à Meta. A gestão começa a partir de R$ 1.000. Para negócios locais da capital, é comum começar com R$ 20 a R$ 50 por dia de verba. No diagnóstico gratuito indicamos o valor para o seu caso." },
      { pergunta: "A Yide faz reunião presencial em Cuiabá?", resposta: "Sim. A sede fica no Jardim das Américas e também vamos até a sua empresa para reuniões e gravações." },
      { pergunta: "Dá para anunciar só para alguns bairros de Cuiabá?", resposta: "Sim. Dá para limitar os anúncios por bairro, por raio a partir da loja ou por região, o que costuma baixar o custo por cliente em negócios de atendimento local." },
    ],
  },
  {
    servico: "gestao-de-trafego",
    cidade: "varzea-grande",
    titulo: "Agência de tráfego pago em Várzea Grande",
    metaTitulo: "Agência de Tráfego Pago em Várzea Grande | Google e Meta · Yide",
    metaDescricao: "Anúncios no Google, Instagram e Facebook para empresas de Várzea Grande que querem mais clientes no WhatsApp. Atendimento presencial, a Yide fica ao lado.",
    resposta: "A Yide faz a gestão de tráfego pago para empresas de Várzea Grande, com anúncios no Google, no Instagram e no Facebook. Ficamos a poucos minutos, do outro lado da ponte, e montamos campanhas para quem vende no bairro e para quem atende toda a região metropolitana.",
    contexto: [
      "Várzea Grande tem um perfil próprio: muito comércio de bairro, distribuidoras, oficinas e empresas de logística por causa do aeroporto e das saídas para o interior. Parte dos clientes mora na própria cidade e parte vem de Cuiabá. Por isso decidimos com você se a campanha fica só em Várzea Grande ou cobre a região toda.",
      "Para quem vende para outras empresas, como atacado e distribuição, a pesquisa no Google costuma trazer contatos mais qualificados que o Instagram. Para o comércio de bairro, anúncios com raio pequeno e oferta clara funcionam melhor. A estratégia muda conforme o negócio.",
    ],
    focos: [
      "Raio de anúncio por bairro, como Cristo Rei, Jardim Glória e Centro",
      "Campanhas para atacado e distribuição no Google",
      "Ofertas locais no Instagram e no Facebook",
      "Relatório de custo por conversa e por venda",
    ],
    faq: [
      { pergunta: "Vocês atendem empresas de Várzea Grande?", resposta: "Sim. Atendemos presencialmente em Várzea Grande, além do acompanhamento online e 24 horas pelo sistema da Yide." },
      { pergunta: "Vale anunciar também para Cuiabá?", resposta: "Depende do negócio. Se o cliente atravessa a ponte para comprar de você, vale. Se o atendimento é de bairro, concentrar em Várzea Grande sai mais barato." },
      { pergunta: "Tráfego pago funciona para atacado e distribuidora?", resposta: "Sim. Campanhas de Pesquisa no Google pegam compradores que procuram fornecedor, e o CRM organiza os pedidos que chegam pelo WhatsApp." },
    ],
  },
  {
    servico: "gestao-de-trafego",
    cidade: "salvador",
    titulo: "Agência de tráfego pago em Salvador",
    metaTitulo: "Agência de Tráfego Pago em Salvador | Google e Meta Ads · Yide",
    metaDescricao: "Gestão de anúncios no Google, Instagram e Facebook para empresas de Salvador, com foco em conversas no WhatsApp e custo por cliente.",
    resposta: "A Yide cuida dos anúncios de empresas de Salvador no Google, no Instagram e no Facebook, com acompanhamento online e relatório de quanto custa cada conversa e cada venda. O foco é trazer cliente pelo WhatsApp, não só visualização.",
    contexto: [
      "Salvador é uma cidade grande e espalhada, com públicos muito diferentes entre a orla, como Barra e Rio Vermelho, a região da Pituba e do Itaigara e o eixo da Paralela. Segmentar por região evita pagar por cliques de quem nunca vai até você.",
      "Turismo e gastronomia têm sazonalidade forte na cidade, com alta no verão e no Carnaval. Para esses negócios planejamos a verba por temporada; para clínicas, serviços e varejo, o ritmo é mais estável ao longo do ano.",
    ],
    focos: [
      "Segmentação por região: orla, Pituba e Itaigara, Paralela",
      "Planejamento de verba por temporada para turismo e gastronomia",
      "Campanhas de Pesquisa para quem procura o serviço",
      "Atendimento online com acompanhamento 24 horas",
    ],
    faq: [
      { pergunta: "A Yide atende empresas de Salvador?", resposta: "Sim. O atendimento é online, com reuniões por vídeo e acompanhamento pelo sistema da Yide. Gravações locais são combinadas no diagnóstico." },
      { pergunta: "Como fica o investimento na alta temporada?", resposta: "Aumentamos a verba de forma gradual antes do pico e reduzimos depois, para não pagar caro pelo clique quando a concorrência dispara." },
      { pergunta: "Vocês trabalham com negócios de turismo?", resposta: "Sim. Pousadas, passeios e restaurantes se beneficiam de anúncios por temporada e de atendimento rápido no WhatsApp." },
    ],
  },
  {
    servico: "gestao-de-trafego",
    cidade: "mato-grosso",
    titulo: "Agência de tráfego pago em Mato Grosso",
    metaTitulo: "Agência de Tráfego Pago em Mato Grosso | Google e Meta · Yide",
    metaDescricao: "Anúncios no Google e na Meta para empresas de todo o Mato Grosso: Rondonópolis, Sinop, Sorriso, Lucas, Tangará e mais. Agência com sede em Cuiabá.",
    resposta: "A Yide é uma agência de Cuiabá que faz gestão de tráfego pago para empresas de todo o Mato Grosso, de Rondonópolis a Sinop. Montamos campanhas no Google e na Meta pensadas para cidades do interior, onde o público é menor e cada cliente vale mais.",
    contexto: [
      "No interior de Mato Grosso a economia gira em torno do agronegócio, e isso muda o calendário de venda. Revendas, concessionárias e lojas sentem o ciclo de plantio e de colheita de soja, milho e algodão. Planejamos as campanhas acompanhando essas janelas.",
      "Em cidades como Sorriso, Lucas do Rio Verde e Primavera do Leste o público é menor que na capital, então o anúncio precisa ser mais certeiro e o atendimento mais rápido. Segmentamos por cidade e por raio e ligamos tudo ao CRM para não perder nenhum contato.",
    ],
    focos: [
      "Campanhas por cidade do interior, com raio ao redor da loja",
      "Calendário alinhado à safra para revendas e concessionárias",
      "Google para quem procura fornecedor e Instagram para varejo",
      "Reuniões por vídeo e visitas programadas",
    ],
    faq: [
      { pergunta: "A Yide atende cidades do interior de MT?", resposta: "Sim. Atendemos empresas de todo o estado com reuniões online e visitas programadas para planejamento e gravação." },
      { pergunta: "Tráfego pago funciona em cidade pequena?", resposta: "Funciona, com ajustes: o público é menor, então o anúncio precisa de segmentação certa e de atendimento rápido para cada contato virar venda." },
      { pergunta: "Vocês atendem empresas do agronegócio?", resposta: "Sim. Revendas, concessionárias de máquinas e empresas ligadas ao agro estão entre os segmentos que atendemos, com campanhas que acompanham a safra." },
    ],
  },

  // ---------------------------------------------------------------- CRM com IA
  {
    servico: "crm-ia-dados",
    cidade: "cuiaba",
    titulo: "CRM com IA para WhatsApp em Cuiabá",
    metaTitulo: "CRM com IA para WhatsApp em Cuiabá | Lyide by Yide",
    metaDescricao: "Lyide, o CRM com IA da Yide: responde seus clientes no WhatsApp em segundos e organiza as vendas. Implantação presencial em Cuiabá.",
    resposta: "O Lyide é o CRM com inteligência artificial desenvolvido pela Yide, em Cuiabá, para empresas que vendem pelo WhatsApp. A IA responde cada contato em segundos, organiza o funil e mostra qual anúncio trouxe cada venda. Em Cuiabá a implantação é feita presencialmente pela equipe da Yide.",
    contexto: [
      "Boa parte do comércio de Cuiabá vende pelo WhatsApp: lojas, clínicas, restaurantes e prestadores de serviço. O gargalo costuma ser o mesmo, mensagem que demora a ser respondida e cliente que fecha com o concorrente. A IA do Lyide atende na hora, inclusive à noite e no fim de semana.",
      "Como o sistema é da própria Yide, o treinamento da equipe e o ajuste da IA acontecem aqui em Cuiabá, na sua empresa ou na sede no Jardim das Américas, com acompanhamento nas primeiras semanas.",
    ],
    focos: [
      "Implantação presencial na sua empresa em Cuiabá",
      "IA treinada com seus produtos, preços e horários",
      "Vários atendentes no mesmo número de WhatsApp",
      "Relatório de vendas por anúncio e por vendedor",
    ],
    faq: [
      { pergunta: "Quanto custa um CRM com IA no WhatsApp em Cuiabá?", resposta: "Na Yide, o Lyide começa a partir de R$ 350 por mês, mais a implantação com a conexão do WhatsApp, o funil e o treino da IA." },
      { pergunta: "O Lyide é de Cuiabá?", resposta: "Sim. O Lyide é desenvolvido pela Yide, que tem sede em Cuiabá, e o suporte é feito pela mesma equipe." },
      { pergunta: "A implantação é presencial?", resposta: "Em Cuiabá, sim. Configuramos o WhatsApp, o funil e treinamos sua equipe no local." },
      { pergunta: "A IA responde fora do horário comercial?", resposta: "Sim. Ela responde 24 horas, tira as dúvidas comuns e deixa o lead pronto para o vendedor no dia seguinte." },
    ],
  },
  {
    servico: "crm-ia-dados",
    cidade: "varzea-grande",
    titulo: "CRM com IA para WhatsApp em Várzea Grande",
    metaTitulo: "CRM com IA para WhatsApp em Várzea Grande | Lyide",
    metaDescricao: "CRM com IA para empresas de Várzea Grande que vendem pelo WhatsApp: respostas em segundos, funil organizado e pedidos sem se perder.",
    resposta: "O Lyide, CRM com inteligência artificial da Yide, ajuda empresas de Várzea Grande a responder clientes no WhatsApp em segundos e a não perder pedido. A implantação é presencial, com a equipe da Yide indo até a sua empresa.",
    contexto: [
      "Em Várzea Grande muitas empresas recebem pedidos pelo WhatsApp o dia inteiro: distribuidoras, autopeças, alimentação e serviços. Quando várias pessoas usam o mesmo celular, a conversa se perde e o cliente fica sem resposta. O Lyide coloca todos os atendentes no mesmo número, com cada conversa no lugar certo.",
      "Para distribuidoras e atacado, o funil do Lyide acompanha o pedido do primeiro contato até a entrega e lembra o vendedor de voltar a falar com quem sumiu.",
    ],
    focos: [
      "Vários vendedores no mesmo número",
      "Follow-up automático de orçamento parado",
      "IA que responde preço, prazo e horário",
      "Implantação presencial em Várzea Grande",
    ],
    faq: [
      { pergunta: "Serve para distribuidora e atacado?", resposta: "Sim. O funil acompanha orçamento e pedido, e o follow-up automático lembra o vendedor de retomar quem não respondeu." },
      { pergunta: "Precisa trocar de número?", resposta: "Não. O Lyide funciona com o número de WhatsApp que a empresa já usa." },
      { pergunta: "Vocês vão até Várzea Grande?", resposta: "Sim. A implantação e o treinamento são feitos na sua empresa." },
    ],
  },
  {
    servico: "crm-ia-dados",
    cidade: "salvador",
    titulo: "CRM com IA para WhatsApp em Salvador",
    metaTitulo: "CRM com IA para WhatsApp em Salvador | Lyide by Yide",
    metaDescricao: "CRM com IA para empresas de Salvador: atendimento no WhatsApp em segundos, 24 horas, com funil de vendas e relatórios. Implantação online.",
    resposta: "O Lyide é o CRM com inteligência artificial da Yide para empresas de Salvador que atendem pelo WhatsApp. A IA responde em segundos, 24 horas por dia, e o painel mostra o funil de vendas e a origem de cada cliente. A implantação é feita online, com acompanhamento da equipe da Yide.",
    contexto: [
      "Em negócios de turismo, gastronomia e saúde de Salvador, o volume de mensagens cresce muito na alta temporada, justamente quando a equipe está mais ocupada. A IA do Lyide segura o primeiro atendimento, responde as perguntas repetidas e passa para a equipe só quem está pronto para fechar.",
      "Toda a configuração é feita por videochamada: conectamos o WhatsApp, treinamos a IA com seus serviços e preços e acompanhamos as conversas nas primeiras semanas.",
    ],
    focos: [
      "Atendimento 24 horas na alta temporada",
      "Respostas automáticas para dúvidas repetidas",
      "Implantação e treinamento online",
      "Origem de cada cliente: anúncio, Instagram ou Google",
    ],
    faq: [
      { pergunta: "Funciona para pousadas e restaurantes?", resposta: "Sim. A IA responde disponibilidade, horários, cardápio e preços, e passa reservas e pedidos para a equipe." },
      { pergunta: "Como é a implantação a distância?", resposta: "Por videochamada: configuramos o sistema, treinamos a IA e a equipe e acompanhamos as conversas no início." },
      { pergunta: "Tem suporte depois?", resposta: "Sim. O suporte é feito pela equipe da Yide, com acompanhamento pelo sistema." },
    ],
  },
  {
    servico: "crm-ia-dados",
    cidade: "mato-grosso",
    titulo: "CRM com IA para WhatsApp em Mato Grosso",
    metaTitulo: "CRM com IA para WhatsApp em Mato Grosso | Lyide by Yide",
    metaDescricao: "CRM com IA para empresas do interior de MT: revendas, concessionárias e varejo atendendo no WhatsApp em segundos. Sistema criado em Cuiabá.",
    resposta: "O Lyide, CRM com inteligência artificial criado pela Yide em Cuiabá, atende empresas de todo o Mato Grosso que vendem pelo WhatsApp. Revendas agrícolas, concessionárias e o varejo do interior respondem clientes em segundos e acompanham cada negociação até a venda.",
    contexto: [
      "No interior, uma venda de máquina, insumo ou veículo pode levar semanas, com muitas conversas no caminho. O Lyide registra todo o histórico, lembra o vendedor de retomar o contato e mostra em que etapa está cada negociação, mesmo com a equipe na estrada.",
      "A implantação é online, com visitas programadas quando o projeto pede. O sistema funciona no celular, o que ajuda vendedores que passam o dia em campo.",
    ],
    focos: [
      "Histórico completo de negociações longas",
      "Lembretes de follow-up para vendedor externo",
      "Uso pelo celular, em campo",
      "Implantação online com visitas programadas",
    ],
    faq: [
      { pergunta: "Serve para revendas agrícolas e concessionárias?", resposta: "Sim. Negociações longas ficam organizadas no funil, com histórico e lembretes para o vendedor." },
      { pergunta: "Funciona no celular?", resposta: "Sim. O vendedor acompanha os contatos e responde pelo celular, inclusive em campo." },
      { pergunta: "Atendem cidades longe de Cuiabá?", resposta: "Sim. A implantação é online e fazemos visitas programadas quando necessário." },
    ],
  },

  // ---------------------------------------------------------------- Redes sociais
  {
    servico: "redes-sociais",
    cidade: "cuiaba",
    titulo: "Gestão de redes sociais em Cuiabá",
    metaTitulo: "Social Media em Cuiabá | Gestão de Instagram · Yide Digital",
    metaDescricao: "Gestão de Instagram e redes sociais em Cuiabá, com conteúdo, vídeos gravados na sua empresa e foco em gerar conversas e vendas.",
    resposta: "A Yide faz a gestão das redes sociais de empresas de Cuiabá, do planejamento à publicação, com vídeos gravados na sua empresa pela nossa equipe. O objetivo é o Instagram trazer conversas e vendas, não só seguidores.",
    contexto: [
      "Conteúdo local vende mais em Cuiabá. Mostrar a fachada, a equipe, o bairro e os clientes da cidade gera identificação e confiança. Como estamos na capital, gravamos na sua empresa com frequência, em vez de depender de imagem de banco.",
      "Planejamos o calendário com as datas que movem o comércio da cidade e integramos o conteúdo aos anúncios, para os melhores posts virarem campanha.",
    ],
    focos: [
      "Gravações recorrentes na sua empresa em Cuiabá",
      "Calendário com datas do comércio local",
      "Reels, carrosséis e stories com chamada para o WhatsApp",
      "Melhores posts transformados em anúncio",
    ],
    faq: [
      { pergunta: "Vocês gravam na minha empresa em Cuiabá?", resposta: "Sim. A equipe de audiovisual da Yide vai até você para gravar o conteúdo do mês." },
      { pergunta: "Quem aprova os posts?", resposta: "Você aprova o calendário e as peças pelo sistema antes de publicar." },
      { pergunta: "Social media e tráfego juntos fazem diferença?", resposta: "Sim. O conteúdo que engaja vira anúncio, e o anúncio leva gente para um perfil bem cuidado." },
    ],
  },
  {
    servico: "redes-sociais",
    cidade: "varzea-grande",
    titulo: "Gestão de redes sociais em Várzea Grande",
    metaTitulo: "Social Media em Várzea Grande | Gestão de Instagram · Yide",
    metaDescricao: "Gestão de Instagram para empresas de Várzea Grande: conteúdo com a cara da sua empresa, gravações no local e foco em clientes no WhatsApp.",
    resposta: "A Yide cuida do Instagram e das redes sociais de empresas de Várzea Grande, com conteúdo gravado no seu espaço e chamada para o WhatsApp em cada publicação. Estamos ao lado, em Cuiabá, e gravamos aí com frequência.",
    contexto: [
      "Muitas empresas de Várzea Grande têm clientes fiéis no bairro, mas aparecem pouco nas redes. Mostrar o dia a dia, a equipe e os produtos reais aproxima quem mora perto e ajuda a atrair clientes de Cuiabá.",
      "Para distribuidoras e indústria, o conteúdo muda: bastidores da operação, entregas, catálogo e depoimento de clientes que compram em volume.",
    ],
    focos: [
      "Conteúdo que mostra a empresa real",
      "Gravações no local em Várzea Grande",
      "Catálogo e bastidores para atacado e indústria",
      "Chamada para o WhatsApp em cada post",
    ],
    faq: [
      { pergunta: "Atendem empresas de Várzea Grande?", resposta: "Sim. Planejamos online e gravamos presencialmente no seu espaço." },
      { pergunta: "Serve para distribuidora?", resposta: "Sim. O conteúdo mostra operação, catálogo e clientes, e leva os contatos para o WhatsApp." },
      { pergunta: "Quantas publicações por semana?", resposta: "Depende do plano. Priorizamos constância e vídeos curtos, que hoje têm mais alcance." },
    ],
  },
  {
    servico: "redes-sociais",
    cidade: "salvador",
    titulo: "Gestão de redes sociais em Salvador",
    metaTitulo: "Social Media em Salvador | Gestão de Instagram · Yide Digital",
    metaDescricao: "Gestão de Instagram para empresas de Salvador, com planejamento, criação e publicação focados em gerar conversas e vendas.",
    resposta: "A Yide faz a gestão de redes sociais de empresas de Salvador, com planejamento mensal, criação de posts, reels e stories e publicação pelo sistema da Yide. Cada conteúdo termina com uma chamada clara para o WhatsApp.",
    contexto: [
      "Salvador tem uma cultura visual forte, e o público responde a conteúdo com identidade local. Planejamos com você a linguagem, as datas da cidade e as referências que fazem sentido para o seu público.",
      "O trabalho é online: você envia materiais e aprova tudo pelo sistema, e combinamos gravações locais quando o projeto pede vídeo profissional.",
    ],
    focos: [
      "Linguagem e datas da cidade no calendário",
      "Planejamento e aprovação pelo sistema",
      "Reels e stories com chamada para o WhatsApp",
      "Gravações locais quando o projeto pede",
    ],
    faq: [
      { pergunta: "Atendem empresas de Salvador a distância?", resposta: "Sim. Planejamento, criação e aprovação são online, com acompanhamento pelo sistema da Yide." },
      { pergunta: "E se eu precisar de vídeo profissional?", resposta: "Combinamos gravações locais no diagnóstico, conforme o plano." },
      { pergunta: "Vocês também cuidam dos anúncios?", resposta: "Sim. Redes sociais e tráfego pago podem andar juntos, com os melhores posts virando campanha." },
    ],
  },
  {
    servico: "redes-sociais",
    cidade: "mato-grosso",
    titulo: "Gestão de redes sociais em Mato Grosso",
    metaTitulo: "Social Media em Mato Grosso | Gestão de Instagram · Yide",
    metaDescricao: "Gestão de Instagram para empresas do interior de Mato Grosso: conteúdo do agro e do varejo regional, com foco em clientes no WhatsApp.",
    resposta: "A Yide gerencia as redes sociais de empresas de todo o Mato Grosso, do planejamento à publicação. Para o interior, criamos conteúdo que conversa com o público da cidade, do agronegócio ao varejo regional, sempre levando para o WhatsApp.",
    contexto: [
      "Em cidades como Sinop, Sorriso e Rondonópolis, empresa conhecida é empresa lembrada. Mostrar equipe, estrutura, clientes da região e o dia a dia no campo constrói essa reputação nas redes.",
      "O planejamento é online, com envio de materiais pela equipe da sua empresa e visitas programadas para gravar conteúdos maiores, como depoimentos e vídeos institucionais.",
    ],
    focos: [
      "Conteúdo do agro e do varejo regional",
      "Depoimentos de clientes da sua cidade",
      "Planejamento online e visitas para gravação",
      "Integração com anúncios no interior",
    ],
    faq: [
      { pergunta: "Funciona para empresa do agro?", resposta: "Sim. Revendas, concessionárias e agroindústrias ganham autoridade mostrando estrutura, equipe e clientes." },
      { pergunta: "Como é feito a distância?", resposta: "Planejamos e aprovamos online, e marcamos visitas para gravar quando o projeto pede." },
      { pergunta: "Atendem qualquer cidade de MT?", resposta: "Sim. Atendemos empresas de todo o estado." },
    ],
  },
  // ---------------------------------------------------------------- E-commerce, marketplace e delivery
  {
    servico: "ecommerce",
    cidade: "cuiaba",
    titulo: "Agência de e-commerce e criação de loja virtual em Cuiabá",
    metaTitulo: "Agência de E-commerce e Criação de Loja Virtual em Cuiabá · Yide",
    metaDescricao: "Criação de loja virtual em Cuiabá a partir de R$ 1.500: catálogo, checkout, frete, anúncios e recuperação de carrinho. Sede no Jardim das Américas.",
    resposta: "A Yide é uma agência de e-commerce com sede em Cuiabá, no Jardim das Américas. Fazemos a criação de loja virtual para empresas da capital, a partir de R$ 1.500, e cuidamos dela do cadastro dos produtos ao checkout, e trazemos tráfego para ela, para a loja física passar a vender para Mato Grosso e para o resto do Brasil.",
    contexto: [
      "Muita loja de Cuiabá já vende bem no balcão e no WhatsApp, mas depende de quem passa na porta ou chama no direct. A loja virtual abre o catálogo para o interior do estado, onde o cliente muitas vezes não tem a mesma variedade, e para outros estados, onde o frete a partir de Cuiabá é competitivo para muitos segmentos.",
      "Por isso o trabalho começa pelo que já vende na loja física: os produtos campeões viram as primeiras vitrines, com foto e descrição pensadas para a busca. Depois entram anúncios de catálogo e remarketing para quem visitou a loja e não comprou. Temos time de e-commerce e estúdio na sede para produzir as fotos.",
    ],
    focos: [
      "Criação ou migração da loja virtual na plataforma certa",
      "Cadastro de produtos com fotos feitas no nosso estúdio em Cuiabá",
      "Frete e retirada na loja para clientes da capital",
      "Anúncios de catálogo e remarketing no Google e na Meta",
    ],
    faq: [
      { pergunta: "Vale a pena ter loja virtual tendo loja física em Cuiabá?", resposta: "Sim, quando o catálogo é bom e o frete fecha a conta. A loja virtual vende para o interior de MT e para outros estados, e também serve de vitrine para quem é da capital e prefere ver antes de ir até a loja." },
      { pergunta: "Quanto custa criar uma loja virtual em Cuiabá?", resposta: "Na Yide, a criação da loja virtual começa a partir de R$ 1.500. O valor final depende do tamanho do catálogo, da plataforma e das integrações de frete e pagamento." },
      { pergunta: "Quanto custa a gestão de e-commerce?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é à parte. No diagnóstico gratuito indicamos o formato para o tamanho do seu catálogo." },
      { pergunta: "Dá para vender também no Mercado Livre e na Shopee?", resposta: "Sim. A loja virtual pode andar junto com os marketplaces, com estoque e preços organizados nos dois canais." },
    ],
  },
  {
    servico: "marketplaces",
    cidade: "cuiaba",
    titulo: "Gestão de Mercado Livre e Shopee em Cuiabá",
    metaTitulo: "Gestão de Mercado Livre e Shopee em Cuiabá · Yide Digital",
    metaDescricao: "Agência de marketplace em Cuiabá: Mercado Livre, Shopee e Amazon, com cadastro, anúncios, reputação e Mercado Ads. Atendimento presencial na capital.",
    resposta: "A Yide faz a gestão de Mercado Livre, Shopee e Amazon para empresas de Cuiabá. Cuidamos do cadastro, dos títulos e fotos, da reputação e dos anúncios pagos dentro do marketplace, com o time de e-commerce trabalhando na nossa sede no Jardim das Américas.",
    contexto: [
      "Para quem vende a partir de Cuiabá, o marketplace é o jeito mais rápido de chegar ao Brasil inteiro sem montar estrutura de venda em outro estado. O cuidado está na logística: prazo de envio, uso do Full quando faz sentido e preço que considere o frete a partir de Mato Grosso.",
      "Não apostamos tudo em um canal só. Marketplace traz volume, mas a margem e o cliente ficam com a plataforma; por isso combinamos com loja própria e WhatsApp quando o negócio pede. Já acompanhamos de perto operações de fábrica e de varejo que vendem em marketplace a partir de MT.",
    ],
    focos: [
      "Abertura e organização de contas no Mercado Livre, Shopee e Amazon",
      "Títulos, fichas técnicas e fotos para aparecer na busca",
      "Mercado Ads e anúncios patrocinados com controle de margem",
      "Reputação, perguntas e prazos de envio a partir de Cuiabá",
    ],
    faq: [
      { pergunta: "Quanto custa a gestão de Mercado Livre em Cuiabá?", resposta: "Na Yide, a gestão de marketplaces começa a partir de R$ 2.000 por mês, com a verba de Mercado Ads à parte. O valor final depende do número de produtos e de canais." },
      { pergunta: "Empresa de Cuiabá consegue vender bem no Mercado Livre?", resposta: "Sim. O que define o resultado é preço, reputação e prazo de envio. Ajustamos esses pontos considerando o frete a partir de Mato Grosso." },
      { pergunta: "Vocês trabalham com Shopee e Amazon também?", resposta: "Sim. Organizamos os três canais com o mesmo catálogo e acompanhamos a margem de cada um." },
      { pergunta: "A reunião pode ser presencial?", resposta: "Sim. A sede da Yide fica no Jardim das Américas e também vamos até a sua empresa." },
    ],
  },
  {
    servico: "delivery-ifood",
    cidade: "cuiaba",
    titulo: "Gestão de iFood e delivery em Cuiabá",
    metaTitulo: "Gestão de iFood e Delivery em Cuiabá · Yide Digital",
    metaDescricao: "Gestão de iFood e delivery em Cuiabá: cardápio, fotos, ranking no app, anúncios na hora da fome e pedidos no WhatsApp. Cases Nazca Sushi e Kai Poke.",
    resposta: "A Yide faz a gestão de iFood e de delivery próprio para restaurantes de Cuiabá. Ajustamos cardápio, fotos e campanhas no app e montamos o pedido pelo WhatsApp com anúncio na hora da fome. Foi assim que a Nazca Sushi saiu de R$ 20 mil para mais de R$ 400 mil por mês.",
    contexto: [
      "Em Cuiabá o delivery tem picos bem marcados, no almoço e principalmente à noite e no fim de semana, e o calor faz muita gente preferir pedir a sair. Concentramos verba de anúncio nesses horários e nos bairros que mais pedem de cada restaurante, em vez de espalhar pelo dia inteiro.",
      "O iFood traz cliente novo, mas cobra taxa em cada pedido. Por isso trabalhamos os dois lados: posição e conversão dentro do app e um canal próprio pelo WhatsApp para a recompra, com resposta rápida e oferta no dia certo. A Kai Poke, que começou do zero no delivery, passou de R$ 50 mil por mês em um ano.",
    ],
    focos: [
      "Cardápio, combos e fotos para subir no ranking do iFood",
      "Anúncios no Instagram nos horários e bairros que mais pedem",
      "Pedido pelo WhatsApp com cardápio digital e resposta rápida",
      "Recompra: chamar de volta quem já pediu, sem taxa do app",
    ],
    faq: [
      { pergunta: "Quanto custa a gestão de delivery em Cuiabá?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é à parte. Para delivery, é comum começar com R$ 20 a R$ 50 por dia nos horários de pico." },
      { pergunta: "Preciso sair do iFood?", resposta: "Não. O iFood continua trazendo cliente novo. O delivery próprio entra para a recompra, sem a taxa do aplicativo." },
      { pergunta: "Vocês fazem as fotos dos pratos em Cuiabá?", resposta: "Sim. Gravamos e fotografamos no seu restaurante ou no estúdio da Yide, no Jardim das Américas." },
    ],
  },
  // ---------------------------------------------------------------- Grande Vitória (ES)
  {
    servico: "gestao-de-trafego",
    cidade: "vitoria",
    titulo: "Agência de tráfego pago em Vitória",
    metaTitulo: "Agência de Tráfego Pago em Vitória (ES) | Google e Meta · Yide",
    metaDescricao: "Gestão de tráfego pago em Vitória: anúncios no Google, Instagram e Facebook que trazem conversas no WhatsApp. Equipe presencial na Grande Vitória.",
    resposta: "A Yide faz a gestão de tráfego pago para empresas de Vitória, com anúncios no Google, no Instagram e no Facebook. Temos equipe presencial na Grande Vitória e medimos quanto custa cada conversa no WhatsApp e cada venda, não só cliques e curtidas.",
    contexto: [
      "Vitória é uma ilha com bairros de perfis bem diferentes. Praia do Canto, Enseada do Suá e Jardim Camburi concentram público de renda mais alta e muito serviço profissional; o Centro e a região de Bento Ferreira têm comércio de rua e escritórios. Segmentar por bairro e por raio evita pagar por clique de quem nunca vai até você.",
      "Como a Grande Vitória é uma região só, com Vila Velha, Serra e Cariacica a poucos minutos, decidimos com você se a campanha fica na ilha ou cobre a região metropolitana. Para clínicas e serviços, a pesquisa no Google costuma trazer o contato mais pronto para fechar; para varejo e gastronomia, o Instagram pesa mais.",
    ],
    focos: [
      "Anúncios com raio por bairro, como Praia do Canto e Jardim Camburi",
      "Campanhas de Pesquisa no Google para quem procura o serviço em Vitória",
      "Instagram e Facebook com oferta para a Grande Vitória",
      "Medição de conversas e vendas pelo CRM Lyide",
    ],
    faq: [
      { pergunta: "A Yide tem equipe em Vitória?", resposta: "Sim. Temos equipe presencial na Grande Vitória para reuniões e gravações, além do acompanhamento 24 horas pelo sistema da Yide." },
      { pergunta: "Quanto custa tráfego pago em Vitória?", resposta: "Há a gestão da Yide, a partir de R$ 1.000 por mês, e a verba paga ao Google e à Meta. Para negócios locais, é comum começar com R$ 20 a R$ 50 por dia de verba. No diagnóstico gratuito indicamos o valor para o seu caso." },
      { pergunta: "Vale anunciar também para Vila Velha e Serra?", resposta: "Depende de onde vem o seu cliente. Se ele atravessa a ponte para comprar de você, vale incluir; se o atendimento é de bairro, concentrar na ilha sai mais barato." },
    ],
  },
  {
    servico: "gestao-de-trafego",
    cidade: "vila-velha",
    titulo: "Agência de tráfego pago em Vila Velha",
    metaTitulo: "Agência de Tráfego Pago em Vila Velha (ES) | Google e Meta · Yide",
    metaDescricao: "Anúncios no Google, Instagram e Facebook para empresas de Vila Velha que querem mais clientes no WhatsApp. Equipe presencial na Grande Vitória.",
    resposta: "A Yide cuida dos anúncios de empresas de Vila Velha no Google, no Instagram e no Facebook, com equipe presencial na Grande Vitória. Montamos campanhas para quem vende no bairro e para quem atende toda a região, com relatório de custo por conversa e por venda.",
    contexto: [
      "Vila Velha é a cidade mais populosa do Espírito Santo e tem polos próprios de consumo: a orla da Praia da Costa e de Itapuã, o comércio de Itaparica e Cobilândia e a Glória, conhecida pelas lojas de moda e confecção. Cada polo pede um raio e uma oferta diferentes.",
      "Para lojas de moda e confecção, anúncios com catálogo e chamada para o WhatsApp ajudam a vender também para fora da cidade. Para serviços de bairro, como clínicas e estética, o raio pequeno e a resposta rápida fazem mais diferença que o alcance.",
    ],
    focos: [
      "Raio de anúncio por bairro, como Praia da Costa, Itapuã e Glória",
      "Campanhas para moda e confecção com catálogo no WhatsApp",
      "Ofertas locais no Instagram e no Facebook",
      "Relatório de custo por conversa e por venda",
    ],
    faq: [
      { pergunta: "Vocês atendem empresas de Vila Velha?", resposta: "Sim. Nossa equipe presencial na Grande Vitória faz reuniões e gravações em Vila Velha, e o acompanhamento segue online pelo sistema da Yide." },
      { pergunta: "Tráfego pago funciona para loja de moda na Glória?", resposta: "Funciona bem quando o anúncio mostra o produto e leva direto para o WhatsApp, onde a vendedora fecha o pedido. Também dá para anunciar para lojistas de outras cidades que compram no atacado." },
      { pergunta: "Em quanto tempo aparecem os primeiros resultados?", resposta: "As primeiras conversas costumam chegar já na primeira semana. O custo por cliente melhora nas semanas seguintes, conforme cortamos o que não funciona." },
    ],
  },
  {
    servico: "redes-sociais",
    cidade: "vitoria",
    titulo: "Social media e gestão de redes sociais em Vitória",
    metaTitulo: "Social Media em Vitória (ES) | Gestão de Instagram · Yide Digital",
    metaDescricao: "Social media em Vitória: gestão de Instagram com conteúdo, reels gravados na sua empresa e foco em conversas e vendas. Equipe na Grande Vitória.",
    resposta: "A Yide faz a gestão das redes sociais de empresas de Vitória, do planejamento à publicação, com vídeos gravados na sua empresa pela nossa equipe na Grande Vitória. O objetivo é o Instagram trazer conversas e vendas, não só seguidores.",
    contexto: [
      "Em Vitória o cliente costuma pesquisar o perfil antes de chamar: olha os reels, os comentários e se a empresa parece ativa. Um Instagram parado passa a impressão de negócio parado. Por isso mantemos constância e mostramos a sua equipe, o seu espaço e os seus clientes de verdade.",
      "Planejamos o calendário com as datas que movem o comércio capixaba, como verão, festas de fim de ano e volta às aulas, e ligamos o conteúdo aos anúncios para os melhores posts virarem campanha.",
    ],
    focos: [
      "Gravações recorrentes na sua empresa em Vitória",
      "Calendário mensal aprovado por você no sistema",
      "Reels, carrosséis e stories com chamada para o WhatsApp",
      "Melhores posts transformados em anúncio",
    ],
    faq: [
      { pergunta: "Vocês gravam na minha empresa em Vitória?", resposta: "Sim. A equipe presencial da Yide na Grande Vitória vai até você para gravar o conteúdo do mês." },
      { pergunta: "Quanto custa um social media em Vitória?", resposta: "Os planos da Yide começam em R$ 1.000 por mês. O valor final depende da quantidade de posts, vídeos e gravações; no diagnóstico gratuito montamos o formato para o seu negócio." },
      { pergunta: "Social media e tráfego pago juntos fazem diferença?", resposta: "Sim. O conteúdo que engaja vira anúncio, e o anúncio leva gente para um perfil bem cuidado, que passa confiança na hora de chamar." },
    ],
  },
  {
    servico: "redes-sociais",
    cidade: "vila-velha",
    titulo: "Social media e gestão de redes sociais em Vila Velha",
    metaTitulo: "Social Media em Vila Velha (ES) | Gestão de Instagram · Yide",
    metaDescricao: "Gestão de Instagram e redes sociais em Vila Velha, com reels gravados na sua empresa e foco em gerar conversas no WhatsApp e vendas.",
    resposta: "A Yide faz a gestão das redes sociais de empresas de Vila Velha, com planejamento, artes, legendas e vídeos gravados na sua empresa pela nossa equipe na Grande Vitória. O foco é o perfil gerar conversas e vendas.",
    contexto: [
      "Para lojas de moda da Glória e da orla, o Instagram funciona como vitrine: provador, lançamentos e clientes usando as peças vendem mais que post genérico. Para clínicas e serviços, o que gera confiança é mostrar a equipe, o espaço e explicar o serviço de forma simples.",
      "Mantemos um calendário fixo, com aprovação pelo sistema, e usamos os posts que engajam como anúncio para alcançar quem ainda não segue a empresa em Vila Velha e na Grande Vitória.",
    ],
    focos: [
      "Conteúdo de vitrine para moda e varejo",
      "Gravações recorrentes na sua empresa em Vila Velha",
      "Reels e stories com chamada para o WhatsApp",
      "Integração entre conteúdo e anúncios",
    ],
    faq: [
      { pergunta: "Vocês atendem lojas de moda em Vila Velha?", resposta: "Sim. Moda e confecção estão entre os segmentos que mais se beneficiam de conteúdo em vídeo e de anúncios com catálogo." },
      { pergunta: "Quem aprova os posts?", resposta: "Você aprova o calendário e as peças pelo sistema da Yide antes de qualquer publicação." },
      { pergunta: "Precisa ter alguém da empresa aparecendo nos vídeos?", resposta: "Ajuda muito, mas não é obrigatório. A equipe dirige a gravação e também dá para mostrar produto, espaço e clientes." },
    ],
  },
  {
    servico: "crm-ia-dados",
    cidade: "vitoria",
    titulo: "CRM com IA para WhatsApp em Vitória e Vila Velha",
    metaTitulo: "CRM com IA para WhatsApp em Vitória e Vila Velha | Lyide",
    metaDescricao: "Lyide, o CRM com IA da Yide: responde clientes no WhatsApp em segundos e organiza as vendas. Implantação com equipe presencial na Grande Vitória.",
    resposta: "A Yide implanta o Lyide, CRM com IA para WhatsApp, em empresas de Vitória e Vila Velha. A IA responde o cliente em segundos, a qualquer hora, e o funil mostra em que etapa está cada negociação, com equipe presencial na Grande Vitória para a implantação.",
    contexto: [
      "Muita empresa da Grande Vitória perde venda à noite e no fim de semana, quando o cliente chama e ninguém responde. Com a IA treinada com seus produtos, preços e horários, o primeiro atendimento acontece na hora, e o vendedor recebe o contato já qualificado.",
      "Na implantação conectamos o WhatsApp, cadastramos a equipe e ligamos anúncios e site ao CRM, para você saber de onde veio cada cliente e quanto custou cada venda.",
    ],
    focos: [
      "IA que responde no WhatsApp 24 horas",
      "Funil de vendas com todas as conversas da equipe",
      "Origem de cada contato: anúncio, Instagram ou site",
      "Implantação presencial na Grande Vitória",
    ],
    faq: [
      { pergunta: "A IA responde igual a uma pessoa?", resposta: "Ela responde com as informações da sua empresa e no seu tom, e passa para um vendedor quando a conversa pede. Você revisa as conversas e ajusta o que for preciso." },
      { pergunta: "Funciona com o número de WhatsApp que já uso?", resposta: "Na maioria dos casos, sim. No diagnóstico verificamos o seu número e o melhor jeito de conectar." },
      { pergunta: "Vocês atendem Serra e Cariacica também?", resposta: "Sim. A equipe atende toda a Grande Vitória, e o acompanhamento segue online." },
    ],
  },

  // ---------------------------------------------------------------- Cuiabá: termos mais buscados
  {
    servico: "criacao-de-sites",
    cidade: "cuiaba",
    titulo: "Criação de sites em Cuiabá",
    metaTitulo: "Criação de Sites em Cuiabá | Sites e Landing Pages · Yide Digital",
    metaDescricao: "Criação de sites em Cuiabá: sites rápidos, prontos para o Google e ligados ao WhatsApp e ao CRM. Equipe no Jardim das Américas.",
    resposta: "A Yide cria sites e landing pages para empresas de Cuiabá, rápidos no celular, prontos para aparecer no Google e ligados ao WhatsApp. Cada página nasce com as tags de anúncio e o CRM conectados, para você saber de onde vem cada cliente.",
    contexto: [
      "Em Cuiabá a maior parte das buscas acontece no celular, muitas vezes na rua e com sinal instável. Por isso o site precisa abrir rápido, mostrar logo o que a empresa faz e ter o botão do WhatsApp à vista. Um site bonito que demora para carregar perde o cliente antes da primeira dobra.",
      "Também cuidamos do que faz o site aparecer para quem procura na cidade: título e textos com o serviço e o bairro, dados de contato iguais aos do Perfil da Empresa no Google e páginas para cada serviço. O site trabalha junto com o Maps e com os anúncios.",
    ],
    focos: [
      "Site institucional e landing pages de campanha",
      "Abertura rápida no celular e botão de WhatsApp sempre à vista",
      "SEO local: serviço, bairro e dados iguais ao Google Maps",
      "Tags de anúncio e CRM ligados desde o primeiro dia",
    ],
    faq: [
      { pergunta: "Quanto custa criar um site em Cuiabá?", resposta: "Depende do tamanho do site e das integrações. Os sites da Yide começam em R$ 1.500; no diagnóstico gratuito passamos o valor fechado para o seu projeto." },
      { pergunta: "Em quanto tempo o site fica pronto?", resposta: "Uma landing page fica pronta em poucos dias. Um site institucional costuma levar de duas a quatro semanas, conforme o conteúdo." },
      { pergunta: "O site já sai pronto para aparecer no Google?", resposta: "Sim. Entregamos com a parte técnica de SEO, sitemap e Search Console configurados. Para subir nas buscas mais disputadas, o conteúdo e o Perfil da Empresa no Google também contam." },
    ],
  },
  {
    servico: "audiovisual",
    cidade: "cuiaba",
    titulo: "Videomaker em Cuiabá",
    metaTitulo: "Videomaker em Cuiabá | Reels e Vídeos para Empresas · Yide",
    metaDescricao: "Videomaker em Cuiabá e Várzea Grande: roteiro, gravação na sua empresa e edição de reels, stories e vídeos para anúncios. Equipe no Jardim das Américas.",
    resposta: "A Yide tem videomaker em Cuiabá para gravar reels e vídeos na sua empresa, em Cuiabá e Várzea Grande. Fazemos roteiro, gravação com equipamento profissional e edição de reels, stories e vídeos para anúncios, pensados para trazer clientes pelo WhatsApp.",
    contexto: [
      "A Yide fica no Jardim das Américas e a equipe de gravação vai até o seu espaço, seja um restaurante no Goiabeiras, uma loja no Centro, uma clínica no Bosque da Saúde ou uma indústria no Distrito Industrial. Gravar no lugar de verdade, com a equipe e os clientes da empresa, passa mais confiança que imagem de banco.",
      "Cada diária de gravação sai planejada para o mês: reels para o feed, cortes para stories e versões para anúncio. É o que a Yide faz com clientes como o Nazca Sushi e a Energia Feminina, que usam vídeos com pessoas reais da empresa nas redes e nos anúncios.",
    ],
    focos: [
      "Roteiro com gancho, oferta e chamada para o WhatsApp",
      "Gravação na sua empresa em Cuiabá e Várzea Grande",
      "Edição de reels, stories e vídeos para anúncios",
      "Depoimentos de clientes e vídeos de case",
    ],
    faq: [
      { pergunta: "Quanto custa um videomaker em Cuiabá?", resposta: "Depende da quantidade de diárias e de vídeos por mês. Os planos da Yide começam em R$ 1.000; no diagnóstico gratuito montamos o pacote para o seu negócio." },
      { pergunta: "Vocês gravam em Várzea Grande?", resposta: "Sim. A equipe presencial grava em Cuiabá e Várzea Grande, e em outras cidades de Mato Grosso com visita programada." },
      { pergunta: "Quantos reels saem de uma gravação?", resposta: "Uma diária bem planejada costuma render vários vídeos curtos, o suficiente para o conteúdo de semanas." },
      { pergunta: "Preciso ter roteiro pronto?", resposta: "Não. A Yide escreve o roteiro com você e dirige quem aparece no vídeo durante a gravação." },
    ],
  },
  {
    servico: "fotos-e-video-para-eventos",
    cidade: "cuiaba",
    titulo: "Fotos e vídeo de eventos corporativos em Cuiabá",
    metaTitulo: "Fotos e Vídeo de Eventos Corporativos em Cuiabá · Yide",
    metaDescricao: "Fotógrafo e videomaker para eventos corporativos em Cuiabá e Várzea Grande: inaugurações, convenções, palestras e confraternizações, com stories no mesmo dia.",
    resposta: "A Yide faz fotos e vídeo de eventos corporativos em Cuiabá e Várzea Grande: inaugurações, lançamentos, convenções, palestras, feiras e confraternizações de empresa. A equipe entrega fotos tratadas, vídeo resumo e stories e reels prontos para postar ainda no dia do evento.",
    contexto: [
      "Evento de empresa em Cuiabá acontece em hotel, centro de eventos, auditório, fazenda ou na própria sede. A equipe da Yide sai do Jardim das Américas, chega antes para conhecer o espaço e combina com o cerimonial os momentos que não podem faltar: abertura, falas da diretoria, premiações e a foto oficial.",
      "A diferença de contratar uma agência é o que acontece depois do evento. Além da galeria de fotos, o material vira post, reels, depoimento de cliente e anúncio, e continua trabalhando pela marca nas semanas seguintes.",
    ],
    focos: [
      "Fotógrafo e videomaker no local, com equipamento profissional",
      "Stories e reels editados para postar no mesmo dia",
      "Vídeo resumo (aftermovie) e galeria de fotos online",
      "Depoimentos de convidados e cortes para anúncios",
    ],
    faq: [
      { pergunta: "Quanto custa fotografar e filmar um evento corporativo em Cuiabá?", resposta: "Depende da duração, do número de profissionais e do que você quer receber: só fotos, fotos e vídeo ou stories ao vivo. A Yide faz o orçamento pelo WhatsApp a partir do roteiro do evento." },
      { pergunta: "Vocês cobrem eventos em Várzea Grande e no interior?", resposta: "Sim. A equipe cobre Cuiabá e Várzea Grande, e outras cidades de Mato Grosso com o deslocamento combinado no orçamento." },
      { pergunta: "Em quanto tempo recebo o material?", resposta: "Stories e uma prévia das fotos podem sair no mesmo dia. A galeria completa e o vídeo resumo chegam em poucos dias, com prazo combinado no orçamento." },
    ],
  },
  {
    servico: "seo-google",
    cidade: "cuiaba",
    titulo: "Google Meu Negócio e SEO em Cuiabá",
    metaTitulo: "Google Meu Negócio e SEO em Cuiabá | Apareça no Maps · Yide",
    metaDescricao: "Otimização do Google Meu Negócio (Perfil da Empresa) e SEO em Cuiabá: apareça no Maps, ganhe avaliações e seja citado pelas IAs. Equipe na capital.",
    resposta: "A Yide otimiza o Google Meu Negócio, hoje chamado Perfil da Empresa no Google, e o site de empresas de Cuiabá para aparecerem no Maps e nas primeiras buscas da cidade. Também cuidamos das avaliações e do conteúdo que as IAs, como ChatGPT e Gemini, usam para recomendar empresas.",
    contexto: [
      "Quando alguém procura um serviço em Cuiabá, o Google mostra primeiro o mapa com três empresas. Estar nesse bloco depende de três coisas: perfil completo e com a categoria certa, avaliações recentes e distância de quem pesquisa. Organizamos o perfil, as fotos, os produtos e os posts, e montamos uma rotina para pedir avaliação aos clientes.",
      "O site e o perfil precisam contar a mesma história: mesmo nome, endereço e telefone, os mesmos serviços e páginas que respondem o que o cliente pergunta. Isso ajuda no Google e também nas respostas de IA, que preferem empresas com informação clara e consistente em vários lugares.",
    ],
    focos: [
      "Perfil da Empresa no Google completo, com categoria, fotos e produtos",
      "Rotina para pedir e responder avaliações",
      "Site com páginas por serviço e bairro de Cuiabá",
      "Presença em diretórios e conteúdo para as respostas de IA",
    ],
    faq: [
      { pergunta: "O que é o Google Meu Negócio?", resposta: "É o perfil gratuito da sua empresa no Google e no Maps, hoje chamado Perfil da Empresa no Google. É ele que mostra endereço, horário, telefone, fotos e avaliações quando alguém procura o seu serviço." },
      { pergunta: "Como aparecer primeiro no Google Maps em Cuiabá?", resposta: "Perfil completo com a categoria certa, avaliações frequentes e respondidas, fotos atualizadas e um site com os mesmos dados. A distância de quem pesquisa também conta, por isso o perfil precisa estar verificado no endereço certo." },
      { pergunta: "Em quanto tempo aparece resultado?", resposta: "Ajustes no perfil costumam aparecer em algumas semanas. Subir em buscas disputadas leva de três a seis meses de constância." },
    ],
  },
  {
    servico: "assessoria-de-marketing",
    cidade: "cuiaba",
    titulo: "Agência de publicidade e assessoria de marketing em Cuiabá",
    metaTitulo: "Agência de Publicidade e Marketing em Cuiabá | Yide Digital",
    metaDescricao: "Agência de publicidade e marketing digital em Cuiabá: planejamento, anúncios, redes sociais, vídeos e vendas em um só time. Sede no Jardim das Américas.",
    resposta: "A Yide é uma agência de publicidade e marketing digital com sede em Cuiabá, no Jardim das Américas. Em vez de contratar um fornecedor para cada coisa, a empresa tem um time só cuidando de planejamento, anúncios, redes sociais, vídeos, site e atendimento no WhatsApp, com metas de venda acompanhadas todo mês.",
    contexto: [
      "Muita empresa de Cuiabá já testou agência e saiu com a sensação de que pagou por post bonito. A diferença está em medir: cada ação tem que mostrar quantas conversas trouxe e quantas viraram venda. Por isso começamos com um diagnóstico dos números e montamos o plano a partir do que já vende.",
      "Como estamos na capital, fazemos reuniões presenciais, gravamos na sua empresa e acompanhamos de perto o comercial. O plano considera o calendário da cidade e o ritmo do seu segmento, sem receita pronta de outro estado.",
    ],
    focos: [
      "Diagnóstico de marketing e vendas com os seus números",
      "Plano mensal com metas de conversas e vendas",
      "Anúncios, redes sociais, vídeos e site no mesmo time",
      "Reuniões presenciais em Cuiabá e relatório mensal",
    ],
    faq: [
      { pergunta: "Qual a diferença entre agência de publicidade e agência de marketing digital?", resposta: "Na prática, hoje as duas fazem campanhas para vender. A Yide junta as duas: cria a comunicação e também cuida dos anúncios, do Instagram, do site e do atendimento no WhatsApp, medindo tudo em vendas." },
      { pergunta: "Quanto custa uma agência de marketing em Cuiabá?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "Precisa de contrato longo?", resposta: "O formato é combinado no diagnóstico. O importante é ter tempo para testar, aprender e escalar o que funciona, o que costuma levar alguns meses." },
    ],
  },
  // ---------------------------------------------------------------- Interior de MT: agência de marketing
  {
    servico: "assessoria-de-marketing",
    cidade: "sinop",
    titulo: "Agência de marketing em Sinop",
    metaTitulo: "Agência de Marketing em Sinop (MT) | Tráfego, Redes e IA · Yide",
    metaDescricao: "Agência de marketing digital para empresas de Sinop e do norte de MT: anúncios, redes sociais, vídeos, site e WhatsApp com IA, com metas de venda.",
    resposta: "A Yide é uma agência de marketing digital de Mato Grosso que atende empresas de Sinop e do norte do estado. Um time só cuida de planejamento, anúncios no Google e no Instagram, redes sociais, vídeos, site e atendimento no WhatsApp com IA, com metas de conversas e vendas acompanhadas todo mês.",
    contexto: [
      "Sinop cresce puxada pelo agronegócio e virou o centro de compras do norte de Mato Grosso, atendendo cidades como Sorriso, Lucas do Rio Verde e Colíder. Para quem vende ali, o marketing precisa alcançar a cidade e a região ao redor, com anúncios por raio e mensagem que fale com o produtor, o comerciante e a família que vem fazer compras.",
      "O atendimento é online, com reuniões por vídeo e relatório mensal, e as gravações e o planejamento acontecem em visitas programadas. A estratégia nasce dos números da sua empresa, não de receita pronta de capital.",
    ],
    focos: [
      "Anúncios no Google e no Instagram para Sinop e região",
      "Redes sociais e vídeos com gravação em visitas programadas",
      "WhatsApp com IA (Lyide) para responder em segundos",
      "Relatório mensal com conversas e vendas",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Sinop?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "A Yide atende presencialmente em Sinop?", resposta: "O acompanhamento é online, com reuniões por vídeo, e as gravações e o planejamento acontecem em visitas programadas a Sinop." },
      { pergunta: "Vocês atendem Sorriso e Lucas do Rio Verde também?", resposta: "Sim. Os anúncios podem cobrir Sinop e as cidades ao redor, e atendemos empresas de todo o norte de Mato Grosso." },
    ],
  },
  {
    servico: "assessoria-de-marketing",
    cidade: "rondonopolis",
    titulo: "Agência de marketing em Rondonópolis",
    metaTitulo: "Agência de Marketing em Rondonópolis (MT) | Tráfego e IA · Yide",
    metaDescricao: "Agência de marketing digital para empresas de Rondonópolis e do sul de MT: anúncios, redes sociais, vídeos, site e WhatsApp com IA, com metas de venda.",
    resposta: "A Yide é uma agência de marketing digital de Mato Grosso que atende empresas de Rondonópolis e do sul do estado. Um time só cuida de planejamento, anúncios no Google e no Instagram, redes sociais, vídeos, site e atendimento no WhatsApp com IA, com metas de conversas e vendas acompanhadas todo mês.",
    contexto: [
      "Rondonópolis é o polo do sul de Mato Grosso, entroncamento de rodovias e ferrovia, com revendas agrícolas, transportadoras, concessionárias e um comércio que atende toda a região. O marketing que funciona ali mostra a empresa de verdade, com a equipe e os clientes, e leva o contato direto para o WhatsApp.",
      "O atendimento é online, com reuniões por vídeo e relatório mensal, e as gravações e o planejamento acontecem em visitas programadas. A Yide também já atende empresas na região de Primavera do Leste, a pouco mais de 100 km.",
    ],
    focos: [
      "Anúncios no Google e no Instagram para Rondonópolis e região",
      "Redes sociais e vídeos com gravação em visitas programadas",
      "WhatsApp com IA (Lyide) para não perder nenhum contato",
      "Relatório mensal com conversas e vendas",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Rondonópolis?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "A Yide atende presencialmente em Rondonópolis?", resposta: "O acompanhamento é online, com reuniões por vídeo, e as gravações e o planejamento acontecem em visitas programadas a Rondonópolis." },
      { pergunta: "Funciona para revendas agrícolas e transportadoras?", resposta: "Sim. Para negócios com venda longa, usamos Google para quem procura fornecedor, conteúdo de autoridade e CRM para acompanhar cada negociação." },
    ],
  },
  {
    servico: "assessoria-de-marketing",
    cidade: "primavera-do-leste",
    titulo: "Agência de marketing em Primavera do Leste",
    metaTitulo: "Agência de Marketing em Primavera do Leste (MT) · Yide Digital",
    metaDescricao: "Agência de marketing digital em Primavera do Leste: anúncios, redes sociais, vídeos e WhatsApp com IA. Veja o que a Encantamo Gastronomia falou da Yide.",
    resposta: "A Yide é uma agência de marketing digital de Mato Grosso que já atende empresas de Primavera do Leste, como a Encantamo Gastronomia. Cuidamos de anúncios no Google e no Instagram, redes sociais, vídeos, site e atendimento no WhatsApp com IA, com metas de conversas e vendas acompanhadas todo mês.",
    contexto: [
      "A Encantamo é um restaurante de gastronomia e vinhos em Primavera do Leste. Contratou a Yide para cuidar das redes sociais e do tráfego pago, com criativos e vídeos de qualidade para levar mais clientes ao restaurante. Nas palavras da Adriana, da Encantamo: \"Não é todo mundo que está comprometido em fazer a empresa crescer como o pessoal da Yide.\"",
      "Primavera do Leste é uma das maiores produtoras de soja e algodão de Mato Grosso, com um comércio e uma gastronomia que crescem junto. O atendimento é online, com reuniões por vídeo, e as gravações acontecem em visitas programadas à cidade.",
    ],
    focos: [
      "Anúncios no Google e no Instagram para Primavera e região",
      "Redes sociais e vídeos gravados na sua empresa",
      "WhatsApp com IA (Lyide) para responder em segundos",
      "Relatório mensal com conversas e vendas",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Primavera do Leste?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "A Yide já tem clientes em Primavera do Leste?", resposta: "Sim. A Encantamo Gastronomia é cliente da Yide nas redes sociais e no tráfego pago, e gravou um depoimento sobre a parceria." },
      { pergunta: "Vocês atendem Campo Verde e Paranatinga também?", resposta: "Sim. Os anúncios podem cobrir Primavera e as cidades da região, com atendimento online e visitas programadas." },
    ],
  },
  {
    servico: "assessoria-de-marketing",
    cidade: "mato-grosso",
    titulo: "Agência de marketing para o interior de Mato Grosso",
    metaTitulo: "Agência de Marketing no Interior de MT | Sinop e Região · Yide",
    metaDescricao: "Agência de marketing digital para empresas do interior de Mato Grosso: Sinop, Sorriso, Rondonópolis, Primavera do Leste, Tangará e região, com metas de venda.",
    resposta: "A Yide é uma agência de marketing digital de Cuiabá que atende empresas do interior de Mato Grosso, como Sinop, Sorriso, Lucas do Rio Verde, Rondonópolis, Primavera do Leste, Tangará da Serra e Barra do Garças. Um time só cuida de anúncios, redes sociais, vídeos, site e WhatsApp com IA, com reuniões online e visitas programadas.",
    contexto: [
      "No interior, a venda depende de confiança e da safra. O marketing que funciona mostra a empresa de verdade, alcança a cidade e a região ao redor com anúncios por raio e organiza as negociações no WhatsApp para nenhum contato se perder. A Yide já atende empresas fora da capital, como a Encantamo Gastronomia, em Primavera do Leste.",
      "O acompanhamento é online, com reuniões por vídeo e relatório mensal. Planejamento e gravações acontecem em visitas programadas, e a equipe em Cuiabá fica a poucas horas das principais cidades do estado.",
    ],
    focos: [
      "Anúncios por cidade e por raio no Google e no Instagram",
      "Conteúdo e vídeos gravados em visitas programadas",
      "CRM com IA no WhatsApp para negociações longas",
      "Calendário de campanhas que acompanha a safra",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Mato Grosso?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "Quais cidades do interior a Yide atende?", resposta: "Todo o estado, com atenção a Sinop, Sorriso, Lucas do Rio Verde, Rondonópolis, Primavera do Leste, Tangará da Serra, Barra do Garças e Cáceres." },
      { pergunta: "Empresa do interior consegue vender pela internet?", resposta: "Consegue. Com anúncios por raio, WhatsApp organizado e conteúdo que mostra a empresa, o interior vende para a cidade, para a região e para fora do estado." },
    ],
  },
  // ---------------------------------------------------------------- Salvador: agência de marketing
  {
    servico: "assessoria-de-marketing",
    cidade: "salvador",
    titulo: "Agência de marketing digital em Salvador",
    metaTitulo: "Agência de Marketing Digital em Salvador (BA) | Tráfego · Yide",
    metaDescricao: "Agência de marketing digital em Salvador com equipe presencial: anúncios, redes sociais, vídeos, site e WhatsApp com IA, com metas de venda todo mês.",
    resposta: "A Yide é uma agência de marketing digital com equipe presencial em Salvador. Um time só cuida de planejamento, anúncios no Google e no Instagram, redes sociais, vídeos gravados na sua empresa, site e atendimento no WhatsApp com IA, com metas de conversas e vendas acompanhadas todo mês.",
    contexto: [
      "Salvador é a maior cidade do Nordeste em população, com uma disputa forte no digital: clínicas na Pituba e no Itaigara, restaurantes no Rio Vermelho e na Barra, turismo, hotelaria e prestadores de serviço em toda a cidade. O que faz diferença é medir: cada ação precisa mostrar quantas conversas trouxe e quantas viraram venda.",
      "A equipe presencial da Yide em Salvador faz reuniões e grava na sua empresa, e o acompanhamento diário acontece pelo sistema da Yide, com o Lyide organizando o WhatsApp e mostrando de qual anúncio veio cada cliente.",
    ],
    focos: [
      "Planejamento com metas de conversas e vendas",
      "Anúncios no Google e no Instagram por bairro e por raio",
      "Redes sociais e vídeos gravados na sua empresa",
      "WhatsApp com IA (Lyide) e relatório mensal",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Salvador?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "A Yide tem equipe em Salvador?", resposta: "Sim. A Yide tem equipe presencial em Salvador para reuniões e gravações, além do acompanhamento online." },
      { pergunta: "Vocês atendem Lauro de Freitas e Camaçari?", resposta: "Sim. A equipe atende Salvador e a região metropolitana, e os anúncios podem cobrir as cidades vizinhas." },
    ],
  },
  // ---------------------------------------------------------------- Grande Vitória: agência de marketing
  {
    servico: "assessoria-de-marketing",
    cidade: "vitoria",
    titulo: "Agência de marketing digital em Vitória",
    metaTitulo: "Agência de Marketing Digital em Vitória (ES) | Tráfego · Yide",
    metaDescricao: "Agência de marketing digital em Vitória-ES com equipe presencial: anúncios, redes sociais, vídeos, site e WhatsApp com IA, com metas de venda todo mês.",
    resposta: "A Yide é uma agência de marketing digital com equipe presencial na Grande Vitória. Um time só cuida de planejamento, anúncios no Google e no Instagram, redes sociais, vídeos gravados na sua empresa, site e atendimento no WhatsApp com IA, com metas de conversas e vendas acompanhadas todo mês.",
    contexto: [
      "Em Vitória, a concorrência no digital é alta: clínicas na Praia do Canto, restaurantes em Jardim da Penha, imobiliárias na Enseada do Suá e escritórios no Centro disputam o mesmo cliente no Instagram e no Google. O que faz diferença é medir: cada ação precisa mostrar quantas conversas trouxe e quantas viraram venda.",
      "A equipe presencial da Yide na Grande Vitória faz reuniões e grava na sua empresa, e o acompanhamento diário acontece pelo sistema da Yide, com o Lyide organizando o WhatsApp e mostrando de qual anúncio veio cada cliente.",
    ],
    focos: [
      "Planejamento com metas de conversas e vendas",
      "Anúncios no Google e no Instagram para Vitória e região",
      "Redes sociais e vídeos gravados na sua empresa",
      "WhatsApp com IA (Lyide) e relatório mensal",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Vitória?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "A Yide tem equipe em Vitória?", resposta: "Sim. A Yide tem equipe presencial na Grande Vitória para reuniões e gravações, além do acompanhamento online." },
      { pergunta: "Vocês atendem Vila Velha, Serra e Cariacica?", resposta: "Sim. A equipe atende toda a Grande Vitória, e os anúncios podem cobrir as cidades vizinhas." },
    ],
  },
  {
    servico: "assessoria-de-marketing",
    cidade: "vila-velha",
    titulo: "Agência de marketing digital em Vila Velha",
    metaTitulo: "Agência de Marketing Digital em Vila Velha (ES) | Tráfego · Yide",
    metaDescricao: "Agência de marketing digital em Vila Velha-ES com equipe presencial: anúncios, redes sociais, vídeos, site e WhatsApp com IA, com metas de venda.",
    resposta: "A Yide é uma agência de marketing digital com equipe presencial em Vila Velha e na Grande Vitória. Cuidamos de anúncios no Google e no Instagram, redes sociais, vídeos gravados na sua empresa, site e atendimento no WhatsApp com IA, com metas de conversas e vendas acompanhadas todo mês.",
    contexto: [
      "Vila Velha é a cidade mais populosa do Espírito Santo, com comércio forte da Praia da Costa à Glória, moda e confecção, clínicas e muitos bares e restaurantes. Para quem vende ali, o marketing precisa falar com o bairro e com a Grande Vitória ao mesmo tempo, com anúncios por raio e conteúdo que mostra a empresa de verdade.",
      "A equipe presencial grava na sua empresa e faz as reuniões, e o acompanhamento diário acontece pelo sistema da Yide, com o Lyide organizando o WhatsApp e mostrando de qual anúncio veio cada cliente.",
    ],
    focos: [
      "Planejamento com metas de conversas e vendas",
      "Anúncios por bairro e por raio na Grande Vitória",
      "Redes sociais e vídeos gravados na sua empresa",
      "WhatsApp com IA (Lyide) e relatório mensal",
    ],
    faq: [
      { pergunta: "Quanto custa uma agência de marketing em Vila Velha?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, e a verba de anúncios é paga à parte, direto ao Google e à Meta. No diagnóstico gratuito indicamos o plano para o seu momento." },
      { pergunta: "A Yide atende presencialmente em Vila Velha?", resposta: "Sim. A equipe presencial da Yide na Grande Vitória faz reuniões e gravações em Vila Velha." },
      { pergunta: "Vocês fazem tráfego pago e social media juntos?", resposta: "Sim. Anúncios, redes sociais, vídeos e atendimento ficam no mesmo time, com um relatório só de conversas e vendas." },
    ],
  },
  // ---------------------------------------------------------------- Fase 2: mais praças
  {
    servico: "audiovisual",
    cidade: "vitoria",
    titulo: "Videomaker em Vitória e Vila Velha",
    metaTitulo: "Videomaker em Vitória e Vila Velha (ES) | Reels · Yide",
    metaDescricao: "Videomaker na Grande Vitória: roteiro, gravação na sua empresa e edição de reels e vídeos para anúncios. Equipe presencial em Vitória e Vila Velha.",
    resposta: "A Yide tem videomaker na Grande Vitória para gravar na sua empresa em Vitória, Vila Velha e região. Fazemos roteiro, gravação e edição de reels, stories e vídeos para anúncios, pensados para vender e não só para aparecer.",
    contexto: [
      "Vídeo gravado no lugar de verdade, com a equipe e os clientes da empresa, passa mais confiança que imagem de banco. Por isso a gravação acontece no seu espaço, seja uma clínica na Praia do Canto, uma loja na Glória ou um restaurante na Praia da Costa.",
      "Cada gravação já sai planejada para o mês: vídeos para o feed, cortes para stories e versões para anúncio. Os que performam melhor no Instagram viram campanha, e o resultado é medido em conversas no WhatsApp.",
    ],
    focos: [
      "Roteiro com gancho, oferta e chamada para o WhatsApp",
      "Gravação na sua empresa em Vitória, Vila Velha e região",
      "Edição de reels, stories e vídeos para anúncios",
      "Depoimentos de clientes e vídeos de case",
    ],
    faq: [
      { pergunta: "Quanto custa um videomaker em Vitória?", resposta: "Depende da quantidade de gravações e vídeos por mês. Os planos da Yide começam em R$ 1.000; no diagnóstico gratuito montamos o pacote para o seu negócio." },
      { pergunta: "Vocês gravam em Vila Velha, Serra e Cariacica?", resposta: "Sim. A equipe presencial atende toda a Grande Vitória." },
      { pergunta: "Preciso ter roteiro pronto?", resposta: "Não. A Yide escreve o roteiro com você e dirige quem aparece no vídeo durante a gravação." },
    ],
  },
  {
    servico: "criacao-de-sites",
    cidade: "vitoria",
    titulo: "Criação de sites em Vitória e Vila Velha",
    metaTitulo: "Criação de Sites em Vitória e Vila Velha (ES) · Yide Digital",
    metaDescricao: "Criação de sites e landing pages na Grande Vitória: rápidos no celular, prontos para o Google e ligados ao WhatsApp e ao CRM.",
    resposta: "A Yide cria sites e landing pages para empresas de Vitória e Vila Velha, rápidos no celular, prontos para aparecer no Google e com o WhatsApp sempre à vista. Cada página já nasce ligada às tags de anúncio e ao CRM.",
    contexto: [
      "Quem procura um serviço na Grande Vitória normalmente pesquisa no celular e compara duas ou três empresas antes de chamar. O site precisa abrir rápido, mostrar o que a empresa faz e onde fica, e levar direto para a conversa.",
      "Também cuidamos do SEO local: páginas por serviço, dados de contato iguais aos do Google Maps e textos que respondem as dúvidas do cliente. Assim o site ajuda a aparecer para quem busca em Vitória, Vila Velha, Serra e Cariacica.",
    ],
    focos: [
      "Site institucional e landing pages de campanha",
      "Abertura rápida no celular e botão de WhatsApp à vista",
      "SEO local para Vitória, Vila Velha e região",
      "Tags de anúncio e CRM conectados",
    ],
    faq: [
      { pergunta: "Quanto custa criar um site em Vitória?", resposta: "Depende do tamanho e das integrações. Os sites da Yide começam em R$ 1.500; no diagnóstico passamos o valor fechado para o seu projeto." },
      { pergunta: "Vocês fazem reunião presencial?", resposta: "Sim. A equipe na Grande Vitória faz a reunião de briefing e a entrega presencialmente, se você preferir." },
      { pergunta: "O site aparece no Google?", resposta: "Ele sai com a parte técnica de SEO, sitemap e Search Console prontos. Para subir em buscas disputadas, conteúdo e Perfil da Empresa no Google também contam." },
    ],
  },
  {
    servico: "seo-google",
    cidade: "vitoria",
    titulo: "Google Meu Negócio e SEO em Vitória e Vila Velha",
    metaTitulo: "Google Meu Negócio e SEO em Vitória e Vila Velha · Yide",
    metaDescricao: "Otimização do Google Meu Negócio e SEO na Grande Vitória: apareça no Maps, ganhe avaliações e seja citado pelas IAs. Equipe presencial no ES.",
    resposta: "A Yide otimiza o Google Meu Negócio, hoje Perfil da Empresa no Google, e o site de empresas de Vitória e Vila Velha para aparecerem no Maps e nas primeiras buscas da região. Também cuidamos das avaliações e do conteúdo que as IAs usam para recomendar empresas.",
    contexto: [
      "Na Grande Vitória as cidades são coladas, e o Google mostra no mapa as empresas mais próximas de quem pesquisa. Um perfil completo, com a categoria certa, fotos atualizadas e avaliações recentes, é o que coloca a empresa no bloco de três resultados do Maps.",
      "Organizamos o perfil, montamos uma rotina para pedir avaliação aos clientes e deixamos o site com os mesmos dados de nome, endereço e telefone. Essa consistência ajuda no Google e nas respostas do ChatGPT e do Gemini.",
    ],
    focos: [
      "Perfil da Empresa no Google completo e verificado",
      "Rotina de avaliações e respostas",
      "Site com páginas por serviço e bairro",
      "Presença em diretórios e conteúdo para as IAs",
    ],
    faq: [
      { pergunta: "Como aparecer no Google Maps em Vila Velha?", resposta: "Perfil verificado no endereço certo, categoria correta, avaliações frequentes e respondidas, fotos atualizadas e site com os mesmos dados." },
      { pergunta: "Em quanto tempo melhora a posição?", resposta: "Ajustes no perfil costumam aparecer em algumas semanas. Buscas disputadas levam de três a seis meses de constância." },
      { pergunta: "Vale a pena responder avaliação negativa?", resposta: "Sim, sempre com educação e oferecendo solução. Quem lê a resposta avalia mais o cuidado da empresa do que a nota isolada." },
    ],
  },
  {
    servico: "delivery-ifood",
    cidade: "vitoria",
    titulo: "Gestão de iFood e delivery em Vitória e Vila Velha",
    metaTitulo: "Gestão de iFood e Delivery em Vitória e Vila Velha · Yide",
    metaDescricao: "Gestão de iFood e delivery na Grande Vitória: cardápio, fotos, ranking no app, anúncios na hora da fome e pedidos direto no WhatsApp.",
    resposta: "A Yide cuida do delivery de restaurantes de Vitória e Vila Velha: cardápio e fotos no iFood, posição no app, anúncios na hora da fome e um canal próprio de pedidos pelo WhatsApp, para depender menos da comissão do aplicativo.",
    contexto: [
      "Na Grande Vitória a concorrência no iFood é grande, principalmente perto das praias e dos bairros de escritório. Foto boa, cardápio enxuto, tempo de entrega cumprido e nota alta fazem o restaurante aparecer antes dos outros no app.",
      "Ao mesmo tempo, montamos o pedido direto: cliente que já comprou pelo app recebe motivo para pedir pelo WhatsApp da casa. É o mesmo método que usamos com restaurantes de Cuiabá, como o Nazca Sushi e o Kai Poke.",
    ],
    focos: [
      "Cardápio, fotos e descrições que vendem no iFood",
      "Acompanhamento de nota, atrasos e cancelamentos",
      "Anúncios na hora da fome para o raio de entrega",
      "Pedidos diretos no WhatsApp com menos comissão",
    ],
    faq: [
      { pergunta: "Vocês atendem restaurantes em Vila Velha?", resposta: "Sim. Atendemos Vitória, Vila Velha e a Grande Vitória, com equipe presencial para fotos e reuniões." },
      { pergunta: "Dá para sair do iFood?", resposta: "Não precisa sair. O app é ótimo para trazer cliente novo; a ideia é usar como vitrine e fazer o cliente voltar pelo seu canal." },
      { pergunta: "Vocês fazem as fotos dos pratos?", resposta: "Sim. A equipe faz as fotos no seu restaurante, pensadas para o tamanho da tela do aplicativo." },
    ],
  },
  {
    servico: "delivery-ifood",
    cidade: "varzea-grande",
    titulo: "Gestão de iFood e delivery em Várzea Grande",
    metaTitulo: "Gestão de iFood e Delivery em Várzea Grande · Yide Digital",
    metaDescricao: "Gestão de iFood e delivery em Várzea Grande: cardápio, fotos, ranking no app, anúncios e pedidos direto no WhatsApp. A Yide fica ao lado.",
    resposta: "A Yide cuida do delivery de restaurantes de Várzea Grande: cardápio e fotos no iFood, posição no app, anúncios para o raio de entrega e um canal próprio de pedidos pelo WhatsApp. Estamos do outro lado da ponte e vamos até você.",
    contexto: [
      "Muito restaurante de Várzea Grande atende também parte de Cuiabá, e o raio de entrega define quem vê a loja no app. Ajustamos cardápio, tempo de preparo e área de entrega para não perder nota com atraso e manter a loja bem posicionada.",
      "Junto com o iFood montamos o pedido direto pelo WhatsApp, para o cliente que já conhece a casa pedir sem a comissão do aplicativo. É o método que usamos com o Nazca Sushi e o Kai Poke em Cuiabá.",
    ],
    focos: [
      "Cardápio e fotos feitos para o aplicativo",
      "Raio de entrega e tempo de preparo ajustados",
      "Anúncios na hora da fome em Várzea Grande",
      "Pedidos diretos no WhatsApp",
    ],
    faq: [
      { pergunta: "Vocês vão até o restaurante em Várzea Grande?", resposta: "Sim. Fazemos reunião e fotos presencialmente, a poucos minutos da nossa sede." },
      { pergunta: "Vale entregar em Cuiabá também?", resposta: "Depende do tempo de entrega. Se o pedido chega quente e no prazo, ampliar o raio traz mais pedidos; se atrasa, derruba a nota." },
      { pergunta: "Quanto custa a gestão de delivery?", resposta: "Os planos da Yide começam em R$ 1.000 por mês, com a verba de anúncios à parte." },
    ],
  },
  {
    servico: "gestao-de-trafego",
    cidade: "rondonopolis",
    titulo: "Agência de tráfego pago em Rondonópolis",
    metaTitulo: "Agência de Tráfego Pago em Rondonópolis | Google e Meta · Yide",
    metaDescricao: "Gestão de tráfego pago em Rondonópolis: anúncios no Google, Instagram e Facebook para empresas do sul de Mato Grosso, com foco em vendas.",
    resposta: "A Yide faz a gestão de tráfego pago para empresas de Rondonópolis, com anúncios no Google, no Instagram e no Facebook. Somos de Cuiabá, atendemos por vídeo e fazemos visitas programadas, com foco em conversas no WhatsApp e custo por cliente.",
    contexto: [
      "Rondonópolis é polo do sul de Mato Grosso: entroncamento de rodovias e ferrovia, com revendas agrícolas, transportadoras e comércio que atende cidades vizinhas. Para quem vende para outras empresas, a pesquisa no Google pega o comprador que procura fornecedor; para o varejo, o Instagram com oferta clara funciona melhor.",
      "O calendário segue a safra. Revendas e concessionárias sentem o ciclo de plantio e colheita, e ajustamos verba e mensagem para essas janelas, sem copiar receita de capital.",
    ],
    focos: [
      "Campanhas por cidade e raio no sul de MT",
      "Google para quem procura fornecedor",
      "Instagram e Facebook para o varejo local",
      "Calendário alinhado à safra",
    ],
    faq: [
      { pergunta: "A Yide atende empresas de Rondonópolis?", resposta: "Sim. Atendemos por vídeo, com acompanhamento 24 horas pelo sistema, e fazemos visitas programadas para planejamento e gravação." },
      { pergunta: "Dá para anunciar para cidades vizinhas?", resposta: "Sim. A campanha pode cobrir Rondonópolis e as cidades que compram de você, com mensagens diferentes por região." },
      { pergunta: "Quanto investir em anúncio no interior?", resposta: "Para negócios locais, é comum começar com R$ 20 a R$ 50 por dia de verba. A gestão da Yide começa em R$ 1.000 por mês." },
    ],
  },
  {
    servico: "gestao-de-trafego",
    cidade: "sinop",
    titulo: "Agência de tráfego pago em Sinop",
    metaTitulo: "Agência de Tráfego Pago em Sinop | Google e Meta Ads · Yide",
    metaDescricao: "Gestão de tráfego pago em Sinop e no norte de Mato Grosso: anúncios no Google, Instagram e Facebook com foco em conversas e vendas.",
    resposta: "A Yide faz a gestão de tráfego pago para empresas de Sinop e do norte de Mato Grosso, com anúncios no Google, no Instagram e no Facebook. Atendemos por vídeo, com visitas programadas, e medimos quanto custa cada conversa e cada venda.",
    contexto: [
      "Sinop cresce rápido e atende toda a região norte do estado pela BR-163. Muita empresa da cidade vende também para Sorriso, Lucas do Rio Verde e cidades menores, então a campanha precisa decidir com clareza onde anunciar e com qual oferta.",
      "Construção civil, revendas agrícolas, clínicas e escolas estão entre os segmentos que mais crescem. Para cada um, ajustamos o canal: Google para quem procura o serviço, Instagram para gerar desejo e lembrar da marca.",
    ],
    focos: [
      "Campanhas para Sinop e cidades do norte de MT",
      "Google para quem procura o serviço",
      "Instagram para varejo, clínicas e escolas",
      "Relatório de custo por conversa e por venda",
    ],
    faq: [
      { pergunta: "A Yide atende Sinop?", resposta: "Sim. Atendemos por vídeo e com visitas programadas para planejamento e gravação." },
      { pergunta: "Vale anunciar também em Sorriso e Lucas?", resposta: "Se você entrega ou atende essas cidades, vale, com mensagens específicas para cada uma." },
      { pergunta: "Em quanto tempo vejo resultado?", resposta: "As primeiras conversas costumam chegar na primeira semana. O custo por cliente melhora nas semanas seguintes." },
    ],
  },
  {
    servico: "redes-sociais",
    cidade: "rondonopolis",
    titulo: "Social media em Rondonópolis",
    metaTitulo: "Social Media em Rondonópolis | Gestão de Instagram · Yide",
    metaDescricao: "Gestão de Instagram e redes sociais para empresas de Rondonópolis, com conteúdo que gera conversas no WhatsApp e vendas.",
    resposta: "A Yide faz a gestão das redes sociais de empresas de Rondonópolis, com planejamento, artes, legendas e vídeos. Atendemos por vídeo e programamos visitas para gravar na sua empresa.",
    contexto: [
      "No interior, a confiança vem de conhecer quem está por trás da empresa. Mostrar a equipe, a loja e clientes da cidade gera mais conversa que post genérico. Planejamos o mês com essas pautas e com as datas que movem o comércio local.",
      "Os posts que engajam viram anúncio para alcançar quem ainda não segue a empresa em Rondonópolis e na região, e medimos o resultado em conversas no WhatsApp.",
    ],
    focos: [
      "Calendário mensal aprovado por você",
      "Gravações programadas na sua empresa",
      "Reels e stories com chamada para o WhatsApp",
      "Melhores posts transformados em anúncio",
    ],
    faq: [
      { pergunta: "Como vocês gravam se ficam em Cuiabá?", resposta: "Programamos visitas para gravar vários vídeos de uma vez e completamos com conteúdo que a sua equipe grava com o nosso roteiro." },
      { pergunta: "Quanto custa um social media em Rondonópolis?", resposta: "Os planos da Yide começam em R$ 1.000 por mês. O valor depende da quantidade de posts e de gravações." },
      { pergunta: "Quem aprova os posts?", resposta: "Você aprova tudo pelo sistema da Yide antes de publicar." },
    ],
  },
  // ---------------------------------------------------------------- Salvador: mais serviços
  {
    servico: "criacao-de-sites",
    cidade: "salvador",
    titulo: "Criação de sites em Salvador",
    metaTitulo: "Criação de Sites em Salvador | Sites e Landing Pages · Yide",
    metaDescricao: "Criação de sites e landing pages em Salvador: rápidos no celular, prontos para o Google e ligados ao WhatsApp e ao CRM. Equipe presencial na cidade.",
    resposta: "A Yide cria sites e landing pages para empresas de Salvador, rápidos no celular, prontos para aparecer no Google e com o WhatsApp sempre à vista. Temos equipe presencial em Salvador e cada página já nasce ligada às tags de anúncio e ao CRM.",
    contexto: [
      "Salvador é grande e espalhada, e quem procura um serviço quer saber logo se a empresa atende o seu bairro. Por isso o site mostra com clareza onde a empresa fica, que regiões atende e como chamar, seja na Pituba, no Itaigara, na Barra ou na Paralela.",
      "Para turismo e gastronomia, o site também precisa funcionar para quem está chegando na cidade e pesquisa pelo celular. Página rápida, fotos reais e botão de WhatsApp fazem a diferença entre a reserva e o clique no concorrente.",
    ],
    focos: [
      "Site institucional e landing pages de campanha",
      "Abertura rápida no celular e WhatsApp à vista",
      "SEO local por bairro e região de Salvador",
      "Tags de anúncio e CRM conectados",
    ],
    faq: [
      { pergunta: "Quanto custa criar um site em Salvador?", resposta: "Depende do tamanho e das integrações. Os sites da Yide começam em R$ 1.500; no diagnóstico gratuito passamos o valor fechado." },
      { pergunta: "Vocês têm equipe em Salvador?", resposta: "Sim. Temos equipe presencial em Salvador para reuniões e gravações, além do acompanhamento online." },
      { pergunta: "O site já sai pronto para o Google?", resposta: "Sim, com SEO técnico, sitemap e Search Console configurados. Para buscas disputadas, conteúdo e Perfil da Empresa no Google também contam." },
    ],
  },
  {
    servico: "audiovisual",
    cidade: "salvador",
    titulo: "Videomaker em Salvador",
    metaTitulo: "Videomaker em Salvador | Gravação de Vídeos e Reels · Yide",
    metaDescricao: "Videomaker em Salvador: roteiro, gravação na sua empresa e edição de reels e vídeos para anúncios, com equipe presencial na cidade.",
    resposta: "A Yide tem videomaker em Salvador para gravar na sua empresa. Fazemos roteiro, gravação e edição de reels, stories e vídeos para anúncios, pensados para gerar conversas no WhatsApp e vendas.",
    contexto: [
      "Salvador tem cenário e luz que valorizam o vídeo, mas o que vende é mostrar o negócio de verdade: a equipe, o espaço, o produto e os clientes. A gravação acontece no seu lugar e cada sessão já rende o conteúdo do mês.",
      "Para turismo, bares e restaurantes, planejamos gravações antes da alta temporada e do Carnaval, para os vídeos estarem prontos quando a procura sobe.",
    ],
    focos: [
      "Roteiro com gancho, oferta e chamada para o WhatsApp",
      "Gravação na sua empresa em Salvador",
      "Edição de reels, stories e vídeos para anúncios",
      "Calendário de gravações por temporada",
    ],
    faq: [
      { pergunta: "Quanto custa um videomaker em Salvador?", resposta: "Depende da quantidade de gravações e vídeos por mês. Os planos da Yide começam em R$ 1.000; no diagnóstico montamos o pacote." },
      { pergunta: "Vocês gravam eventos também?", resposta: "Sim. A Yide também faz fotos e vídeos de eventos de empresa, com entrega rápida para as redes." },
      { pergunta: "Preciso aparecer nos vídeos?", resposta: "Ajuda, mas não é obrigatório. A equipe dirige quem aparece e também grava produto, espaço e clientes." },
    ],
  },
  {
    servico: "seo-google",
    cidade: "salvador",
    titulo: "Google Meu Negócio e SEO em Salvador",
    metaTitulo: "Google Meu Negócio e SEO em Salvador | Apareça no Maps · Yide",
    metaDescricao: "Otimização do Google Meu Negócio e SEO em Salvador: apareça no Maps, ganhe avaliações e seja citado pelas IAs. Equipe presencial na cidade.",
    resposta: "A Yide otimiza o Google Meu Negócio, hoje Perfil da Empresa no Google, e o site de empresas de Salvador para aparecerem no Maps e nas primeiras buscas da cidade, cuidando também das avaliações e do conteúdo que as IAs usam para recomendar empresas.",
    contexto: [
      "Em uma cidade do tamanho de Salvador, o Google mostra no mapa as empresas mais próximas de quem pesquisa. Perfil completo, categoria certa, fotos reais e avaliações recentes colocam a empresa no bloco de três resultados do bairro.",
      "Para negócios ligados ao turismo, o perfil também precisa estar pronto para quem vem de fora: horário atualizado em feriados, fotos do ambiente e respostas às avaliações em tom cuidadoso.",
    ],
    focos: [
      "Perfil da Empresa no Google completo e verificado",
      "Rotina de avaliações e respostas",
      "Site com páginas por serviço e bairro",
      "Presença em diretórios e conteúdo para as IAs",
    ],
    faq: [
      { pergunta: "Como aparecer no Google Maps em Salvador?", resposta: "Perfil verificado no endereço certo, categoria correta, avaliações frequentes e respondidas, fotos atualizadas e site com os mesmos dados." },
      { pergunta: "Em quanto tempo aparece resultado?", resposta: "Ajustes no perfil aparecem em algumas semanas. Buscas disputadas levam de três a seis meses de constância." },
      { pergunta: "Vocês atendem Lauro de Freitas?", resposta: "Sim. A equipe atende Salvador e a região metropolitana." },
    ],
  },
];

export function paginaLocal(servico: string, cidade: string): PaginaLocal | null {
  return PAGINAS_LOCAIS.find((p) => p.servico === servico && p.cidade === cidade) ?? null;
}

export function paginasLocaisDoServico(servico: string): PaginaLocal[] {
  return PAGINAS_LOCAIS.filter((p) => p.servico === servico);
}

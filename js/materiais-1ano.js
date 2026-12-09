/* Materiais gratuitos na internet para o 1º ano (v0.16) · sugestão do app.
   REGRA: só entram links que a equipe do app abriu e conferiu (existe, é gratuito e o conteúdo corresponde ao que está descrito).
   Só fontes federais ou públicas de ensino e pesquisa: MEC, CAPES/eduCAPES, IBGE, Fiocruz, Instituto Butantan, ANA, Embrapa,
   universidades públicas e institutos federais. NUNCA material de prefeituras ou secretarias municipais (Verônica, 09/12/2026).
   Campos: titulo, fonte, url, tipo ("Atividade para imprimir", "Livro ilustrado", "Guia do professor", "Coletânea de atividades"),
   para ("turma" = usar com as crianças, "professor" = leitura para planejar), uso (como aproveitar), cuidado (opcional),
   habs (habilidades em que o material ajuda), conferido (data em que o link foi aberto). */
window.MATERIAIS_1ANO = [
  {
    id: "ibge-estat", titulo: "Vamos Contar: 20 propostas do IBGE para trabalhar com Educação Estatística", fonte: "IBGE · IBGEeduca (2015)",
    url: "https://educa.ibge.gov.br/templates/ibge_educa/recursos/vamoscontar_atividades.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Planos de aula prontos. Para o 1º ano: “Contando as pessoas que moram em nossa casa” (cada criança faz um gráfico de quem mora com ela), “Construindo gráficos com blocos de montar” e, da Educação Infantil, “Nossas diversões” (votação de brincadeiras com contagem no mural).",
    cuidado: "Na atividade das famílias, acolha todas as configurações familiares e não exponha quem não quiser contar.",
    habs: ["EF01MA01", "EF01MA02", "EF01MA03", "EF01MA04", "EF01MA21", "EF01MA22", "EF01HI01", "EF01HI02", "EF01HI07"],
    conferido: "2026-12-04"
  },
  {
    id: "ibge-geo", titulo: "Vamos Contar: propostas do IBGE para trabalhar com Geografia", fonte: "IBGE · IBGEeduca (2017)",
    url: "https://educa.ibge.gov.br/templates/ibge_educa/recursos/vamoscontar_atividades_geo.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Planos de aula: “Iniciação à alfabetização cartográfica” (desenhar o caminho de casa até a escola), “Criando mapas de caça ao tesouro”, “Ampliando a ideia de lugar” (casa, rua, bairro, cidade) e, da Educação Infantil, “Localizando-me no espaço” (frente, atrás, direita, esquerda) e “Mapeando meu corpo”.",
    habs: ["EF01GE08", "EF01GE09", "EF01GE01", "EF01GE01MESQ", "EF01GE02MESQ", "EF01MA11", "EF01MA12", "EF15AR10", "EF01CI02"],
    conferido: "2026-12-04"
  },
  {
    id: "fiocruz-corpo", titulo: "Afinal, o que houve com meu corpo?", fonte: "Fiocruz · Museu da Vida (2011)",
    url: "https://museudavida.fiocruz.br/images/Publicacoes_Educacao/PDFs/afinaloquehouvecommeucorpo.pdf",
    tipo: "Livro ilustrado", para: "turma",
    uso: "História ilustrada para crianças de 5 a 8 anos: Ana visita o cérebro, o coração, os pulmões, o estômago, os ossos e as defesas do corpo para descobrir por que está se sentindo mal. Boa para leitura em voz alta, em capítulos, e para desenhar e nomear partes do corpo.",
    habs: ["EF01CI02", "EF01CI03", "EF12EF12"],
    conferido: "2026-12-04"
  },
  {
    id: "butantan-maos", titulo: "Livreto de atividades: higienização das mãos", fonte: "Instituto Butantan · Museu de Microbiologia",
    url: "https://butantan.gov.br/assets/arquivos/Atracoes/museu_de_microbiologia/materiais_educativos/livretos/Livreto%20higieniza%C3%A7%C3%A3o%20das%20m%C3%A3os.pdf",
    tipo: "Atividade para imprimir", para: "turma",
    uso: "Passo a passo ilustrado para lavar as mãos, desenhos para colorir e jogo dos 7 erros. Os passos viram uma sequência para as crianças ordenarem (ligação com algoritmos).",
    cuidado: "O texto e as cruzadinhas são para leitores maiores: use as ilustrações e leia você as partes escolhidas.",
    habs: ["EF01CI03", "EF01CO02", "EF01CO03"],
    conferido: "2026-12-04"
  },
  {
    id: "ifgoiano-pc", titulo: "Pensamento Computacional na Educação Infantil: atividades lúdicas desplugadas", fonte: "Instituto Federal Goiano (produto educacional, eduCAPES)",
    url: "https://educapes.capes.gov.br/bitstream/capes/983985/2/Pensamento%20Computacional%20da%20Educa%c3%a7%c3%a3o%20Infantil.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "Atividades sem computador: ordenar as etapas de escovar os dentes, contar a rotina do dia em sequência, labirinto com cartas de direção, “caminho mágico” com setas no chão (planejar, testar e corrigir), mapa do tesouro, padrões com música e com blocos.",
    cuidado: "Foi feito para a pré-escola: no 1º ano, aumente o desafio (caminhos mais longos, a criança cria as setas para o colega).",
    habs: ["EF01CO01", "EF01CO02", "EF01CO03", "EF01CO05", "EF01MA01MESQ", "EF01MA10", "EF01MA11", "EF01CI03", "EF01GE09"],
    conferido: "2026-12-04"
  },
  {
    id: "ufam-cantigas", titulo: "Cantigas de roda: brincando com os movimentos", fonte: "Universidade Federal do Amazonas · Faculdade de Artes",
    url: "https://edoc.ufam.edu.br/bitstream/123456789/11600/8/%5bCartilha%5d%20Cantigas%20de%20roda%20-%20impresso.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "16 cantigas com letra e sequências de movimento no pulso (palmas, batidas, pausas), como “A canoa virou”, “Pirulito que bate, bate”, “Borboletinha” e “O sapo não lava o pé”. Serve para cantar, marcar o ritmo e depois registrar a letra no cartaz.",
    cuidado: "Leia as letras antes e escolha as que a turma e as famílias reconhecem; acolha também as cantigas que vierem de casa.",
    habs: ["EF01LP16", "EF01LP18", "EF01LP19", "EF12LP07", "EF12LP19", "EF12EF11", "EF15AR13", "EF15AR14", "EF01ERERMESQ03"],
    conferido: "2026-12-04"
  },
  {
    id: "ufg-erer", titulo: "Práticas docentes fortalecedoras da autoestima e promotoras da igualdade racial entre crianças", fonte: "Universidade Federal de Goiás · CEPAE (produto educacional, eduCAPES, 2025)",
    url: "https://educapes.capes.gov.br/bitstream/capes/983893/2/Pr%c3%a1ticas%20docentes%20fortalecedoras%20da%20autoestima%20e%20promotoras%20da%20igualdade%20racial.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "Ideias para o começo do ano: alfabeto com os nomes e fotos da turma, crachás e chamada com fotos, calendário de aniversários, espelho e autorretrato, “com quem eu me pareço?” e leitura de livros com personagens negros.",
    cuidado: "Foi testado na pré-escola. Ao falar de África, mostre países e povos diversos (não “a África” como um lugar só) e não reduza a atividade à aparência.",
    habs: ["EF01ER01", "EF01ER02", "EF01ER03", "EF01ERERMESQ01", "EF01HI02MESQ", "EF01HI03MESQ", "EF01LP10", "EF15AR04"],
    conferido: "2026-12-04"
  },
  {
    id: "ana-agua", titulo: "Trilha de aprendizagem sobre água para profissionais da educação", fonte: "ANA · Agência Nacional de Águas e Saneamento Básico",
    url: "https://capacitacao.ana.gov.br/images/Publicacoes%20Educacionais/Trilha_Profisionais_Educacao/Trilha_Profissionais_Educacao_12052026.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Índice de materiais da ANA e de parceiros sobre água, rios e cuidado com o ambiente. Para os anos iniciais, procure “A Água no Planeta para Crianças”, “Vamos Cuidar da Água” e os cadernos com atividades lúdicas; há também cursos gratuitos para o professor.",
    cuidado: "É um índice: os links de cada material ficam dentro do documento. Para o Rio Dona Eugênia, use os textos da escola ou da SEMED.",
    habs: ["EF01CIMESQ01", "EF01GE10", "EF01GE02MESQ", "EF01ERERMESQ02", "EF01ER04"],
    conferido: "2026-12-04"
  }
];

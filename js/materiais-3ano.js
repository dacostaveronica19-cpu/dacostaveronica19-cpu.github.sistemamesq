/* Materiais gratuitos na internet para o 3º ano · sugestão do app.
   REGRA (a mesma do 1º e 2º ano): só entram links que a equipe do app abriu e conferiu (existe, é gratuito e o conteúdo
   corresponde ao que está descrito). Só fontes federais ou públicas de ensino e pesquisa (MEC, CAPES/eduCAPES, IBGE,
   Fiocruz, ANA, Embrapa, universidades públicas e institutos federais), nunca de prefeituras ou secretarias municipais
   (Verônica, 09/12/2026). Sem material conferido, o app não inventa link.
   Campos: titulo, fonte, url, tipo, para ("turma" | "professor"), uso, cuidado (opcional), habs, conferido. */
window.MATERIAIS_3ANO = [
  {
    id: "ibge-estat", titulo: "Vamos Contar: 20 propostas do IBGE para trabalhar com Educação Estatística", fonte: "IBGE · IBGEeduca (2015)",
    url: "https://educa.ibge.gov.br/templates/ibge_educa/recursos/vamoscontar_atividades.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Planos de aula dos anos iniciais que servem ao 3º ano: “Um censo na escola” (pesquisa com tabela e gráfico de colunas), “Construindo gráficos com blocos de montar” e “As crianças nas Grandes Regiões do Brasil” (comparar dados em tabela).",
    cuidado: "Na atividade das famílias, acolha todas as configurações familiares e não exponha quem não quiser contar.",
    habs: ["EF03MA26", "EF03MA27", "EF03MA28", "EF03LP25", "EF03LP26", "EF03CO04", "EF03CO05"],
    conferido: "2026-12-09"
  },
  {
    id: "ibge-geo", titulo: "Vamos Contar: propostas do IBGE para trabalhar com Geografia", fonte: "IBGE · IBGEeduca (2017)",
    url: "https://educa.ibge.gov.br/templates/ibge_educa/recursos/vamoscontar_atividades_geo.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Propostas dos anos iniciais: “Como são feitos os mapas” e “Iniciação à alfabetização cartográfica” (legendas, visão vertical, planta), “Criando mapas de caça ao tesouro” (trajetos com pontos de referência), “Ampliando a ideia de lugar” e “Conhecendo seu município”.",
    cuidado: "Para os dados de Mesquita, use as informações oficiais do município conferidas pela escola; o guia traz o roteiro, não os dados.",
    habs: ["EF03GE06", "EF03GE07", "EF03MA12", "EF03HI09", "EF03HI05MESQ", "EF03GE10MESQ", "EF03GE02MESQ"],
    conferido: "2026-12-09"
  },
  {
    id: "ana-agua", titulo: "Trilha de aprendizagem sobre água para profissionais da educação", fonte: "Agência Nacional de Águas e Saneamento Básico (ANA)",
    url: "https://capacitacao.ana.gov.br/images/Publicacoes%20Educacionais/Trilha_Profisionais_Educacao/Trilha_Profissionais_Educacao_12052026.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "Índice de materiais gratuitos sobre água organizados em quatro temas (água na natureza, água e sociedade, gestão da água, água e futuro), com vídeos, jogos, publicações infantis e ligação com a BNCC. Serve para os usos da água no cotidiano, na agricultura e na geração de energia.",
    cuidado: "É um índice: os links de cada material ficam dentro do documento. Confira a faixa etária de cada item.",
    habs: ["EF03GE09", "EF03GE10", "EF03GE05MESQ", "EF03GE06MESQ", "EF03CI10", "EF03GE04MESQ"],
    conferido: "2026-12-09"
  },
  {
    id: "embrapa-hortalicas", titulo: "Hortaliças para crianças · volume 1 (tomate, alface, batata, chuchu e pepino)", fonte: "Embrapa (2014), acesso aberto, licença CC BY-NC-ND",
    url: "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/982602/2/Hortalica-para-criancas-vol-1.pdf",
    tipo: "Cartilha ilustrada", para: "turma",
    uso: "Texto para crianças sobre de onde vêm e como se plantam hortaliças e que parte da planta comemos. No 3º ano ajuda a falar dos produtos cultivados, do uso do solo e da agricultura familiar, e a ler um texto informativo com autonomia.",
    cuidado: "Termos como carboidratos e vitaminas precisam da mediação do professor.",
    habs: ["EF03GE05", "EF03CI10", "EF03GE09MESQ", "EF35LP17", "EF03LP24"],
    conferido: "2026-12-09"
  },
  {
    id: "ifgoiano-pc", titulo: "Pensamento Computacional na Educação Infantil: atividades lúdicas desplugadas", fonte: "Instituto Federal Goiano (produto educacional, eduCAPES)",
    url: "https://educapes.capes.gov.br/bitstream/capes/983985/2/Pensamento%20Computacional%20da%20Educa%c3%a7%c3%a3o%20Infantil.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "Atividades sem computador de sequência, labirinto com cartas de direção e “caminho mágico” com setas no chão. No 3º ano, acrescente repetição com condição (“ande enquanto a casa estiver livre”) e divida o percurso em partes.",
    cuidado: "Atenção: feito para a Educação Infantil. Aumente bastante a complexidade para o 3º ano.",
    habs: ["EF03CO02", "EF03CO03", "EF03MA12"],
    conferido: "2026-12-09"
  },
  {
    id: "ufam-cantigas", titulo: "Cantigas de roda: brincando com os movimentos", fonte: "Universidade Federal do Amazonas · Faculdade de Artes",
    url: "https://edoc.ufam.edu.br/bitstream/123456789/11600/8/%5bCartilha%5d%20Cantigas%20de%20roda%20-%20impresso.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "Cantigas tradicionais com sequências de movimento no pulso (palmas, batidas, pausas), glossário de movimentos e sugestões para combinar os conjuntos. No 3º ano, as crianças podem criar a própria sequência e ensinar a outra turma.",
    cuidado: "Acolha também as cantigas que vierem de casa.",
    habs: ["EF15AR13", "EF15AR14", "EF15AR15", "EF35EF09", "EF35EF11", "EF35LP28"],
    conferido: "2026-12-09"
  },
  {
    id: "fiocruz-corpo", titulo: "Afinal, o que houve com meu corpo?", fonte: "Fiocruz · Museu da Vida (2011)",
    url: "https://museudavida.fiocruz.br/images/Publicacoes_Educacao/PDFs/afinaloquehouvecommeucorpo.pdf",
    tipo: "Livro ilustrado", para: "turma",
    uso: "História ilustrada para crianças de 5 a 8 anos sobre o corpo e as defesas do corpo. No 3º ano, boa para leitura autônoma em capítulos e para o reconto oral da ideia central.",
    cuidado: "Algumas explicações de biologia precisam da mediação do professor.",
    habs: ["EF35LP03", "EF35LP21", "EF35LP19"],
    conferido: "2026-12-09"
  }
];

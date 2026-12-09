/* Materiais gratuitos na internet para o 2º ano · sugestão do app.
   REGRA (a mesma do 1º ano): só entram links que a equipe do app abriu e conferiu (existe, é gratuito e o conteúdo
   corresponde ao que está descrito). Só fontes federais ou públicas de ensino e pesquisa (MEC, IBGE,
   universidades públicas etc.), nunca de prefeituras ou secretarias municipais (Verônica, 09/12/2026). Sem material conferido, o app não inventa link.
   Campos: titulo, fonte, url, tipo, para ("turma" | "professor"), uso, cuidado (opcional), habs, conferido. */
window.MATERIAIS_2ANO = [
  {
    id: "ibge-estat", titulo: "Vamos Contar: 20 propostas do IBGE para trabalhar com Educação Estatística", fonte: "IBGE · IBGEeduca (2015)",
    url: "https://educa.ibge.gov.br/templates/ibge_educa/recursos/vamoscontar_atividades.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Planos de aula dos anos iniciais: “Um censo na escola”, “Contando as pessoas que moram em nossa casa” (gráfico das famílias), “Construindo gráficos com blocos de montar” e “As crianças nas Regiões do Brasil”.",
    cuidado: "Na atividade das famílias, acolha todas as configurações familiares e não exponha quem não quiser contar.",
    habs: ["EF02MA02", "EF02MA03", "EF02MA22", "EF02MA23", "EF02LP20", "EF02GE01MESQ", "EF02GE01", "EF02CO01"],
    conferido: "2026-12-04"
  },
  {
    id: "ibge-geo", titulo: "Vamos Contar: propostas do IBGE para trabalhar com Geografia", fonte: "IBGE · IBGEeduca (2017)",
    url: "https://educa.ibge.gov.br/templates/ibge_educa/recursos/vamoscontar_atividades_geo.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Propostas de Geografia com mapas, representação do espaço e localização, para adaptar aos lugares de vivência da turma.",
    habs: ["EF02GE08", "EF02GE09", "EF02GE10", "EF02MA13", "EF02GE19MESQ"],
    conferido: "2026-12-04"
  },
  {
    id: "fiocruz-corpo", titulo: "Afinal, o que houve com meu corpo?", fonte: "Fiocruz · Museu da Vida (2011)",
    url: "https://museudavida.fiocruz.br/images/Publicacoes_Educacao/PDFs/afinaloquehouvecommeucorpo.pdf",
    tipo: "Livro ilustrado", para: "turma",
    uso: "História ilustrada para ler com a turma: cérebro e nervos, coração e pulmões, estômago e intestino, defesas do corpo, ossos e movimento, hábitos saudáveis. Boa para o contorno do corpo (partes e funções) e para alimentação e saúde.",
    cuidado: "Algumas explicações de biologia precisam da mediação do professor.",
    habs: ["EF02CIMESQ02", "EF02CIMESQ03", "EF02CIMESQ04"],
    conferido: "2026-12-04"
  },
  {
    id: "ana-agua", titulo: "Trilha de aprendizagem sobre água para profissionais da educação", fonte: "Agência Nacional de Águas e Saneamento Básico (ANA)",
    url: "https://capacitacao.ana.gov.br/images/Publicacoes%20Educacionais/Trilha_Profisionais_Educacao/Trilha_Profissionais_Educacao_12052026.pdf",
    tipo: "Coletânea de atividades", para: "professor",
    uso: "Reúne vídeos curtos sobre uso racional da água (torneira, banho, vazamento), publicações infantis ('A água no planeta para crianças', 'Vamos cuidar da água'), o material 'Água e sustentabilidade' para os anos iniciais e poemas sobre a água.",
    cuidado: "Confira a faixa etária de cada item: vários jogos da coletânea são para os anos finais ou o ensino médio.",
    habs: ["EF02CIMESQ01", "EF02GE11", "EF02CI05", "EF02CIMESQ06", "EF02GE15MESQ", "EF12LP09"],
    conferido: "2026-12-04"
  },
  {
    id: "butantan-maos", titulo: "Livreto de atividades: higienização das mãos", fonte: "Instituto Butantan · Museu de Microbiologia",
    url: "https://butantan.gov.br/assets/arquivos/Atracoes/museu_de_microbiologia/materiais_educativos/livretos/Livreto%20higieniza%C3%A7%C3%A3o%20das%20m%C3%A3os.pdf",
    tipo: "Atividade para imprimir", para: "turma",
    uso: "Atividades sobre micróbios e a lavagem correta das mãos, passo a passo.",
    habs: ["EF02CIMESQ03", "EF02CO02"],
    conferido: "2026-12-04"
  },
  {
    id: "ufg-erer", titulo: "Práticas docentes fortalecedoras da autoestima e promotoras da igualdade racial entre crianças", fonte: "Produto educacional · eduCAPES",
    url: "https://educapes.capes.gov.br/bitstream/capes/983893/2/Pr%c3%a1ticas%20docentes%20fortalecedoras%20da%20autoestima%20e%20promotoras%20da%20igualdade%20racial.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Leitura para planejar as atividades de ERER: práticas que fortalecem a autoestima das crianças negras e combatem estereótipos.",
    habs: ["EF02HI01MESQ", "EF02ERERMESQ01", "EF02ERERMESQ02", "EF02GE02", "EF02ER02"],
    conferido: "2026-12-04"
  },
  {
    id: "ifgoiano-pc", titulo: "Pensamento Computacional na Educação Infantil: atividades lúdicas desplugadas", fonte: "Produto educacional · eduCAPES",
    url: "https://educapes.capes.gov.br/bitstream/capes/983985/2/Pensamento%20Computacional%20da%20Educa%c3%a7%c3%a3o%20Infantil.pdf",
    tipo: "Guia do professor", para: "professor",
    uso: "Ideias de atividades desplugadas de sequência, padrão e comandos que podem ser ampliadas para o 2º ano (mais passos e repetições).",
    cuidado: "Atenção: material feito para a Educação Infantil; aumente a complexidade para o 2º ano.",
    habs: ["EF02CO02", "EF02CO01", "EF02MA10", "EF02MA11", "EF02MA12"],
    conferido: "2026-12-04"
  },
  {
    id: "embrapa-hortalicas", titulo: "Hortaliças para crianças · volume 1 (tomate, alface, batata, chuchu e pepino)", fonte: "Embrapa (2014), acesso aberto, licença CC BY-NC-ND",
    url: "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/982602/2/Hortalica-para-criancas-vol-1.pdf",
    tipo: "Cartilha ilustrada", para: "turma",
    uso: "Texto para crianças sobre de onde vêm e como se plantam hortaliças, que parte da planta comemos (fruto, folha, caule subterrâneo), polinização por abelhas e valor nutritivo. Há os volumes 2 e 3 na mesma página da Embrapa.",
    cuidado: "Termos como carboidratos e vitaminas precisam da mediação do professor.",
    habs: ["EF02CI06", "EF02CI04", "EF02CIMESQ04", "EF02GE07", "EF12LP17"],
    conferido: "2026-12-04"
  }
];

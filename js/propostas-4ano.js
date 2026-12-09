/* Propostas MENSAIS de planejamento do 4º ano. SUGESTÃO DO APP, não é texto oficial. Validar com a equipe pedagógica da SEMED.
   Mesmas regras do 1º ao 3º ano (ver orientacoes/ORIENTACOES.md e relatorio-4ano.md): habilidades do bimestre certo
   (Deliberação CME 41/2022), críticas em foco, ERER e Computação só com pontes legítimas (js/pontes-4ano.js), sem
   estereótipos; todas as disciplinas em todas as semanas; todo dia com uma atividade principal; retomadas espaçadas
   com foco no básico; última semana do bimestre de revisão e avaliação; Arte e Ed. Física com os especialistas.
   As atividades (com Como/Observe por habilidade e o dia) ficam em js/atividades-4ano.js; a lista "habilidades"
   de cada mês é montada lá, a partir das atividades novas (não retomadas).
   SUPOSIÇÃO: o mesmo calendário dos outros anos (1º bim. fev–abr, 2º mai–jul, 3º ago–set, 4º out–dez).
   Materiais e links: só de fontes federais ou públicas de ensino e pesquisa (nunca de prefeituras ou secretarias municipais).
   Dados de Mesquita (história, limites, bairros, rios, agricultura, nomes): o app não traz; vêm da escola, da SEMED ou das famílias. */

window.MAPA_ANO_4ANO = [
  { id: "fev", mes: "Fevereiro", bim: 1, tema: "Onde estamos: Mesquita no mapa, no tempo e nas famílias" },
  { id: "mar", mes: "Março", bim: 1, tema: "Caminhos da humanidade: do nomadismo às cidades" },
  { id: "abr", mes: "Abril", bim: 1, tema: "Cuidar da cidade e de nós: misturas, paisagens e participação" },
  { id: "mai", mes: "Maio", bim: 2, tema: "Do campo à mesa: água, alimento e trabalho" },
  { id: "jun", mes: "Junho", bim: 2, tema: "Gente que chega: migrações e territórios" },
  { id: "jul", mes: "Julho", bim: 2, tema: "Formas, medidas e o que aprendemos no semestre" },
  { id: "ago", mes: "Agosto", bim: 3, tema: "Comunicação ontem e hoje: o jornal da turma" },
  { id: "set", mes: "Setembro", bim: 3, tema: "Rios, temperatura e o ambiente da cidade" },
  { id: "out", mes: "Outubro", bim: 4, tema: "Micróbios, plantas e o ciclo da vida" },
  { id: "nov", mes: "Novembro", bim: 4, tema: "Da Corte à Independência: patrimônio e memória" },
  { id: "dez", mes: "Dezembro", bim: 4, tema: "Frações, cordel e a mostra do ano" }
];

window.PROPOSTAS_4ANO = {
  /* ================================================================ FEVEREIRO */
  fev: {
    semanas: 3,
    pergunta: "Onde fica Mesquita, como ela chegou a ser o que é hoje e que culturas as nossas famílias trazem para cá?",
    justificativa: "É o começo do 4º ano. No 1º bimestre, Geografia pede os limites do município (EF04GE01MESQ), a localização de Mesquita em mapas e imagens de satélite (EF04GE03MESQ), a comparação de tipos de mapas (EF04GE10), os elementos de diferentes culturas nas famílias (EF04GE01) e as migrações (EF04GE02); História pede a história como ação humana com mudanças e permanências (EF04HI01), as transformações da cidade (EF04HI03) e a formação da região (EF04HI01MESQ). Ciências começa o gnômon (EF04CI09) e o conceito de saúde da OMS (EF04CIMESQ01). Português e Matemática abrem com as sondagens das habilidades críticas e a ortografia (EF04LP01) e o valor posicional (EF04MA02).",
    objetivos: [
      "Localizar Mesquita, seus limites e vizinhos em mapas e imagens de satélite, comparando tipos de mapas.",
      "Ouvir e registrar as culturas e os caminhos das famílias, com respeito aos jeitos de falar.",
      "Comparar o bairro de antes e de hoje: o que mudou e o que permaneceu.",
      "Ler, escrever, ordenar e decompor números até as dezenas de milhar.",
      "Começar a observação da sombra do gnômon e pensar a saúde como bem-estar físico, mental e social."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Mesquita no mapa", ids: ["EF04GE01MESQ", "EF04GE03MESQ", "EF04GE10", "EF04MA01"],
        texto: "A turma compara o mapa político do estado, um mapa de ruas e uma imagem de satélite de acesso público, contorna o município e escreve os vizinhos. Geografia aprende a ler mapas diferentes; Matemática lê os números grandes que aparecem (distâncias, área, população em fonte oficial)." },
      { titulo: "Fichas das famílias", ids: ["EF04GE01", "EF04GE02", "EF35LP11", "EF04CO02"],
        texto: "Cada criança preenche, com a família e se quiser, uma ficha (registro) com comidas, palavras, músicas e o lugar de origem. Geografia trabalha a diversidade de culturas e as migrações; Português, o respeito às variedades da fala; Computação, o registro em que cada informação tem um nome." },
      { titulo: "O bairro de antes e de hoje", ids: ["EF04HI01", "EF04HI03", "EF04HI01MESQ", "EF35LP10"],
        texto: "Entrevista com moradores antigos (com roteiro) e comparação de fotos cedidas pela escola ou pelas famílias. História trabalha mudanças, permanências e a formação da região; Português, a entrevista como gênero oral." },
      { titulo: "A sombra que anda", ids: ["EF04CI09", "EF04MA22"],
        texto: "O gnômon no pátio é observado várias vezes ao dia; Matemática registra horários e durações, Ciências descobre os pontos cardeais. As observações continuam em março, com a bússola." }
    ],
    fora: "",
    criticas: ["EF04LP01", "EF04MA02"],
    integracao: "Computação: EF04CO02 (ficha das famílias como registro: cada informação tem um nome). ERER: EF04ERERMESQ02 começa em março, no mapa da cidade; aqui as culturas das famílias são registradas com respeito, nomeando povos e regiões.",
    nota: "As críticas EF35LP01 (fluência) e EF35LP04 (inferência) estão no currículo; EF35LP01 começa no 2º bimestre. Em fevereiro, a sondagem de leitura em voz alta e de compreensão mostra quem precisa de apoio desde já.",
    metodologias: [
      "Sondagens curtas e individuais no início do ano (leitura em voz alta, compreensão, ditado, números e decomposição).",
      "Comparação de mapas em pequenos grupos, com ficha de leitura (título, legenda, quem fez, para quê).",
      "Entrevista com roteiro e roda de histórias das famílias.",
      "Material concreto em Matemática (fichas sobrepostas, ábaco, quadro de ordens).",
      "Observação sistemática do gnômon, com registro em tabela."
    ],
    recursos: ["Mapa político do estado do Rio de Janeiro e mapa do município (fornecidos pela escola)", "Imagem de satélite de acesso público impressa ou projetada", "Vareta, giz e relógio para o gnômon", "Fichas sobrepostas, ábaco ou material dourado", "Livros de literatura do acervo da escola", "Guia “Vamos Contar” de Geografia do IBGE"],
    avaliacao: [
      "Sondagem de ortografia (EF04LP01), palavras frequentes (EF35LP13) e leitura com compreensão (EF35LP03, EF35LP04): registrar no andamento.",
      "Lê, escreve, ordena e decompõe números de até cinco algarismos (EF04MA01, EF04MA02).",
      "Localiza Mesquita e diz dois municípios vizinhos no mapa (EF04GE01MESQ, EF04GE03MESQ).",
      "Diz uma mudança e uma permanência no bairro, com base na entrevista (EF04HI01, EF04HI03)."
    ],
    inclusao: [
      "Sondagens individuais, sem tempo marcado; resposta oral ou com apoio de imagem quando preciso.",
      "Mapas ampliados e com contorno em relevo (cola ou barbante) para quem tem baixa visão.",
      "Quem não quiser contar a história da família pode contar a de um personagem ou a do bairro."
    ],
    cuidados: [
      "Acolher todas as famílias e trajetórias: ninguém é obrigado a contar de onde veio; nada de documentos ou endereços expostos.",
      "Nomear povos e regiões ('família que veio da Paraíba', 'de origem portuguesa', 'povo guarani'); nada de caricaturas de sotaque.",
      "Dados de Mesquita (limites, datas, população) só de fontes oficiais conferidas pela escola; o app não traz esses números."
    ],
    fontes: ["drake", "jacobs", "freire", "wiggins", "bnccInterd"]
  },

  /* ================================================================ MARÇO */
  mar: {
    semanas: 4,
    pergunta: "Como as pessoas passaram de andar de um lugar para outro a viver em cidades, e o que isso mudou na relação com a natureza?",
    justificativa: "História pede no 1º bimestre os grandes marcos da humanidade (EF04HI02), o nomadismo e a fixação das primeiras comunidades (EF04HI04), a ocupação do campo e suas intervenções na natureza (EF04HI05) e a mudança da paisagem pela ação humana e natural (EF04HI02MESQ). Ciências relaciona os movimentos da Lua e da Terra aos calendários de diferentes culturas (EF04CI11) e compara o gnômon com a bússola (EF04CI10); Geografia usa as direções cardeais (EF04GE09). Matemática traz deslocamentos em malhas e plantas (EF04MA16), a multiplicação e a contagem (EF04MA06, EF04MA08). Português organiza a pesquisa: buscar informações com o professor (EF35LP17), escrever verbetes e relatórios (EF04LP22, EF04LP21) e expor (EF35LP20).",
    objetivos: [
      "Construir a linha do tempo dos grandes marcos da humanidade e discutir o que mudou na vida das pessoas.",
      "Comparar a vida nômade e a vida em comunidades fixas e os efeitos da agricultura na natureza.",
      "Achar os pontos cardeais pela sombra e pela bússola e usar as direções em mapas.",
      "Descrever deslocamentos em malha quadriculada e planta da escola; resolver problemas de multiplicação e de contagem.",
      "Pesquisar, escrever verbetes e expor para a turma."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Linha do tempo da humanidade", ids: ["EF04HI02", "EF04HI04", "EF04LP22", "EF35LP17"],
        texto: "Cada grupo pesquisa com o professor um marco (nomadismo, agricultura e pastoreio, escrita, indústria) e escreve o verbete da enciclopédia da turma. História trabalha mudanças e permanências; Português, a pesquisa e o verbete." },
      { titulo: "Plantar muda a paisagem", ids: ["EF04HI05", "EF04HI02MESQ", "EF04GE11"],
        texto: "Comparar imagens de mata e de plantação e discutir o que se ganha e o que se perde quando as pessoas ocupam o campo; observar a paisagem em volta da escola." },
      { titulo: "Sol, Lua, bússola e calendário", ids: ["EF04CI10", "EF04CI11", "EF04GE09", "EF04CO01"],
        texto: "O gnômon de fevereiro é conferido com a bússola; a turma registra as fases da Lua num calendário-matriz (semanas × dias) e conhece calendários de diferentes povos. Geografia usa as direções cardeais para localizar o que há em volta da escola." },
      { titulo: "Caminhos na malha", ids: ["EF04MA16", "EF04MA06", "EF04CO03"],
        texto: "A planta da escola na malha quadriculada vira caminho descrito com direita, esquerda e mudanças de direção; as fileiras de carteiras viram multiplicação e algoritmo com repetições ('para cada fileira, para cada carteira')." }
    ],
    fora: "",
    criticas: ["EF04LP01", "EF04MA02", "EF04MA06", "EF35LP04"],
    integracao: "Computação: EF04CO01 (calendário e malha como matrizes, posição por linha e coluna) e EF04CO03 (algoritmos com repetições aninhadas). ERER: EF04ERERMESQ02 (mapa da cidade em quadrantes com espaços de cultura negra e indígena, com informações da escola e das famílias).",
    nota: "",
    metodologias: [
      "Pesquisa orientada em grupos, com perguntas definidas antes e registro em verbete.",
      "Observação e comparação de imagens (mata, plantação, cidade).",
      "Experimento ao ar livre: gnômon e bússola.",
      "Jogos de malha e de caminho (batalha naval, robô humano).",
      "Exposição oral com roteiro e perguntas dos colegas."
    ],
    recursos: ["Bússola (ou aplicativo de bússola num aparelho da escola)", "Papel quadriculado e malha no chão com fita crepe", "Imagens de paisagens (mata, plantação, cidade)", "Livros informativos do acervo da escola", "Calendário grande para as fases da Lua", "Guia “Vamos Contar” de Geografia do IBGE"],
    avaliacao: [
      "Ordena os grandes marcos na linha do tempo e diz uma mudança na vida das pessoas (EF04HI02, EF04HI04).",
      "Usa as direções cardeais para localizar algo em volta da escola (EF04GE09) e explica a diferença entre gnômon e bússola (EF04CI10).",
      "Descreve um caminho na malha com direita, esquerda e mudanças de direção (EF04MA16).",
      "Resolve problema de multiplicação com arrumação retangular e de combinação (EF04MA06, EF04MA08).",
      "Escreve um verbete com título, definição e curiosidade (EF04LP22)."
    ],
    inclusao: [
      "Pesquisa com textos de tamanhos diferentes e imagens; leitura em dupla.",
      "Malha no chão para quem aprende melhor com o corpo.",
      "Exposição em dupla ou em grupo, com cartaz de apoio."
    ],
    cuidados: [
      "Ao falar de povos indígenas, nomear os povos e mostrar que vivem também hoje, em aldeias e em cidades; nada de 'os índios' no passado.",
      "Calendários de diferentes culturas apresentados como saberes, sem tratá-los como curiosidade exótica.",
      "Mapa de espaços de cultura negra e indígena: só lugares públicos ou que os responsáveis autorizem mostrar."
    ],
    fontes: ["drake", "jacobs", "wiggins", "zabala", "bnccInterd"]
  },

  /* ================================================================ ABRIL */
  abr: {
    semanas: 4,
    pergunta: "O que mistura, o que muda, o que se perde no ambiente, e como a turma pode participar das decisões da cidade?",
    justificativa: "Ciências pede no 1º bimestre as misturas (EF04CI01) e as mudanças reversíveis e não reversíveis (EF04CI03). Geografia completa o bimestre com as paisagens naturais e modificadas (EF04GE11), o equilíbrio do ambiente (EF04GE04MESQ), as funções do poder público municipal e os canais de participação (EF04GE03) e a visita à Prefeitura e à Câmara (EF04GE02MESQ). História traz os caminhos por terra, rios e mar e as mudanças nos transportes (EF04HI06, EF04HI07). Português pede a carta de reclamação (EF04LP11) e os poemas e o texto dramático (EF35LP23, EF35LP27, EF35LP31, EF04LP26, EF04LP27, EF35LP28); Matemática, igualdades e números desconhecidos (EF04MA14, EF04MA15) e restos da divisão (EF04MA12). A semana 4 é de revisão e avaliação do bimestre.",
    objetivos: [
      "Investigar misturas e mudanças que voltam ou não voltam atrás.",
      "Observar a paisagem do entorno e escrever uma carta de reclamação a quem pode resolver um problema real.",
      "Conhecer as funções da Prefeitura, da Câmara e dos conselhos e as formas de participar.",
      "Descobrir números que faltam em igualdades e regularidades nos restos da divisão.",
      "Ler, criar e declamar poemas e encenar uma cena curta."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Laboratório de misturas", ids: ["EF04CI01", "EF04CI03", "EF04LP21"],
        texto: "Misturas em copos transparentes e mudanças com calor e frio (feitas pelo professor quando houver fogo); o relatório da turma registra previsão, observação e conclusão." },
      { titulo: "A carta da turma", ids: ["EF04LP11", "EF04GE11", "EF04GE03", "EF04ERERMESQ01"],
        texto: "Depois de observar a paisagem em volta da escola, a turma escolhe um problema real e escreve uma carta de reclamação ao órgão certo. Geografia trabalha a ação humana na paisagem e os papéis do poder público; Português, a carta com problema, opinião e argumentos; ERER conhece lideranças negras e indígenas que atuam na garantia de direitos." },
      { titulo: "Caminhos das mercadorias", ids: ["EF04HI06", "EF04HI07", "EF04MA27"],
        texto: "De onde vêm os produtos da cantina e da feira, por que caminhos (estrada, rio, mar) e quem pode usar cada meio de transporte; os dados vão para tabela de dupla entrada." },
      { titulo: "Poesia e cena", ids: ["EF35LP23", "EF04LP26", "EF04LP27", "EF15AR19"],
        texto: "Poemas com rimas e aliterações, poemas concretos e uma cena curta de teatro; Arte trabalha a encenação com o professor especialista." }
    ],
    fora: "",
    criticas: ["EF04LP01", "EF04MA02", "EF04MA06", "EF35LP04"],
    integracao: "Computação: EF04CO08 (conferir a confiabilidade da informação antes de reclamar ou opinar). ERER: EF04ERERMESQ01 (lideranças negras e indígenas que atuam na garantia de direitos e na cidade).",
    nota: "Semana 4: revisão e avaliação do 1º bimestre (circuito de retomada com todas as disciplinas, sondagens para comparar com fevereiro e portfólio, sem prova pesada). A visita à Prefeitura e à Câmara (EF04GE02MESQ) depende da escola; a alternativa é receber alguém da Câmara ou ver uma sessão em vídeo público.",
    metodologias: [
      "Experimentos com previsão antes de testar e registro em relatório.",
      "Estudo do meio no entorno da escola com ficha de observação.",
      "Escrita de carta com finalidade real, com revisão em duplas.",
      "Simulação de sessão da Câmara.",
      "Leitura, criação e declamação de poemas; leitura dramática.",
      "Semana de revisão e avaliação em estações."
    ],
    recursos: ["Copos transparentes, água, areia, sal, óleo, gelo", "Ficha de observação da paisagem", "Envelopes e papel de carta", "Livros de poemas e de teatro do acervo da escola", "Material da ANA sobre água (trilha para professores)"],
    avaliacao: [
      "Classifica misturas e mudanças como reversíveis ou não e explica (EF04CI01, EF04CI03).",
      "Escreve a carta de reclamação com problema, opinião, argumentos e pedido (EF04LP11).",
      "Diz quem faz as leis e quem executa no município e um canal de participação (EF04GE03).",
      "Descobre o número que falta numa igualdade e explica (EF04MA15).",
      "Semana 4: circuito de retomada com as essenciais do bimestre e sondagem para comparar com fevereiro."
    ],
    inclusao: [
      "Experimentos em grupos pequenos, com previsão por desenho.",
      "Carta coletiva antes da carta em dupla; banco de palavras e de argumentos no quadro.",
      "Estações da semana 4 com tempo flexível e apoio de imagem."
    ],
    cuidados: [
      "Fogo e calor só nas mãos do professor; crianças observam de longe.",
      "Carta de reclamação sobre problema real e coletivo, sem expor pessoas nem famílias.",
      "Lideranças negras e indígenas: apresentar pelo que fazem e defendem, com fonte; não só pela história de sofrimento."
    ],
    fontes: ["drake", "jacobs", "wiggins", "zabala", "bnccInterd"]
  }
};

/* ================================================================ 2º BIMESTRE */
Object.assign(window.PROPOSTAS_4ANO, {
  mai: {
    semanas: 4,
    pergunta: "Que caminho a comida faz do campo até a nossa mesa, e quem trabalha em cada parte desse caminho?",
    justificativa: "Geografia concentra no 2º bimestre a relação entre campo e cidade (EF04GE04), o trabalho no campo e na cidade (EF04GE07), a produção, circulação e consumo (EF04GE08, EF04GE09MESQ), a agricultura de Mesquita (EF04GE07MESQ, EF04GE10MESQ) e a visita a indústrias locais (EF04GE08MESQ). Ciências pede as cadeias alimentares com o Sol como fonte de energia (EF04CI04), a água na produção de alimentos (EF04CIMESQ02) e as transformações dos materiais (EF04CI02). História continua a ocupação do campo e os deslocamentos de mercadorias (EF04HI05, EF04HI06). Português começa a fluência (EF35LP01, crítica), a leitura literária (EF35LP21) e a escrita em parágrafos, com pronomes e concordância (EF35LP09, EF35LP14, EF04LP07); Matemática, a multiplicação com proporção, as operações inversas e os múltiplos (EF04MA06, EF04MA13, EF04MA11).",
    objetivos: [
      "Seguir o caminho de um alimento do campo à mesa e comparar o trabalho no campo e na cidade.",
      "Montar cadeias alimentares e entender por que a água e o Sol sustentam a produção de alimentos.",
      "Testar o que acontece com alimentos e materiais com calor, luz e umidade.",
      "Ler com fluência e escrever textos em parágrafos, evitando repetições com pronomes.",
      "Resolver problemas de multiplicação e proporção com preços e quantidades e usar as operações inversas."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Do campo à mesa", ids: ["EF04GE04", "EF04GE08", "EF04GE09MESQ", "EF04HI06"],
        texto: "A turma segue um alimento da merenda (de onde vem, quem planta, como chega, onde é vendido). Geografia trabalha a interdependência entre campo e cidade e a produção, circulação e consumo; História, as mudanças no transporte de mercadorias." },
      { titulo: "Quem trabalha para a gente comer", ids: ["EF04GE07", "EF35LP10", "EF35LP09", "EF04HI05"],
        texto: "Entrevistas com trabalhadores do campo e da cidade (familiares, feirantes, merendeiras) viram texto em parágrafos. Geografia compara o trabalho; História, a ocupação do campo; Português, a entrevista e a organização do texto." },
      { titulo: "A horta e a cadeia alimentar", ids: ["EF04CI04", "EF04CIMESQ02", "EF04GE07MESQ", "EF04GE10MESQ"],
        texto: "Na horta da escola (ou em imagens), a turma monta cadeias alimentares e calcula a água usada; Geografia localiza áreas de produção agrícola em Mesquita com informações da escola e fontes públicas." },
      { titulo: "Receita é algoritmo", ids: ["EF04COMESQ01", "EF04LP12", "EF04MA11", "EF04CI02"],
        texto: "O preparo de um prato de origem africana ou indígena presente na cidade, ensinado por quem o faz, vira algoritmo com repetições (para cada porção, mexa 10 vezes) e tutorial em vídeo; as quantidades da receita dobram e triplicam (múltiplos); Ciências observa o que o calor faz com os ingredientes." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF04LP01", "EF04MA02", "EF04MA06"],
    integracao: "Computação: EF04COMESQ01 (receita de matriz africana ou indígena como algoritmo com repetições aninhadas) e EF04CO04 (o código de barras dos produtos: dados codificados para a máquina ler). ERER: a receita é apresentada com o nome do povo ou da origem e por quem a pratica.",
    nota: "A crítica EF35LP01 (fluência) começa no 2º bimestre: em maio, uma escuta individual de um minuto de leitura em voz alta mostra quem precisa de leitura repetida todos os dias.",
    metodologias: [
      "Estudo do caminho de um produto (da origem ao consumo) com mapa e linha de etapas.",
      "Entrevista com trabalhadores e escrita em parágrafos com revisão em duplas.",
      "Leitura repetida em duplas (fluência), 10 minutos por dia.",
      "Experimentos com previsão e relatório.",
      "Visita a indústria local, se a escola puder organizar, ou entrevista com um trabalhador."
    ],
    recursos: ["Embalagens e rótulos de alimentos (com código de barras)", "Encartes de mercado", "Livro “Hortaliças para crianças” da Embrapa", "Pão, fermento, sal, açúcar, saquinhos plásticos para o experimento", "Livros de literatura do acervo da escola", "Mapa do município com áreas verdes (fonte oficial trazida pela escola)"],
    avaliacao: [
      "Escuta de fluência: lê um trecho curto em voz alta com precisão e ritmo (EF35LP01); registrar e comparar em julho.",
      "Descreve o caminho de um alimento do campo à cidade (EF04GE04, EF04GE08).",
      "Monta uma cadeia alimentar começando pela planta e pelo Sol (EF04CI04).",
      "Escreve um texto em parágrafos usando pronomes para não repetir (EF35LP09, EF35LP14).",
      "Resolve problema de proporção com preços (EF04MA06)."
    ],
    inclusao: [
      "Leitura repetida com textos de tamanhos diferentes; leitura em coro para quem tem insegurança.",
      "Cartões com imagens para montar a cadeia alimentar.",
      "Entrevista em dupla, com roteiro ilustrado."
    ],
    cuidados: [
      "Receitas e comidas de matriz africana e indígena: com o nome do povo ou da origem, ensinadas por quem pratica; nada de tratar como exótico.",
      "Alimentos: atenção a alergias e restrições; ninguém prova à força.",
      "Trabalho no campo e na cidade sem hierarquizar: todo trabalho é necessário."
    ],
    fontes: ["drake", "jacobs", "wiggins", "zabala", "bnccInterd"]
  },

  jun: {
    semanas: 4,
    pergunta: "Por que as pessoas migram, quem formou o povo brasileiro e que territórios precisam ser reconhecidos?",
    justificativa: "História pede no 2º bimestre as motivações das migrações (EF04HI09), os fluxos que formaram a sociedade brasileira, com os povos indígenas, os portugueses e a diáspora forçada dos africanos (EF04HI10), as mudanças trazidas pela migração (EF04HI11) e a formação das culturas e dos povos (EF04HI03MESQ). Geografia pede os territórios étnico-culturais, como terras indígenas e quilombolas (EF04GE06, EF04GE06MESQ), as unidades político-administrativas (EF04GE05) e a técnica a favor do ambiente (EF04GE05MESQ). Ciências retoma misturas e mudanças com calor na cozinha das migrações (EF04CI01, EF04CI03). Português traz narrativas (EF35LP26, EF35LP25), o texto dramático (EF35LP24), a opinião sobre tema polêmico (EF35LP15) e a declamação (EF35LP28); Matemática, combinações, chances e igualdades (EF04MA08, EF04MA26, EF04MA12, EF04MA14).",
    objetivos: [
      "Entender motivações das migrações e as contribuições dos diferentes povos para o Brasil.",
      "Conhecer territórios indígenas e quilombolas e por que a demarcação é um direito.",
      "Ler e escrever narrativas de chegada e de viagem, com diálogos bem pontuados.",
      "Opinar sobre um tema da escola ou da comunidade com argumentos e respeito.",
      "Resolver problemas de combinação, de chance e de igualdade."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Histórias de chegada", ids: ["EF04HI09", "EF04HI11", "EF35LP26", "EF35LP25"],
        texto: "Leitura de narrativas de migração e escrita de uma narrativa ficcional de chegada a uma cidade. História discute por que as pessoas migram e o que mudam onde chegam; Português, a estrutura da narrativa." },
      { titulo: "Quem formou o Brasil", ids: ["EF04HI10", "EF04ERERMESQ01", "EF04GE06", "EF04HI03MESQ"],
        texto: "Painel dos povos que formaram o Brasil, nomeando povos indígenas, regiões da África e de Portugal e imigrantes; lideranças negras e indígenas de resistência; territórios indígenas e quilombolas em mapas oficiais." },
      { titulo: "A cozinha das migrações", ids: ["EF04CI01", "EF04CI03", "EF04HI03MESQ"],
        texto: "Pratos trazidos por migrantes viram laboratório: que misturas há, o que o calor muda e o que não volta atrás; a origem de cada prato liga cultura e lugar." },
      { titulo: "O que dizem sobre a Baixada", ids: ["EF35LP15", "EF04COMESQ02", "EF35LP11"],
        texto: "A turma compara o que circula na internet sobre a Baixada Fluminense com o que os moradores contam, identifica estereótipos e opina com argumentos, respeitando os jeitos de falar." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF35LP04", "EF04LP01", "EF04MA06"],
    integracao: "ERER: EF04ERERMESQ01 (lideranças negras e indígenas, locais e nacionais, e suas trajetórias). Computação: EF04COMESQ02 (confiabilidade de fontes sobre a Baixada e combate a estereótipos) e EF04CO07 (postura ética na coleta e no uso dos dados da pesquisa das famílias).",
    nota: "",
    metodologias: [
      "Leitura e discussão de narrativas de migração.",
      "Painel coletivo e mapa com os fluxos populacionais.",
      "Experimentos de cozinha conduzidos pelo professor.",
      "Debate com regras (tempo de fala, argumento, escuta).",
      "Lutas de matriz africana e indígena com o professor de Ed. Física, sempre com contexto."
    ],
    recursos: ["Livros de literatura sobre migração do acervo da escola", "Mapa do Brasil e mapas oficiais de terras indígenas e comunidades quilombolas", "Ingredientes simples para misturas", "Formulário impresso da pesquisa das famílias", "Guia “Vamos Contar” de Estatística do IBGE"],
    avaliacao: [
      "Explica uma motivação para migrar e uma contribuição de um povo para o Brasil (EF04HI09, EF04HI10).",
      "Localiza no mapa uma terra indígena ou comunidade quilombola e diz por que o território é um direito (EF04GE06).",
      "Escreve narrativa com começo, conflito, resolução e diálogos pontuados (EF35LP25).",
      "Defende um ponto de vista com argumento (EF35LP15).",
      "Lista todas as combinações de um problema e diz o resultado mais provável num sorteio (EF04MA08, EF04MA26)."
    ],
    inclusao: [
      "Narrativas com imagens e áudio; escrita com banco de palavras.",
      "Debate com cartões de argumento para quem prefere ler a falar de improviso.",
      "Lutas adaptadas para todos participarem com segurança."
    ],
    cuidados: [
      "Migração sem julgamento: ninguém é obrigado a contar a história da família; nada de situação de documentos.",
      "Diáspora africana tratada como migração forçada e escravização, com resistência e protagonismo, não só sofrimento.",
      "Povos indígenas nomeados, no presente, com territórios e direitos; nada de 'índio' genérico.",
      "Capoeira e huka-huka (povos do Alto Xingu) apresentadas com contexto e regras de segurança."
    ],
    fontes: ["drake", "jacobs", "freire", "wiggins", "bnccInterd"]
  },

  jul: {
    semanas: 2,
    pergunta: "Que formas, áreas e lugares aprendemos a ver no semestre, e como contamos isso para outras turmas?",
    justificativa: "Julho fecha o 2º bimestre. Matemática traz as planificações de prismas e pirâmides (EF04MA17) e a área em malha quadriculada (EF04MA21); Português continua a fluência com narrativas de diferentes tradições (EF35LP01, EF35LP26); a maquete da cidade junta campo e cidade (EF04GE04), a cadeia alimentar (EF04CI04) e as mudanças da cidade (EF04HI01); Ensino Religioso pede o respeito às ideias de divindades de diferentes tradições (EF04ER07). A semana 2 é de revisão e avaliação do bimestre.",
    objetivos: [
      "Montar prismas e pirâmides a partir de planificações e comparar faces, vértices e arestas.",
      "Medir áreas em malha quadriculada e perceber que figuras diferentes podem ter a mesma área.",
      "Construir a maquete da cidade com campo, cidade e seres vivos.",
      "Ler narrativas de diferentes tradições com fluência e respeito."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "A maquete da cidade", ids: ["EF04MA17", "EF15AR05", "EF04GE04", "EF04CI04"],
        texto: "As caixas montadas a partir de planificações viram prédios da maquete; Arte cria coletivamente; Geografia mostra campo e cidade ligados; Ciências coloca na maquete uma cadeia alimentar do parque ou da horta." },
      { titulo: "Área em pixels", ids: ["EF04MA21", "EF04CO05"],
        texto: "Figuras desenhadas na malha têm a área contada em quadradinhos e viram imagens em pixels (1 = pintado, 0 = em branco), como o computador guarda imagens." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF04MA02", "EF04MA06"],
    integracao: "Computação: EF04CO05 (imagens em pixels na malha quadriculada).",
    nota: "Semana 2: revisão e avaliação do 2º bimestre (circuito de retomada, escuta de fluência para comparar com maio, portfólio e autoavaliação, sem prova pesada).",
    metodologias: [
      "Construção com planificações e tabela comparativa.",
      "Desafios em malha quadriculada.",
      "Maquete coletiva.",
      "Semana de revisão e avaliação em estações."
    ],
    recursos: ["Planificações impressas, cola e tesoura", "Papel quadriculado", "Caixas e sucata para a maquete", "Livros de narrativas e mitos de diferentes tradições do acervo da escola"],
    avaliacao: [
      "Associa uma planificação ao sólido e conta faces, vértices e arestas (EF04MA17).",
      "Mede a área em quadradinhos e mostra duas figuras de mesma área (EF04MA21).",
      "Semana 2: escuta de fluência (EF35LP01) para comparar com maio e circuito com as essenciais do bimestre."
    ],
    inclusao: [
      "Planificações com abas maiores e dobras marcadas.",
      "Malha com quadrados grandes; contagem com o dedo ou fichas.",
      "Estações com tempo flexível."
    ],
    cuidados: [
      "Narrativas religiosas apresentadas como narrativas de cada tradição, nomeada, sem dizer qual é a certa, respeitando quem não tem religião.",
      "Tesoura e cola com combinados de segurança."
    ],
    fontes: ["drake", "wiggins", "zabala", "bnccInterd"]
  }
});

/* ---------------------------------------------------------------- 3º bimestre (agosto e setembro) */
Object.assign(window.PROPOSTAS_4ANO, {
  ago: {
    semanas: 4,
    pergunta: "Como as notícias chegavam às pessoas antigamente e como chegam hoje, e como a turma pode fazer o seu próprio jornal?",
    justificativa: "No 3º bimestre, História trata das transformações dos meios de comunicação (EF04HI08), das tecnologias e das mudanças na vida das pessoas (EF04HI06MESQ, EF04HI07MESQ) e da influência das antigas comunidades no presente (EF04HI04MESQ). Português pede o jornal falado e a entrevista (EF04LP17), o discurso direto e indireto (EF35LP30), as cartas de leitores (EF04LP10), as apresentações orais (EF35LP18, EF35LP19, EF35LP20) e os sufixos (EF04LP08). Matemática traz a pesquisa com tabelas e gráficos (EF04MA28), o tempo em horas e minutos (EF04MA22), a divisão (EF04MA07), os ângulos e a simetria (EF04MA18, EF04MA19). Geografia compara tipos de mapas (EF04GE10, EF04GE11MESQ) e as culturas presentes nos lugares de vivência (EF04GE01); Ciências começa as células (EF04CIMESQ03).",
    objetivos: [
      "Comparar como as notícias circulavam na cultura oral, na imprensa, no rádio, na TV e na internet.",
      "Produzir um jornal da turma (mural e falado), com notícia, entrevista e cartas de leitores.",
      "Fazer uma pesquisa com as famílias e apresentar os dados em tabela e gráfico.",
      "Comparar mapas de tipos diferentes e dizer quem os fez e para quê.",
      "Observar células e registrar a observação em relatório com desenho e tabela."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Do mensageiro ao celular", ids: ["EF04HI08", "EF04HI07MESQ", "EF04HI06MESQ", "EF04HI04MESQ"],
        texto: "A turma monta uma linha do tempo da comunicação (contadores de histórias e griôs, cartas, jornal impresso, rádio, TV, internet) e conversa sobre quem tinha acesso a cada meio. As entrevistas com avós e vizinhos mostram como a vida das pessoas mudou." },
      { titulo: "O jornal da turma", ids: ["EF04LP17", "EF35LP30", "EF04LP10", "EF35LP20", "EF04CO06"],
        texto: "Notícias, entrevistas e cartas de leitores viram um jornal mural e um jornal falado gravado. Computação entra com o uso de ferramentas digitais para criar o conteúdo (EF04CO06); Arte, com a vinheta sonora e as fotos." },
      { titulo: "Pesquisa: como sua família se informa?", ids: ["EF04MA28", "EF04MA07", "EF04HI08"],
        texto: "A turma pergunta às famílias por onde recebem notícias (rádio, TV, celular, conversa) e organiza os dados em tabela e gráfico de colunas; a divisão aparece ao repartir jornais e tarefas." },
      { titulo: "Mapas e lugares das notícias", ids: ["EF04GE10", "EF04GE11MESQ", "EF04GE09", "EF04GE01"],
        texto: "As notícias são localizadas em mapas diferentes (político, rodoviário, de bairro, digital), comparando quem os fez e para que servem. A turma marca nos lugares de vivência elementos de culturas diferentes." }
    ],
    fora: "",
    criticas: ["EF35LP04", "EF04LP01", "EF04MA02", "EF04MA06"],
    integracao: "Computação: EF04CO06 (usar ferramentas digitais para criar o jornal: texto, foto, áudio). ERER: na linha do tempo da comunicação, a tradição oral de povos indígenas e africanos (griôs) aparece como forma de guardar e transmitir conhecimento, nomeando o povo, e não como coisa do passado; EF04GE01 valoriza as contribuições de cada cultura nos lugares de vivência.",
    nota: "A gravação do jornal falado pode ser feita com o celular do professor ou o computador da escola; sem internet, o jornal vira mural e apresentação ao vivo.",
    metodologias: [
      "Projeto do jornal da turma com papéis que se revezam (repórter, redator, revisor, diagramador, apresentador).",
      "Linha do tempo coletiva com imagens e relatos.",
      "Pesquisa com as famílias e organização de dados.",
      "Observação com lupa ou microscópio (ou imagens) e relatório."
    ],
    recursos: ["Jornais e revistas impressos", "Rádio ou gravações de programas de rádio", "Celular ou computador da escola para gravar", "Mapas de tipos diferentes (IBGE)", "Lupas e, se houver, microscópio; imagens de células"],
    avaliacao: [
      "Ordena os meios de comunicação no tempo e explica quem tinha acesso a eles (EF04HI08).",
      "Escreve uma notícia com título, lide e fala de entrevistado em discurso direto ou indireto (EF35LP30).",
      "Organiza os dados da pesquisa em tabela e gráfico e escreve uma conclusão (EF04MA28).",
      "Diz quem fez um mapa e para que ele serve (EF04GE10)."
    ],
    inclusao: [
      "Papéis no jornal escolhidos pelas forças de cada criança (desenho, fala, escrita, foto).",
      "Roteiro ilustrado para a entrevista e para a apresentação.",
      "Gráficos montados com blocos ou adesivos antes do papel."
    ],
    cuidados: [
      "Fotos e gravações de crianças só com autorização dos responsáveis e sem publicar fora da escola.",
      "Tradição oral de povos indígenas e africanos apresentada como conhecimento vivo, com o nome do povo.",
      "Na pesquisa com as famílias, ninguém é obrigado a responder."
    ],
    fontes: ["drake", "jacobs", "freire", "wiggins", "zabala", "bnccInterd"]
  },

  set: {
    semanas: 4,
    pergunta: "O que acontece com os rios, com o lixo e com o calor da nossa cidade, e o que a turma pode fazer para cuidar do lugar onde vive?",
    justificativa: "Setembro fecha o 3º bimestre. Geografia pede as paisagens de Mesquita (EF04GE12MESQ), a poluição dos rios e as enchentes (EF04GE15MESQ, EF04GE16MESQ), o reaproveitamento de materiais (EF04GE14MESQ) e a colaboração entre grupos (EF04GE13MESQ). Ciências trata do ciclo da matéria e do fluxo de energia (EF04CI05), dos fungos e bactérias na decomposição (EF04CI06), dos microrganismos nos alimentos e nas doenças (EF04CI07, EF04CI08). História liga os espaços públicos à natureza e às culturas (EF04HI05MESQ) e a transformação do lugar (EF04HI08MESQ). Matemática traz a temperatura e o gráfico das máximas e mínimas (EF04MA23, EF04MA24) e as medidas de comprimento, massa e capacidade (EF04MA20). Português pede o verbete e o relatório com tabelas (EF04LP23, EF04LP24) e a narrativa com ponto de vista (EF35LP29).",
    objetivos: [
      "Conhecer os rios de Mesquita e relacionar poluição, lixo e enchentes.",
      "Medir a temperatura todos os dias e montar o gráfico das máximas e mínimas.",
      "Entender o papel dos fungos e bactérias na decomposição e montar uma composteira.",
      "Propor atitudes para evitar doenças transmitidas por microrganismos.",
      "Escrever verbetes e relatórios com tabelas e gráficos."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Os rios da cidade", ids: ["EF04GE12MESQ", "EF04GE15MESQ", "EF04GE16MESQ", "EF04HI08MESQ", "EF04CI05"],
        texto: "Com mapas, fotos antigas e atuais e relatos de moradores, a turma investiga um rio ou canal de Mesquita: como era, como está, por que alaga. Ciências mostra a matéria que circula e a energia que passa pelo rio." },
      { titulo: "A composteira da turma", ids: ["EF04CI06", "EF04GE14MESQ", "EF04MA20", "EF04GE13MESQ"],
        texto: "Restos de frutas e folhas viram adubo: a turma pesa, mede, observa fungos e bactérias trabalhando e propõe outros reaproveitamentos, em grupos que trocam tarefas." },
      { titulo: "Termômetro da escola", ids: ["EF04MA23", "EF04MA24", "EF04LP24"],
        texto: "Todos os dias, a temperatura máxima e a mínima no pátio e na sala vão para uma tabela e um gráfico de colunas agrupadas, que entram no relatório." },
      { titulo: "Micróbios do bem e do mal", ids: ["EF04CI07", "EF04CI08", "EF04LP23"],
        texto: "Iogurte, pão e vacinas mostram microrganismos úteis; a água contaminada e as mãos sujas mostram como alguns transmitem doenças. A turma escreve verbetes para a enciclopédia da classe." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF35LP04", "EF04LP01", "EF04MA02", "EF04MA06"],
    integracao: "Computação: EF04CO06 retomada no uso de planilha ou ferramenta digital para o gráfico das temperaturas, se a escola tiver. ERER: EF04HI05MESQ (espaços públicos e diferentes culturas) inclui a relação de povos indígenas e de comunidades de matriz africana com os rios e as águas, com o nome de cada povo ou tradição; o rito com água em Ensino Religioso é apresentado em várias tradições, sem hierarquizar.",
    nota: "Semana 4: revisão e avaliação do 3º bimestre (circuito de retomada, escuta de fluência para comparar com julho, portfólio e autoavaliação, sem prova pesada).",
    metodologias: [
      "Estudo do meio (rio ou canal próximo, com segurança) ou estudo com fotos e mapas.",
      "Registro diário de temperatura com termômetro.",
      "Composteira em garrafa PET ou caixa.",
      "Semana de revisão e avaliação em estações."
    ],
    recursos: ["Termômetro de ambiente", "Garrafas PET, terra, restos de frutas e folhas", "Balança de cozinha, fita métrica, copos medidores", "Material do Instituto Butantan sobre higienização das mãos", "Material da ANA sobre água", "Mapas e imagens do município (IBGE)"],
    avaliacao: [
      "Explica a relação entre lixo, rio e enchente (EF04GE15MESQ, EF04GE16MESQ).",
      "Lê e registra temperaturas e monta o gráfico das máximas e mínimas (EF04MA23, EF04MA24).",
      "Explica o papel dos fungos e bactérias na decomposição (EF04CI06).",
      "Propõe duas atitudes de prevenção de doenças (EF04CI08).",
      "Semana 4: escuta de fluência (EF35LP01) e circuito com as essenciais do bimestre."
    ],
    inclusao: [
      "Termômetro digital ou de leitura ampliada.",
      "Composteira com tarefas por imagens.",
      "Verbete com modelo de partes (título, definição, detalhamento, curiosidade)."
    ],
    cuidados: [
      "Visita a rio ou canal só com autorização, adultos suficientes e longe da margem; nunca tocar na água.",
      "Composteira com luvas e lavagem das mãos; nada de carne ou laticínios.",
      "Enchentes podem ter atingido famílias da turma: falar com cuidado e sem expor ninguém."
    ],
    fontes: ["drake", "jacobs", "wiggins", "zabala", "bnccInterd"]
  }
});

/* Rotina da semana e princípios de revisão: os mesmos dos outros anos (artigos revisados por pares; ver relatório),
   ajustados à faixa de 9 e 10 anos. */
window.SEMANA_4ANO = {
  rotina: Object.assign({}, (window.SEMANA_1ANO || {}).rotina, {
    todoDia: [
      "Acolhida, calendário e leitura em voz alta pelo professor (cerca de 15 min).",
      "Retomada rápida (5 min): três perguntas sobre algo de dias ou semanas anteriores; as crianças tentam lembrar antes da resposta.",
      "Português (cerca de 1 h 15): leitura fluente e com compreensão, ortografia, produção e revisão de textos.",
      "Matemática (cerca de 1 h): cálculo mental, valor posicional e problemas.",
      "Bloco da atividade integrada do dia (cerca de 1 h): é onde entram as atividades da proposta, no dia sugerido.",
      "Lanche, recreio e organização completam as 4 horas e meia."
    ]
  }),
  principios: ((window.SEMANA_1ANO || {}).principios || []).map(p => p.titulo.startsWith("Recuperar")
    ? Object.assign({}, p, { noApp: p.noApp.replace("Faixa de 6 e 7 anos", "Faixa de 9 e 10 anos") }) : p)
};

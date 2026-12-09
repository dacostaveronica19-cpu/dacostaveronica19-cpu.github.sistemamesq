/* Propostas MENSAIS de planejamento do 1º ano (v0.7, primeira versão: 1º bimestre completo).
   SUGESTÃO DO APP, não é texto oficial. Validar com a equipe pedagógica da SEMED.
   Regras seguidas: habilidades do bimestre certo (Deliberação CME 41/2022), habilidades críticas em foco,
   ERER e Computação só com pontes legítimas (js/pontes-1ano.js), sem estereótipos, e TODAS as disciplinas
   em todos os meses (regra da Verônica, 04/12/2026), com habilidades do bimestre; Arte, Ed. Física e Ens. Religioso
   (sem bimestre no documento) distribuídos ao longo do ano. Ver relatorio-propostas-1ano.md.
   SUPOSIÇÃO: calendário com 1º bimestre de fevereiro a abril (ajustar ao calendário oficial da rede). */

window.MAPA_ANO_1ANO = [
  { id: "fev", mes: "Fevereiro", bim: 1, tema: "Quem sou eu, quem somos nós", pronto: true },
  { id: "mar", mes: "Março", bim: 1, tema: "Saberes de casa: cantigas e histórias da família", pronto: true },
  { id: "abr", mes: "Abril", bim: 1, tema: "Meu caminho: a escola, a rua e o Rio Dona Eugênia", pronto: true },
  { id: "mai", mes: "Maio", bim: 2, tema: "Brincadeiras de ontem e de hoje" },
  { id: "jun", mes: "Junho", bim: 2, tema: "Festas da escola, da família e do bairro" },
  { id: "jul", mes: "Julho", bim: 2, tema: "Combinados da turma: regras e convivência" },
  { id: "ago", mes: "Agosto", bim: 3, tema: "O tempo: dia, noite e calendário" },
  { id: "set", mes: "Setembro", bim: 3, tema: "Formas, objetos e moradias" },
  { id: "out", mes: "Outubro", bim: 4, tema: "De onde vêm e para onde vão os objetos" },
  { id: "nov", mes: "Novembro", bim: 4, tema: "Campanha da turma: cuidar do Rio Dona Eugênia" },
  { id: "dez", mes: "Dezembro", bim: 4, tema: "O que aprendemos: festa de leitura e retomada" }
];

window.PROPOSTAS_1ANO = {
  /* ================================================================ FEVEREIRO */
  fev: {
    semanas: 3,
    pergunta: "O que o meu nome conta sobre mim e sobre a minha turma?",
    justificativa: "É o começo do ano: tempo de acolher e de conhecer a turma. O nome próprio é a palavra mais significativa para a criança e uma referência estável para a alfabetização (as letras do próprio nome viram “letras conhecidas” para escrever outras palavras). No 1º bimestre, o currículo de Mesquita já reúne identidade em várias disciplinas: História (sujeito histórico, pertencimento), Ensino Religioso (o nome que identifica e diferencia, o eu e o outro) e Ciências (o corpo). Também é o momento da sondagem inicial das habilidades críticas, para marcar o andamento da turma desde o início.",
    objetivos: [
      "Reconhecer e escrever o próprio nome e o de colegas, usando as letras do alfabeto.",
      "Contar e registrar quantidades (letras do nome, colegas da turma) de diferentes formas.",
      "Falar de si, do próprio corpo e das próprias características, respeitando as dos colegas.",
      "Perceber o nome como marca de identidade e como dado pessoal que se protege."
    ],
    habilidades: ["EF01LP01", "EF01LP04", "EF01LP10", "EF01LP02", "EF01LP19", "EF01LP03", "EF01LP05", "EF12LP01", "EF12LP03", "EF12LP10",
      "EF01MA01", "EF01MA02", "EF01MA04",
      "EF01CI02",
      "EF01GE01MESQ", "EF01GE02MESQ",
      "EF01HI01MESQ", "EF01HI02MESQ", "EF01HI03MESQ",
      "EF01ER01", "EF01ER02", "EF01ER03",
      "EF15AR04", "EF12EF11",
      "EF01ERERMESQ01", "EF01CO05", "EF01CO07"],
    conexoes: [
      { titulo: "O nome próprio", ids: ["EF01LP10", "EF01LP04", "EF01ER02", "EF01ERERMESQ01"],
        texto: "Uma mesma atividade (o crachá e o painel de nomes) atende a objetivos diferentes e explícitos: em Português, as letras, sua ordem e sua diferença de outros sinais; em Ensino Religioso, o nome como o que nos identifica e diferencia; em ERER, o nome e a sua história como marca de identidade e de origem familiar." },
      { titulo: "Números que contam e números que identificam", ids: ["EF01MA01", "EF01MA04", "EF01CO05", "EF01CO07"],
        texto: "Quantas letras tem meu nome? (número que conta, registrado com tracinhos, desenho e algarismo: diferentes codificações). Qual é o meu número na chamada, minha idade, o número da minha casa? (números que identificam). A conversa leva a Computação: alguns desses números são dados pessoais que não se compartilham com estranhos." },
      { titulo: "O corpo", ids: ["EF01CI02", "EF15AR04", "EF01ER03", "EF12EF11"],
        texto: "Ciências nomeia as partes do corpo e suas funções; Arte faz o autorretrato; Ensino Religioso valoriza as características de cada um; Educação Física brinca de rodas cantadas que movimentam e nomeiam as partes do corpo." },
      { titulo: "Onde eu vivo", ids: ["EF01GE01MESQ", "EF01GE02MESQ", "EF01CO07"],
        texto: "Geografia entra pelo lugar de cada criança: desenhar onde mora e o que há perto de casa (referências espaciais) e respeitar que cada colega tem uma história e um lugar diferentes. Computação lembra que o endereço completo é dado pessoal: o desenho mostra o lugar, não o número da casa." },
      { titulo: "O livro “Quem sou eu”", ids: ["EF01HI01MESQ", "EF01HI02MESQ", "EF01HI03MESQ"],
        texto: "O produto do mês reúne os registros de todas as disciplinas (nome, autorretrato, gráfico da turma) num livro individual que continua em março e abril: a criança se percebe autora da própria história." }
    ],
    fora: "",
    criticas: ["EF01LP10", "EF01LP02", "EF01MA04"],
    integracao: "ERER: EF01ERERMESQ01 entra pelo nome e pelos objetos que contam quem somos, ponte legítima com EF01ER02. Computação: EF01CO05 (registrar a mesma quantidade de vários jeitos) e EF01CO07 (o nome, o endereço e a idade como dados pessoais).",
    sequencia: [], /* atividades com o mapa atividade × habilidade: js/atividades-1ano.js */
    metodologias: [
      "Rodas de conversa e leitura diária da lista de nomes (rotina de alfabetização).",
      "Nome próprio como palavra estável para refletir sobre o sistema de escrita.",
      "Sondagem diagnóstica de escrita (hipóteses de escrita) e de contagem.",
      "Duplas produtivas: agrupar crianças com hipóteses de escrita próximas.",
      "Portfólio individual (livro “Quem sou eu”)."
    ],
    recursos: ["Crachás e fichas com os nomes", "Alfabeto móvel", "Espelho", "Papel, giz de cera, tinta", "Tampinhas ou sementes para contar", "Câmera da escola (opcional, com autorização das famílias)"],
    avaliacao: [
      "Sondagem de escrita: registrar a hipótese de cada criança e marcar o andamento de EF01LP02.",
      "Reconhece e escreve o próprio nome? Reconhece o nome de três colegas? Nomeia letras do próprio nome? (EF01LP10)",
      "Conta até 10 com correspondência um a um e diz quantos são? (EF01MA04)",
      "Participação nas rodas e no autorretrato; primeira página do portfólio."
    ],
    inclusao: [
      "Crachá com foto; letras ampliadas ou em relevo.",
      "Responder apontando, falando ou com pranchas de comunicação.",
      "Respeitar nome social e apelido escolhido pela criança e pela família."
    ],
    cuidados: [
      "Na tarefa do nome, escrever “com quem cuida de você”, acolhendo todas as configurações familiares.",
      "Valorizar nomes de todas as origens (africanas, indígenas, europeias, árabes etc.) sem tratá-los como curiosidade.",
      "Nenhuma criança é obrigada a expor a história da família."
    ],
    fontes: ["drake", "jacobs", "ferreiro", "soares", "fazenda", "zabala", "bnccInterd"]
  },

  /* ================================================================ MARÇO */
  mar: {
    semanas: 4,
    pergunta: "O que as pessoas mais velhas da minha família e da comunidade sabem e podem nos ensinar?",
    justificativa: "O currículo de Mesquita coloca no 1º bimestre as histórias da família (História) e a tradição oral como fonte de saber (EF01ERERMESQ03). Ao mesmo tempo, Português trabalha parlendas, cantigas e trava-línguas, textos que as crianças sabem de memória e que são ótimos para a consciência fonológica (sílabas, rimas). A convergência é real: a cantiga trazida de casa é, ao mesmo tempo, fonte histórica, patrimônio cultural, música, movimento e objeto de análise da língua. Por isso este é o mês forte das habilidades críticas EF01LP06 e EF01LP08.",
    objetivos: [
      "Recitar, ler (com apoio da memória) e registrar com o professor cantigas e parlendas das famílias.",
      "Separar palavras em sílabas oralmente e comparar sons de palavras.",
      "Relacionar partes faladas das palavras com a sua escrita.",
      "Reconhecer familiares e pessoas da comunidade como fonte de saber e de história.",
      "Criar e completar sequências com padrões (sons, gestos, ritmos)."
    ],
    habilidades: ["EF01LP16", "EF01LP18", "EF01LP19", "EF12LP07", "EF01LP06", "EF01LP09", "EF01LP08", "EF01LP17", "EF01LP07", "EF12LP18", "EF12LP19", "EF12LP05", "EF12LP06", "EF01LP25",
      "EF01MA01MESQ", "EF01MA10", "EF01MA03", "EF01MA04",
      "EF01HI01", "EF01HI02", "EF01HI03", "EF01HI06", "EF01HI07",
      "EF01CI03", "EF01GE11",
      "EF01ER05",
      "EF15AR13", "EF15AR14", "EF12EF11",
      "EF01ERERMESQ03", "EF01CO04", "EF01CO02"],
    conexoes: [
      { titulo: "A cantiga que vem de casa", ids: ["EF01LP16", "EF01LP18", "EF01HI02", "EF01ERERMESQ03", "EF15AR13"],
        texto: "Cada família envia uma cantiga, parlenda ou trava-língua e o nome de quem ensinou. Em História e ERER, ela é memória e saber de alguém da comunidade; em Arte, é música com usos e funções; em Português, é texto para ler e registrar." },
      { titulo: "Da cantiga para o sistema de escrita", ids: ["EF01LP06", "EF01LP09", "EF12LP07", "EF01LP08"],
        texto: "Como a criança já sabe o texto de cor, pode prestar atenção na forma: bater as sílabas, achar palavras que começam ou terminam igual, encontrar as rimas e descobrir onde está escrita cada palavra." },
      { titulo: "Padrões e ritmo", ids: ["EF01MA01MESQ", "EF01MA10", "EF15AR14", "EF12EF11"],
        texto: "Palma, palma, pé: sequências que se repetem são, ao mesmo tempo, padrão (Matemática), ritmo (Arte) e roda cantada (Educação Física)." },
      { titulo: "Cuidados que aprendemos em casa", ids: ["EF01CI03", "EF01HI03", "EF01CO02"],
        texto: "As famílias também ensinam a cuidar do corpo. Ciências discute por que lavar as mãos antes de comer e escovar os dentes protege a saúde; História olha os papéis e responsabilidades de cada um em casa; Computação organiza a rotina de cuidado como uma sequência de passos que precisa estar na ordem certa." },
      { titulo: "Comidas e roupas ao longo do ano", ids: ["EF01GE11", "EF01LP17"],
        texto: "Que comidas a família prepara e que roupas usamos nos dias quentes e nos dias frios ou chuvosos? Geografia relaciona hábitos da comunidade com o tempo; Português registra uma receita ou lista trazida de casa." },
      { titulo: "Guardar a memória", ids: ["EF01CO04", "EF01HI06", "EF01HI01"],
        texto: "Onde a família guarda as suas memórias? Na cabeça, em fotos, em áudio, num caderno de receitas. Computação: a informação pode ser armazenada e transmitida por diferentes meios. A turma monta o seu acervo (livro e áudio)." }
    ],
    fora: "",
    criticas: ["EF01LP06", "EF01LP08", "EF01MA04"],
    integracao: "ERER: EF01ERERMESQ03 (valorizar a tradição oral e relatos de familiares e lideranças comunitárias) é o centro do mês, ligação prevista no próprio texto da habilidade. Computação: EF01CO04 (informação armazenada e transmitida em várias linguagens) no acervo de áudio e escrita.",
    sequencia: [], /* atividades com o mapa atividade × habilidade: js/atividades-1ano.js */
    metodologias: [
      "Projeto de trabalho: pergunta, pesquisa com as famílias, produto final compartilhado.",
      "Leitura de textos que se sabe de cor (ajustar o falado ao escrito).",
      "Jogos de consciência fonológica: sílabas, rimas, sons iniciais e finais.",
      "Entrevista coletiva e roda de memórias.",
      "Escrita coletiva com o professor como escriba."
    ],
    recursos: ["Cantigas e parlendas enviadas pelas famílias", "Cartazes com os textos", "Sílabas e alfabeto móveis", "Gravador ou celular da escola (com autorização)", "Instrumentos de percussão ou sucata sonora"],
    avaliacao: [
      "Separa oralmente palavras em sílabas? (EF01LP06: atualizar o andamento)",
      "Encontra onde está escrita uma palavra da cantiga e completa lacunas? (EF01LP08)",
      "Identifica rimas e palavras com o mesmo som inicial? (EF12LP07, EF01LP09)",
      "Participa da entrevista com perguntas; reconta o que aprendeu com o convidado.",
      "Cria e completa sequências de padrão."
    ],
    inclusao: [
      "Aceitar cantigas em outras línguas, inclusive Libras e línguas indígenas, e de famílias migrantes.",
      "Quem não puder trazer uma cantiga de casa escolhe uma do repertório da escola.",
      "Apoios visuais (gestos, imagens) para cada sílaba."
    ],
    cuidados: [
      "Dizer a origem de cada cantiga quando conhecida (ex.: o jongo, patrimônio do Sudeste), sem folclorizar.",
      "Saberes de matriz africana e indígena tratados como conhecimento, não como curiosidade.",
      "Gravações e fotos só com autorização das famílias.",
      "Higiene sem julgamento: falar de cuidados com o corpo sem associar sujeira ou limpeza a tipos de cabelo, pele ou origem, e sem expor condições de moradia."
    ],
    fontes: ["drake", "jacobs", "hernandez", "freire", "soares", "dolz", "fazenda"]
  },

  /* ================================================================ ABRIL */
  abr: {
    semanas: 4,
    pergunta: "Como é o caminho de casa até a escola, e o que encontramos nele?",
    justificativa: "Geografia concentra no 1º bimestre o lugar de vivência, os mapas simples e os ritmos da natureza. Mas fazer mapas tendo o corpo como referência (EF01GE09) depende de a criança se localizar pelo próprio corpo (EF01MA11, habilidade crítica que o currículo põe no 2º bimestre). Por isso a proposta antecipa EF01MA11 e começa pelo corpo. O Rio Dona Eugênia entra pela habilidade oficial de ERER (EF01ERERMESQ02, textos informativos sobre o rio) e pela preservação da natureza (Ciências de Mesquita). Abril fecha o bimestre: é hora de nova sondagem e de atualizar o andamento.",
    objetivos: [
      "Localizar pessoas e objetos a partir do próprio corpo (frente, atrás, direita, esquerda).",
      "Desenhar caminhos e fazer mapas simples com pontos de referência.",
      "Ler, com a ajuda do professor, textos informativos sobre o Rio Dona Eugênia.",
      "Observar e registrar o tempo (chuva, sol, vento) no lugar onde vive.",
      "Escrever legendas e listas de lugares, com espaço entre as palavras."
    ],
    habilidades: ["EF01MA11", "EF01MA04",
      "EF01GE01MESQ", "EF01GE02MESQ", "EF01GE08", "EF01GE09", "EF01GE10",
      "EF01LP20", "EF12LP17", "EF01LP08", "EF01LP02", "EF01LP12", "EF12LP02", "EF12LP04",
      "EF01CIMESQ01",
      "EF01HI06", "EF01HI03",
      "EF01ER04",
      "EF15AR05", "EF15AR10", "EF12EF01", "EF12EF03",
      "EF01ERERMESQ02", "EF01ERERMESQ04", "EF01CO02", "EF01CO03"],
    conexoes: [
      { titulo: "Do corpo ao mapa", ids: ["EF01MA11", "EF15AR10", "EF01GE08", "EF01GE09"],
        texto: "A criança primeiro se localiza com o corpo (Matemática), dança percursos com direções e ritmos (Arte), desenha o caminho (Geografia) e só então faz o mapa com referências. Uma habilidade de base sustenta três disciplinas." },
      { titulo: "Caminhos como sequências de passos", ids: ["EF01CO02", "EF01CO03", "EF01MA11"],
        texto: "Seguir e criar comandos (dois passos para frente, vire à direita) é seguir e criar algoritmos. A brincadeira do “robô” une Computação e localização." },
      { titulo: "A história da escola e da rua", ids: ["EF01HI06", "EF01HI03"],
        texto: "História entra pela entrevista com alguém que trabalha há muito tempo na escola: como eram a escola e a rua antes e quem faz o quê na escola (papéis e responsabilidades)." },
      { titulo: "Brincar no espaço", ids: ["EF12EF01", "EF12EF03", "EF01MA11"],
        texto: "Brincadeiras populares de comando e a caça ao tesouro são, ao mesmo tempo, Educação Física (jogos da cultura popular e estratégias para vencer desafios) e localização pelo corpo (Matemática)." },
      { titulo: "O rio e o tempo", ids: ["EF01ERERMESQ02", "EF12LP17", "EF01CIMESQ01", "EF01GE10"],
        texto: "Ler textos informativos sobre o Rio Dona Eugênia (ERER e Português) leva a conversar sobre a natureza da cidade e o cuidado com ela (Ciências), sobre a chuva e o tempo no bairro (Geografia) e sobre a diversidade de seres vivos que dependem do rio (Ensino Religioso: valorizar a diversidade de formas de vida)." },
      { titulo: "Escrever o lugar", ids: ["EF01LP20", "EF01LP02", "EF01LP12", "EF01ERERMESQ04", "EF15AR05"],
        texto: "Placas e avisos do caminho mostram como cada gênero se organiza; as crianças escrevem legendas do mapa e uma escrevivência coletiva sobre o seu lugar em Mesquita, que vira mural." }
    ],
    fora: "",
    criticas: ["EF01MA11", "EF01LP08", "EF01LP02"],
    integracao: "ERER: EF01ERERMESQ02 (função social da escrita em textos sobre o Rio Dona Eugênia) e EF01ERERMESQ04 (escrevivências sobre o município) estão no próprio texto oficial. Computação: EF01CO02 e EF01CO03 (seguir e criar sequências de passos) nos caminhos e na brincadeira do robô.",
    sequencia: [], /* atividades com o mapa atividade × habilidade: js/atividades-1ano.js */
    metodologias: [
      "Estudo do meio (observação do entorno da escola).",
      "Aprendizagem pelo corpo e pelo movimento.",
      "Resolução de problemas em jogo (caça ao tesouro, robô).",
      "Leitura compartilhada de textos informativos.",
      "Escrita em duplas e escrita coletiva."
    ],
    recursos: ["Fita crepe para trilhas no chão", "Setas de papel", "Pranchetas", "Imagem do bairro (impressa ou projetada, opcional)", "Textos informativos sobre o Rio Dona Eugênia (da escola ou da SEMED)", "Papel grande para o mural"],
    avaliacao: [
      "Usa direita, esquerda, frente e atrás a partir do próprio corpo? (EF01MA11: atualizar o andamento)",
      "Faz um mapa com pelo menos três referências e o usa para achar algo? (EF01GE09)",
      "Escreve legendas relacionando sons e letras; separa as palavras? (EF01LP02, EF01LP08, EF01LP12)",
      "Segunda sondagem: comparar com fevereiro e registrar no portfólio."
    ],
    inclusao: [
      "Percursos acessíveis; maquete tátil da sala.",
      "Comandos com setas visuais e gestos.",
      "Crianças com mobilidade reduzida podem ser quem programa o robô."
    ],
    cuidados: [
      "Usar informações sobre o Rio Dona Eugênia de fontes locais confiáveis (escola, SEMED, órgãos ambientais); o app não traz dados sobre o rio.",
      "Valorizar o bairro de cada criança sem associar lugares a estereótipos."
    ],
    nota: "EF01MA11 está no 2º bimestre no currículo; foi antecipada porque sustenta EF01GE09 (1º bimestre). Ver Habilidades críticas.",
    fontes: ["drake", "jacobs", "fazenda", "zabala", "wiggins", "burke", "bnccInterd"]
  }
};

/* Fontes das propostas (citadas de forma discreta). */
Object.assign(window.FONTES_CRITICAS = window.FONTES_CRITICAS || {}, {
  bnccInterd: "BRASIL. MEC. BNCC (2017), Introdução: cabe às redes e escolas “decidir sobre formas de organização interdisciplinar dos componentes curriculares” (citado por Gasperi e Emmel, Revista Diálogos Interdisciplinares, 2023).",
  fazenda: "FAZENDA, I. Interdisciplinaridade: história, teoria e pesquisa. Campinas: Papirus, 1994.",
  freire: "FREIRE, P. Pedagogia do oprimido. Rio de Janeiro: Paz e Terra, 1987 (temas geradores a partir da realidade dos educandos).",
  hernandez: "HERNÁNDEZ, F.; VENTURA, M. A organização do currículo por projetos de trabalho. Porto Alegre: Artmed, 1998.",
  zabala: "ZABALA, A. A prática educativa: como ensinar. Porto Alegre: Artmed, 1998 (sequências didáticas).",
  dolz: "DOLZ, J.; NOVERRAZ, M.; SCHNEUWLY, B. Sequências didáticas para o oral e a escrita. In: Gêneros orais e escritos na escola. Campinas: Mercado de Letras, 2004.",
  wiggins: "WIGGINS, G.; McTIGHE, J. Understanding by design. ASCD, 2005 (planejamento reverso: partir das aprendizagens e das evidências).",
  burke: "BURKE, P.; LEHANE, P. Conceptualising curriculum integration: a synthesis of theory, research and practice. NCCA / Dublin City University, 2023 (riscos de ligações forçadas e de perder o rigor de cada disciplina).",
  drake: "DRAKE, S. M.; BURNS, R. C. Meeting standards through integrated curriculum. Alexandria: ASCD, 2004 (sincronizar habilidades de várias disciplinas em atividades integradas).",
  jacobs: "JACOBS, H. H. Mapping the big picture: integrating curriculum and assessment K-12. Alexandria: ASCD, 1997 (mapeamento curricular).",
  ferreiro: "FERREIRO, E.; TEBEROSKY, A. Psicogênese da língua escrita. Porto Alegre: Artmed, 1999 (hipóteses de escrita e sondagem)."
});

/* ================================================================ 2º BIMESTRE */
Object.assign(window.PROPOSTAS_1ANO, {
  mai: {
    semanas: 4,
    pergunta: "Do que as crianças brincavam antes e do que brincam hoje, aqui e em outros lugares?",
    justificativa: "No 2º bimestre, História e Geografia pedem o mesmo objeto: semelhanças e diferenças entre jogos e brincadeiras de outras épocas e lugares (EF01HI05, EF01GE02). Brincar é também o melhor contexto do 1º ano para a Matemática do bimestre: contar pontos, juntar e retirar, comparar placares, organizar brinquedos por atributos, falar de sorte e azar e fazer uma pesquisa com gráfico. As parlendas de pular corda e as instruções de brincadeiras alimentam a alfabetização.",
    objetivos: [
      "Comparar brincadeiras de hoje com as de outras épocas e lugares.",
      "Fazer uma pesquisa sobre brincadeiras, organizar os dados e ler tabela e gráfico de colunas.",
      "Resolver problemas de juntar, acrescentar, separar e retirar a partir de jogos.",
      "Ler e produzir, com o professor, instruções e regras de brincadeiras.",
      "Brincar, explicar e recriar brincadeiras populares respeitando os colegas."
    ],
    habilidades: ["EF01LP06", "EF01LP08", "EF01LP09", "EF01LP16", "EF01LP18", "EF01LP19", "EF12LP07", "EF12LP04", "EF01LP20", "EF01LP24", "EF01LP17",
      "EF01MA06", "EF01MA07", "EF01MA08", "EF01MA05", "EF01MA09", "EF01MA20", "EF01MA21", "EF01MA22",
      "EF01HI05", "EF01GE02",
      "EF01CI04",
      "EF01ER01",
      "EF15AR24", "EF12EF02", "EF12EF03", "EF12EF04",
      "EF01ERERMESQ03", "EF01ERERMESQ01", "EF01CO01", "EF01CO03"],
    conexoes: [
      { titulo: "Brincadeiras de ontem e de hoje, daqui e de lá", ids: ["EF01HI05", "EF01GE02", "EF01ERERMESQ03", "EF15AR24"],
        texto: "História olha o tempo (do que se brincava antes), Geografia olha o lugar (do que se brinca em outros lugares), ERER valoriza os familiares como fonte de saber e Arte apresenta brinquedos e brincadeiras de diferentes matrizes culturais, com sua origem." },
      { titulo: "Brincar com números", ids: ["EF01MA06", "EF01MA08", "EF01MA05", "EF01MA20"],
        texto: "Jogos de pontos e de dados pedem fatos da adição, problemas de juntar e retirar, comparação de placares e conversa sobre o acaso (vai acontecer com certeza? talvez? é impossível?)." },
      { titulo: "Pesquisa da turma", ids: ["EF01MA22", "EF01MA21", "EF01MA09", "EF01CO01"],
        texto: "A pergunta “Qual é a sua brincadeira preferida?” vira pesquisa, tabela e gráfico; os brinquedos são organizados por atributos (cor, forma, tamanho): é Matemática e é Computação (organizar por características)." },
      { titulo: "Regras são textos e algoritmos", ids: ["EF12LP04", "EF01LP20", "EF01LP17", "EF01CO03", "EF12EF04"],
        texto: "Ler e escrever as regras de uma brincadeira (Português), organizá-las em passos (Computação) e propor outros momentos e espaços para brincar (Educação Física)." },
      { titulo: "Parlendas de pular corda", ids: ["EF01LP16", "EF01LP19", "EF12LP07", "EF01LP06", "EF01LP09", "EF01LP08"],
        texto: "Os textos que acompanham as brincadeiras são ótimos para a consciência fonológica: sílabas no pulo, rimas, sons iniciais e a escrita das palavras." }
    ],
    fora: "",
    criticas: ["EF01MA07", "EF01LP08", "EF01LP06"],
    integracao: "ERER: EF01ERERMESQ03 nos relatos de familiares sobre brincadeiras e EF01ERERMESQ01 nos brinquedos como objetos de identidade e de cultura (mancala de origem africana, peteca de origem indígena, apresentadas com sua história). Computação: EF01CO01 (organizar brinquedos por características) e EF01CO03 (regras como sequência de passos).",
    metodologias: ["Pesquisa com as famílias e entrevista", "Jogos com registro de pontos", "Pesquisa estatística da turma (pergunta, coleta, tabela, gráfico)", "Leitura e escrita de instruções com o professor", "Rodas de brincadeira com recriação de regras"],
    recursos: ["Cordas, petecas, bolinhas de gude, tabuleiro de mancala (pode ser feito com caixa de ovos e sementes)", "Dados", "Papel quadriculado ou cartaz para o gráfico", "Brinquedos trazidos de casa (com nome)", "Instruções de brincadeiras escritas em cartaz"],
    avaliacao: [
      "Resolve problemas de juntar e retirar com material ou desenho e explica como fez (EF01MA08).",
      "Compara placares de até dois algarismos (EF01MA05).",
      "Lê a tabela e o gráfico da turma: qual teve mais? quantos a mais? (EF01MA21).",
      "Separa oralmente sílabas e relaciona sons e letras nas parlendas (EF01LP06, EF01LP08): atualizar o andamento.",
      "Explica uma brincadeira por desenho, gesto ou fala (EF12EF02)."
    ],
    inclusao: ["Adaptar regras para todas as crianças participarem (ex.: corda mais baixa, bola com guizo).", "Material concreto para contar e calcular.", "Gráfico com objetos reais antes do papel."],
    cuidados: ["Apresentar mancala e peteca com sua origem e significado, sem tratá-las como exóticas.", "Brincadeiras sem separação por gênero (“brincadeira de menino / de menina”).", "Respeitar diferenças de desempenho: ninguém é excluído por perder."],
    fontes: ["drake", "jacobs", "zabala", "clements", "hernandez"]
  },

  jun: {
    semanas: 4,
    pergunta: "Por que fazemos festas? O que cada festa conta sobre quem a faz?",
    justificativa: "O currículo do 2º bimestre pede que a criança reconheça o significado das comemorações e festas escolares e as diferencie das festas da família e da comunidade (EF01HI08), e que observe os usos do espaço público para o lazer e diferentes manifestações (EF01GE03). Junho, mês de muitas festas, oferece o contexto: o convite, o cartaz e a lista de compras são gêneros do bimestre; a organização da festa da turma traz problemas de adição e subtração e a composição de números. Arte, Educação Física e Ensino Religioso entram pelas danças e pelas diferentes formas de manifestar crenças e gostos.",
    objetivos: [
      "Diferenciar festas da escola, da família e da comunidade e falar de seus significados.",
      "Ler e produzir, com o professor, convites e cartazes, observando sua forma.",
      "Resolver problemas da organização de uma festa da turma, compondo e decompondo números.",
      "Experimentar danças da comunidade com respeito às diferenças.",
      "Respeitar as diferentes formas de celebrar e de crer."
    ],
    habilidades: ["EF01LP04", "EF01LP05", "EF01LP07", "EF01LP08", "EF01LP10", "EF01LP11", "EF01LP12", "EF12LP01", "EF12LP02", "EF12LP05", "EF12LP06", "EF12LP10", "EF12LP18",
      "EF01MA07", "EF01MA08", "EF01MA05", "EF01MA06",
      "EF01HI08", "EF01GE03",
      "EF01CI04",
      "EF01ER06",
      "EF15AR08", "EF15AR12", "EF15AR25", "EF12EF12",
      "EF01ERERMESQ01", "EF01CO04", "EF01CO06"],
    conexoes: [
      { titulo: "Festas e seus significados", ids: ["EF01HI08", "EF01ER06", "EF01GE03", "EF01ERERMESQ01"],
        texto: "História distingue festas da escola, da família e da comunidade; Ensino Religioso mostra que as pessoas celebram sentimentos, memórias e crenças de formas diferentes; Geografia observa praças e ruas usadas para festas; ERER olha roupas, comidas, bandeiras e instrumentos como objetos que contam quem somos." },
      { titulo: "Dançar junto", ids: ["EF15AR08", "EF12EF12", "EF15AR12", "EF15AR25", "EF01CI04"],
        texto: "Arte e Educação Física experimentam danças da comunidade e seus elementos (ritmo, espaço, gestos); o jongo, patrimônio cultural do Sudeste, é apresentado com sua história. A conversa depois da dança é sobre respeito às diferenças de corpo e de jeito, o que liga a Ciências (EF01CI04)." },
      { titulo: "Convites e cartazes", ids: ["EF12LP06", "EF12LP10", "EF01LP11", "EF01LP04", "EF01CO04", "EF01CO06"],
        texto: "O convite da festa da turma é escrito, lido e gravado em áudio: Português trabalha a forma do gênero, letras maiúsculas e minúsculas e sinais que não são letras (números, datas); Computação mostra que a mesma informação circula por meios diferentes e que o celular da escola é um artefato que atende a uma necessidade coletiva." },
      { titulo: "Organizar a festa da turma", ids: ["EF01MA08", "EF01MA07", "EF01MA05", "EF01MA06"],
        texto: "Quantos copos? Se 12 já chegaram e precisamos de 20, quantos faltam? 20 é 10 + 10: problemas reais de juntar e retirar, com composição e decomposição de números." }
    ],
    fora: "",
    criticas: ["EF01MA07", "EF01LP08"],
    integracao: "ERER: EF01ERERMESQ01 (objetos simbólicos das festas como marcadores de identidade) e o jongo apresentado como patrimônio. Computação: EF01CO04 (a informação do convite em vários meios) e EF01CO06 (artefatos computacionais para uma necessidade coletiva).",
    metodologias: ["Roda de conversa com fotos de festas trazidas pelas famílias", "Produção coletiva de gêneros (convite, cartaz)", "Resolução de problemas reais", "Vivência de danças com apreciação e conversa", "Projeto com produto final: festa da turma"],
    recursos: ["Fotos de festas (com autorização)", "Convites e cartazes reais", "Material dourado ou palitos em amarrados de 10", "Músicas para dançar (rodas, jongo, quadrilha)", "Celular da escola para gravar o convite"],
    avaliacao: [
      "Compõe e decompõe números até 20 ou mais com material (EF01MA07: atualizar o andamento).",
      "Resolve problemas de “quanto falta” e “quantos sobram” (EF01MA08).",
      "Reconhece a forma de um convite: o quê, quando, onde, quem convida (EF12LP06).",
      "Diferencia festa da escola, da família e da comunidade (EF01HI08).",
      "Dança respeitando o colega e comenta a experiência sem preconceito (EF15AR12)."
    ],
    inclusao: ["Toda criança participa da festa, mesmo sem roupa típica.", "Dança adaptada para quem tem mobilidade reduzida.", "Convite também em áudio e com imagens."],
    cuidados: ["Respeitar famílias que não participam de festas religiosas: a festa da turma não tem caráter religioso obrigatório.", "Evitar a caricatura do homem do campo (dentes pintados, roupas rasgadas, fala ridicularizada).", "Jongo e outras manifestações afro-brasileiras apresentados com sua história, não como “fantasia”."],
    fontes: ["drake", "jacobs", "hernandez", "clements", "fazenda"]
  },

  jul: {
    semanas: 2,
    pergunta: "Como fazemos para que todos se sintam bem na nossa sala?",
    justificativa: "Julho é curto (recesso). O 2º bimestre termina com Geografia (regras de convívio, EF01GE04, e os lugares de vivência, EF01GE01), Português (listas de regras, EF01LP21, e elementos da narrativa, EF01LP26) e Matemática (localização segundo um ponto de referência, EF01MA12, e esboço de plantas, EF01MA02MESQ). Reorganizar a sala com a turma junta tudo: combinados, planta da sala e respeito às diferenças (Ciências, EF01CI04). Os esportes de precisão trazem regras que protegem todos (Educação Física) e cálculos de quantos derrubou e quantos ficaram.",
    objetivos: [
      "Discutir e escrever, com o professor, os combinados da turma.",
      "Fazer a planta da sala e descrever posições segundo um ponto de referência.",
      "Reconhecer personagens, enredo, tempo e espaço numa história sobre convivência.",
      "Praticar esportes de precisão e entender por que as regras protegem todos.",
      "Fechar o bimestre: retomar as habilidades críticas."
    ],
    habilidades: ["EF01LP21", "EF01LP26", "EF01LP25", "EF01LP01", "EF01LP03", "EF12LP03", "EF12LP17", "EF01LP08",
      "EF01MA11", "EF01MA12", "EF01MA02MESQ", "EF01MA08",
      "EF01GE04", "EF01GE01",
      "EF01HI05",
      "EF01CI04",
      "EF01ER03",
      "EF15AR21", "EF15AR06", "EF12EF05", "EF12EF06", "EF12EF01.RJ",
      "EF01ERERMESQ04", "EF01CO07"],
    conexoes: [
      { titulo: "Combinados que a turma escreve", ids: ["EF01GE04", "EF01LP21", "EF12LP03", "EF01CO07"],
        texto: "Geografia discute regras de convívio em cada espaço; Português escreve a lista de combinados com o professor e cada criança copia a sua; Computação inclui combinados para usar com segurança os aparelhos da escola." },
      { titulo: "Respeitar as diferenças", ids: ["EF01CI04", "EF01ER03", "EF15AR21", "EF01ERERMESQ04"],
        texto: "Ciências compara características físicas com valorização e respeito; Ensino Religioso reconhece as características de cada um; o faz de conta (Arte) coloca a criança no lugar do outro; a escrevivência coletiva registra “como somos e como convivemos”." },
      { titulo: "A planta da sala", ids: ["EF01MA02MESQ", "EF01MA12", "EF01MA11", "EF01GE01"],
        texto: "Reorganizar a sala exige desenhar a planta (Matemática de Mesquita), dizer onde fica cada coisa a partir de um ponto de referência e comparar a sala com outros lugares de vivência (Geografia)." },
      { titulo: "Regras que protegem", ids: ["EF12EF05", "EF12EF06", "EF12EF01.RJ", "EF01MA08"],
        texto: "No boliche e no arremesso ao alvo, as regras garantem a segurança de todos; contar quantos pinos caíram e quantos ficaram de pé é um problema de subtração." }
    ],
    fora: "",
    criticas: ["EF01MA11", "EF01LP08"],
    integracao: "ERER: EF01ERERMESQ04 (escrevivência coletiva sobre a turma). Computação: EF01CO07 (combinados para uso seguro dos aparelhos e dos dados).",
    metodologias: ["Assembleia de turma", "Escrita coletiva com professor como escriba e cópia individual", "Leitura de história e roda de conversa", "Dramatização (faz de conta)", "Jogos de precisão com registro"],
    recursos: ["Livro de história sobre amizade e convivência", "Papel grande para a planta da sala", "Garrafas PET e bola (boliche)", "Alvo desenhado no chão e saquinhos de areia"],
    avaliacao: [
      "Descreve a posição de objetos a partir de um ponto de referência e usa a planta (EF01MA12, EF01MA11: atualizar o andamento).",
      "Identifica personagens, enredo, tempo e espaço da história (EF01LP26).",
      "Participa da escrita dos combinados e copia mantendo a forma (EF01LP21, EF12LP03).",
      "Resolve “quantos caíram, quantos ficaram” (EF01MA08).",
      "Fechamento do bimestre: sondagem de escrita (acompanhamento de EF01LP02) e de contagem; atualizar o andamento das críticas."
    ],
    inclusao: ["Combinados também em imagens.", "Boliche com distância ajustável.", "Papéis variados na dramatização (falar, fazer som, segurar objeto)."],
    cuidados: ["Ao comparar características físicas, nunca ranquear nem fazer piada; valorizar todas.", "Combinados escritos pela turma, não só pelo professor."],
    nota: "EF01LP02 (escrita alfabética) é do 1º bimestre no currículo; a sondagem segue como acompanhamento, conforme as Habilidades críticas.",
    fontes: ["drake", "jacobs", "zabala", "wiggins", "fazenda"]
  }
});
window.MAPA_ANO_1ANO.forEach(m => { if (["mai", "jun", "jul"].includes(m.id)) m.pronto = true; });

/* ================================================================ 3º BIMESTRE */
Object.assign(window.PROPOSTAS_1ANO, {
  ago: {
    semanas: 4,
    pergunta: "Como o dia, a noite e o calendário organizam a nossa vida e a de outros seres vivos?",
    justificativa: "No 3º bimestre, Ciências e Matemática tratam do mesmo objeto, o tempo: períodos do dia e sucessão de dias, semanas, meses e anos (EF01CI05), dia e noite orientando o ritmo dos seres vivos (EF01CI06), sequência de acontecimentos do dia (EF01MA16), calendário e escrita de datas (EF01MA17, EF01MA18). História pede a relação entre a história da criança e a da família (EF01HI02), o que pede uma linha do tempo; Geografia pede as atividades de trabalho da comunidade (EF01GE07), e há trabalhos de dia e de noite. A agenda e o calendário são gêneros de Português do bimestre.",
    objetivos: [
      "Nomear manhã, tarde e noite e organizar a rotina em sequência, com horários quando possível.",
      "Ler o calendário, escrever datas e marcar eventos da turma.",
      "Reconhecer como o dia e a noite orientam a vida de pessoas, animais e plantas.",
      "Montar uma linha do tempo da própria vida com a família.",
      "Conhecer trabalhos da comunidade que acontecem de dia e de noite."
    ],
    habilidades: ["EF01LP01", "EF01LP05", "EF01LP06", "EF01LP07", "EF01LP08", "EF01LP10", "EF01LP16", "EF01LP17", "EF01LP18", "EF01LP19", "EF01LP22", "EF12LP01", "EF12LP04", "EF12LP11", "EF12LP17", "EF12LP18",
      "EF01MA01", "EF01MA16", "EF01MA17", "EF01MA18",
      "EF01CI05", "EF01CI06",
      "EF01HI02", "EF01GE07",
      "EF01ER04", "EF01ER05",
      "EF15AR15", "EF15AR16", "EF15AR17", "EF15AR19", "EF12EF01", "EF12EF03",
      "EF01ERERMESQ03", "EF01CO02", "EF01CO04", "EF01CO05"],
    conexoes: [
      { titulo: "O tempo de um dia", ids: ["EF01CI05", "EF01MA16", "EF01CO02", "EF15AR19"],
        texto: "Ciências nomeia manhã, tarde e noite; Matemática relata a sequência do dia com horários; Computação mostra a rotina como uma sequência de passos que seguimos para resolver problemas do dia a dia; Arte descobre o teatro nos gestos do cotidiano (acordar, escovar os dentes, ir para a escola)." },
      { titulo: "Dia e noite para todos os seres vivos", ids: ["EF01CI06", "EF01ER04", "EF01GE07", "EF01LP22", "EF01ERERMESQ03"],
        texto: "Ciências mostra que dia e noite orientam o ritmo de pessoas, animais e plantas; Ensino Religioso valoriza essa diversidade de formas de vida; Geografia olha os trabalhos de dia e de noite (padeiro, vigia, motorista, enfermeira); Português produz uma página de curiosidades; ERER ouve dos familiares saberes sobre a lua, o plantio e o tempo." },
      { titulo: "Calendário e datas", ids: ["EF01MA17", "EF01MA18", "EF01MA01", "EF01LP17", "EF12LP04", "EF01CO04", "EF01CO05"],
        texto: "O calendário da turma é Matemática (dias, semanas, meses), Português (gênero do bimestre, lido e produzido com o professor) e Computação: uma data é informação guardada e escrita num código (dia/mês/ano); os números ali indicam ordem e código, não quantidade." },
      { titulo: "A linha do tempo da minha vida", ids: ["EF01HI02", "EF01ER05", "EF12LP11", "EF01MA16"],
        texto: "História relaciona a história da criança à da família; Ensino Religioso acolhe lembranças e memórias; Português escreve legendas para as fotos ou desenhos da linha do tempo." },
      { titulo: "Sons da noite", ids: ["EF15AR15", "EF15AR16", "EF15AR17", "EF12LP18", "EF01LP19"],
        texto: "Arte explora sons do corpo e da natureza, inventa um registro para eles e sonoriza uma história; Português aprecia poemas e cantigas de ninar, observando rimas e sonoridades." }
    ],
    fora: "",
    criticas: ["EF01LP08", "EF01LP10"],
    integracao: "ERER: EF01ERERMESQ03 (saberes dos familiares sobre a lua, o plantio e o tempo; cantigas de ninar aprendidas em casa). Computação: EF01CO02 (rotina como sequência de passos), EF01CO04 (o calendário guarda e transmite informação) e EF01CO05 (a data como código).",
    metodologias: ["Rotina visual com cartões ordenáveis", "Calendário da turma usado todos os dias", "Pesquisa com as famílias (linha do tempo)", "Leitura e produção coletiva de gêneros (agenda, calendário, curiosidades, legendas)", "Brincadeiras de rua e sonorização de histórias"],
    recursos: ["Calendário grande de parede", "Cartões com desenhos da rotina", "Fotos ou desenhos da vida da criança (com autorização)", "Livro de curiosidades sobre animais", "Objetos sonoros e instrumentos de sucata", "Relógio de parede"],
    avaliacao: [
      "Ordena a rotina e nomeia manhã, tarde e noite (EF01CI05, EF01MA16).",
      "Localiza o dia de hoje no calendário, diz o dia da semana e escreve a data (EF01MA17, EF01MA18).",
      "Dá exemplos de seres vivos e trabalhos diurnos e noturnos (EF01CI06, EF01GE07).",
      "Relaciona sons e letras nas palavras do calendário e nas cantigas (EF01LP08: atualizar o andamento).",
      "Nomeia as letras e usa a ordem alfabética para achar nomes na agenda (EF01LP10: atualizar o andamento)."
    ],
    inclusao: ["Rotina também em imagens e com objetos.", "Calendário com cores para fim de semana e dias de aula.", "Linha do tempo pode ser feita com desenhos, se a família não tiver fotos."],
    cuidados: ["Linha do tempo sem expor a vida familiar: a criança escolhe o que mostrar; famílias diferentes têm registros diferentes.", "Saberes sobre a lua e o plantio apresentados como conhecimento das famílias, sem tratá-los como “crendice”.", "Trabalhos noturnos apresentados sem estereótipo de gênero (enfermeiro e enfermeira, motorista mulher)."],
    fontes: ["drake", "jacobs", "zabala", "hernandez", "soares"]
  },

  set: {
    semanas: 4,
    pergunta: "De que são feitas as casas e as coisas, e que formas elas têm?",
    justificativa: "O 3º bimestre traz em Geografia a comparação de moradias e objetos do dia a dia, seus materiais e técnicas (EF01GE06), em História os diferentes ambientes em que a criança vive e os papéis de cada um (EF01HI04, EF01HI03), em Matemática as figuras espaciais e planas nos objetos (EF01MA13, EF01MA14), a localização (EF01MA12) e as medidas (EF01MA15), e em Ciências a diferença entre seres vivos e não vivos (EF01CIMESQ02). Casas e objetos unem tudo isso. Em Português, a pontuação (EF01LP14), as listas de regras, as fotolegendas e os textos de campanha são do bimestre; Arte e Educação Física trazem formas, cores e o corpo fazendo formas na ginástica.",
    objetivos: [
      "Comparar moradias e objetos de uso cotidiano, seus materiais e técnicas, em diferentes lugares.",
      "Reconhecer figuras espaciais e planas em objetos e construções.",
      "Comparar comprimentos, capacidades e massas de objetos.",
      "Diferenciar seres vivos de objetos e recursos naturais.",
      "Perceber a pontuação e seus efeitos na leitura e produzir, com o professor, uma pequena campanha."
    ],
    habilidades: ["EF01LP03", "EF01LP04", "EF01LP06", "EF01LP08", "EF01LP09", "EF01LP11", "EF01LP12", "EF01LP14", "EF01LP21", "EF01LP22", "EF01LP25", "EF12LP02", "EF12LP03", "EF12LP05", "EF12LP06", "EF12LP10", "EF12LP11", "EF12LP12", "EF12LP18",
      "EF01MA12", "EF01MA13", "EF01MA14", "EF01MA15",
      "EF01CIMESQ02",
      "EF01HI03", "EF01HI04",
      "EF01GE06",
      "EF01ER01",
      "EF15AR01", "EF15AR02", "EF15AR03", "EF15AR07", "EF15AR23",
      "EF12EF02.RJ", "EF12EF07", "EF12EF08", "EF12EF09", "EF12EF10",
      "EF01ERERMESQ01", "EF01CO01"],
    conexoes: [
      { titulo: "Casas de muitos jeitos", ids: ["EF01GE06", "EF01HI04", "EF01HI03", "EF01ERERMESQ01", "EF01ER01"],
        texto: "Geografia compara moradias e seus materiais (alvenaria, madeira, pau a pique, palafitas, casas de diferentes povos indígenas, prédios); História distingue casa, escola e comunidade e os papéis de cada um em cada lugar; ERER reconhece a casa e seus objetos como marcadores de identidade; Ensino Religioso acolhe as semelhanças e diferenças entre as famílias." },
      { titulo: "Formas nas coisas e na arte", ids: ["EF01MA13", "EF01MA14", "EF15AR02", "EF15AR03", "EF15AR01", "EF01CO01"],
        texto: "Matemática encontra cilindros, cubos, esferas, círculos e triângulos em embalagens e construções; Arte explora ponto, linha, forma e cor e conhece padrões de diferentes matrizes (símbolos Adinkra, grafismo kusiwa dos Wajãpi) com seus significados; Computação classifica objetos por características e padrões." },
      { titulo: "Do que são feitos os objetos", ids: ["EF01CIMESQ02", "EF01MA15", "EF01GE06", "EF01CO01"],
        texto: "Ciências separa seres vivos de objetos e recursos naturais (a árvore é viva, a mesa de madeira não); Matemática compara comprimento, capacidade e massa; Geografia relaciona o material à moradia e ao objeto; Computação explicita o critério da classificação." },
      { titulo: "O corpo faz formas", ids: ["EF12EF07", "EF12EF08", "EF12EF09", "EF12EF10", "EF12EF02.RJ", "EF01MA12"],
        texto: "Na ginástica, a turma faz equilíbrios, rolamentos e formas com o corpo (o corpo-triângulo, o corpo-círculo), planeja a sequência, respeita os limites de cada um e descreve o que fez; as posições no circuito usam pontos de referência (Matemática)." },
      { titulo: "Campanha: cuidar das coisas da escola", ids: ["EF12LP12", "EF12LP06", "EF01LP14", "EF01LP21", "EF12LP10"],
        texto: "A turma lê cartazes da escola, escreve com o professor regras e um slogan para cuidar dos materiais e percebe como o ponto de exclamação muda o tom da mensagem." }
    ],
    fora: "",
    criticas: ["EF01LP08", "EF01LP06"],
    integracao: "ERER: EF01ERERMESQ01 (moradias, objetos, símbolos Adinkra e grafismo kusiwa como marcadores de identidade, sempre nomeando o povo e o significado). Computação: EF01CO01 (classificar objetos e formas por características e padrões).",
    metodologias: ["Observação de fotos e passeio pelo entorno", "Investigação com objetos reais (embalagens, materiais)", "Construção de maquetes com sucata", "Circuito de ginástica com registro", "Produção coletiva de campanha e de fotolegendas"],
    recursos: ["Fotos de moradias de diferentes lugares e povos", "Embalagens e sucata (caixas, latas, rolos)", "Balança de dois pratos ou cabide-balança, recipientes e barbante", "Colchonetes, arcos e cordas", "Imagens de símbolos Adinkra e do grafismo kusiwa, com seus significados", "Celular da escola para fotografar as maquetes"],
    avaliacao: [
      "Compara moradias e objetos pelos materiais e técnicas (EF01GE06).",
      "Relaciona objetos a figuras espaciais e identifica figuras planas em diferentes posições (EF01MA13, EF01MA14).",
      "Compara comprimentos, capacidades e massas com termos adequados (EF01MA15).",
      "Separa seres vivos e não vivos e explica o critério (EF01CIMESQ02).",
      "Lê com a entonação pedida pelo ponto final, de interrogação e de exclamação (EF01LP14).",
      "Segmenta e relaciona sílabas e letras nas palavras do tema (EF01LP06, EF01LP08: atualizar o andamento)."
    ],
    inclusao: ["Objetos reais para tocar e comparar formas.", "Ginástica com variações de dificuldade e ajuda de colegas.", "Maquete em dupla, com papéis definidos."],
    cuidados: ["Moradias indígenas apresentadas nomeando o povo, e lembrando que muitos indígenas vivem em cidades e em casas como as nossas.", "Não tratar casas simples, de favela ou de comunidade como “feias” ou “erradas”; comparar materiais e técnicas, não valor.", "Símbolos Adinkra e kusiwa apresentados com seu significado, não só como enfeite."],
    fontes: ["drake", "jacobs", "hernandez", "clements", "fazenda"]
  }
});
window.MAPA_ANO_1ANO.forEach(m => { if (["ago", "set"].includes(m.id)) m.pronto = true; });

/* ================================================================ 4º BIMESTRE */
Object.assign(window.PROPOSTAS_1ANO, {
  out: {
    semanas: 4,
    pergunta: "De que são feitos os objetos que usamos, de onde vêm e para onde vão quando não servem mais?",
    justificativa: "O 4º bimestre traz em Ciências a comparação dos materiais dos objetos do dia a dia, sua origem, descarte e reaproveitamento (EF01CI01), em Matemática a comparação de medidas (EF01MA15) e os usos dos números (EF01MA01), em História o crescimento registrado nas lembranças (EF01HI01) e em Geografia os ritmos naturais, como calor, chuva e umidade (EF01GE05). Os objetos que deixam de servir porque a criança cresceu ligam Ciências e História; o reaproveitamento vira brinquedo (Educação Física) e teatro de objetos (Arte). Em Português, a entrevista do campo investigativo (EF01LP23) com quem trabalha com reciclagem e as instruções de montagem são gêneros do bimestre.",
    objetivos: [
      "Comparar materiais dos objetos e discutir sua origem, descarte e reaproveitamento.",
      "Reconhecer o próprio crescimento em objetos e lembranças da família.",
      "Registrar o tempo (calor, chuva) e comparar dias e lugares.",
      "Entrevistar, com o professor, alguém que trabalha com reciclagem.",
      "Construir brinquedos com sucata e brincar com eles."
    ],
    habilidades: ["EF01LP01", "EF01LP04", "EF01LP05", "EF01LP07", "EF01LP08", "EF01LP09", "EF01LP10", "EF01LP11", "EF01LP17", "EF01LP22", "EF01LP23", "EF12LP01", "EF12LP06", "EF12LP11",
      "EF01MA01", "EF01MA15",
      "EF01CI01",
      "EF01HI01",
      "EF01GE05",
      "EF01ER05",
      "EF15AR20", "EF15AR22", "EF12EF01", "EF12EF04",
      "EF01ERERMESQ01", "EF01CO01", "EF01CO06"],
    conexoes: [
      { titulo: "Do que são feitos e para onde vão", ids: ["EF01CI01", "EF01MA15", "EF01CO01", "EF01ERERMESQ01"],
        texto: "Ciências compara plástico, papel, vidro, metal, madeira e tecido, sua origem e seu descarte; Matemática compara massas e capacidades; Computação classifica por características; ERER apresenta a cestaria e a cerâmica de povos indígenas e o trabalho de artesãs e artesãos como tecnologias e marcas de identidade, nomeando o povo." },
      { titulo: "Eu cresci: o que não me serve mais", ids: ["EF01HI01", "EF01ER05", "EF01CI01", "EF01MA15"],
        texto: "Roupas e sapatos que ficaram pequenos mostram o crescimento (História) e guardam lembranças (Ensino Religioso); comparar tamanhos é Matemática; doar ou reaproveitar é Ciências." },
      { titulo: "Quem cuida do que jogamos fora", ids: ["EF01LP23", "EF01LP22", "EF01CO06", "EF12LP11"],
        texto: "A entrevista com uma catadora, um gari ou alguém de cooperativa de reciclagem é Português (campo investigativo); a gravação no celular da escola é um artefato que atende a uma necessidade; a reportagem da turma ganha fotolegendas." },
      { titulo: "Brinquedos e teatro com sucata", ids: ["EF12EF01", "EF12EF04", "EF12LP06", "EF15AR20", "EF15AR22"],
        texto: "Construir vai e vem e bilboquê com garrafas é seguir instruções de montagem (Português) e recriar brincadeiras populares (Educação Física); no teatro de objetos, a sucata vira personagem e a turma conversa sobre estereótipos (Arte)." },
      { titulo: "O tempo lá fora", ids: ["EF01GE05", "EF01MA01", "EF01LP17"],
        texto: "O diário do tempo registra calor, chuva e umidade (Geografia); a temperatura é um número que mede, não conta objetos (Matemática); a turma produz o quadro do tempo (Português)." }
    ],
    fora: "",
    criticas: ["EF01LP08", "EF01LP10"],
    integracao: "ERER: EF01ERERMESQ01 (cestaria, cerâmica e outros objetos de povos indígenas e de artesãs e artesãos da Baixada como tecnologias e marcadores de identidade). Computação: EF01CO01 (classificar materiais) e EF01CO06 (o celular da escola para gravar a entrevista).",
    metodologias: ["Investigação com objetos reais", "Entrevista com roteiro coletivo", "Diário do tempo", "Oficina de brinquedos com sucata", "Teatro de objetos"],
    recursos: ["Objetos de vários materiais e caixas para separar", "Roupas e sapatos que não servem mais (só para observar)", "Garrafas PET, tampas, barbante, cola", "Termômetro simples e quadro do tempo", "Celular da escola para gravar a entrevista (com autorização)"],
    avaliacao: [
      "Compara materiais e diz uma forma de descartar ou reaproveitar (EF01CI01).",
      "Compara tamanhos e massas com os termos adequados (EF01MA15).",
      "Reconhece aspectos do próprio crescimento (EF01HI01).",
      "Participa do roteiro e da entrevista com perguntas (EF01LP23).",
      "Nomeia as letras e usa a ordem alfabética (EF01LP10) e relaciona sons e letras (EF01LP08, acompanhamento): atualizar o andamento."
    ],
    inclusao: ["Objetos para tocar (textura, peso).", "Brinquedos de sucata com montagem em dupla.", "Entrevista com papéis variados (perguntar, gravar, segurar o cartaz)."],
    cuidados: ["O trabalho de catadoras e catadores apresentado com respeito, como trabalho importante para a cidade.", "Não pedir que a criança traga roupas que a família precisa doar ou usar; observar só o que for possível.", "Cestaria e cerâmica indígenas apresentadas com o nome do povo e como tecnologia atual, não “do passado”."],
    fontes: ["drake", "jacobs", "hernandez", "zabala", "fazenda"]
  },

  nov: {
    semanas: 4,
    pergunta: "O que a nossa turma pode fazer para cuidar do Rio Dona Eugênia?",
    justificativa: "O 4º bimestre de Português traz a campanha de conscientização: planejar e escrever slogans e peças para o público infantil, reconhecer a forma do slogan e analisar anúncios e campanhas (EF12LP12, EF12LP13, EF12LP15, EF12LP16). O Rio Dona Eugênia dá à campanha um motivo real e é o objeto da habilidade oficial de ERER (EF01ERERMESQ02). Ciências discute o descarte dos materiais (EF01CI01), Geografia os ritmos naturais, como a chuva, em diferentes escalas (EF01GE05), e Matemática compara medidas (EF01MA15). História retoma a memória dos mais velhos sobre o rio.",
    objetivos: [
      "Ler textos informativos sobre o Rio Dona Eugênia com o professor.",
      "Relacionar o lixo descartado de forma errada com a vida no rio e com as enchentes.",
      "Analisar campanhas e slogans e reconhecer sua forma.",
      "Planejar e produzir, com o professor, a campanha da turma, em papel e em áudio ou vídeo.",
      "Apresentar a campanha à escola e às famílias."
    ],
    habilidades: ["EF01LP03", "EF01LP06", "EF01LP08", "EF01LP12", "EF01LP17", "EF01LP21", "EF12LP03", "EF12LP06", "EF12LP11", "EF12LP12", "EF12LP13", "EF12LP15", "EF12LP16",
      "EF01MA01", "EF01MA15",
      "EF01CI01",
      "EF01HI02",
      "EF01GE05",
      "EF01ER04",
      "EF15AR09", "EF15AR11", "EF15AR26", "EF12EF11",
      "EF01ERERMESQ02", "EF01ERERMESQ03", "EF01CO04", "EF01CO07"],
    conexoes: [
      { titulo: "Conhecer o rio", ids: ["EF01ERERMESQ02", "EF01GE05", "EF01ER04", "EF01HI02", "EF01ERERMESQ03"],
        texto: "ERER lê textos informativos sobre o Rio Dona Eugênia e reconhece a função social da escrita; Geografia observa a chuva e a cheia do rio e compara com outros rios e outras épocas; Ensino Religioso valoriza as formas de vida que dependem do rio; História e ERER ouvem dos mais velhos como o rio era antes." },
      { titulo: "O lixo e o rio", ids: ["EF01CI01", "EF01MA15", "EF01MA01"],
        texto: "Ciências discute de que são feitos os resíduos e como descartá-los; Matemática compara massas e capacidades (o saco mais pesado, a garrafa que cabe mais) e lê números da campanha (datas, quantidades, telefones de serviço público, que são códigos)." },
      { titulo: "A campanha da turma", ids: ["EF12LP12", "EF12LP13", "EF12LP15", "EF12LP16", "EF01CO04", "EF01CO07", "EF15AR26"],
        texto: "Português analisa campanhas e slogans, planeja e escreve a campanha; Computação mostra que a mensagem pode circular em cartaz, áudio e vídeo e combina regras de autorização de imagem; Arte usa a fotografia e a gravação como recursos de criação." },
      { titulo: "Dança das águas", ids: ["EF15AR11", "EF15AR09", "EF12EF11"],
        texto: "Para a apresentação, a turma cria movimentos de água, chuva e peixes, percebendo as partes do corpo no movimento, e recria uma roda cantada com versos sobre o rio." }
    ],
    fora: "",
    criticas: ["EF01LP08", "EF01LP06"],
    integracao: "ERER: EF01ERERMESQ02 (textos informativos sobre o Rio Dona Eugênia; habilidade oficial) e EF01ERERMESQ03 (relatos dos mais velhos sobre o rio). Computação: EF01CO04 (a mensagem em vários meios) e EF01CO07 (autorização de imagem e cuidado com dados ao gravar e divulgar).",
    metodologias: ["Leitura compartilhada de textos informativos", "Escuta de relatos da comunidade", "Análise de campanhas reais", "Projeto com produto final (campanha) e apresentação", "Criação coletiva em dança e música"],
    recursos: ["Textos sobre o Rio Dona Eugênia fornecidos pela escola ou pela SEMED", "Campanhas públicas e anúncios para crianças (impressos e vídeos)", "Sacos, luvas e balança para a coleta simbólica no pátio da escola", "Celular da escola para fotografar e gravar", "Cartolina e canetas"],
    avaliacao: [
      "Reconhece a forma do slogan (frase curta, rima, repetição) e analisa uma campanha (EF12LP15, EF12LP16).",
      "Participa do planejamento e da escrita da campanha (EF12LP12, EF12LP13).",
      "Relaciona o descarte do lixo com o rio e com as enchentes (EF01CI01, EF01GE05).",
      "Compara massas e capacidades (EF01MA15).",
      "Segmenta e relaciona sons e letras ao escrever o slogan (EF01LP06, EF01LP08): atualizar o andamento."
    ],
    inclusao: ["Campanha em várias linguagens: desenho, áudio, gesto.", "Leitura do texto informativo com imagens.", "Funções diferentes na apresentação."],
    cuidados: ["Não usar textos ou dados sobre o rio que não venham de fonte confirmada pela escola ou pela SEMED.", "Não culpar moradores das margens: falar de cuidado coletivo e de serviço público.", "Coleta só simbólica e no pátio da escola, com luvas; nada de crianças recolhendo lixo no rio."],
    nota: "EF01HI02 é do 1º e do 3º bimestre no currículo: aqui é retomada (memória dos mais velhos sobre o rio), porque o 4º bimestre de História traz só EF01HI01, que fica em outubro e dezembro.",
    fontes: ["drake", "jacobs", "hernandez", "freire", "dolz"]
  },

  dez: {
    semanas: 2,
    pergunta: "O que aprendemos e como crescemos neste ano?",
    justificativa: "Dezembro é curto e fecha o ano. História pede o crescimento registrado nas lembranças (EF01HI01): comparar a escrita, o desenho e a altura de fevereiro com os de agora mostra à criança o quanto ela cresceu e aprendeu. Português retoma a apreciação e a produção de textos versificados (EF12LP19, EF12LP07, EF12LP05) e a recontagem (EF01LP25) numa festa de leitura. Matemática mede o crescimento (EF01MA15) e Ciências faz os presentes de fim de ano com material reaproveitado (EF01CI01). É também a última sondagem do ano.",
    objetivos: [
      "Reconhecer o próprio crescimento e o que aprendeu no ano.",
      "Apreciar e recitar poemas e cantigas, percebendo rimas e jogos de palavras.",
      "Recontar histórias, com o professor como escriba, para o livro da turma.",
      "Fazer a última sondagem e atualizar o andamento de todas as habilidades críticas.",
      "Celebrar com as famílias numa festa de leitura."
    ],
    habilidades: ["EF01LP01", "EF01LP03", "EF01LP05", "EF01LP06", "EF01LP08", "EF01LP09", "EF01LP10", "EF01LP18", "EF01LP19", "EF01LP25", "EF12LP01", "EF12LP05", "EF12LP07", "EF12LP19",
      "EF01MA01", "EF01MA15",
      "EF01CI01",
      "EF01HI01",
      "EF01GE05",
      "EF01ER05",
      "EF15AR17", "EF15AR18", "EF12EF11",
      "EF01ERERMESQ04", "EF01ERERMESQ03", "EF01CO04"],
    conexoes: [
      { titulo: "Como eu cresci", ids: ["EF01HI01", "EF01MA15", "EF01LP03", "EF01ER05", "EF01ERERMESQ04"],
        texto: "História registra o crescimento; Matemática compara a altura de fevereiro e de dezembro; Português compara a escrita do começo do ano com a de agora; Ensino Religioso acolhe lembranças; a escrevivência final registra o ano da turma." },
      { titulo: "Festa de leitura", ids: ["EF12LP19", "EF12LP07", "EF01LP19", "EF12LP05", "EF01LP25", "EF15AR18", "EF15AR17"],
        texto: "Poemas, cantigas e histórias recitados e recontados; um contador de histórias da comunidade ou um teatro de bonecos; a turma sonoriza a sua história preferida." },
      { titulo: "Presentes reaproveitados", ids: ["EF01CI01", "EF01GE05"],
        texto: "Ciências escolhe materiais que podem virar presente (vidro, lata, papel) e discute o que não serve; Geografia fecha o diário do tempo do ano: dezembro, verão, mais calor e chuvas fortes." },
      { titulo: "O livro da turma", ids: ["EF01CO04", "EF01LP18", "EF01ERERMESQ03"],
        texto: "O livro reúne cantigas, parlendas e histórias aprendidas com as famílias ao longo do ano: é informação guardada e transmitida (Computação) e memória da tradição oral (ERER)." }
    ],
    fora: "",
    criticas: ["EF01LP08", "EF01LP10", "EF01LP06"],
    integracao: "ERER: EF01ERERMESQ04 (escrevivência final da turma) e EF01ERERMESQ03 (o livro com os saberes das famílias). Computação: EF01CO04 (o livro e o áudio da turma guardam e transmitem o que foi aprendido).",
    metodologias: ["Portfólio (comparação de produções de fevereiro e dezembro)", "Sarau / festa de leitura", "Recontagem com professor escriba", "Sondagem final", "Oficina de presentes com material reaproveitado"],
    recursos: ["Produções de fevereiro guardadas (sondagens, desenhos)", "Fita métrica de parede", "Livros de poemas e histórias", "Potes, latas e papéis para os presentes", "Celular da escola para gravar o sarau (com autorização)"],
    avaliacao: [
      "Compara as próprias produções e diz o que aprendeu (EF01HI01, EF01LP03).",
      "Recita com entonação e identifica rimas e jogos de palavras (EF01LP19, EF12LP19).",
      "Reconta uma história com começo, meio e fim (EF01LP25).",
      "Sondagem final: escrita (acompanhamento de EF01LP02), EF01LP06, EF01LP08 e EF01LP10; contagem e cálculo (acompanhamento de EF01MA04 e EF01MA07) e localização (EF01MA11). Atualizar o andamento de todas as críticas para o próximo ano.",
      "Mede e compara alturas (EF01MA15)."
    ],
    inclusao: ["Portfólio com o que cada criança escolhe mostrar.", "Participação no sarau de muitos jeitos (recitar, tocar, segurar o cartaz).", "Sondagem individual, em ambiente calmo."],
    cuidados: ["Comparar cada criança com ela mesma, nunca com os colegas.", "Medir a altura sem comentários sobre corpo e peso.", "Festa sem caráter religioso obrigatório: famílias celebram o fim do ano de formas diferentes."],
    nota: "As habilidades críticas EF01LP02, EF01MA04 e EF01MA07 não são do 4º bimestre no currículo: aparecem só na sondagem final, como acompanhamento.",
    fontes: ["drake", "jacobs", "wiggins", "soares", "ferreiro"]
  }
});
window.MAPA_ANO_1ANO.forEach(m => { if (["out", "nov", "dez"].includes(m.id)) m.pronto = true; });

/* ================================================================ SEMANA, REVISÃO E AVALIAÇÃO (v0.13; foco no básico e especialistas v0.14)
   Pedido da Verônica (04/12/2026): todas as disciplinas em todas as semanas; habilidades se repetem como revisão;
   semanas de avaliação; revisão e avaliação programadas a partir da ciência cognitiva, só com artigos científicos.
   O que veio de cada artigo está em "achado"; o que é decisão do app está em "no app" (inferência, sugestão). */
Object.assign(window.FONTES_CRITICAS, {
  cepeda: "CEPEDA, N. J.; PASHLER, H.; VUL, E.; WIXTED, J. T.; ROHRER, D. Distributed practice in verbal recall tasks: a review and quantitative synthesis. Psychological Bulletin, v. 132, n. 3, p. 354-380, 2006. doi:10.1037/0033-2909.132.3.354",
  vlach: "VLACH, H. A.; SANDHOFER, C. M. Distributing learning over time: the spacing effect in children's acquisition and generalization of science concepts. Child Development, v. 83, n. 4, p. 1137-1144, 2012. doi:10.1111/j.1467-8624.2012.01781.x",
  dunlosky: "DUNLOSKY, J.; RAWSON, K. A.; MARSH, E. J.; NATHAN, M. J.; WILLINGHAM, D. T. Improving students' learning with effective learning techniques. Psychological Science in the Public Interest, v. 14, n. 1, p. 4-58, 2013. doi:10.1177/1529100612453266",
  agarwal: "AGARWAL, P. K.; NUNES, L. D.; BLUNT, J. R. Retrieval practice consistently benefits student learning: a systematic review of applied research in schools and classrooms. Educational Psychology Review, v. 33, p. 1409-1453, 2021. doi:10.1007/s10648-021-09595-9",
  karpicke16: "KARPICKE, J. D.; BLUNT, J. R.; SMITH, M. A. Retrieval-based learning: positive effects of retrieval practice in elementary school children. Frontiers in Psychology, v. 7, art. 350, 2016. doi:10.3389/fpsyg.2016.00350",
  fazio: "FAZIO, L. K.; MARSH, E. J. Retrieval-based learning in children. Current Directions in Psychological Science, v. 28, n. 2, p. 111-116, 2019. doi:10.1177/0963721418806673",
  brunmair: "BRUNMAIR, M.; RICHTER, T. Similarity matters: a meta-analysis of interleaved learning and its moderators. Psychological Bulletin, v. 145, n. 11, p. 1029-1052, 2019. doi:10.1037/bul0000209",
  hattie: "HATTIE, J.; TIMPERLEY, H. The power of feedback. Review of Educational Research, v. 77, n. 1, p. 81-112, 2007. doi:10.3102/003465430298487",
  blackwiliam: "BLACK, P.; WILIAM, D. Assessment and classroom learning. Assessment in Education: Principles, Policy & Practice, v. 5, n. 1, p. 7-74, 1998. doi:10.1080/0969595980050102",
  sweller: "SWELLER, J.; VAN MERRIËNBOER, J. J. G.; PAAS, F. Cognitive architecture and instructional design: 20 years later. Educational Psychology Review, v. 31, p. 261-292, 2019. doi:10.1007/s10648-019-09465-5",
  duncan: "DUNCAN, G. J. et al. School readiness and later achievement. Developmental Psychology, v. 43, n. 6, p. 1428-1446, 2007. doi:10.1037/0012-1649.43.6.1428",
  melby: "MELBY-LERVÅG, M.; LYSTER, S.-A. H.; HULME, C. Phonological skills and their role in learning to read: a meta-analytic review. Psychological Bulletin, v. 138, n. 2, p. 322-352, 2012. doi:10.1037/a0026744",
  simonsmeier: "SIMONSMEIER, B. A.; FLAIG, M.; DEIGLMAYR, A.; SCHALK, L.; SCHNEIDER, M. Domain-specific prior knowledge and learning: a meta-analysis. Educational Psychologist, v. 57, n. 1, p. 31-54, 2022. doi:10.1080/00461520.2021.1939700",
  wilhelm: "WILHELM, I.; DIEKELMANN, S.; BORN, J. Sleep in children improves memory performance on declarative but not procedural tasks. Learning & Memory, v. 15, n. 5, p. 373-377, 2008. doi:10.1101/lm.803708"
});
window.SEMANA_1ANO = {
  rotina: {
    suposicao: "Rede de Mesquita: em média 4 horas e meia por dia, 5 dias por semana. Arte e Educação Física são dadas por professores especialistas: as atividades dessas áreas aparecem como sugestão para combinar com eles, e o regente faz a ponte em sala.",
    integral: "Escolas de tempo integral: a proposta é a mesma; o tempo a mais pode ir para leitura em voz alta, retomadas em pequenos grupos com quem precisa de mais apoio, brincadeiras e o aprofundamento das atividades do mês.",
    todoDia: [
      "Acolhida, calendário e leitura em voz alta pelo professor (cerca de 20 min).",
      "Retomada rápida (5 min): três perguntas sobre algo de dias ou semanas anteriores; as crianças tentam lembrar antes da resposta.",
      "Português (cerca de 1 h 15): consciência fonológica, letras e sons, leitura e escrita.",
      "Matemática (cerca de 45 min a 1 h).",
      "Bloco da atividade integrada do dia (cerca de 1 h): é onde entram as atividades da proposta, no dia sugerido.",
      "Lanche, recreio e organização completam as 4 horas e meia."
    ],
    semana: [
      "Arte e Educação Física: com os professores especialistas, nos horários da escola. As atividades marcadas “Com o especialista” são sugestões para combinar com eles; o regente retoma em sala o que a turma viveu.",
      "Sexta: Retomada da semana (20 a 30 min), misturando áreas, sem nota.",
      "Toda semana tem as 8 disciplinas: Português, Matemática, Ciências, História, Geografia e Ensino Religioso com o regente (atividade nova ou retomada) e Arte e Educação Física com os especialistas. O app mostra isso no topo de cada semana.",
      "Última semana de cada bimestre: Revisão e avaliação (circuito de retomada, sondagens, portfólio e autoavaliação)."
    ]
  },
  principios: [
    { titulo: "Espaçar: voltar ao que foi aprendido depois de um tempo",
      achado: "Estudar o mesmo conteúdo em sessões separadas no tempo melhora a retenção, comparado a concentrar tudo de uma vez (meta-análise, Cepeda et al., 2006). Em crianças de 5 a 7 anos, aulas de Ciências distribuídas em quatro dias levaram a mais generalização do que as mesmas aulas num dia só, e o efeito ainda aparecia uma semana depois (Vlach e Sandhofer, 2012). Prática distribuída e prática de testes foram as duas técnicas de “alta utilidade” na revisão de Dunlosky et al. (2013).",
      noApp: "As habilidades que sustentam as outras voltam no máximo a cada 4 a 6 semanas e em todas as semanas de revisão; as demais voltam, em geral, uma vez depois de trabalhadas. Os intervalos são escolha da equipe do app.",
      fontes: ["cepeda", "vlach", "dunlosky"] },
    { titulo: "Foco no básico: consolidar o que sustenta o resto",
      achado: "Habilidades iniciais de matemática e de leitura foram os preditores mais consistentes do desempenho escolar posterior, com a matemática à frente (Duncan et al., 2007, seis estudos longitudinais). A consciência de fonemas foi um correlato forte da leitura de palavras (meta-análise de Melby-Lervåg, Lyster e Hulme, 2012). O conhecimento prévio na área está fortemente associado ao que o aluno sabe depois (correlação média de cerca de 0,53 em 493 estudos), embora a relação com o ganho varie (Simonsmeier et al., 2022). A memória de trabalho é limitada para o que é novo (Sweller et al., 2019).",
      noApp: "O app dá mais retomadas às habilidades de alfabetização e numeramento e às que sustentam outras em cada área, e menos às demais, sem esconder nenhuma: todas continuam nas atividades do mês. O critério está no relatório e nas Orientações.",
      fontes: ["duncan", "melby", "simonsmeier", "sweller"] },
    { titulo: "Recuperar: tentar lembrar antes de ver a resposta",
      achado: "Tentar lembrar (prática de recuperação) ensina mais do que reler ou rever: numa revisão sistemática de 50 experimentos feitos em escolas, a maioria mostrou benefício médio ou grande (Agarwal, Nunes e Blunt, 2021). Com crianças do 4º ano, recuperar foi melhor do que reestudar, numa tarefa com pistas que garantia alto sucesso (Karpicke, Blunt e Smith, 2016). Em crianças, os maiores ganhos vêm quando a recuperação é “esforçada, mas bem-sucedida” (Fazio e Marsh, 2019).",
      noApp: "As retomadas são desafios curtos, com pistas (figura, primeira letra, material concreto) para que quase todos consigam; sem nota e sem formato de prova. Faixa de 6 e 7 anos: resposta oral, por gesto, desenho ou material.",
      fontes: ["agarwal", "karpicke16", "fazio"] },
    { titulo: "Intercalar: misturar, mas com critério",
      achado: "Misturar tipos de problema ajudou na Matemática (efeito moderado) e em materiais visuais, mas atrapalhou na aprendizagem de listas de palavras (meta-análise, Brunmair e Richter, 2019).",
      noApp: "A retomada da sexta mistura áreas e tipos de problema de Matemática; o treino de letras e sons (palavras) segue em blocos no momento de Português.",
      fontes: ["brunmair"] },
    { titulo: "Dar retorno na hora, sobre a tarefa",
      achado: "O feedback ajuda mais quando diz à criança onde ela está, aonde precisa chegar e qual o próximo passo, falando da tarefa e do processo; elogio genérico à pessoa ajuda pouco (Hattie e Timperley, 2007).",
      noApp: "Depois de cada tentativa na retomada, o professor confirma ou corrige na hora e mostra o caminho (ex.: “ouça o primeiro som: /m/… qual letra faz esse som?”).",
      fontes: ["hattie"] },
    { titulo: "Avaliar para ensinar (avaliação formativa)",
      achado: "A revisão de Black e Wiliam (1998) reuniu estudos mostrando que a avaliação formativa, usada para ajustar o ensino, melhora a aprendizagem, com ganhos especialmente para os alunos com mais dificuldade.",
      noApp: "O “Observe” de cada atividade, as retomadas e o andamento das habilidades são avaliação formativa; a semana de revisão e avaliação do bimestre junta essas evidências com sondagens e portfólio, sem prova pesada.",
      fontes: ["blackwiliam"] },
    { titulo: "Pouca coisa nova de cada vez (carga cognitiva)",
      achado: "A memória de trabalho é limitada para informação nova; o ensino deve reduzir o que sobrecarrega sem necessidade e dar apoio (exemplos resolvidos, orientação) a quem está começando (Sweller, van Merriënboer e Paas, 2019).",
      noApp: "Uma consigna por vez, material concreto, retomadas curtas, e o professor mostra um exemplo antes da criança fazer sozinha.",
      fontes: ["sweller"] },
    { titulo: "Dormir entre um dia e outro ajuda a fixar",
      achado: "Em crianças de 6 a 8 anos, o sono depois de aprender melhorou a memória de conteúdos declarativos (pares de palavras, localização de objetos) (Wilhelm, Diekelmann e Born, 2008).",
      noApp: "É mais um motivo para distribuir as atividades pelos dias e começar o dia com a retomada rápida do que foi visto na véspera.",
      fontes: ["wilhelm"] }
  ]
};

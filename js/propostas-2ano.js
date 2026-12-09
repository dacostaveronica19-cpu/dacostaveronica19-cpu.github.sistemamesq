/* Propostas MENSAIS de planejamento do 2º ano. SUGESTÃO DO APP, não é texto oficial. Validar com a equipe pedagógica da SEMED.
   Mesmas regras do 1º ano (ver orientacoes/ORIENTACOES.md e relatorio-2ano.md): habilidades do bimestre certo
   (Deliberação CME 41/2022), críticas em foco, ERER e Computação só com pontes legítimas (js/pontes-2ano.js), sem
   estereótipos; todas as disciplinas em todas as semanas; todo dia com uma atividade principal; retomadas espaçadas
   com foco no básico; última semana do bimestre de revisão e avaliação; Arte e Ed. Física com os especialistas.
   As atividades (com Como/Observe por habilidade e o dia) ficam em js/atividades-2ano.js; a lista "habilidades"
   de cada mês é montada lá, a partir das atividades novas (não retomadas).
   SUPOSIÇÃO: o mesmo calendário do 1º ano (1º bim. fev–abr, 2º mai–jul, 3º ago–set, 4º out–dez). */

window.MAPA_ANO_2ANO = [
  { id: "fev", mes: "Fevereiro", bim: 1, tema: "Minha história: objetos, fotos e memórias" },
  { id: "mar", mes: "Março", bim: 1, tema: "De onde viemos: as famílias que formam o bairro" },
  { id: "abr", mes: "Abril", bim: 1, tema: "Água, plantas e o lugar onde vivo" },
  { id: "mai", mes: "Maio", bim: 2, tema: "Da horta ao prato: plantas, alimentos e saúde" },
  { id: "jun", mes: "Junho", bim: 2, tema: "Quem faz o quê na escola e no bairro" },
  { id: "jul", mes: "Julho", bim: 2, tema: "Crescer com direitos: o tempo da vida" },
  { id: "ago", mes: "Agosto", bim: 3, tema: "O Sol, a sombra e o tempo" },
  { id: "set", mes: "Setembro", bim: 3, tema: "Ruas, bairros e caminhos de Mesquita" },
  { id: "out", mes: "Outubro", bim: 4, tema: "Objetos, materiais e moradias: ontem e hoje" },
  { id: "nov", mes: "Novembro", bim: 4, tema: "Consumir com consciência: campanha da turma" },
  { id: "dez", mes: "Dezembro", bim: 4, tema: "O que aprendemos: jornal e mostra da turma" }
];

window.PROPOSTAS_2ANO = {
  /* ================================================================ FEVEREIRO */
  fev: {
    semanas: 3,
    pergunta: "Que histórias a minha vida, a minha família e os meus objetos contam?",
    justificativa: "É o reencontro depois das férias e o começo do 2º ano. No 1º bimestre, o currículo de Mesquita pede em História objetos e documentos pessoais como fontes de memória (EF02HI04, EF02HI05, EF02HI09), mudança e pertencimento (EF02HI03) e a organização do tempo (EF02HI06, EF02HI07); em Geografia, as famílias e suas diferenças (EF02GE01MESQ); em Ensino Religioso, as formas de registrar memórias (EF02ER03). A 'caixa da memória' junta tudo isso e dá às crianças palavras significativas para ler e escrever. É também o mês das sondagens das habilidades críticas que continuam a alfabetização e o numeramento do 1º ano: ler palavras novas (EF12LP01), sílabas complexas (EF02LP04), correspondências regulares (EF02LP03), valor posicional, composição de números e fatos básicos (EF02MA01, EF02MA04, EF02MA05).",
    objetivos: [
      "Ler e escrever palavras e legendas sobre a própria história, com atenção às sílabas e às letras.",
      "Estimar, contar, comparar e decompor quantidades e números do dia a dia (idades, datas, coleções).",
      "Reconhecer objetos, fotos e documentos como fontes de memória e organizá-los no tempo.",
      "Conhecer as partes do corpo e perceber como o corpo mudou desde que era bebê.",
      "Respeitar as diferentes famílias e as memórias de cada colega."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "A caixa da memória", ids: ["EF02HI04", "EF02HI09", "EF02ER03", "EF02CO01"],
        texto: "Cada criança traz, com a família, um objeto, foto ou documento. Em História, ele é fonte de memória (por que foi guardado?); em Ensino Religioso, é uma forma de registrar lembranças; em Computação, a turma organiza o 'museu' por atributos (pessoal, familiar, escolar; antigo, atual), percebendo que critérios diferentes geram grupos diferentes." },
      { titulo: "Eu cresci: corpo, tempo e números", ids: ["EF02CIMESQ02", "EF02HI03", "EF02HI06", "EF02MA01"],
        texto: "Ciências nomeia as partes do corpo e suas funções no contorno do corpo; História compara o bebê de ontem com a criança de hoje e organiza a vida numa linha do tempo; Matemática usa idades e anos para comparar e ordenar números." },
      { titulo: "Bilhete e livro: escrever para alguém", ids: ["EF02LP13", "EF02LP16", "EF02LP01", "EF12LP03"],
        texto: "O bilhete às famílias tem destinatário e finalidade reais; o livro 'Minha história' tem legendas que a criança escreve e copia com cuidado. Português trabalha o formato dos gêneros e as convenções da escrita a serviço da história de cada um." },
      { titulo: "Quem mora comigo", ids: ["EF02GE01MESQ", "EF02ER01", "EF02HI01"],
        texto: "Geografia compara as famílias da turma e como elas mudaram com o tempo; Ensino Religioso e História reconhecem os espaços de convivência (casa, escola) e o que aproxima as pessoas. Todas as configurações familiares são acolhidas." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP04", "EF02LP03", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO01 (organizar o museu da turma por atributos) e EF02CO05 (fotos no álbum e no celular: características e usos das tecnologias que guardam memórias). ERER entra em março, pelas migrações das famílias (EF02ERERMESQ01 e 02).",
    metodologias: [
      "Sondagens no início do ano (leitura de palavras, escrita com sílabas de vários formatos, contagem e valor posicional), para marcar o andamento das críticas.",
      "Rodas de conversa e apresentação oral dos objetos da caixa da memória.",
      "Escrita coletiva (professor escriba) e escrita em duplas produtivas, com revisão.",
      "Material concreto em Matemática (tampinhas, palitos amarrados de 10 em 10, quadro de valor posicional).",
      "Portfólio individual: o livro 'Minha história', que continua em março."
    ],
    recursos: ["Caixa ou mala para a 'caixa da memória'", "Fichas de palavras e sílabas móveis", "Tampinhas, palitos e elásticos", "Barbante e papel pardo", "Calendário grande da sala", "Livros de literatura infantil do acervo da escola"],
    avaliacao: [
      "Sondagem de leitura de palavras (EF12LP01) e de escrita com sílabas CV, CVC e CCV (EF02LP04, EF02LP03): registrar no andamento.",
      "Estima, conta agrupando e compara coleções? Explica o valor de cada algarismo em números como 34 e 43? (EF02MA02, EF02MA01)",
      "Compõe e decompõe idades e quantidades com material (EF02MA04); usa fatos básicos sem contar nos dedos (EF02MA05).",
      "Apresenta o objeto da caixa da memória dizendo por que ele foi guardado (EF02HI04, EF02HI09)."
    ],
    inclusao: [
      "Sondagens individuais, curtas, com material concreto e sem tempo marcado.",
      "Quem não pode trazer objeto pode desenhar ou contar uma lembrança; a escola oferece fotos do 1º ano.",
      "Letras ampliadas, pranchas de comunicação e resposta oral ou por gesto."
    ],
    cuidados: [
      "Acolher todas as configurações familiares: 'quem mora comigo' e 'quem cuida de mim', nunca só pai e mãe.",
      "Ninguém é obrigado a expor a história da família; objetos valiosos ficam em casa (pode ser foto do objeto).",
      "Documentos pessoais: mostrar só o que a família autorizar, sem números de documentos."
    ],
    fontes: ["drake", "jacobs", "wiggins", "zabala", "bnccInterd"]
  },

  /* ================================================================ MARÇO */
  mar: {
    semanas: 4,
    pergunta: "De onde vieram as famílias do nosso bairro e o que trouxeram com elas?",
    justificativa: "O 1º bimestre de Geografia pede a história das migrações no bairro (EF02GE01) e a comparação de costumes e tradições (EF02GE02, EF02GE04); História pede a diversidade de povos que formaram a nossa identidade (EF02HI01MESQ), as histórias das famílias em diferentes fontes (EF02HI08) e os papéis e trabalhos na comunidade (EF02HI02, EF02HI10). O Currículo integrado de Computação e ERER do 2º ano trata justamente disso: traçar com algoritmos desplugados os percursos de migração e fixação de famílias de matriz indígena e africana nos bairros de Mesquita (EF02ERERMESQ01) e organizar as informações do passado contadas pelos mais velhos (EF02ERERMESQ02, ligada pelo próprio documento a EF02HI08 e EF02HI09). Português ganha um motivo real para a entrevista (EF02LP22, EF02LP25) e para ler e cantar as cantigas que vieram com as famílias (EF02LP12, EF02LP15); Matemática organiza as respostas, resolve problemas e programa percursos no quadriculado (EF02MA06, EF02MA12, EF02MA13).",
    objetivos: [
      "Investigar com as famílias de onde vieram e como chegaram ao bairro, valorizando todas as trajetórias.",
      "Planejar, fazer e registrar uma entrevista com um morador mais velho.",
      "Representar percursos com setas e repetições e desenhar roteiros simples.",
      "Resolver problemas de juntar, acrescentar, separar e retirar com os dados da turma.",
      "Ler e cantar cantigas trazidas pelas famílias, percebendo rimas e ritmo."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O caminho das famílias", ids: ["EF02GE01", "EF02ERERMESQ01", "EF02MA12", "EF02CO02"],
        texto: "A partir do que as famílias contam, a turma traça no quadriculado o caminho de chegada ao bairro com comandos ('ande 3 vezes, vire à direita'). Geografia aprende a história das migrações; ERER valoriza trajetórias de famílias de matriz indígena e africana como parte da formação de Mesquita; Matemática trabalha localização e mudança de direção; Computação, algoritmos com repetição e a precisão das instruções." },
      { titulo: "A memória dos mais velhos", ids: ["EF02HI08", "EF02ERERMESQ02", "EF02LP22", "EF02LP25"],
        texto: "A entrevista com um morador mais velho é fonte histórica (História), texto com formato próprio (Português) e conjunto de dados a organizar por critérios (ERER e Computação: trabalho, casa, festas), como pede o currículo integrado." },
      { titulo: "Costumes que vieram junto", ids: ["EF02GE02", "EF02ER02", "EF02LP12", "EF15AR13"],
        texto: "Comidas, festas, músicas e brincadeiras das famílias: Geografia compara costumes com respeito às diferenças; Ensino Religioso reconhece formas diversas de viver e crer; Português lê e canta as cantigas; Arte aprecia as músicas e suas funções." },
      { titulo: "Dados da turma", ids: ["EF02MA06", "EF02MA03", "EF02LP20"],
        texto: "Quantas famílias vieram de outro estado? Quantas a mais do que de outro bairro? Os números da pesquisa viram problemas de Matemática e uma tabela que Português ensina a ler: para que serve um texto que apresenta resultados de pesquisa." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP04", "EF02MA05", "EF02MA04"],
    integracao: "ERER: EF02ERERMESQ01 (percursos de migração como algoritmos desplugados) e EF02ERERMESQ02 (organizar a memória da comunidade), esta com ligação oficial a EF02HI08 e EF02HI09. Computação: EF02CO02 (algoritmos com repetições simples) e EF02CO01 (organizar dados por atributos).",
    metodologias: [
      "Pesquisa com as famílias (bilhete com duas perguntas) e roda de socialização.",
      "Entrevista coletiva com convidado da comunidade, com roteiro escrito pela turma.",
      "Algoritmos desplugados no quadriculado do chão (fita crepe) e no papel.",
      "Resolução de problemas com dados reais da turma, com registro livre (desenho, material, conta).",
      "Leitura e canto diários das cantigas das famílias (rotina de alfabetização)."
    ],
    recursos: ["Bilhete de pesquisa para as famílias", "Mapa do Brasil e do estado do Rio de Janeiro", "Fita crepe para o quadriculado no chão", "Setas recortadas (comandos)", "Gravador de áudio da escola (com autorização)", "Papel quadriculado"],
    avaliacao: [
      "Lê com autonomia a letra de uma cantiga conhecida e localiza palavras (EF02LP12, EF12LP01).",
      "Faz perguntas pertinentes na entrevista e reconhece o formato pergunta-resposta (EF02LP22, EF02LP25).",
      "Escreve e executa uma sequência de comandos com repetição e corrige quando o percurso dá errado (EF02MA12, EF02CO02).",
      "Resolve problemas de adição e subtração com estratégia própria e explica (EF02MA06)."
    ],
    inclusao: [
      "Comandos com setas grandes e cores; a criança pode executar com o corpo, com um boneco ou apontando.",
      "Perguntas da entrevista em fichas com desenho; quem não fala em público pode entregar a pergunta escrita.",
      "Problemas com material concreto e números menores para quem precisa."
    ],
    cuidados: [
      "Migração não é só 'vir de longe': mudar de bairro também conta. Nenhuma origem é melhor que outra.",
      "Nomear os povos e as regiões (ex.: 'família que veio da Paraíba', 'de origem guarani') e evitar 'indígena' genérico; sem fantasias nem caricaturas.",
      "Não pedir documentos nem endereços; não expor famílias em situação delicada (refúgio, perda de moradia).",
      "Gravações só com autorização de imagem e voz."
    ],
    fontes: ["drake", "jacobs", "freire", "hernandez", "fazenda", "bnccInterd"]
  },

  /* ================================================================ ABRIL */
  abr: {
    semanas: 4,
    pergunta: "Como a água e o solo fazem a vida acontecer no lugar onde eu vivo, e como cuidamos deles?",
    justificativa: "Ciências pede no 1º bimestre a investigação da água e da luz para as plantas (EF02CI05), as características de plantas e animais do cotidiano (EF02CI04) e o uso adequado da água (EF02CIMESQ01). Geografia pede o solo e a água e seus usos (EF02GE11), as atividades extrativas e seus impactos (EF02GE07), as mudanças na paisagem em imagens de épocas diferentes (EF02GE05) e a escola em imagens aéreas (EF02GE09); História, os impactos do trabalho no ambiente (EF02HI11). Português traz notícias e campanhas para crianças (EF12LP08, EF12LP09, EF12LP11, EF12LP12) e o registro de pesquisa (EF02LP23). A experiência com feijões e a campanha da turma sobre a água juntam essas habilidades num projeto com produto final. A última semana é de revisão e avaliação do bimestre.",
    objetivos: [
      "Investigar o que as plantas precisam para viver e registrar observações.",
      "Reconhecer usos da água e do solo e atitudes de cuidado, na escola e em casa.",
      "Comparar imagens de um mesmo lugar em épocas diferentes e localizar a escola vista de cima.",
      "Ler notícias e campanhas para crianças e produzir um slogan e um cartaz.",
      "Descrever e completar padrões em sequências."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O feijão que cresce", ids: ["EF02CI05", "EF12LP04", "EF02LP23", "EF02MA10"],
        texto: "Ciências investiga a água e a luz para as plantas; Português lê as instruções de plantio e registra observações; Matemática descreve a regularidade do crescimento e das sequências de folhas e sementes." },
      { titulo: "A água que usamos", ids: ["EF02CIMESQ01", "EF02GE11", "EF02HI11", "EF02GE07"],
        texto: "Ciências mede e discute o uso da água; Geografia mostra de onde vêm a água e o solo e como são usados na cidade e no campo; História e Geografia olham os impactos das atividades de trabalho e extração no ambiente." },
      { titulo: "Campanha da turma", ids: ["EF12LP09", "EF12LP12", "EF12LP11", "EF02ER04"],
        texto: "Ler campanhas reais para crianças e criar o slogan e o cartaz da turma sobre a água; Ensino Religioso observa os símbolos e placas dos espaços de convivência que ajudam a cuidar do que é de todos." },
      { titulo: "O lugar visto de cima e de outras épocas", ids: ["EF02GE09", "EF02GE05", "EF02GE08", "EF15AR02"],
        texto: "Comparar a foto da fachada da escola com a imagem aérea, e fotos antigas e atuais do bairro (vindas da escola, da SEMED ou das famílias); representar o lugar com desenho e mapa, explorando linhas, formas e cores." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO06 (cuidados ao pesquisar na internet com o professor) e EF02CO01 (registrar observações com atributos). O Rio Dona Eugênia pode entrar pela água do bairro, sempre com textos e dados da escola ou da SEMED: o app não traz dados sobre o rio.",
    nota: "Semana 4: revisão e avaliação do 1º bimestre (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova).",
    metodologias: [
      "Experiência com controle (feijões com e sem água, com e sem luz) e caderno de observação.",
      "Leitura compartilhada de notícias e campanhas para crianças, com análise do formato.",
      "Pesquisa em site confiável conduzida pelo professor, com conversa sobre segurança.",
      "Produção coletiva de campanha (slogan, cartaz, legenda de foto).",
      "Semana de revisão e avaliação em estações, sem nota."
    ],
    recursos: ["Copos, algodão ou terra, feijões", "Caixa de papelão para o 'sem luz'", "Balde e copo medidor", "Fotos antigas e atuais do bairro (escola, SEMED ou famílias)", "Imagem aérea da escola impressa ou projetada", "Cartolina, canetas, tinta"],
    avaliacao: [
      "Registra no caderno de observação o que aconteceu com cada feijão e explica por quê (EF02CI05, EF02LP23).",
      "Diz duas atitudes para não desperdiçar água e justifica (EF02CIMESQ01).",
      "Localiza a escola na imagem aérea e diferencia visão vertical e oblíqua (EF02GE09).",
      "Semana 4: circuito de retomada com todas as essenciais trabalhadas no bimestre; nova sondagem de leitura, escrita e números para comparar com fevereiro."
    ],
    inclusao: [
      "Observação com lupa e registro por desenho ou foto para quem ainda não escreve com autonomia.",
      "Imagens ampliadas e em relevo (contorno com cola) para localizar a escola.",
      "Funções na campanha conforme o jeito de cada um: desenhar, escrever, falar, gravar."
    ],
    cuidados: [
      "Não culpar famílias pelo uso da água: o foco são atitudes possíveis e o que cabe ao poder público.",
      "Fotos antigas do bairro: citar de onde vieram; sem informação conferida, não afirmar datas nem fatos sobre o rio."
    ],
    fontes: ["drake", "wiggins", "hernandez", "dolz", "bnccInterd"]
  }
};

/* ===================================================================== 2º BIMESTRE (maio a julho) */
Object.assign(window.PROPOSTAS_2ANO, {
  /* ================================================================ MAIO */
  mai: {
    semanas: 4,
    pergunta: "De onde vem o que a gente come e como a comida ajuda a crescer e a viver bem?",
    justificativa: "No 2º bimestre, Ciências pede as partes da planta e suas funções (EF02CI06), a alimentação adequada em qualquer fase da vida (EF02CIMESQ04) e a higiene pessoal e dos espaços (EF02CIMESQ03), continuando a investigação de abril sobre plantas, água e luz (EF02CI04, EF02CI05). Português traz receitas e instruções (EF12LP04, EF02LP16, EF12LP06), verbetes e relatos de experimento (EF12LP17, EF02LP22, EF02LP24, EF02LP25) e, na ortografia, as marcas de nasalidade e a separação das palavras (EF02LP05, EF02LP08). Matemática ganha sentido na horta e na cozinha: multiplicação como adição de parcelas iguais (EF02MA07), dobro e metade (EF02MA08) e medidas de comprimento (EF02MA16). Geografia e História olham o trabalho no campo e na cidade e seus impactos (EF02GE07, EF02GE11, EF02HI10, EF02HI11) e os costumes de cada família (EF02GE02, EF02HI08). Ensino Religioso trata de alimentos com significado sagrado em diferentes tradições (EF02ER06, EF02ER07). A horta da turma (ou um canteiro em garrafas) e o livro de receitas das famílias juntam tudo isso.",
    objetivos: [
      "Reconhecer as partes da planta, sua função e quais delas comemos.",
      "Ler, escrever e gravar receitas e instruções, com atenção ao formato.",
      "Resolver problemas de parcelas iguais, dobro e metade, e medir comprimentos.",
      "Entender que a alimentação adequada e a higiene cuidam da saúde em qualquer idade.",
      "Conhecer o trabalho de quem produz os alimentos e respeitar os costumes alimentares e os significados que diferentes tradições dão aos alimentos."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "A planta que vira comida", ids: ["EF02CI06", "EF02CO01", "EF02LP05", "EF02MA03"],
        texto: "Desmontar plantas e classificar alimentos pela parte da planta que comemos (raiz, caule, folha, flor, fruto, semente): Ciências estuda as funções; Computação organiza por atributos; Português escreve os nomes (muitos com til, m e n: feijão, limão, pimentão, manga); Matemática compara as quantidades de cada grupo." },
      { titulo: "O livro de receitas das famílias", ids: ["EF12LP04", "EF02LP16", "EF02HI08", "EF02ERERMESQ02"],
        texto: "Cada família manda uma receita. Português lê e reproduz o formato (ingredientes, modo de fazer); História reúne histórias da família registradas em receitas; o currículo integrado pede organizar informações e costumes familiares com regras de separação (de onde veio, quem ensinou, quando se faz)." },
      { titulo: "Dobro e metade na cozinha e na horta", ids: ["EF02MA07", "EF02MA08", "EF02MA16"],
        texto: "Fileiras iguais de mudas (3 fileiras de 4), a receita para o dobro de pessoas ou para a metade, e a medida do canteiro com palmos e com a fita métrica." },
      { titulo: "Quem produz o que comemos", ids: ["EF02HI10", "EF02HI11", "EF02GE07", "EF02GE11"],
        texto: "Agricultores, feirantes, merendeiras: História reconhece o trabalho e seus impactos; Geografia descreve a agropecuária, o uso do solo e da água no campo e na cidade." },
      { titulo: "Alimentos com significado", ids: ["EF02ER06", "EF02ER07", "EF02GE02"],
        texto: "Em muitas tradições, alguns alimentos têm significado especial ou sagrado. Ensino Religioso apresenta exemplos com respeito; Geografia compara costumes de diferentes populações, sem hierarquia." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO01 (classificar alimentos por atributos), EF02CO02 (o passo a passo da lavagem das mãos como algoritmo com repetição) e EF02CO05 (tecnologias no dia a dia da feira e da cozinha). ERER: EF02ERERMESQ02 (organizar receitas e costumes das famílias com regras de separação) e a contribuição dos povos indígenas para a alimentação (mandioca, milho), tratada como conhecimento desses povos, com o cuidado de falar deles no presente.",
    metodologias: [
      "Investigação com plantas reais (desmontar, observar, desenhar) e horta ou canteiro em garrafas.",
      "Leitura e produção de receitas (gênero instrucional), com gravação em áudio para outras turmas.",
      "Problemas com material concreto (mudas, sementes, copos) e registro pessoal.",
      "Pesquisa com as famílias (receita e quem ensinou) e organização em livro da turma.",
      "Roda de conversa sobre alimentos e tradições, com perguntas abertas e sem expor a religião de ninguém."
    ],
    recursos: ["Plantas inteiras (com raiz) e alimentos de cada parte (cenoura, batata, alface, brócolis, tomate, feijão)", "Garrafas PET, terra, sementes de feijão e milho", "Fita métrica, régua, barbante", "Receitas impressas (merenda, livros infantis)", "Bilhete para as famílias (receita)", "Gravador de áudio da escola (com autorização)", "Livreto de higiene das mãos (Butantan) e livro do corpo (Fiocruz)"],
    avaliacao: [
      "Nomeia as partes da planta, diz a função de cada uma e dá exemplo de alimento de cada parte (EF02CI06).",
      "Lê uma receita e explica para que servem os ingredientes e o modo de fazer (EF12LP04, EF02LP16).",
      "Escreve palavras com til, m e n e separa as palavras ao escrever frases (EF02LP05, EF02LP08).",
      "Resolve problemas de parcelas iguais e de dobro e metade com material ou desenho e explica (EF02MA07, EF02MA08).",
      "Explica por que comer bem e lavar as mãos cuida da saúde em qualquer idade (EF02CIMESQ04, EF02CIMESQ03)."
    ],
    inclusao: [
      "Plantas e alimentos reais para tocar, cheirar e comparar; registro por desenho ou foto.",
      "Receitas com imagens para cada passo; a criança pode montar a sequência com fichas.",
      "Problemas com quantidades menores e material concreto para quem precisa.",
      "Atenção a alergias e restrições alimentares antes de qualquer degustação."
    ],
    cuidados: [
      "Não classificar alimentos como 'de pobre' ou 'de rico', nem comidas de uma região como melhores; todas as famílias têm saber sobre comida.",
      "Alimentação adequada sem culpa: o que a família pode comprar não é escolha da criança. Falar de direito à alimentação, inclusive a merenda escolar.",
      "Alimentos sagrados: apresentar exemplos de várias tradições, inclusive as de matriz africana e indígena, sem ranking; a criança fala da sua religião só se quiser.",
      "Povos indígenas no presente: a mandioca e o milho foram domesticados por eles e são cultivados por eles até hoje."
    ],
    fontes: ["drake", "jacobs", "wiggins", "hernandez", "dolz", "bnccInterd"]
  },

  /* ================================================================ JUNHO */
  jun: {
    semanas: 4,
    pergunta: "Quem faz o quê para a escola, o bairro e a cidade funcionarem?",
    justificativa: "O 2º bimestre de Geografia traz conteúdos de Mesquita: a importância da escola para a identidade de cada aluno (EF02GE02MESQ), os representantes do município (EF02GE03MESQ) e as profissões presentes e disponíveis no município (EF02GE04MESQ), além dos meios de transporte e comunicação (EF02GE03). História pede papéis sociais e formas de trabalho na comunidade (EF02HI02, EF02HI10) e mudanças e memória (EF02HI03). Português aproveita a entrevista com quem trabalha na escola (EF02LP22, EF02LP25, com pontuação: EF02LP09), o jornal falado (EF02LP19), a campanha (EF12LP13), cartazes e avisos (EF12LP10) e, na última semana, poemas, quadrinhas e cantigas (EF12LP18, EF12LP19, EF02LP29, EF12LP05). Matemática lida com números até centenas, sequências e números ausentes (EF02MA01, EF02MA09, EF02MA11). Computação reconhece que máquinas diferentes executam instruções próprias e diferencia hardware e software (EF02CO03, EF02CO04), e o currículo integrado traz os jogos de estratégia de matriz africana como patrimônio intelectual (EF02ERERMESQ03).",
    objetivos: [
      "Conhecer quem trabalha na escola e no bairro e o que cada pessoa faz.",
      "Planejar, fazer e transformar uma entrevista em notícia para o jornal falado.",
      "Saber quem são os representantes do município e o que fazem, e perceber-se como alguém que tem direitos e pode fazer pedidos.",
      "Ler, comparar e ordenar números até centenas e completar sequências.",
      "Ler e criar poemas e quadrinhas, brincando com rimas e com a forma do texto."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Quem trabalha na nossa escola", ids: ["EF02HI02", "EF02GE02MESQ", "EF02LP22", "EF02LP09"],
        texto: "O passeio pela escola e a entrevista com funcionários mostram papéis sociais (História) e o lugar da escola na vida de cada um (Geografia de Mesquita); Português prepara as perguntas, com o ponto de interrogação, e registra as respostas." },
      { titulo: "Profissões e máquinas do bairro", ids: ["EF02GE04MESQ", "EF02HI10", "EF02CO03", "EF02CO04"],
        texto: "As profissões das famílias e do município, e as máquinas que ajudam no trabalho: cada máquina segue instruções próprias (o semáforo, o caixa do mercado, a máquina de lavar) e tem partes físicas e programas." },
      { titulo: "A cidade é de todos", ids: ["EF02GE03MESQ", "EF12LP13", "EF02LP19", "EF12LP02"],
        texto: "Quem governa e quem representa a cidade; a turma escolhe um problema da escola ou do entorno, faz uma campanha e uma notícia para o jornal falado." },
      { titulo: "Jogos de estratégia de matriz africana", ids: ["EF02ERERMESQ03", "EF15AR24", "EF02MA03"],
        texto: "Jogos da família mancala (como o ouri ou awalé) exigem contar, prever jogadas e criar estratégias: o currículo integrado pede reconhecê-los como patrimônio intelectual e cultural dos povos africanos." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO03 e EF02CO04 (máquinas, instruções, hardware e software no trabalho), EF02CO05 (tecnologias no cotidiano do bairro). ERER: EF02ERERMESQ03 (jogos de estratégia de matriz africana como patrimônio intelectual), EF02GE01 (trabalhadores que migraram para o bairro) e a discussão de estereótipos de gênero e raça nas profissões (EF15AR22).",
    nota: "Representantes do município (EF02GE03MESQ): o app não traz nomes nem cargos atuais, porque mudam. Use a página oficial da Prefeitura e da Câmara de Mesquita, conferida pela escola no momento da aula.",
    metodologias: [
      "Estudo do meio na escola e no entorno, com roteiro e mapa.",
      "Entrevista com funcionários da escola, transformada em notícia de jornal falado.",
      "Jogo dramático (faz de conta de profissões) com conversa sobre estereótipos.",
      "Problemas e sequências com números reais da escola e da rua.",
      "Leitura e criação de poemas e quadrinhas; rodas cantadas com o professor de Ed. Física e de Arte."
    ],
    recursos: ["Planta da escola (feita em abril)", "Roteiro de entrevista e gravador da escola (com autorização)", "Fotos de máquinas do cotidiano (semáforo, caixa, celular, máquina de lavar)", "Garrafas PET e bolas para o boliche", "Tabuleiro de ouri feito com caixa de ovos e sementes", "Livros de poemas e quadrinhas da biblioteca"],
    avaliacao: [
      "Formula perguntas com ponto de interrogação e registra respostas da entrevista (EF02LP09, EF02LP22).",
      "Diz o que fazem pelo menos três trabalhadores da escola e do bairro (EF02HI02, EF02HI10, EF02GE04MESQ).",
      "Explica quem são os representantes do município e o que fazem (EF02GE03MESQ).",
      "Ordena números até centenas e completa sequências explicando a regra (EF02MA01, EF02MA09, EF02MA11).",
      "Lê um poema e aponta rimas e jogos de palavras (EF12LP18, EF12LP19)."
    ],
    inclusao: [
      "Perguntas da entrevista em fichas com imagem; a criança pode perguntar oralmente ou entregar a ficha.",
      "Mapa da escola tátil (barbante colado) para localizar os setores.",
      "Funções variadas no jornal falado: apresentar, escrever, desenhar a vinheta, operar o gravador.",
      "Jogos de tabuleiro com sementes grandes e regras com desenhos."
    ],
    cuidados: [
      "Todas as profissões têm valor; não ligar profissão a gênero ou cor de pele (menina pode ser pedreira, homem pode ser cozinheiro).",
      "Famílias desempregadas ou com trabalho informal: falar de trabalho sem pedir que a criança exponha a família.",
      "Festas de junho: muitas têm origem religiosa; respeitar famílias que não participam e oferecer alternativa.",
      "Jogos de matriz africana: dizer de onde vêm e que são jogos de raciocínio, não 'brincadeiras exóticas'."
    ],
    fontes: ["drake", "jacobs", "freire", "hernandez", "dolz", "bnccInterd"]
  },

  /* ================================================================ JULHO */
  jul: {
    semanas: 2,
    pergunta: "Como a gente cresce e que direitos toda criança tem?",
    justificativa: "Julho tem uma semana de atividades e a semana de revisão e avaliação do 2º bimestre. História pede noções de tempo histórico e biológico (EF02HI02MESQ) e perceber-se como sujeito de direitos (EF02HI03MESQ), retomando objetos e documentos pessoais (EF02HI04, EF02HI05, EF02HI09) e a organização do tempo (EF02HI06, EF02HI07). A certidão de nascimento e a caderneta de vacinação são documentos que contam a história da criança e garantem direitos (nome, saúde). Português lê e reconta uma história sobre crescer (EF02LP26, EF02LP28, EF12LP05). Geografia relaciona o dia e a noite às atividades e ao direito ao descanso e ao brincar (EF02GE06).",
    objetivos: [
      "Diferenciar o tempo da vida (bebê, criança, adulto, idoso) do tempo do calendário.",
      "Reconhecer documentos que contam a própria história e garantem direitos.",
      "Conhecer direitos da criança e pensar em como eles aparecem na escola.",
      "Ler e recontar uma história, reconhecendo o conflito e a resolução.",
      "Mostrar, na semana de avaliação, o que aprendeu no bimestre."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O tempo da vida", ids: ["EF02HI02MESQ", "EF02HI06", "EF02HI07", "EF02CI04"],
        texto: "Linha do tempo da vida das pessoas (e das plantas e animais que a turma conhece), com o calendário marcando anos: tempo biológico e tempo histórico lado a lado." },
      { titulo: "Documentos que garantem direitos", ids: ["EF02HI04", "EF02HI05", "EF02HI09", "EF02HI03MESQ"],
        texto: "Certidão de nascimento (direito ao nome) e caderneta de vacinação (direito à saúde): por que são guardados com cuidado, e outros objetos que descartamos." },
      { titulo: "Brincar e descansar também são direitos", ids: ["EF02GE06", "EF12LP10", "EF02ERERMESQ03"],
        texto: "O dia e a noite organizam escola, trabalho e sono; o cartaz dos direitos da turma e os jogos de estratégia de povos indígenas e africanos como direito ao brincar e ao patrimônio." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "ERER: EF02ERERMESQ03 (jogos de estratégia de matriz indígena, como o jogo da onça, e africana, como o ouri, como patrimônio intelectual). Computação: retomada de EF02CO02 e EF02CO01 nas estações de avaliação.",
    nota: "Semana 2: revisão e avaliação do 2º bimestre (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova).",
    metodologias: [
      "Linha do tempo coletiva e individual (com fotos ou desenhos).",
      "Análise de documentos com cópias sem dados pessoais (modelo de certidão e caderneta).",
      "Leitura literária com conversa sobre conflito, personagens e resolução; reconto oral e escrito.",
      "Semana de revisão e avaliação em estações, sem nota."
    ],
    recursos: ["Modelo de certidão de nascimento e de caderneta de vacinação (sem dados reais)", "Fotos ou desenhos de pessoas em várias idades", "Livro de literatura infantil sobre crescer (da biblioteca)", "Texto do ECA em versão para crianças (de fonte oficial conferida pela escola)", "Tabuleiro do jogo da onça e do ouri"],
    avaliacao: [
      "Organiza em ordem fases da vida e diferencia idade de data no calendário (EF02HI02MESQ, EF02HI06, EF02HI07).",
      "Explica para que servem a certidão e a caderneta e cita um direito da criança (EF02HI09, EF02HI03MESQ).",
      "Reconta a história com início, conflito e resolução (EF02LP28, EF12LP05).",
      "Semana 2: circuito de retomada com as essenciais do bimestre; nova sondagem de leitura, escrita e números para comparar com abril."
    ],
    inclusao: [
      "Linha do tempo com fotos e velcro para mover as cartas.",
      "Reconto com fantoches ou desenhos em sequência.",
      "Estações de avaliação com tempo flexível e apoio de imagem."
    ],
    cuidados: [
      "Nem toda criança tem foto de bebê ou documentos guardados (adoção, abrigo, perda): oferecer desenho e modelos, sem pedir o documento real.",
      "Direitos são de todas as crianças; não usar exemplos que exponham situações de violação vividas por alunos.",
      "Jogos indígenas e africanos: dizer o povo ou a região de origem e tratar como conhecimento, sem fantasia nem caricatura."
    ],
    fontes: ["drake", "wiggins", "hernandez", "dolz", "bnccInterd"]
  }
});

/* ===================================================================== 3º BIMESTRE (agosto e setembro) */
Object.assign(window.PROPOSTAS_2ANO, {
  /* ================================================================ AGOSTO */
  ago: {
    semanas: 4,
    pergunta: "Por que a sombra muda de tamanho e como as pessoas marcam o tempo, antes e hoje?",
    justificativa: "O 3º bimestre de Ciências pede as posições do Sol e o tamanho da sombra (EF02CI07), o aquecimento e a reflexão em diferentes superfícies (EF02CI08), o dia e a noite pelos movimentos da Terra (EF02CIMESQ05) e atitudes contra o desperdício de água, materiais e energia (EF02CIMESQ06). História pede mudanças de comportamento entre o passado e hoje, a sequência dos acontecimentos vividos e os modos de vida ao longo do tempo (EF02HI04MESQ, EF02HI05MESQ, EF02HI06MESQ), com marcadores do tempo (EF02HI07). Matemática traz o calendário e a duração entre datas (EF02MA18), massa e capacidade (EF02MA17) e as figuras planas e espaciais (EF02MA14, EF02MA15), que aparecem nas próprias sombras dos objetos. Português trabalha a reescrita de narrativas (EF02LP27), sinônimos e antônimos (EF02LP10), aumentativo e diminutivo (EF02LP11) e o jornal falado do tempo (EF02LP19). O pátio da escola vira laboratório: a turma marca as sombras, constrói um relógio de sol e apresenta um jornal do tempo.",
    objetivos: [
      "Observar e registrar como a sombra muda com a posição do Sol ao longo do dia.",
      "Investigar o aquecimento de diferentes superfícies e propor cuidados com o Sol e com a energia.",
      "Comparar como as pessoas marcavam e viviam o tempo antes e como vivem hoje.",
      "Usar o calendário para calcular durações e medir massa e capacidade.",
      "Reescrever uma narrativa, brincar com sinônimos, antônimos, aumentativos e diminutivos, e apresentar um jornal do tempo."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "A sombra que anda", ids: ["EF02CI07", "EF02HI07", "EF02LP23", "EF02MA13"],
        texto: "A turma marca com giz a sombra de um cabo de vassoura em três horários e constrói um relógio de sol: Ciências relaciona Sol e sombra; História usa o relógio como marcador do tempo; Português registra; Matemática faz a planta do pátio com pontos de referência." },
      { titulo: "Antes da luz elétrica", ids: ["EF02HI04MESQ", "EF02HI06MESQ", "EF02HI03", "EF02CIMESQ06"],
        texto: "Como as famílias organizavam o dia quando não havia luz elétrica em casa, e como vivemos hoje: mudanças de comportamento, modos de vida e o cuidado com a energia." },
      { titulo: "Sombras e figuras", ids: ["EF02MA14", "EF02MA15", "EF15AR18", "EF15AR20"],
        texto: "A sombra de um cubo, de uma lata e de uma bola mostra quadrados, retângulos e círculos; no teatro de sombras, a turma reconta uma história." },
      { titulo: "Jornal do tempo", ids: ["EF02LP19", "EF12LP17", "EF02MA18", "EF02GE06"],
        texto: "Ler a previsão do tempo com o professor, contar quantos dias faltam no calendário e gravar o jornal falado com o que a turma descobriu sobre o Sol, a sombra e o dia e a noite." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO01 (representar objetos pelas sombras: modelos que guardam só alguns atributos) e EF02CO02 (algoritmo do relógio de sol: marcar, esperar uma hora, repetir). Narrativas sobre o Sol e a Lua de povos indígenas brasileiros entram como literatura e conhecimento desses povos, em livros com autoria indicada, de preferência de autores indígenas.",
    metodologias: [
      "Observação sistemática no pátio (três horários, mesmo lugar) com registro em tabela e desenho.",
      "Experiência com superfícies ao Sol (água, areia, terra, papel preto, branco e alumínio).",
      "Entrevista com as famílias sobre a rotina de antigamente.",
      "Leitura pelo professor e reescrita coletiva de narrativa.",
      "Teatro de sombras e mural integrando linguagens (com o professor de Arte)."
    ],
    recursos: ["Cabo de vassoura, giz, fita métrica", "Lanterna e bola (Terra) para dia e noite", "Copos com água, areia e terra; papéis preto, branco e alumínio", "Balança de cozinha, garrafas de 1 litro e copos de 200 mL", "Calendário do ano", "Lençol branco e luminária para o teatro de sombras"],
    avaliacao: [
      "Explica, com o registro do pátio, por que a sombra muda de tamanho ao longo do dia (EF02CI07).",
      "Compara o aquecimento de duas superfícies e diz um cuidado com o Sol (EF02CI08).",
      "Calcula com o calendário quantos dias faltam para uma data (EF02MA18).",
      "Reconhece figuras planas e espaciais em objetos e sombras (EF02MA14, EF02MA15).",
      "Reescreve com a turma a narrativa lida, mantendo a sequência e o conflito (EF02LP27, EF02LP28)."
    ],
    inclusao: [
      "Marcar sombras com fita colorida e medir com barbante para quem ainda não lê a fita métrica.",
      "Sentir a temperatura das superfícies com a mão (com cuidado) além de olhar.",
      "Teatro de sombras com funções variadas: mover os bonecos, fazer sons, narrar."
    ],
    cuidados: [
      "Nunca olhar diretamente para o Sol; observações curtas, com chapéu e água.",
      "Narrativas indígenas não são 'lendas do passado': dizer o povo, tratar como conhecimento e literatura de povos que existem hoje.",
      "Rotina de antigamente: não romantizar nem desvalorizar; famílias têm histórias diferentes."
    ],
    fontes: ["drake", "jacobs", "wiggins", "hernandez", "dolz", "bnccInterd"]
  },

  /* ================================================================ SETEMBRO */
  set: {
    semanas: 4,
    pergunta: "Como são os bairros, as ruas, os rios e os caminhos de Mesquita, e como cuidamos deles?",
    justificativa: "O 3º bimestre de Geografia concentra o estudo do município: os bairros (EF02GE07MESQ), as ruas (EF02GE08MESQ), as sinalizações e regras do trânsito (EF02GE05MESQ), os meios de transporte (EF02GE06MESQ, EF02GE03), os rios na formação das comunidades (EF02GE14MESQ), o abastecimento de água e os tipos de solo (EF02GE15MESQ), o desenvolvimento sustentável (EF02GE10MESQ), os costumes dos diferentes ambientes (EF02GE09MESQ), o trabalho e as profissões da cidade (EF02GE11MESQ, EF02GE12MESQ) e a localização com novas tecnologias (EF02GE13MESQ). História olha a memória do bairro, as famílias e o trabalho (EF02HI01 a EF02HI11). Português escreve uma carta e um bilhete com pedidos à escola ou à prefeitura (EF02LP13, EF02LP16), copia textos com atenção (EF12LP03) e lê e recria parlendas e trava-línguas com nomes de lugares (EF12LP07). Matemática esboça roteiros e plantas (EF02MA13) e resolve problemas de parcelas iguais e dobro e metade (EF02MA07, EF02MA08). A última semana é de revisão e avaliação do bimestre.",
    objetivos: [
      "Localizar o bairro da escola e outros bairros de Mesquita em mapas impressos e digitais.",
      "Reconhecer ruas, placas e regras de trânsito no caminho da escola e esboçar roteiros.",
      "Entender a importância dos rios, da água e do solo para a cidade e propor cuidados.",
      "Conhecer trabalhos, costumes e memórias dos bairros, com respeito às diferenças.",
      "Escrever uma carta com um pedido da turma e ler e recriar parlendas e trava-línguas."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Mesquita no mapa", ids: ["EF02GE07MESQ", "EF02GE13MESQ", "EF02GE09", "EF02MA13"],
        texto: "Mapa impresso e mapa digital (com o professor) para achar o bairro da escola e os outros bairros; a turma esboça o roteiro de casa até a escola com pontos de referência." },
      { titulo: "Ruas e trânsito", ids: ["EF02GE08MESQ", "EF02GE05MESQ", "EF12LP10", "EF02LP01"],
        texto: "Nomes das ruas (com letra maiúscula, porque são nomes próprios), placas e sinais de trânsito, e regras de convivência para pedestres, ciclistas e motoristas." },
      { titulo: "Os rios e a água da cidade", ids: ["EF02GE14MESQ", "EF02GE15MESQ", "EF02GE11", "EF02CIMESQ06"],
        texto: "Por que comunidades se formaram perto de rios, de onde vem a água das casas e que cuidados a cidade e a turma podem ter, com mapas e textos da escola ou da SEMED." },
      { titulo: "Carta da turma", ids: ["EF02LP13", "EF02LP16", "EF02GE10MESQ", "EF12LP13"],
        texto: "A turma escolhe um cuidado com o bairro e escreve uma carta à direção ou à prefeitura, com o formato da carta e um slogan." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO06 (cuidados ao usar mapas digitais e a internet com o professor) e EF02CO02 (roteiros como algoritmos com repetição). ERER: EF02ERERMESQ01 retomada no roteiro da migração das famílias até os bairros, e EF02GE01 (as migrações no bairro).",
    nota: "Bairros, ruas, rios e abastecimento de Mesquita (EF02GE07MESQ, EF02GE08MESQ, EF02GE14MESQ, EF02GE15MESQ): o app não traz nomes, números nem dados sobre a cidade. Use mapas e textos oficiais da Prefeitura, do IBGE ou da SEMED, conferidos pela escola. Semana 4: revisão e avaliação do 3º bimestre (circuito de retomada, sondagens e portfólio, sem prova).",
    metodologias: [
      "Estudo do meio no entorno da escola, com roteiro, fotos e mapa.",
      "Leitura de mapas impressos e digitais com o professor.",
      "Produção de carta com finalidade real.",
      "Parlendas e trava-línguas com nomes de ruas e lugares (rotina de alfabetização).",
      "Semana de revisão e avaliação em estações, sem nota."
    ],
    recursos: ["Mapa de Mesquita com os bairros (fonte oficial conferida pela escola)", "Computador ou celular da escola com mapa digital", "Fotos do entorno da escola", "Papel para carta e envelope", "Placas de trânsito recortadas", "Caixas e embalagens para a maquete do bairro"],
    avaliacao: [
      "Localiza o bairro da escola no mapa e diz o nome de outros bairros (EF02GE07MESQ).",
      "Esboça o roteiro de casa até a escola com entrada, saída e pontos de referência (EF02MA13).",
      "Explica o significado de três placas de trânsito e uma regra de convivência (EF02GE05MESQ).",
      "Diz por que os rios são importantes para a cidade e propõe um cuidado (EF02GE14MESQ, EF02GE10MESQ).",
      "Escreve com a turma uma carta com saudação, pedido e despedida (EF02LP13, EF02LP16).",
      "Semana 4: circuito de retomada com as essenciais; nova sondagem de leitura, escrita e números para comparar com julho."
    ],
    inclusao: [
      "Mapa tátil do entorno (barbante para ruas, texturas para praças e rio).",
      "Placas grandes e com cores para quem ainda não lê.",
      "Carta: a criança pode ditar ao professor ou a um colega, desenhar ou assinar."
    ],
    cuidados: [
      "Não pedir endereço completo nem expor onde cada criança mora; o roteiro pode partir de um ponto conhecido (praça, mercado).",
      "Bairros diferentes, valor igual: não comparar bairros como 'bons' e 'ruins'.",
      "Rios poluídos: o foco é o cuidado e o que cabe ao poder público, sem culpar famílias que moram perto."
    ],
    fontes: ["drake", "jacobs", "freire", "hernandez", "wiggins", "bnccInterd"]
  }
});

/* ===================================================================== 4º BIMESTRE (outubro a dezembro) */
Object.assign(window.PROPOSTAS_2ANO, {
  /* ================================================================ OUTUBRO */
  out: {
    semanas: 4,
    pergunta: "De que são feitos os objetos e as casas, e o que eles contam sobre o jeito de viver de antes e de hoje?",
    justificativa: "O 4º bimestre de Ciências pede os materiais dos objetos do cotidiano, suas propriedades e a prevenção de acidentes domésticos (EF02CI01, EF02CI02, EF02CI03). Geografia de Mesquita pede os tipos de moradia e suas mudanças tecnológicas (EF02GE18MESQ) e os bairros e ruas com os pontos cardeais (EF02GE19MESQ). História pede relacionar as formas de medir o tempo que a criança já conhece com as da escola (EF02HI07MESQ), registrar experiências com diversas fontes (EF02HI08MESQ) e a relação entre tecnologia, bem viver e degradação ambiental (EF02HI09MESQ), além de objetos e documentos como fontes (EF02HI04, EF02HI05, EF02HI09). Matemática traz a pesquisa da turma com tabelas e gráficos (EF02MA22, EF02MA23), o relógio digital (EF02MA19), o dinheiro (EF02MA20) e o provável e o impossível (EF02MA21). Português trabalha fotolegendas e álbuns (EF12LP08, EF12LP14), textos de pesquisa (EF02LP20, EF02LP22), cantigas (EF02LP12), o nome das letras (EF02LP06) e o cartaz da exposição (EF02LP18). O mês termina com a exposição 'Objetos que contam histórias'.",
    objetivos: [
      "Identificar de que materiais são feitos os objetos, suas propriedades e os cuidados para evitar acidentes em casa.",
      "Comparar moradias e objetos de antes e de hoje e o que mudou com a tecnologia.",
      "Fazer uma pesquisa na turma e organizar os dados em tabela e gráfico.",
      "Medir intervalos com o relógio digital, usar o dinheiro e classificar eventos como prováveis ou impossíveis.",
      "Produzir fotolegendas, fichas e o cartaz da exposição da turma."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Os materiais dos objetos", ids: ["EF02CI01", "EF02CI02", "EF02CO01", "EF02MA23"],
        texto: "Separar objetos por material (metal, madeira, vidro, plástico, tecido) e por propriedade (flexível, duro, transparente); a turma pesquisa e conta quantos objetos de cada material há na sala." },
      { titulo: "Moradias de ontem e de hoje", ids: ["EF02GE18MESQ", "EF02GE05", "EF02HI03", "EF02GE19MESQ"],
        texto: "Fotos de casas de épocas diferentes, o que mudou com a tecnologia (luz, água encanada, geladeira) e a maquete da rua da escola com os pontos cardeais." },
      { titulo: "Objetos que contam histórias", ids: ["EF02HI04", "EF02HI09", "EF02HI08MESQ", "EF12LP14"],
        texto: "Cada criança traz (ou desenha) um objeto antigo da família; a turma escreve a fotolegenda e monta o álbum e a exposição." },
      { titulo: "Medir e trocar", ids: ["EF02MA19", "EF02HI07MESQ", "EF02MA20", "EF02HI05"],
        texto: "Relógios de antes e o relógio digital; moedas e cédulas, e o que elas mostram sobre o tempo e o trabalho." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO01 (classificar objetos por atributos), EF02CO04 e EF02CO05 (o que é físico e o que é programa nos aparelhos de casa, e as tecnologias que mudaram a moradia). ERER e Arte: cerâmica e cestaria de matrizes indígenas e africanas como conhecimento técnico e arte (EF15AR03), dizendo sempre o povo ou a região.",
    metodologias: [
      "Investigação com objetos reais (classificar, testar propriedades, propor materiais).",
      "Pesquisa estatística da turma (até 30 respostas) com tabela e gráfico.",
      "Coleta de objetos e relatos das famílias e montagem de exposição.",
      "Situações de compra e troca com dinheiro de brinquedo.",
      "Modelagem e cestaria com o professor de Arte."
    ],
    recursos: ["Objetos de materiais diferentes (colher de metal, de madeira e de plástico, copo de vidro com cuidado, tecido)", "Relógio digital e cronômetro do celular da escola", "Dinheiro de brinquedo (moedas e cédulas)", "Papel quadriculado para o gráfico", "Argila ou massa de modelar, fibras e papel para trançar", "Fotos de moradias de épocas diferentes"],
    avaliacao: [
      "Diz de que material é feito um objeto e por que esse material foi escolhido (EF02CI01, EF02CI02).",
      "Cita três cuidados para evitar acidentes em casa (EF02CI03).",
      "Lê a tabela e o gráfico da pesquisa da turma e tira uma conclusão (EF02MA22, EF02MA23).",
      "Mede com o relógio digital a duração de uma atividade e registra início e fim (EF02MA19).",
      "Escreve a fotolegenda do objeto da família (EF12LP14, EF02HI08MESQ)."
    ],
    inclusao: [
      "Objetos para tocar e comparar; classificar por desenho ou foto.",
      "Gráfico com blocos de montar antes do papel.",
      "Dinheiro de brinquedo em tamanho grande; trocas com apoio de quadro de valores."
    ],
    cuidados: [
      "Objetos da família: não pedir objetos de valor; desenho ou foto também servem. Devolver tudo com cuidado.",
      "Moradias: não comparar casas como 'melhores' ou 'piores'; todas as famílias moram de algum jeito e têm direito à moradia digna.",
      "Acidentes domésticos: falar de prevenção sem assustar e sem expor situações vividas pelas crianças."
    ],
    fontes: ["drake", "jacobs", "wiggins", "hernandez", "zabala", "bnccInterd"]
  },

  /* ================================================================ NOVEMBRO */
  nov: {
    semanas: 4,
    pergunta: "Como comprar, usar e descartar com consciência, e como convencer a escola a fazer o mesmo?",
    justificativa: "No 4º bimestre, História pede o consumo consciente (EF02HI10MESQ) e outras relações de trabalho e seus riscos (EF02HI11MESQ); Geografia pede os pontos econômicos, ambientais e sociais das atividades extrativas e seus impactos (EF02GE16MESQ, EF02GE17MESQ, EF02GE07), os impactos das atividades econômicas, do esgoto e do consumo (EF02GE20MESQ) e a reciclagem e os resíduos tóxicos (EF02GE21MESQ). Português lê anúncios, slogans e campanhas para crianças (EF12LP09, EF12LP15, EF12LP16) e produz a campanha da turma, com cartazes e folhetos (EF12LP13, EF02LP18) e jornal falado (EF02LP19, EF02LP24). Matemática usa preços e dinheiro (EF02MA20), dobro, metade, triplo e terça parte (EF02MA08) e a pesquisa sobre o lixo da escola (EF02MA22, EF02MA23). A campanha da turma junta tudo isso com uma finalidade real.",
    objetivos: [
      "Diferenciar necessidade e desejo e perceber como os anúncios tentam convencer.",
      "Entender de onde vêm as matérias-primas e os impactos de extrair, produzir e descartar.",
      "Separar resíduos, conhecer a reciclagem e o cuidado com pilhas, remédios e óleo.",
      "Valorizar o trabalho de catadores e cooperativas e conhecer os riscos de algumas formas de trabalho.",
      "Planejar e fazer a campanha da turma com cartazes, folhetos e jornal falado."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O anúncio quer convencer", ids: ["EF12LP15", "EF12LP16", "EF12LP09", "EF02HI10MESQ"],
        texto: "Ler anúncios e campanhas para crianças, ver como o slogan é montado e conversar sobre necessidade e desejo: consumo consciente." },
      { titulo: "Da natureza ao lixo", ids: ["EF02GE16MESQ", "EF02GE17MESQ", "EF02GE21MESQ", "EF02CI01"],
        texto: "O caminho de um objeto: extração da matéria-prima, fábrica, loja, uso e descarte; o que pode ser reciclado e o que precisa de cuidado especial." },
      { titulo: "A pesquisa do lixo da escola", ids: ["EF02MA23", "EF02MA22", "EF02MA08", "EF02LP20"],
        texto: "A turma conta e classifica o lixo de um dia na sala, organiza em tabela e gráfico e calcula o dobro em dois dias e a metade com a separação." },
      { titulo: "Quem trabalha com o que jogamos fora", ids: ["EF02HI11MESQ", "EF02HI10", "EF02GE20MESQ"],
        texto: "Catadores, cooperativas, garis e quem trabalha com esgoto: a importância desse trabalho, os riscos e o que a turma pode fazer para ajudar." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "Computação: EF02CO01 (separar resíduos por atributos) e EF02CO02 (algoritmo da separação do lixo, com repetição). ERER: a campanha não usa imagens que associem pobreza ou lixo a pessoas negras ou indígenas; o trabalho dos catadores é apresentado com dignidade.",
    metodologias: [
      "Leitura crítica de anúncios e campanhas para crianças.",
      "Pesquisa de dados reais da sala (lixo de um dia) com tabela e gráfico.",
      "Roda de conversa com trabalhador convidado (gari, catador, cooperativa), quando possível.",
      "Campanha com finalidade real na escola: cartazes, folhetos e jornal falado.",
      "Brincadeiras e arte com materiais reaproveitados."
    ],
    recursos: ["Anúncios de revistas e folhetos de mercado", "Luvas e sacos para a pesquisa do lixo (com orientação de higiene)", "Lixeiras coloridas ou caixas identificadas", "Materiais recicláveis limpos para arte e brinquedos", "Gravador de áudio da escola (com autorização)", "Material da ANA sobre água e sustentabilidade"],
    avaliacao: [
      "Explica como um anúncio tenta convencer e diferencia necessidade e desejo (EF12LP15, EF02HI10MESQ).",
      "Separa resíduos por material e diz o que fazer com pilhas e óleo (EF02GE21MESQ).",
      "Explica um impacto da extração ou do descarte e um cuidado (EF02GE17MESQ, EF02GE20MESQ).",
      "Lê o gráfico da pesquisa do lixo e compara as categorias (EF02MA22).",
      "Participa do planejamento e da produção da campanha (EF12LP13, EF02LP18)."
    ],
    inclusao: [
      "Classificação com cores e imagens nas lixeiras.",
      "Funções variadas na campanha: desenhar, escrever, falar, gravar, distribuir.",
      "Problemas com material concreto e números menores para quem precisa."
    ],
    cuidados: [
      "Consumo consciente sem culpar famílias: o que se compra depende da renda; o foco é escolher, cuidar e não desperdiçar.",
      "Catadores e garis: trabalho digno e importante; nunca usar como ameaça ('se não estudar, vai catar lixo').",
      "Lixo real só com luvas, sem material cortante, e lavando as mãos depois."
    ],
    fontes: ["drake", "jacobs", "freire", "hernandez", "dolz", "bnccInterd"]
  },

  /* ================================================================ DEZEMBRO */
  dez: {
    semanas: 2,
    pergunta: "O que aprendemos neste ano e como mostrar isso para a escola e as famílias?",
    justificativa: "Dezembro tem a semana de revisão e avaliação do 4º bimestre e do ano e a semana do jornal e da mostra da turma. A mostra retoma as histórias das famílias e as migrações (EF02GE01, EF02HI08), os costumes (EF02GE02), os espaços de convivência (EF02HI01) e o tempo vivido no ano (EF02HI06, EF02HI07), com leitura de poemas e textos literários (EF12LP18, EF02LP26), reescrita (EF02LP27) e jornal falado (EF02LP19, EF12LP08).",
    objetivos: [
      "Mostrar, nas estações de avaliação, o que aprendeu no ano.",
      "Organizar a linha do tempo do ano da turma.",
      "Apresentar o jornal e a mostra para as famílias ou outras turmas.",
      "Ler e recitar poemas e textos preferidos do ano."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Linha do tempo do ano", ids: ["EF02HI06", "EF02HI07", "EF02LP17", "EF02HI03"],
        texto: "Os projetos de cada mês em ordem, com fotos e registros: o que mudou na turma e o que cada um lembra." },
      { titulo: "Jornal da turma", ids: ["EF02LP19", "EF12LP08", "EF12LP14", "EF02LP24"],
        texto: "Notícias, fotolegendas e relatos do ano para o jornal falado e o mural." },
      { titulo: "Mostra para as famílias", ids: ["EF02HI08", "EF02GE01", "EF02GE02", "EF15AR06"],
        texto: "Histórias das famílias, caminhos até o bairro e costumes: o que a turma aprendeu com quem veio de muitos lugares." }
    ],
    fora: "",
    criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
    integracao: "ERER: EF02ERERMESQ01 e EF02ERERMESQ02 retomadas na mostra (os caminhos e as memórias das famílias). Computação: EF02CO06 retomada ao gravar e publicar o jornal só com autorização.",
    nota: "Semana 1: revisão e avaliação do 4º bimestre e do ano (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova). Semana 2: jornal e mostra da turma.",
    metodologias: [
      "Semana de revisão e avaliação em estações, sem nota.",
      "Linha do tempo coletiva do ano.",
      "Jornal falado e mural com produção das crianças.",
      "Mostra aberta às famílias ou a outras turmas."
    ],
    recursos: ["Portfólios do ano", "Fotos e registros dos projetos", "Gravador da escola (com autorização)", "Painéis e varal para a mostra"],
    avaliacao: [
      "Semana 1: circuito de retomada com as essenciais do ano; sondagem final de leitura, escrita e números para comparar com fevereiro.",
      "Organiza a linha do tempo do ano usando antes, durante e depois (EF02HI06).",
      "Apresenta uma produção do ano e explica o que aprendeu (EF15AR06, EF02LP19)."
    ],
    inclusao: [
      "Apresentação do jeito de cada um: falar, mostrar, ler, cantar, gravar.",
      "Estações com tempo flexível e apoio de imagem."
    ],
    cuidados: [
      "Mostra sem competição nem 'melhores trabalhos': todos expõem.",
      "Fotos e gravações só com autorização das famílias."
    ],
    fontes: ["drake", "wiggins", "hernandez", "zabala", "bnccInterd"]
  }
});

/* Rotina da semana e princípios de revisão: os mesmos do 1º ano (artigos revisados por pares; ver relatório),
   ajustados à faixa de 7 e 8 anos. */
window.SEMANA_2ANO = {
  rotina: Object.assign({}, (window.SEMANA_1ANO || {}).rotina, {
    todoDia: [
      "Acolhida, calendário e leitura em voz alta pelo professor (cerca de 20 min).",
      "Retomada rápida (5 min): três perguntas sobre algo de dias ou semanas anteriores; as crianças tentam lembrar antes da resposta.",
      "Português (cerca de 1 h 15): leitura de palavras e textos, ortografia regular, produção de textos.",
      "Matemática (cerca de 45 min a 1 h): cálculo mental, valor posicional e problemas.",
      "Bloco da atividade integrada do dia (cerca de 1 h): é onde entram as atividades da proposta, no dia sugerido.",
      "Lanche, recreio e organização completam as 4 horas e meia."
    ]
  }),
  principios: ((window.SEMANA_1ANO || {}).principios || []).map(p => p.titulo.startsWith("Recuperar")
    ? Object.assign({}, p, { noApp: p.noApp.replace("Faixa de 6 e 7 anos", "Faixa de 7 e 8 anos") }) : p)
};

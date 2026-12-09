/* Propostas MENSAIS de planejamento do 3º ano. SUGESTÃO DO APP, não é texto oficial. Validar com a equipe pedagógica da SEMED.
   Mesmas regras do 1º e do 2º ano (ver orientacoes/ORIENTACOES.md e relatorio-3ano.md): habilidades do bimestre certo
   (Deliberação CME 41/2022), críticas em foco, ERER e Computação só com pontes legítimas (js/pontes-3ano.js), sem
   estereótipos; todas as disciplinas em todas as semanas; todo dia com uma atividade principal; retomadas espaçadas
   com foco no básico; última semana do bimestre de revisão e avaliação; Arte e Ed. Física com os especialistas.
   As atividades (com Como/Observe por habilidade e o dia) ficam em js/atividades-3ano.js; a lista "habilidades"
   de cada mês é montada lá, a partir das atividades novas (não retomadas).
   SUPOSIÇÃO: o mesmo calendário do 1º e do 2º ano (1º bim. fev–abr, 2º mai–jul, 3º ago–set, 4º out–dez).
   Materiais e links: só de fontes federais ou públicas de ensino e pesquisa (nunca de prefeituras ou secretarias municipais).
   Dados de Mesquita (história, bairros, rios, nomes de ruas): o app não traz; vêm da escola, da SEMED ou das famílias. */

window.MAPA_ANO_3ANO = [
  { id: "fev", mes: "Fevereiro", bim: 1, tema: "Cartas e histórias: quem somos e de onde viemos" },
  { id: "mar", mes: "Março", bim: 1, tema: "Marcas da memória: ruas, praças e lugares da cidade" },
  { id: "abr", mes: "Abril", bim: 1, tema: "Luz, céu, água e bichos: observar o mundo" },
  { id: "mai", mes: "Maio", bim: 2, tema: "O som, o solo e os animais de perto" },
  { id: "jun", mes: "Junho", bim: 2, tema: "Do campo à cidade: trabalho, produtos e patrimônio" },
  { id: "jul", mes: "Julho", bim: 2, tema: "Formas, mapas e paisagens de Mesquita" },
  { id: "ago", mes: "Agosto", bim: 3, tema: "Crescer, medir e cuidar dos sentidos" },
  { id: "set", mes: "Setembro", bim: 3, tema: "Cidade e campo: modos de vida ontem e hoje" },
  { id: "out", mes: "Outubro", bim: 4, tema: "Tempo, dinheiro e escolhas: o mercado da turma" },
  { id: "nov", mes: "Novembro", bim: 4, tema: "Lixo, consumo e a campanha da turma" },
  { id: "dez", mes: "Dezembro", bim: 4, tema: "O que aprendemos: teatro, poesia e mostra" }
];

window.PROPOSTAS_3ANO = {
  /* ================================================================ FEVEREIRO */
  fev: {
    semanas: 3,
    pergunta: "Que histórias a nossa turma e as nossas famílias têm para contar sobre a chegada a Mesquita?",
    justificativa: "É o começo do 3º ano. No 1º bimestre, Português pede cartas pessoais e diários (EF03LP12, EF03LP13) e sílabas de todos os formatos (EF03LP02); História pede os grupos que formam a cidade e os fenômenos migratórios (EF03HI01), a história da cidade e de seu povo (EF03HI01MESQ), as influências dos grupos migrantes (EF03HI04MESQ) e o trabalho em perspectiva histórica (EF03HI03MESQ); Geografia pede os aspectos culturais dos grupos (EF03GE01) e o debate intercultural entre as famílias (EF03GE01MESQ). A troca de cartas com as famílias junta tudo isso com uma finalidade real. É também o mês das sondagens das habilidades críticas: no 3º ano ainda há crianças terminando a alfabetização.",
    objetivos: [
      "Ler e escrever cartas e diários com data, saudação, corpo, despedida e assinatura.",
      "Ler e escrever palavras com sílabas de vários formatos, com atenção à vogal de cada sílaba.",
      "Ler, escrever, comparar e decompor números até a unidade de milhar (anos, idades, quantidades da turma).",
      "Conhecer as histórias de chegada das famílias a Mesquita e o que cada grupo trouxe.",
      "Começar o diário do céu e observar os animais que vivem perto da escola."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Cartas que viajam entre a escola e a casa", ids: ["EF03LP13", "EF03LP12", "EF03HI01", "EF03HI04MESQ"],
        texto: "A turma escreve uma carta às famílias perguntando como chegaram a Mesquita e o que trouxeram (comidas, músicas, palavras). Português trabalha a carta como gênero com destinatário real; História usa as respostas como fonte sobre os grupos que formaram a cidade e as migrações." },
      { titulo: "Escrevivências da turma", ids: ["EF03ERERMESQ02", "EF03HI03MESQ", "EF03GE01MESQ", "EF35LP11"],
        texto: "Com as respostas das famílias, cada criança escreve (ou dita) a história de vida de um familiar, como pede o currículo integrado (escrevivência). História trabalha o trabalho das pessoas ao longo do tempo; Geografia, o encontro entre culturas; Português, o respeito aos jeitos de falar de cada família." },
      { titulo: "Números das nossas histórias", ids: ["EF03MA01", "EF03MA04", "EF03MA10", "EF03COMESQ01"],
        texto: "Anos de chegada, idades e quantidades viram números para ler, comparar e colocar na reta numérica; a turma organiza as informações das famílias em tabela por critérios (de onde vieram, quando), exercitando a lógica de classificar dados de memória." },
      { titulo: "O diário do céu", ids: ["EF03CI08", "EF03LP13"],
        texto: "Ciências pede observar e registrar quando o Sol, a Lua e as estrelas aparecem; o registro diário é também um diário, gênero que Português ensina a escrever. As observações continuam até abril." }
    ],
    fora: "",
    criticas: ["EF03LP02", "EF03MA02"],
    integracao: "ERER: EF03ERERMESQ02 (escrevivência das histórias de vida das famílias, com o professor como escriba quando preciso). Computação: EF03COMESQ01 (organizar e classificar as informações das famílias) e EF03CO01 (frases verdadeiras ou falsas sobre os animais observados).",
    nota: "As habilidades críticas EF03LP01 e EF03MA03 começam no 2º bimestre no currículo; em fevereiro o app faz a sondagem de EF03LP02 e EF03MA02, que as preparam.",
    metodologias: [
      "Sondagens no início do ano (leitura e escrita de palavras, leitura de texto curto, números e decomposição), para marcar o andamento.",
      "Troca de cartas com finalidade real (escola e famílias) e escrita com revisão em duplas.",
      "Roda de histórias com familiares convidados.",
      "Material concreto em Matemática (material dourado, fichas sobrepostas, reta numérica no chão).",
      "Diário de observação (céu e animais), que continua até abril."
    ],
    recursos: ["Cartas de livros de literatura infantil do acervo da escola", "Envelopes e papel de carta", "Material dourado ou fichas sobrepostas", "Fita crepe para a reta numérica no chão", "Caderno de observação (diário do céu)", "Lupas"],
    avaliacao: [
      "Sondagem de leitura e escrita de palavras com sílabas de vários formatos (EF03LP02) e de palavras frequentes irregulares (EF35LP13): registrar no andamento.",
      "Lê um texto curto e diz do que ele trata (EF35LP03).",
      "Lê, escreve e decompõe números de até quatro algarismos (EF03MA01, EF03MA02).",
      "Escreve a carta com as partes do gênero (EF03LP13) e conta a história da família ouvida (EF03HI01)."
    ],
    inclusao: [
      "Sondagens individuais, curtas, sem tempo marcado; resposta oral, com letras móveis ou apontando.",
      "Quem não puder trazer a história da família pode contar a história de um vizinho, de um personagem ou a própria.",
      "Pranchas de comunicação, letras ampliadas e material concreto em todas as atividades."
    ],
    cuidados: [
      "Acolher todas as famílias e todas as trajetórias: mudar de bairro também é migrar. Nenhuma origem é melhor que outra.",
      "Ninguém é obrigado a contar a história da família; nada de endereços, documentos ou situações delicadas expostas.",
      "Nomear povos e regiões (ex.: 'família que veio do Ceará', 'de origem guarani'); evitar 'indígena' genérico e qualquer caricatura."
    ],
    fontes: ["drake", "jacobs", "freire", "wiggins", "bnccInterd"]
  },

  /* ================================================================ MARÇO */
  mar: {
    semanas: 4,
    pergunta: "O que as ruas, as praças e os prédios da cidade lembram, e quem ficou de fora dessas lembranças?",
    justificativa: "O 1º bimestre de História concentra os lugares de memória: os marcos históricos (EF03HI05), os nomes de ruas e monumentos e por que foram escolhidos (EF03HI06), os espaços públicos e suas funções (EF03HI09), a cidade como parte do estado e do país (EF03HI05MESQ), o comércio e os serviços (EF03HI08MESQ), a mudança da paisagem pela ação humana (EF03HI09MESQ), a escola e a cultura digital (EF03HI10MESQ, EF03HI11MESQ). Geografia pede as mudanças nas paisagens (EF03GE04); Matemática, trajetos com croquis (EF03MA12) e a reta numérica (EF03MA04); Português, pesquisa com o professor (EF35LP17) e o telejornal para crianças (EF03LP22). O currículo integrado do 3º ano propõe exatamente uma expedição para identificar ruas e praças que homenageiam personalidades negras locais (EF03ERERMESQ01).",
    objetivos: [
      "Identificar marcos e espaços públicos perto da escola e explicar para que servem.",
      "Investigar os nomes das ruas e perguntar quem é lembrado e quem não aparece.",
      "Representar trajetos com croquis, setas e pontos de referência.",
      "Comparar imagens antigas e atuais da cidade e organizar fatos numa linha do tempo.",
      "Planejar e apresentar um telejornal da turma sobre a cidade."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "A expedição dos nomes", ids: ["EF03HI06", "EF03HI05", "EF03ERERMESQ01", "EF35LP17"],
        texto: "No entorno da escola, a turma anota nomes de ruas, praças e escolas e investiga, com o professor, quem foram as pessoas homenageadas. História discute por que esses nomes foram escolhidos; ERER pergunta se há personalidades negras e indígenas lembradas (o exemplo é do próprio currículo integrado); Português ensina a buscar e selecionar a informação." },
      { titulo: "O caminho e o croqui", ids: ["EF03MA12", "EF03HI09", "EF03HI07MESQ", "EF15AR04"],
        texto: "O trajeto do passeio vira croqui e maquete: Matemática trabalha mudanças de direção e pontos de referência; História mapeia os espaços públicos e suas funções; Arte constrói a maquete com sucata." },
      { titulo: "Antes e agora", ids: ["EF03HI09MESQ", "EF03GE04", "EF03MA04", "EF03HI02"],
        texto: "Fotos antigas e atuais (da escola, da SEMED ou das famílias) mostram o que a natureza e as pessoas mudaram na paisagem; os anos das fotos vão para a reta numérica e a linha do tempo da cidade." },
      { titulo: "Telejornal da cidade", ids: ["EF03LP22", "EF35LP10", "EF03CO06", "EF03HI11MESQ"],
        texto: "A turma assiste a trechos de telejornal infantil, identifica como se fala nesse gênero e grava o seu, usando celular ou tablet da escola: Computação distingue dispositivos de entrada e saída; História conversa sobre como a cultura digital mudou a comunicação." }
    ],
    fora: "",
    criticas: ["EF03LP02", "EF03MA02"],
    integracao: "ERER: EF03ERERMESQ01 (marcos territoriais e memórias coletivas negras e indígenas em Mesquita). Computação: EF03CO07 (pesquisar em buscadores com o professor), EF03COMESQ02 (mapa digital de pontos de cultura negra e indígena, com postura ética), EF03CO05 (imagens de satélite feitas de pixels), EF03CO06 e EF03CO09 (gravar o telejornal com cuidado com a imagem).",
    nota: "O app não traz nomes de ruas, datas nem dados sobre a história de Mesquita: use os materiais da escola e da SEMED, relatos das famílias e as páginas oficiais conferidas pela escola na hora da aula.",
    metodologias: [
      "Estudo do meio (passeio de observação no entorno da escola), com roteiro e autorização das famílias.",
      "Pesquisa orientada pelo professor em livros, materiais da escola e sites confiáveis.",
      "Croquis, maquete e mapa digital.",
      "Produção oral com finalidade real: telejornal apresentado a outra turma.",
      "Museu da turma com objetos e histórias da comunidade."
    ],
    recursos: ["Pranchetas e fichas de observação para o passeio", "Fotos antigas e atuais da cidade (da escola, da SEMED ou das famílias)", "Sucata para a maquete", "Celular ou tablet da escola", "Projetor (se houver)", "Guia de Geografia do IBGE (Vamos Contar)"],
    avaliacao: [
      "Explica a função de três espaços públicos do bairro (EF03HI09).",
      "Diz por que uma rua ou praça tem aquele nome e o que ele lembra (EF03HI06, EF03HI05).",
      "Desenha o croqui de um trajeto com mudanças de direção e pontos de referência (EF03MA12).",
      "Coloca anos na reta numérica e os compara (EF03MA04, EF03MA01).",
      "Participa do planejamento e da apresentação do telejornal (EF03LP22)."
    ],
    inclusao: [
      "Passeio com roteiro em imagens e duplas de apoio; quem não puder ir participa pelas fotos.",
      "Croqui com setas recortadas e adesivos antes do desenho livre.",
      "No telejornal, cada criança escolhe a função: apresentar, escrever, desenhar, filmar."
    ],
    cuidados: [
      "Passeio só com autorização das famílias e adultos suficientes; nada de fotografar pessoas sem permissão.",
      "Não publicar no mapa endereços de casas nem dados de pessoas: só espaços públicos e culturais.",
      "Ao falar de quem 'ficou de fora' das homenagens, não inventar personagens nem datas: pesquisar com a escola e as famílias.",
      "Espaços religiosos aparecem com respeito e sem expor quem frequenta."
    ],
    fontes: ["drake", "jacobs", "freire", "hernandez", "fazenda", "bnccInterd"]
  },

  /* ================================================================ ABRIL */
  abr: {
    semanas: 4,
    pergunta: "O que a luz, o céu, a água e os animais nos mostram quando observamos com atenção?",
    justificativa: "Ciências pede no 1º bimestre a passagem da luz pelos materiais (EF03CI02), o modo de vida dos animais próximos (EF03CI04), as representações da Terra (EF03CI07) e o registro do céu (EF03CI08). Geografia pede os usos da água no cotidiano e os problemas ambientais (EF03GE09) e os cuidados com a água na agricultura e na energia (EF03GE10). Matemática traz a igualdade (EF03MA11) e as chances em situações do cotidiano (EF03MA25); Português, os poemas (EF35LP27) e o telejornal (EF03LP22). A semana 4 é de revisão e avaliação do bimestre.",
    objetivos: [
      "Experimentar a passagem da luz por materiais transparentes, espelhos e objetos opacos.",
      "Concluir o diário do céu e comparar representações da Terra.",
      "Investigar os usos da água em casa e na escola e os cuidados para não faltar água potável.",
      "Escrever sentenças de adição com o mesmo resultado e prever chances em sorteios.",
      "Ler e declamar poemas sobre a luz, o céu e a água."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Luz e sombra", ids: ["EF03CI02", "EF35LP27", "EF15AR18"],
        texto: "Com lanternas e objetos, a turma descobre o que a luz atravessa, o que reflete e o que faz sombra; poemas sobre a luz e a sombra são lidos e o teatro de sombras, criado com o professor de Arte." },
      { titulo: "A água que usamos", ids: ["EF03GE09", "EF03GE10", "EF03CI04", "EF35LP17"],
        texto: "Diário da água em casa, pesquisa com o professor sobre a água na agricultura e na energia e a observação de onde os animais do pátio encontram água." },
      { titulo: "O céu e a Terra", ids: ["EF03CI08", "EF03CI07", "EF03CO01", "EF03MA25"],
        texto: "O diário do céu é concluído; a turma compara globo, mapa e foto da Terra e julga frases como verdadeiras ou falsas ('a Lua só aparece à noite'); Matemática pensa na chance de ver a Lua de dia." }
    ],
    fora: "",
    criticas: ["EF03LP02", "EF03MA02"],
    integracao: "Computação: EF03CO01 (frases verdadeiras ou falsas sobre o céu, os animais e a água, com negação). EF03ERERMESQ01 e EF03COMESQ02 voltam nas retomadas.",
    nota: "Semana 4: revisão e avaliação do 1º bimestre (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova).",
    metodologias: [
      "Experimentos simples com lanterna, espelhos e objetos, com previsão antes de testar.",
      "Diário da água em casa e conversa em roda.",
      "Leitura e declamação de poemas.",
      "Semana de revisão e avaliação em estações."
    ],
    recursos: ["Lanternas, espelhos, copos transparentes, papel-alumínio, papel colorido", "Globo terrestre e mapa-múndi", "Saquinho e bolinhas de cores para sorteio", "Livros de poemas do acervo da escola", "Material da ANA sobre água (trilha para professores)"],
    avaliacao: [
      "Classifica objetos em 'a luz passa', 'reflete' ou 'faz sombra' e explica (EF03CI02).",
      "Diz um uso da água e um cuidado para não desperdiçar ou poluir (EF03GE09, EF03GE10).",
      "Escreve duas adições diferentes com o mesmo resultado (EF03MA11).",
      "Lista os resultados possíveis de um sorteio e diz qual tem mais chance (EF03MA25).",
      "Semana 4: circuito de retomada com as essenciais do bimestre e sondagem para comparar com fevereiro."
    ],
    inclusao: [
      "Experimentos em grupos pequenos, com previsão por desenho ou gesto.",
      "Poemas curtos com imagens; declamação em dupla ou em coro.",
      "Estações da semana 4 com tempo flexível e apoio de imagem."
    ],
    cuidados: [
      "Nunca olhar diretamente para o Sol nem apontar lanterna nos olhos de alguém.",
      "Diário da água sem julgar famílias: há casas sem água encanada todos os dias; o foco é o cuidado coletivo.",
      "Animais do pátio: observar sem machucar nem retirar do lugar."
    ],
    fontes: ["drake", "jacobs", "wiggins", "zabala", "bnccInterd"]
  }
};

/* ================================================================ 2º BIMESTRE */
Object.assign(window.PROPOSTAS_3ANO, {
  mai: {
    semanas: 4,
    pergunta: "Como nascem os sons, o que existe no solo e como cuidamos dos animais que vivem com a gente?",
    justificativa: "No 2º bimestre, Ciências pede a produção do som pela vibração (EF03CI01), a comparação de amostras de solo (EF03CI09), os usos do solo (EF03CI10) e os cuidados com os animais domésticos (EF03CIMESQ01). Geografia pede a observação da paisagem local (EF03GE02MESQ) e o uso dos recursos naturais do município (EF03GE05MESQ); História, as diferenças entre espaço doméstico, espaços públicos e áreas de conservação (EF03HI10) e a mudança da paisagem pela ação humana (EF03HI20MESQ). Matemática começa os fatos básicos da adição e da multiplicação (EF03MA03, crítica) e a multiplicação em disposição retangular (EF03MA07), que os canteiros e as caixas de mudas mostram bem. Em Português entram as regras contextuais da ortografia (EF03LP01, crítica), os dígrafos (EF03LP03), a contagem de sílabas (EF03LP05) e a declamação de poemas (EF35LP28).",
    objetivos: [
      "Produzir sons com objetos e descobrir o que muda o som.",
      "Comparar amostras de solo e reconhecer seus usos e sua importância.",
      "Conhecer os cuidados com os animais domésticos e combinar atitudes de respeito aos animais.",
      "Construir fatos básicos de adição e multiplicação e resolver problemas com disposição retangular.",
      "Ler e escrever palavras com c/qu, g/gu, r/rr, s/ss, lh, nh e ch, e declamar poemas."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Instrumentos de sucata", ids: ["EF03CI01", "EF15AR15", "EF15AR17", "EF35LP28"],
        texto: "A turma constrói instrumentos com elástico, garrafas e latas: Ciências investiga a vibração e o que muda o som; Arte explora fontes sonoras e sonoriza poemas; Português ensaia a declamação com ritmo e entonação." },
      { titulo: "O solo da escola", ids: ["EF03CI09", "EF03CI10", "EF03GE05MESQ", "EF03CO04"],
        texto: "Amostras de solo do pátio, do canteiro e de um terreno próximo são comparadas por cor, textura, cheiro e permeabilidade. A tabela de observações mostra a diferença entre dado (cada anotação) e informação (a conclusão). Geografia relaciona o solo aos recursos naturais do município." },
      { titulo: "Canteiros, mudas e multiplicação", ids: ["EF03MA07", "EF03MA03", "EF03MA10", "EF03CO02"],
        texto: "Mudas em fileiras e colunas mostram a multiplicação como disposição retangular; a sequência de regar de 3 em 3 dias vira algoritmo com repetição e condição ('enquanto a terra estiver seca, regue')." },
      { titulo: "Animais que vivem com a gente", ids: ["EF03CIMESQ01", "EF03HI10", "EF03LP19"],
        texto: "Cuidados com cães, gatos e outros animais da casa; a diferença entre a casa, a rua e as áreas de conservação; e a leitura crítica de anúncios de produtos para animais." }
    ],
    fora: "",
    criticas: ["EF03LP01", "EF03LP02", "EF03MA03", "EF03MA02"],
    integracao: "Computação: EF03CO04 (dados e informação na tabela do solo), EF03CO02 (algoritmo da rega com repetição condicional) e EF03CO01 (frases verdadeiras ou falsas sobre os animais). ERER volta nas retomadas e em junho, com os povos e comunidades tradicionais.",
    metodologias: [
      "Investigação com previsão, teste e registro (som e solo).",
      "Construção de instrumentos e sarau de poemas.",
      "Jogos de fatos básicos todos os dias (5 minutos) e problemas com material concreto.",
      "Leitura crítica de anúncios."
    ],
    recursos: ["Elásticos, latas, garrafas PET, caixas de papelão", "Amostras de solo, lupas, garrafas PET cortadas, filtro de papel", "Mudas ou sementes e um canteiro (ou caixas de ovos)", "Anúncios de produtos para animais (folhetos)", "Cartaz com as regras de c/qu, g/gu, r/rr, s/ss"],
    avaliacao: [
      "Explica por que o som muda quando a garrafa tem mais ou menos água (EF03CI01).",
      "Compara duas amostras de solo e diz um uso do solo (EF03CI09, EF03CI10).",
      "Usa fatos básicos sem contar nos dedos e resolve um problema de disposição retangular (EF03MA03, EF03MA07).",
      "Escreve palavras com c/qu, g/gu, r/rr e s/ss e explica a regra (EF03LP01)."
    ],
    inclusao: [
      "Instrumentos com texturas e vibração que se sentem com a mão.",
      "Amostras de solo em potes transparentes, com etiquetas de imagem.",
      "Fatos básicos com material e tabela de apoio para quem ainda precisa."
    ],
    cuidados: [
      "Solo: luvas, mãos lavadas depois e nada de recolher solo de lugar com lixo ou esgoto.",
      "Volume dos instrumentos: combinar sinal de silêncio, pensando em quem é sensível a barulho.",
      "Animais: falar de cuidado sem culpar famílias que não podem ter ou tratar animais."
    ],
    fontes: ["drake", "jacobs", "zabala", "wiggins", "bnccInterd"]
  },

  jun: {
    semanas: 4,
    pergunta: "Quem trabalha para que os alimentos e os produtos cheguem até nós, e o que a cidade guarda como patrimônio?",
    justificativa: "O 2º bimestre de Geografia pede os produtos cultivados e extraídos da natureza e o trabalho em diferentes lugares (EF03GE05), as formas de transformar a natureza com trabalho, tecnologia, cultura e política (EF03GE03MESQ) e os modos de vida de povos e comunidades tradicionais (EF03GE03). História pede os patrimônios da cidade e da região (EF03HI04), as semelhanças e diferenças entre comunidades (EF03HI07), o trabalho e o comércio ao longo do tempo (EF03HI15MESQ, EF03HI19MESQ) e as influências dos grupos imigrantes (EF03HI16MESQ). Matemática traz problemas de adição, subtração e multiplicação (EF03MA05, EF03MA06, EF03MA07); Português, cartas e o telejornal (EF03LP12, EF03LP13, EF03LP22). Em Ensino Religioso entram as vestimentas das tradições (EF03ER05, EF03ER06), que aparecem nas festas do mês.",
    objetivos: [
      "Descobrir de onde vêm os alimentos e produtos do dia a dia e quem trabalha em cada etapa.",
      "Comparar comunidades e modos de vida, incluindo povos e comunidades tradicionais.",
      "Reconhecer patrimônios da cidade e da região e por que são valorizados.",
      "Resolver problemas com cálculo mental e escrito, dividindo os problemas em partes.",
      "Reconhecer vestimentas de diferentes tradições com respeito."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O caminho do alimento", ids: ["EF03GE05", "EF03GE03MESQ", "EF03HI15MESQ", "EF03CO03"],
        texto: "Do campo à merenda: quem planta, colhe, transporta e vende. Geografia compara o trabalho em lugares diferentes; História mostra como esse trabalho mudou; a turma decompõe o 'caminho do alimento' em etapas, como se decompõe um problema." },
      { titulo: "Comunidades e povos tradicionais", ids: ["EF03GE03", "EF03HI07", "EF03ERERMESQ01", "EF35EF01"],
        texto: "Modos de vida de comunidades quilombolas e de povos indígenas nomeados, comparados com os da turma, e a pergunta do currículo integrado: há comunidades tradicionais no município? Brincadeiras de matriz indígena e africana com o professor de Ed. Física." },
      { titulo: "Patrimônio da cidade", ids: ["EF03HI04", "EF03HI14MESQ", "EF15AR25", "EF03LP22"],
        texto: "O que a cidade e a região guardam como patrimônio (prédios, festas, saberes, comidas)? A turma pesquisa e apresenta no telejornal." },
      { titulo: "Festas e vestimentas", ids: ["EF03ER05", "EF03ER06", "EF03HI16MESQ", "EF35EF09"],
        texto: "As festas do mês trazem roupas, danças e comidas. Ensino Religioso reconhece as vestimentas das tradições e seu sentido; História, as influências dos grupos migrantes; Ed. Física, as danças populares." }
    ],
    fora: "",
    criticas: ["EF03LP01", "EF03LP02", "EF03MA03", "EF03MA02"],
    integracao: "ERER: EF03ERERMESQ01 (comunidades tradicionais e presença negra e indígena no território). Computação: EF03CO03 (decomposição do caminho do alimento e dos problemas) e EF03CO07 (pesquisa com o professor).",
    metodologias: [
      "Pesquisa sobre a origem dos alimentos da merenda, com conversa com a equipe da cozinha.",
      "Leitura e vídeos de fontes públicas sobre comunidades tradicionais.",
      "Resolução de problemas em etapas, com registro do caminho.",
      "Telejornal sobre o patrimônio da cidade."
    ],
    recursos: ["Embalagens e rótulos de alimentos", "Cartilha 'Hortaliças para crianças' (Embrapa)", "Mapa do Brasil", "Textos e vídeos de fontes públicas sobre comunidades quilombolas e povos indígenas", "Celular ou tablet da escola"],
    avaliacao: [
      "Descreve o caminho de um alimento do campo à mesa e quem trabalha em cada etapa (EF03GE05).",
      "Compara o modo de vida de uma comunidade tradicional com o da turma, com respeito (EF03GE03).",
      "Explica por que algo é patrimônio da cidade ou da região (EF03HI04).",
      "Resolve um problema em etapas e explica a estratégia (EF03MA06, EF03MA05)."
    ],
    inclusao: [
      "Caminho do alimento com cartões de imagem para ordenar.",
      "Problemas com material concreto e números menores para quem precisa.",
      "Apresentações em dupla, com apoio de imagem."
    ],
    cuidados: [
      "Festas juninas sem caricatura do homem e da mulher do campo (dente pintado, roupa rasgada, 'fala errada'): o trabalho no campo merece respeito.",
      "Povos indígenas e quilombolas no presente, com nome do povo ou da comunidade; nada de fantasias, cocares de papel ou 'Dia do Índio'.",
      "Vestimentas religiosas: imagens e explicações das próprias tradições; nunca fantasiar crianças com roupas sagradas."
    ],
    fontes: ["drake", "jacobs", "freire", "hernandez", "bnccInterd"]
  },

  jul: {
    semanas: 2,
    pergunta: "Que formas e que símbolos usamos para representar o mundo, e o que os mapas mostram sobre os cuidados com o ambiente?",
    justificativa: "Julho fecha o 2º bimestre. Matemática pede as figuras espaciais e suas planificações (EF03MA13, EF03MA14) e as figuras planas (EF03MA15); Geografia, as legendas e símbolos dos mapas (EF03GE07), os impactos ambientais no mundo (EF03GE04MESQ) e o desequilíbrio ambiental no município (EF03GE06MESQ); História, a escola, a cultura digital e as comparações entre o bairro e a região (EF03HI21MESQ, EF03HI22MESQ, EF03HI23MESQ). A semana 2 é de revisão e avaliação do bimestre.",
    objetivos: [
      "Reconhecer e nomear figuras espaciais e planas e relacionar sólidos e planificações.",
      "Criar legendas com símbolos para o mapa do bairro.",
      "Identificar impactos ambientais e problemas do município, com propostas de cuidado.",
      "Mostrar, nas estações de avaliação, o que aprendeu no bimestre."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Caixas, sólidos e planificações", ids: ["EF03MA13", "EF03MA14", "EF03MA15", "EF15AR04"],
        texto: "Embalagens desmontadas mostram as planificações; a turma constrói sólidos e prédios para a maquete do bairro, com o professor de Arte." },
      { titulo: "O mapa e a legenda", ids: ["EF03GE07", "EF03GE06MESQ", "EF03HI23MESQ"],
        texto: "O mapa do bairro ganha legenda com símbolos criados pela turma, incluindo os lugares com problemas ambientais (lixo, enchentes) e o que há de parecido na Baixada." }
    ],
    fora: "",
    criticas: ["EF03LP01", "EF03LP02", "EF03MA02", "EF03MA03"],
    integracao: "Computação: EF03CO08 (desenhar figuras e a legenda em ferramenta digital) e EF03COMESQ02 (legenda do mapa digital). ERER e as outras habilidades integradas voltam na semana de revisão.",
    nota: "Semana 2: revisão e avaliação do 2º bimestre (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova).",
    metodologias: [
      "Construção e desmontagem de sólidos com embalagens.",
      "Mapa do bairro com legenda criada pela turma.",
      "Semana de revisão e avaliação em estações."
    ],
    recursos: ["Embalagens vazias de vários formatos", "Moldes de planificação", "Papel quadriculado e geoplano", "Mapa ou imagem aérea do bairro", "Computador ou tablet com programa de desenho (se houver)"],
    avaliacao: [
      "Nomeia sólidos e associa a objetos e planificações (EF03MA13, EF03MA14).",
      "Classifica figuras planas pelos lados e vértices (EF03MA15).",
      "Cria e usa uma legenda com símbolos (EF03GE07).",
      "Semana 2: circuito de retomada com as essenciais e sondagem para comparar com abril."
    ],
    inclusao: [
      "Sólidos para tocar; planificações em papel mais grosso.",
      "Legenda com cores e formas grandes."
    ],
    cuidados: [
      "Problemas ambientais do município sem culpar moradores: falar de cuidado coletivo e de serviço público.",
      "Não inventar dados sobre a cidade: usar o que a escola e as famílias trouxerem."
    ],
    fontes: ["drake", "wiggins", "zabala", "bnccInterd"]
  }
});

/* ================================================================ 3º BIMESTRE */
Object.assign(window.PROPOSTAS_3ANO, {
  ago: {
    semanas: 4,
    pergunta: "Como crescemos, como medimos o que muda e como cuidamos dos olhos e dos ouvidos?",
    justificativa: "O 3º bimestre de Ciências pede as mudanças desde o nascimento nos animais, inclusive no ser humano (EF03CI05), e os hábitos de cuidado com a audição e a visão (EF03CI03, EF03CIMESQ03), além de voltar à produção de sons pela vibração (EF03CIMESQ02). Matemática traz as grandezas e medidas: a medida depende da unidade (EF03MA17), escolher a unidade e o instrumento (EF03MA18), comprimento (EF03MA19), capacidade e massa (EF03MA20), comparação de áreas (EF03MA21) e tabelas e gráficos (EF03MA26). Medir o crescimento da turma junta tudo isso. Em Português entram os textos instrucionais (EF03LP11, EF03LP16), os relatos de pesquisa (EF03LP24, EF03LP25), a leitura com fluência (EF35LP01, crítica) e a exposição oral (EF35LP18, EF35LP20). História começa a história da cidade e de quem a formou (EF03HI01, EF03HI24MESQ), os espaços de memória (EF03HI25MESQ) e os pontos de vista sobre fatos do lugar (EF03HI03).",
    objetivos: [
      "Descrever como os animais e as pessoas mudam desde o nascimento.",
      "Medir comprimento, capacidade e massa, escolhendo a unidade e o instrumento.",
      "Organizar medidas em tabelas e gráficos e escrever um relato de pesquisa.",
      "Combinar hábitos de cuidado com a audição e a visão na escola e em casa.",
      "Ler com fluência, inferir o que não está escrito e apresentar uma pesquisa para a turma.",
      "Conhecer histórias de vida de pessoas da comunidade e a formação da cidade."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Medidor de crescimento", ids: ["EF03CI05", "EF03MA19", "EF03MA18", "EF03CO05"],
        texto: "A turma mede a altura de cada criança e compara com a de um bebê e de adultos da família (pelos relatos, sem fotos postadas). A tabela mostra que cada dado tem um formato: nome é palavra, altura é número com unidade, data é dia e mês." },
      { titulo: "Escutar e enxergar bem", ids: ["EF03CI03", "EF03CIMESQ03", "EF03CIMESQ02", "EF35LP17"],
        texto: "Investigar o barulho da sala e a luz para ler, voltar aos sons feitos por vibração e combinar cuidados com os ouvidos e os olhos." },
      { titulo: "Histórias de vida", ids: ["EF03ERERMESQ02", "EF03HI25MESQ", "EF03HI24MESQ", "EF03CO09"],
        texto: "Escrevivência (termo da escritora Conceição Evaristo): cada criança ouve e registra a história de vida de um familiar ou vizinho, valorizando a palavra falada como fonte de saber. A turma combina o que pode e o que não pode ser compartilhado." },
      { titulo: "Lutas e respeito", ids: ["EF35EF13", "EF35EF15", "EF35EF14"],
        texto: "Com o professor de Ed. Física: lutas do contexto comunitário e de matriz africana e indígena (capoeira, huka-huka dos povos do Alto Xingu), a diferença entre luta e briga e o respeito ao colega como oponente." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF03LP02", "EF03MA02", "EF03MA03"],
    integracao: "Computação: EF03CO05 (formato dos dados na tabela de medidas) e EF03CO09 (o que não postar: fotos de bebê, endereço e dados de outras pessoas). ERER: EF03ERERMESQ02, histórias de vida de familiares ou vizinhos negros e indígenas pela escrevivência, e as lutas de matriz africana e indígena com Ed. Física.",
    metodologias: [
      "Medições reais com instrumentos e unidades diferentes, registradas em tabela.",
      "Investigação com previsão, teste e registro (som, luz e barulho).",
      "Entrevista e escrevivência com pessoas da comunidade.",
      "Leitura em voz alta com ensaio (fluência) e exposição oral com perguntas."
    ],
    recursos: ["Fita métrica, régua, trena, balança de cozinha, copos e garrafas medidoras", "Papel quadriculado e cartolina para tabelas e gráficos", "Copos de plástico e barbante (telefone de copo), réguas", "Livros da biblioteca para leitura em voz alta"],
    avaliacao: [
      "Mede um comprimento com instrumento adequado e diz a unidade (EF03MA18, EF03MA19).",
      "Lê uma tabela ou gráfico de barras e responde a uma pergunta com os dados (EF03MA26).",
      "Descreve uma mudança desde o nascimento em um animal ou no ser humano (EF03CI05).",
      "Lê um texto curto em voz alta com fluência, depois de ensaiar (EF35LP01).",
      "Cita dois cuidados com a audição e a visão (EF03CI03)."
    ],
    inclusao: [
      "Medições em dupla, com a fita presa na parede e marcas coloridas.",
      "Leitura em voz alta só depois de ensaio, nunca de surpresa; quem não quiser ler para todos lê para o professor.",
      "Para estudantes surdos ou com baixa visão, a conversa sobre audição e visão parte do que eles contam, sem tratar a deficiência como problema."
    ],
    cuidados: [
      "Altura e peso: comparar cada criança com ela mesma ao longo do tempo, nunca com os colegas; peso não é exposto.",
      "Histórias de vida: a família escolhe o que contar; nada de expor perdas ou dificuldades sem permissão.",
      "Lutas: regras de segurança combinadas antes e nada de golpes que machuquem."
    ],
    fontes: ["drake", "jacobs", "zabala", "wiggins", "bnccInterd"]
  },

  set: {
    semanas: 4,
    pergunta: "Como se vive na cidade e no campo hoje, como se vivia antes, e quem ajudou a formar a nossa cidade?",
    justificativa: "Setembro fecha o 3º bimestre. História pede os modos de vida na cidade e no campo, no presente e no passado (EF03HI08), as influências dos grupos imigrantes (EF03HI27MESQ), a cidade como parte do estado e do país (EF03HI28MESQ), o comércio e os serviços (EF03HI31MESQ), a mudança da paisagem (EF03HI32MESQ) e as questões culturais da região (EF03HI34MESQ). Geografia pede as marcas de grupos de diferentes origens (EF03GE02), a agricultura familiar do município (EF03GE09MESQ), a visita a indústrias locais (EF03GE08MESQ) e os impactos das atividades urbanas e rurais (EF03GE11). Matemática volta aos números até milhares e à reta numérica (EF03MA01, EF03MA02, EF03MA04) e traz figuras congruentes (EF03MA16). Português lê e escreve narrativas com cenário e diálogo (EF35LP22, EF35LP29), estuda prefixos e sufixos (EF03LP10) e defende opiniões (EF35LP15). A semana 4 é de revisão e avaliação do bimestre.",
    objetivos: [
      "Comparar modos de vida na cidade e no campo, hoje e antigamente.",
      "Reconhecer as marcas de grupos de diferentes origens na cidade e organizar essas informações.",
      "Conhecer a produção local (agricultura familiar e indústria) e seus impactos no ambiente.",
      "Ler, comparar e localizar números até milhares na reta numérica.",
      "Ler e escrever narrativas com cenário, conflito e diálogos.",
      "Mostrar, nas estações de avaliação, o que aprendeu no bimestre."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Campo e cidade, ontem e hoje", ids: ["EF03HI08", "EF03HI32MESQ", "EF03GE11", "EF35LP29"],
        texto: "Relatos das famílias e imagens antigas mostram como se vivia, trabalhava e se deslocava; a turma compara com hoje e conversa sobre o que cada atividade muda no ambiente. Uma narrativa com cenário no campo ou na cidade fecha o tema em Português." },
      { titulo: "Quem formou a cidade", ids: ["EF03HI27MESQ", "EF03GE02", "EF03COMESQ01", "EF03ERERMESQ01"],
        texto: "Comidas, músicas, palavras, festas e lugares deixados por grupos de diferentes origens, inclusive africanos, indígenas e migrantes de outros estados. As informações vindas das entrevistas e da escrevivência de agosto são decompostas e classificadas numa tabela (de onde veio, o que deixou, onde se vê hoje)." },
      { titulo: "Padrões e figuras iguais", ids: ["EF03MA16", "EF03MA15", "EF15AR03"],
        texto: "Padrões de azulejos, tecidos e grafismos de diferentes matrizes culturais, com nome do povo ou da origem, servem para encontrar figuras congruentes na malha quadriculada." },
      { titulo: "Produção do município", ids: ["EF03GE09MESQ", "EF03GE08MESQ", "EF03GE05", "EF03HI31MESQ"],
        texto: "O que se planta e o que se produz na cidade, a partir do que a escola, as famílias e a feira mostrarem, e uma visita a uma indústria local se a escola puder organizar (ou relato de um trabalhador)." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF03LP01", "EF03LP02", "EF03MA02", "EF03MA03"],
    integracao: "Computação: EF03COMESQ01 (classificar as informações sobre a diversidade da cidade com decomposição) e EF03CO07 (buscar a cidade no mapa e em sites públicos, com o professor). ERER: EF03ERERMESQ01, marcos e memórias das populações negras e indígenas na cidade, a partir do que a comunidade contar.",
    nota: "Semana 4: revisão e avaliação do 3º bimestre (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova).",
    metodologias: [
      "Comparação de relatos e imagens de antes e de hoje.",
      "Tabela de classificação das informações coletadas.",
      "Visita ou entrevista sobre a produção local.",
      "Leitura e escrita de narrativas em duplas.",
      "Semana de revisão e avaliação em estações."
    ],
    recursos: ["Relatos e imagens antigas trazidos pelas famílias ou pela escola", "Malha quadriculada e peças recortadas", "Reta numérica de chão ou de barbante", "Mapa do município (da escola ou do IBGE)", "Livros de narrativas da biblioteca"],
    avaliacao: [
      "Compara um modo de vida no campo e na cidade, antes e hoje (EF03HI08).",
      "Cita uma marca de um grupo de outra origem na cidade (EF03GE02, EF03HI27MESQ).",
      "Localiza números na reta numérica e compara números até milhares (EF03MA04, EF03MA01).",
      "Identifica cenário, personagem e conflito numa narrativa (EF35LP29).",
      "Semana 4: circuito de retomada com as essenciais e sondagem para comparar com julho."
    ],
    inclusao: [
      "Reta numérica no chão para andar sobre ela.",
      "Figuras recortadas para sobrepor, além do desenho na malha.",
      "Narrativas lidas em voz alta pelo professor para quem ainda lê com dificuldade."
    ],
    cuidados: [
      "Grupos de diferentes origens: mostrar contribuições com nome e contexto, sem caricatura e sem reduzir a 'comida e dança'.",
      "Produção local e comunidades tradicionais do município: usar só o que a escola, as famílias e fontes públicas mostrarem; não inventar dados.",
      "Visita: autorização das famílias e segurança perto de máquinas."
    ],
    fontes: ["drake", "jacobs", "zabala", "wiggins", "bnccInterd"]
  }
});

/* ================================================================ 4º BIMESTRE */
Object.assign(window.PROPOSTAS_3ANO, {
  out: {
    semanas: 4,
    pergunta: "Como organizamos o tempo, como funciona o dinheiro e como fazer boas escolhas num mercado da turma?",
    justificativa: "O 4º bimestre de Matemática traz relógios e intervalos de tempo (EF03MA22, EF03MA23), valores monetários em compra, venda e troca (EF03MA24), divisão com resto e as ideias de metade, terça, quarta, quinta e décima parte (EF03MA08, EF03MA09) e a pesquisa com tabela e gráfico (EF03MA27, EF03MA28). Um mercado da turma junta tudo isso com sentido. Ciências pede o movimento da Terra em torno do próprio eixo (EF03CIMESQ04), que explica o dia e a noite e o relógio. História pede o surgimento do comércio e dos serviços (EF03HI38MESQ), os espaços de vivência (EF03HI37MESQ) e a cultura digital (EF03HI40MESQ); Geografia, as vias urbanas e rurais por onde os produtos chegam (EF03GE10MESQ) e as representações em duas e três dimensões (EF03GE06). Em Português entram instruções e regras (EF03LP14), anúncios (EF03LP21), acentuação (EF03LP04, EF03LP06), receitas em vídeo (EF03LP15) e relatório de pesquisa (EF03LP26).",
    objetivos: [
      "Ler horas em relógios analógicos e digitais e calcular quanto dura uma atividade.",
      "Explicar o dia e a noite pelo movimento da Terra.",
      "Comparar valores, dar troco e repartir quantidades em partes iguais.",
      "Fazer uma pesquisa com a turma e organizar os dados em tabela e gráfico.",
      "Escrever regras, anúncios e receitas, usando acentos e organização própria de cada texto.",
      "Conhecer como surgiram o comércio e os serviços e as vias por onde os produtos chegam."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O dia, a noite e o relógio", ids: ["EF03CIMESQ04", "EF03MA22", "EF03MA23", "EF03GE06"],
        texto: "Com globo e lanterna, a turma vê que a Terra gira e por isso há dia e noite; compara o globo (três dimensões) com o mapa (duas dimensões) e organiza a rotina do dia com horários de início, fim e duração." },
      { titulo: "Mercado da turma", ids: ["EF03MA24", "EF03MA08", "EF03MA09", "EF03LP21", "EF15AR23"],
        texto: "Produtos feitos pela turma, preços, anúncios e cartazes, dinheiro de brinquedo, troco e partilha das 'vendas' em partes iguais; Arte junta cartaz, pregão cantado e cena do mercado num só projeto." },
      { titulo: "Do escambo ao dinheiro digital", ids: ["EF03HI38MESQ", "EF03HI40MESQ", "EF03CO09", "EF03GE10MESQ"],
        texto: "Trocas, moedas, cédulas, cartão e pagamento pelo celular: como o comércio mudou, por que senha e dados de pagamento não se compartilham, e as estradas e ruas por onde os produtos chegam." },
      { titulo: "Pesquisa da turma", ids: ["EF03MA28", "EF03MA27", "EF03LP26", "EF03CO04"],
        texto: "Que produto a turma prefere vender? Coletar respostas (dados), organizar em tabela e gráfico, tirar conclusões (informação) e escrever um relatório curto." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF03LP01", "EF03LP02", "EF03MA02", "EF03MA03"],
    integracao: "Computação: EF03CO06 (a maquininha e o computador recebem e mostram informações), EF03CO09 (senha e dados de pagamento não se compartilham), EF03CO04 (dados e informação na pesquisa) e EF03CO02 (algoritmo para dar o troco). ERER: as trocas e feiras de matriz africana e indígena entram com contexto, e EF03ERERMESQ01 volta nas retomadas.",
    metodologias: [
      "Experimento com globo e lanterna.",
      "Mercado da turma com dinheiro de brinquedo (projeto do mês).",
      "Pesquisa estatística com dados da turma.",
      "Produção de textos com propósito real (regras, anúncios, receitas)."
    ],
    recursos: ["Globo terrestre e lanterna", "Relógio analógico de parede e relógios de papel", "Cédulas e moedas de brinquedo (ou impressas)", "Embalagens vazias para o mercado", "Celular ou tablet da escola para gravar a receita (se houver)"],
    avaliacao: [
      "Lê horas em relógio analógico e digital e calcula a duração de uma atividade (EF03MA22, EF03MA23).",
      "Explica o dia e a noite pelo giro da Terra (EF03CIMESQ04).",
      "Resolve uma compra com troco e uma divisão em partes iguais (EF03MA24, EF03MA08).",
      "Lê um gráfico da pesquisa e diz a resposta mais frequente (EF03MA27).",
      "Escreve palavras oxítonas e monossílabos com acento correto (EF03LP04)."
    ],
    inclusao: [
      "Relógio grande com ponteiros que se movem.",
      "Dinheiro de brinquedo com tamanhos e cores reais.",
      "Tabela de apoio de fatos básicos durante o mercado."
    ],
    cuidados: [
      "Dinheiro: sem comparar o que cada família tem ou gasta; os valores do mercado são de brincadeira.",
      "Comida: se houver receita de verdade, conferir alergias e regras da escola.",
      "Pagamento digital: falar de cuidado com senha sem assustar."
    ],
    fontes: ["drake", "jacobs", "zabala", "wiggins", "bnccInterd"]
  },

  nov: {
    semanas: 4,
    pergunta: "Quanto lixo produzimos, para onde ele vai e o que a turma pode propor para consumir com consciência?",
    justificativa: "Geografia pede a relação entre o lixo da casa e da escola e o consumo excessivo, com propostas de redução, reuso e reciclagem (EF03GE08), e a coleta seletiva (EF03GE11MESQ). História pede a mudança da paisagem pela ação humana (EF03HI39MESQ) e as influências dos grupos imigrantes (EF03HI35MESQ). Ciências pede a classificação de animais por características externas (EF03CI06), que aparece quando a turma estuda os animais afetados pelo lixo nos rios e no mar. Português traz notícias e cartas do leitor (EF35LP16, EF03LP18, EF03LP20, EF03LP23), parágrafos e coesão (EF35LP08, EF35LP09), poemas (EF35LP23, EF35LP31) e discurso direto e indireto (EF35LP30). Matemática faz a pesquisa do lixo da escola com números, tabelas e gráficos.",
    objetivos: [
      "Medir e registrar o lixo da sala e propor como reduzir, reaproveitar e separar.",
      "Conhecer a coleta seletiva e o caminho do lixo.",
      "Classificar animais por características externas e conversar sobre o efeito do lixo sobre eles.",
      "Ler notícias e cartas do leitor e escrever uma carta com opinião e crítica.",
      "Ler e apreciar poemas, observando rimas, aliterações e metáforas."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "O lixo da nossa sala", ids: ["EF03GE08", "EF03MA28", "EF03MA27", "EF03CO04"],
        texto: "Durante uma semana a turma separa e conta (ou pesa) o lixo da sala por tipo, organiza tabela e gráfico e tira conclusões para a campanha." },
      { titulo: "Coleta seletiva e paisagem", ids: ["EF03GE11MESQ", "EF03HI39MESQ", "EF03GE06"],
        texto: "O caminho do lixo, as cores da coleta seletiva e o que o lixo jogado em rios e terrenos muda na paisagem; a turma lê imagens e maquetes do bairro." },
      { titulo: "Cartas e campanha", ids: ["EF03LP18", "EF03LP20", "EF03LP23", "EF03CO03"],
        texto: "Ler cartas do leitor e notícias sobre lixo e escrever uma carta com opinião e proposta para o jornal da escola; a campanha é dividida em partes (decomposição) para cada grupo." },
      { titulo: "Brincar com o que seria lixo", ids: ["EF35EF04", "EF15AR26", "EF15AR05"],
        texto: "Ed. Física recria brincadeiras populares com materiais reaproveitados (bilboquê, pé de lata, peteca); Arte cria esculturas e uma animação simples com celular." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF03LP01", "EF03LP02", "EF03MA02", "EF03MA03"],
    integracao: "Computação: EF03CO04 (dados e informação na pesquisa do lixo), EF03CO03 (decompor a campanha em partes) e EF03CO08 (cartaz ou animação digital da campanha). ERER: EF03ERERMESQ01 e EF03ERERMESQ02 retomadas no fim do mês, com as histórias e memórias da comunidade.",
    metodologias: [
      "Pesquisa com dados reais da sala.",
      "Leitura e produção de cartas com propósito (jornal ou mural da escola).",
      "Projeto de campanha decidido pela turma.",
      "Oficina de brinquedos com materiais reaproveitados."
    ],
    recursos: ["Sacos e caixas para separar o lixo seco da sala (sem lixo orgânico ou de banheiro)", "Balança de cozinha", "Notícias e cartas do leitor de revistas e jornais infantis", "Materiais limpos para reaproveitar", "Celular ou tablet para animação (se houver)"],
    avaliacao: [
      "Explica uma forma de reduzir, reaproveitar ou separar o lixo (EF03GE08, EF03GE11MESQ).",
      "Classifica animais por uma característica externa (EF03CI06).",
      "Lê um gráfico da pesquisa do lixo e tira uma conclusão (EF03MA27).",
      "Escreve carta com as partes do gênero, opinião e parágrafos (EF03LP20, EF35LP09)."
    ],
    inclusao: [
      "Separação do lixo com cores e imagens.",
      "Carta escrita em dupla ou ditada ao professor.",
      "Brinquedos adaptados para diferentes condições motoras."
    ],
    cuidados: [
      "Lixo: só lixo seco e limpo, com luvas; nada de vidro quebrado, pilhas ou lixo de banheiro.",
      "Não culpar moradores do bairro pelo lixo; falar de responsabilidade coletiva e do serviço público.",
      "Não inventar dados da coleta na cidade: usar o que a escola e fontes públicas mostrarem."
    ],
    fontes: ["drake", "jacobs", "zabala", "wiggins", "bnccInterd"]
  },

  dez: {
    semanas: 2,
    pergunta: "O que aprendemos neste ano e como mostrar isso com teatro, poesia e uma mostra?",
    justificativa: "Dezembro tem a semana de revisão e avaliação do 4º bimestre e do ano e a semana da mostra. Português traz o texto dramático (EF35LP24) e a carta para a próxima turma (EF03LP17); Arte e Ed. Física preparam a cena e uma dança; História volta aos marcos da cidade e à cidade como parte do estado (EF03HI05, EF03HI36MESQ); Ciências retoma o movimento da Terra e o ano que passou; Matemática fecha com jogos de fatos básicos e divisão.",
    objetivos: [
      "Mostrar, nas estações de avaliação, o que aprendeu no ano.",
      "Ler e encenar um texto dramático curto.",
      "Escrever uma carta para a turma que vem.",
      "Apresentar a mostra para as famílias ou outras turmas."
    ],
    habilidades: [],
    conexoes: [
      { titulo: "Teatro da turma", ids: ["EF35LP24", "EF15AR18", "EF15AR09", "EF35LP28"],
        texto: "A turma lê um texto dramático curto, observa as falas e as rubricas, ensaia com voz e corpo e apresenta na mostra." },
      { titulo: "Carta para a próxima turma", ids: ["EF03LP17", "EF03LP12", "EF35LP13"],
        texto: "Cada criança escreve, com data, saudação, corpo, despedida e assinatura, o que aprendeu no 3º ano e um conselho para quem chega." }
    ],
    fora: "",
    criticas: ["EF35LP01", "EF03LP01", "EF03LP02", "EF03MA02", "EF03MA03"],
    integracao: "ERER e Computação voltam na semana de avaliação e na mostra: escrevivência e marcos da cidade (EF03ERERMESQ01, EF03ERERMESQ02) e cuidado ao publicar fotos da mostra (EF03CO09).",
    nota: "Semana 1: revisão e avaliação do 4º bimestre e do ano (circuito de retomada com todas as disciplinas, sondagens e portfólio, sem prova). Semana 2: teatro, poesia e mostra da turma.",
    metodologias: [
      "Semana de revisão e avaliação em estações, sem nota.",
      "Leitura dramática e ensaio.",
      "Mostra aberta às famílias ou a outras turmas."
    ],
    recursos: ["Portfólios do ano", "Texto dramático curto da biblioteca", "Painéis e varal para a mostra"],
    avaliacao: [
      "Semana 1: circuito de retomada com as essenciais e sondagens para comparar com setembro.",
      "Lê com fluência a sua fala no teatro (EF35LP01, EF35LP24).",
      "Escreve a carta com as partes do gênero (EF03LP17)."
    ],
    inclusao: [
      "Papéis no teatro para todos, inclusive sem fala (luz, som, cenário).",
      "Carta pode ser desenhada e ditada."
    ],
    cuidados: [
      "Fotos e vídeos da mostra só com autorização das famílias.",
      "Celebrações de fim de ano: falar de todas as tradições com respeito e sem obrigar ninguém a participar."
    ],
    fontes: ["drake", "wiggins", "zabala", "bnccInterd"]
  }
});

/* Rotina da semana e princípios de revisão: os mesmos do 1º e do 2º ano (artigos revisados por pares; ver relatório),
   ajustados à faixa de 8 e 9 anos. */
window.SEMANA_3ANO = {
  rotina: Object.assign({}, (window.SEMANA_1ANO || {}).rotina, {
    todoDia: [
      "Acolhida, calendário e leitura em voz alta pelo professor (cerca de 20 min).",
      "Retomada rápida (5 min): três perguntas sobre algo de dias ou semanas anteriores; as crianças tentam lembrar antes da resposta.",
      "Português (cerca de 1 h 15): leitura fluente, ortografia, produção e revisão de textos.",
      "Matemática (cerca de 45 min a 1 h): cálculo mental, valor posicional e problemas.",
      "Bloco da atividade integrada do dia (cerca de 1 h): é onde entram as atividades da proposta, no dia sugerido.",
      "Lanche, recreio e organização completam as 4 horas e meia."
    ]
  }),
  principios: ((window.SEMANA_1ANO || {}).principios || []).map(p => p.titulo.startsWith("Recuperar")
    ? Object.assign({}, p, { noApp: p.noApp.replace("Faixa de 6 e 7 anos", "Faixa de 8 e 9 anos") }) : p)
};

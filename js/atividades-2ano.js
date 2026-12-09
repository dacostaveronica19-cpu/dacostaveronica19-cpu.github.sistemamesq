/* Atividades das propostas mensais do 2º ano, com o MAPA atividade × habilidade e a SEMANA ORGANIZADA.
   Mesmas regras do 1º ano: uma atividade trabalha várias habilidades; para cada uma, COMO a atividade a contempla e
   O QUE O PROFESSOR OBSERVA. Todas as disciplinas em todas as semanas (nova ou retomada); 1 atividade principal por dia
   (Seg a Sex); a retomada da semana é o 2º momento da sexta (tipo "retomada"); última semana do bimestre = revisão e
   avaliação (tipo "avaliacao"); dia de continuação = tipo "continuacao".
   SUGESTÃO DO APP, não é texto oficial. Só ligações legítimas. Validar com a equipe pedagógica.
   Formato: A("texto", [["CÓDIGO", "como", "o que observar"], ...], { dia, tipo }) */
(function () {
  const A = (t, hab, o) => Object.assign({ t, hab }, o || {});
  const P = window.PROPOSTAS_2ANO || {};
  const RET = "Retomada da semana (sexta, 2º momento, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica.";

  /* ============================================================ FEVEREIRO */
  if (P.fev) P.fev.sequencia = [
    { titulo: "Semana 1 · Reencontro e sondagens", atividades: [
      A("Reencontro no pátio: brincadeira de roda com os nomes e, na sala, leitura dos combinados da turma do ano passado para decidir o que fica e o que muda.", [
        ["EF12EF01", "Brincadeira de roda conhecida da comunidade, recriada com os nomes da turma (com o professor de Ed. Física).", "Participa, respeita a vez e o jeito de cada colega brincar."],
        ["EF02ER01", "A escola como espaço de convivência: o que vivemos aqui e com quem.", "Diz o que gosta de fazer na escola e com quem convive."],
        ["EF02HI01", "Conversa sobre o que aproxima a turma (brincar, estudar juntos) e o que afasta (brigas, exclusão).", "Dá um exemplo do que aproxima e do que afasta as pessoas no grupo."],
        ["EF12LP10", "Leitura compartilhada do cartaz de combinados, decidindo o que manter.", "Lê ou acompanha a leitura e explica para que serve o cartaz."]], { dia: "Seg" }),
      A("Sondagem de leitura e escrita: ler uma lista de palavras conhecidas e novas e escrever, sem modelo, palavras com sílabas de formatos diferentes (bola, porta, prato, sol) e uma frase.", [
        ["EF12LP01", "Leitura individual de palavras de uso frequente e de palavras novas, decodificando.", "Registrar quantas palavras lê com precisão e se lê de uma vez ou sílaba por sílaba."],
        ["EF02LP04", "Ditado de palavras CV, CVC e CCV.", "Registrar em quais formatos de sílaba a criança omite ou troca letras."],
        ["EF02LP03", "Ditado com pares f/v, t/d, p/b e c/qu.", "Anotar as trocas de letras que aparecem."]], { dia: "Ter" }),
      A("Quantas tampinhas tem no pote? Palpite, contagem em grupos de 10 e comparação de dois potes.", [
        ["EF02MA02", "Estimar antes de contar e registrar a contagem (até 50).", "O palpite é razoável? Conta agrupando de 10 em 10?"],
        ["EF02MA03", "Comparar os dois potes por correspondência e por contagem: quantos a mais?", "Diz qual tem mais e quantos a mais."],
        ["EF02MA01", "Escrever os totais e comparar números como 34 e 43 no quadro de valor posicional.", "Explica quanto vale cada algarismo."]], { dia: "Qua" }),
      A("Contorno do corpo em papel pardo: nomear partes e para que servem, e comparar com uma foto ou desenho de quando era bebê.", [
        ["EF02CIMESQ02", "Localizar e nomear partes do corpo (e alguns órgãos, como coração e pulmões) e dizer sua função.", "Nomeia pelo menos cinco partes e explica a função de três."],
        ["EF02HI03", "Perceber o que mudou desde bebê: mudança e memória no próprio corpo.", "Diz duas coisas que mudaram e uma que continua."],
        ["EF15AR04", "Desenhar e pintar o contorno, escolhendo materiais.", "Experimenta materiais e conta o que representou."]], { dia: "Qui" }),
      A("Quem mora comigo: desenho e roda sobre as famílias da turma, acolhendo todas as configurações.", [
        ["EF02GE01MESQ", "Comparar as famílias da turma (tamanho, quem mora junto) e conversar sobre como eram as famílias no tempo dos avós.", "Descreve a própria família e percebe diferenças sem julgamento."],
        ["EF15AR06", "Mostrar o desenho e ouvir o que os colegas veem nele.", "Fala da própria criação e escuta a dos colegas."],
        ["EF02ER01", "A casa como espaço de convivência, diferente da escola.", "Compara o que se vive em casa e na escola."]], { dia: "Sex" })
    ] },
    { titulo: "Semana 2 · A caixa da memória", atividades: [
      A("Escrita coletiva do bilhete às famílias pedindo um objeto, foto ou documento que conte uma história (ou o desenho dele), com revisão do formato.", [
        ["EF02LP13", "Planejar o bilhete: para quem, para quê, o que pedir.", "Sugere o que o bilhete precisa dizer."],
        ["EF02LP16", "Observar as partes do bilhete: data, saudação, mensagem, despedida, assinatura.", "Aponta as partes num bilhete pronto."],
        ["EF02LP01", "Na revisão: maiúscula no início, palavras separadas, ponto final.", "Encontra e corrige pelo menos um desses pontos."],
        ["EF02ER03", "O pedido explica que objetos e fotos guardam memórias das famílias.", "Diz por que as pessoas guardam fotos e objetos."]], { dia: "Seg" }),
      A("Chega a caixa da memória: cada criança apresenta o seu objeto (ou desenho) e conta a história dele.", [
        ["EF02HI04", "O objeto pessoal como fonte de memória da criança e da família.", "Conta de quem era, de quando é e o que lembra."],
        ["EF02HI09", "Por que a família guardou este objeto e não outros?", "Dá um motivo para o objeto ter sido guardado."],
        ["EF02ER03", "Fotos, objetos e histórias são formas de registrar memórias.", "Identifica que tipo de registro é o seu."]], { dia: "Ter" }),
      A("Museu da turma: organizar os objetos em grupos por critérios (pessoal, da família, da escola; antigo, atual; para quê serve) e contar quantos há em cada grupo.", [
        ["EF02CO01", "Escolher atributos para agrupar: critérios diferentes dão grupos diferentes.", "Propõe um critério e reagrupa quando o critério muda."],
        ["EF02HI05", "Compreender a função e o uso de cada objeto ou documento.", "Diz para que serve (ou servia) o objeto."],
        ["EF02MA03", "Comparar a quantidade de objetos de dois grupos: quantos a mais?", "Compara e diz a diferença."]], { dia: "Qua" }),
      A("Fotos de antes e de agora: álbum de papel, foto revelada e foto no celular. O que muda no jeito de guardar memórias? Desenho 'eu bebê e eu hoje'.", [
        ["EF02CO05", "Características e usos das tecnologias que guardam fotos (álbum, celular, computador).", "Compara duas tecnologias e diz para que cada uma serve."],
        ["EF02HI03", "Mudança e memória: o que as fotos mostram que mudou.", "Aponta mudanças entre fotos de épocas diferentes."],
        ["EF15AR04", "Desenho de si mesmo em dois tempos.", "Representa diferenças entre as duas fases."]], { dia: "Qui" }),
      A("Linha do tempo da minha vida no varal: nascimento, primeiros passos, entrada na escola, hoje; com datas e legendas copiadas.", [
        ["EF02HI06", "Organizar fatos da vida em ordem: antes, depois, ao mesmo tempo.", "Coloca os fatos na ordem e explica."],
        ["EF02HI07", "Usar o calendário: o ano em que nasci, o ano de hoje.", "Encontra o ano atual no calendário da sala."],
        ["EF12LP03", "Copiar as legendas do quadro com atenção ao espaço entre palavras.", "Confere a cópia voltando ao modelo."],
        ["EF02MA01", "Comparar e ordenar os anos e as idades.", "Ordena números de dois e quatro algarismos com apoio."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler cinco palavras do cartaz de combinados, sem ajuda.", "Lê com precisão; comparar com a sondagem."],
        ["EF02MA02", "Estimar quantos lápis há no estojo coletivo e conferir.", "Ajusta o palpite depois de contar uma parte."],
        ["EF02CIMESQ02", "Mostrar e dizer: o professor aponta uma parte do corpo no contorno, a criança diz o nome e a função.", "Lembra sem ajuda."],
        ["EF02GE01MESQ", "Lembrar uma diferença entre a família de hoje e a do tempo dos avós.", "Lembra o que foi conversado."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · O livro 'Minha história'", atividades: [
      A("Idades de quem mora comigo: montar com palitos (dezenas amarradas) e escrever cada idade de várias formas (67 = 60 + 7 = 50 + 17).", [
        ["EF02MA04", "Compor e decompor números de duas ordens com material, registrando como adições.", "Mostra o mesmo número de duas formas diferentes."],
        ["EF02MA01", "Comparar idades: quem é mais velho? Por quê, olhando as dezenas.", "Compara pelo algarismo das dezenas."],
        ["EF02GE01MESQ", "Famílias com pessoas de idades diferentes: como as famílias mudam com o tempo.", "Fala das gerações da sua família."]], { dia: "Seg" }),
      A("Leitura em voz alta de um livro sobre memória e família, e conversa sobre o problema da história e como ele se resolve.", [
        ["EF02LP26", "Ouvir e depois ler trechos com certa autonomia, pelo gosto da história.", "Pede para reler, comenta, relê sozinho um trecho."],
        ["EF02LP28", "Qual era o problema (conflito)? Como se resolveu? Que palavras descrevem os personagens?", "Identifica o conflito e a resolução."],
        ["EF12LP02", "Depois da leitura, cada criança escolhe no cantinho outro livro para levar para casa.", "Escolhe um livro e diz por quê."]], { dia: "Ter" }),
      A("Jogo dos fatos: dados e cartas para formar 10 e achar dobros; depois, desafio de 'cálculo relâmpago' sem contar nos dedos.", [
        ["EF02MA05", "Construir e usar fatos básicos de adição e subtração (pares de 10, dobros).", "Responde fatos de memória; anotar quais ainda conta nos dedos."],
        ["EF02MA04", "Decompor para calcular: 8 + 5 = 8 + 2 + 3.", "Usa a decomposição como estratégia."],
        ["EF12EF01", "Versão no pátio: amarelinha dos fatos (pular até a casa da resposta), com o professor de Ed. Física.", "Joga respeitando a vez e as regras."]], { dia: "Qua" }),
      A("Livro 'Minha história': escrever legendas para a linha do tempo e para o objeto da caixa da memória, em duplas, com revisão.", [
        ["EF02LP01", "Escrever legendas com grafia correta das palavras conhecidas, maiúscula e ponto.", "Revisa a legenda com o colega."],
        ["EF02LP04", "Palavras das legendas com sílabas CVC e CCV (nasci, primeiro, brinquedo).", "Escreve sílabas complexas completas; comparar com a sondagem."],
        ["EF02HI08", "Reunir no livro fontes diferentes: foto, objeto, relato da família.", "Diz que fontes usou para contar a sua história."],
        ["EF02LP06", "Índice do livro em ordem alfabética, percebendo que o nome da letra começa com o seu som (bê, dê, efe).", "Diz o som de letras pelo nome delas."]], { dia: "Qui" }),
      A("Continuação do livro 'Minha história': capa com colagem, leitura do livro para um colega e roda de apreciação.", [
        ["EF02LP01", "2º dia: concluir e revisar as legendas.", "Faz a revisão sem ajuda em pelo menos um ponto."],
        ["EF15AR06", "Apresentar a capa e ouvir os colegas sobre ela.", "Explica suas escolhas e escuta as dos outros."],
        ["EF12LP01", "Ler o próprio livro para um colega.", "Lê as legendas que escreveu."]], { dia: "Sex", tipo: "continuacao" }),
      A(RET, [
        ["EF02LP03", "Jogo rápido de pares: faca/vaca, pato/bato, dia/tia: qual palavra eu disse?", "Escolhe a letra certa para o som."],
        ["EF02MA03", "Duas fileiras de crianças: quem tem mais? Quantos a mais?", "Compara por correspondência."],
        ["EF02HI04", "Sem olhar, lembrar o objeto de um colega e a história dele.", "Lembra pelo menos uma história da caixa da memória."],
        ["EF02CIMESQ02", "Desenhar de memória o corpo com cinco partes e uma função.", "Lembra partes e funções."],
        ["EF02ER03", "Dizer três formas de guardar memórias.", "Lembra pelo menos três."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ MARÇO */
  if (P.mar) P.mar.sequencia = [
    { titulo: "Semana 1 · Uma pergunta para as famílias", atividades: [
      A("Roda e mapa: onde nasceram as pessoas da minha família? Bilhete de pesquisa com duas perguntas (de onde vieram? por que vieram para cá?).", [
        ["EF02GE01", "Começar a história das migrações do bairro pelas famílias da turma.", "Diz de onde veio alguém da família (outro bairro, cidade ou estado)."],
        ["EF02HI01MESQ", "Perceber que pessoas de muitos povos e lugares formaram a nossa sociedade.", "Reconhece que a turma tem origens diversas."],
        ["EF02LP13", "Planejar o bilhete de pesquisa com finalidade e destinatário.", "Ajuda a formular as perguntas."]], { dia: "Seg" }),
      A("Cantigas que vieram com as famílias: ler a letra de uma cantiga conhecida, cantar no ritmo e achar as rimas.", [
        ["EF02LP12", "Ler com certa autonomia a letra de uma cantiga que a turma já canta.", "Acompanha com o dedo e localiza palavras."],
        ["EF02LP15", "Cantar obedecendo ao ritmo e à melodia.", "Mantém o ritmo com a turma."],
        ["EF12LP07", "Identificar rimas e repetições de sons na cantiga.", "Aponta pares de palavras que rimam."],
        ["EF12EF11", "Roda cantada com a cantiga (com o professor de Ed. Física).", "Participa e recria um gesto."]], { dia: "Ter" }),
      A("Roteiro da entrevista: a turma escreve as perguntas para um morador mais velho do bairro, observando entrevistas de revista infantil.", [
        ["EF02LP22", "Planejar coletivamente uma entrevista (o que queremos saber).", "Propõe uma pergunta pertinente."],
        ["EF02LP25", "Reconhecer o formato da entrevista: perguntas e respostas, nome de quem pergunta e de quem responde.", "Aponta pergunta e resposta numa entrevista lida."],
        ["EF12LP17", "Ler, com o professor, entrevistas curtas para crianças.", "Diz do que trata a entrevista."]], { dia: "Qua" }),
      A("Problemas com os primeiros dados: quantas famílias responderam? Quantas vieram de outro estado? Quantas a mais do que de outro bairro?", [
        ["EF02MA06", "Resolver problemas de juntar, separar e comparar com os dados da turma.", "Resolve com estratégia própria e explica."],
        ["EF02MA03", "Comparar quantidades de dois grupos.", "Diz quantos a mais."],
        ["EF02MA05", "Usar fatos básicos no cálculo.", "Calcula sem contar nos dedos quando os números são pequenos."]], { dia: "Qui" }),
      A("Brincadeiras que as famílias trouxeram: cada criança ensina uma brincadeira aprendida em casa, explicando as regras.", [
        ["EF12EF02", "Explicar uma brincadeira com fala, gesto e desenho (com o professor de Ed. Física).", "Explica as regras de modo que os colegas consigam brincar."],
        ["EF02ER02", "Costumes e formas de viver das famílias, com respeito.", "Escuta e respeita costumes diferentes."],
        ["EF02GE02", "Comparar brincadeiras de diferentes lugares de origem.", "Aponta semelhanças e diferenças."]], { dia: "Sex" }),
      A(RET, [
        ["EF02MA01", "Quadro de valor posicional: 'mostre 52 e 25'. O que mudou?", "Explica o valor de cada algarismo."],
        ["EF12LP01", "Ler os títulos dos livros da caixa de leitura.", "Lê palavras novas decodificando."],
        ["EF02HI06", "Recolocar em ordem cartões da linha do tempo de um colega.", "Usa antes e depois."],
        ["EF02CIMESQ02", "Adivinha: 'sou a parte do corpo que bombeia o sangue'.", "Responde e diz a função."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Chegam as respostas", atividades: [
      A("Tabela das respostas: de onde vieram as famílias? Montar a tabela no quadro e ler o que ela conta.", [
        ["EF02LP20", "Perceber para que serve um texto que apresenta resultados de pesquisa.", "Diz o que a tabela informa e para quem mostrar."],
        ["EF02MA02", "Contar as respostas e registrar.", "Conta e registra sem erro."],
        ["EF02GE01", "Ver no mapa do Brasil e do estado os lugares de origem.", "Localiza com ajuda o lugar de origem da família."],
        ["EF02CO01", "Organizar as respostas por atributo (outro bairro, outra cidade, outro estado).", "Classifica cada resposta no grupo certo."]], { dia: "Seg" }),
      A("O que veio junto com as famílias: comidas, festas, músicas e jeitos de falar. Mural dos costumes, sem hierarquizar.", [
        ["EF02GE02", "Comparar costumes e tradições das famílias, reconhecendo o respeito às diferenças.", "Compara sem chamar nenhum costume de 'estranho'."],
        ["EF02ER02", "Formas diversas de viver e de crer nas famílias.", "Respeita quem tem e quem não tem religião."],
        ["EF02HI01MESQ", "Costumes que vêm de povos indígenas, africanos, europeus e outros, nomeando quando a família souber.", "Reconhece a contribuição de povos diferentes."],
        ["EF15AR13", "Ouvir músicas trazidas pelas famílias e conversar sobre quando e para que se canta.", "Identifica usos da música (festa, ninar, trabalho)."]], { dia: "Ter" }),
      A("Caminhos no quadriculado: com setas e repetições, programar o percurso de um boneco de um lugar a outro do mapa no chão; depois, traçar o caminho de chegada de uma família da turma, a partir do relato dela.", [
        ["EF02ERERMESQ01", "Algoritmo desplugado que representa o percurso de migração e fixação de uma família no bairro, valorizando trajetórias de matriz indígena e africana quando as famílias as contarem.", "Cria e executa a sequência e relaciona o percurso à história da família."],
        ["EF02CO02", "Instruções com repetição: 'ande 3 vezes, vire à direita'; se a instrução não for precisa, o boneco erra.", "Corrige o algoritmo quando o percurso dá errado."],
        ["EF02MA12", "Localização e deslocamento com mais de um ponto de referência e mudanças de direção.", "Descreve o caminho com direita, esquerda e pontos de referência."],
        ["EF02GE10", "Usar frente, atrás, esquerda, direita para localizar no mapa do chão.", "Usa as referências corretamente."]], { dia: "Qua" }),
      A("Plantas e bichos dos quintais: as famílias contam que plantas e animais cuidam ou cuidavam no lugar de origem; a turma descreve e compara.", [
        ["EF02CI04", "Descrever plantas e animais do cotidiano (tamanho, cor, fase da vida, onde vivem) e relacionar ao ambiente.", "Descreve um ser vivo e diz onde ele vive."],
        ["EF02GE04", "Hábitos e relação com a natureza em lugares diferentes (campo e cidade).", "Compara como se vive com a natureza em dois lugares."],
        ["EF02LP23", "Registrar com frases curtas e desenho o ser vivo descrito.", "Registra com certa autonomia."]], { dia: "Qui" }),
      A("Continuação dos caminhos: em duplas, cada uma cria um percurso no papel quadriculado para a outra executar e depurar.", [
        ["EF02CO02", "2º dia: criar e testar algoritmos com repetição.", "Encontra e corrige o erro do algoritmo do colega."],
        ["EF02MA12", "2º dia: registrar o percurso com setas.", "Registra o caminho de modo que outro execute."],
        ["EF02ERERMESQ01", "2º dia: retomar os percursos das famílias e contar a história de um deles.", "Relaciona sequência e história."]], { dia: "Sex", tipo: "continuacao" }),
      A(RET, [
        ["EF02LP04", "Ditado de três palavras dos costumes (prato, festa, samba): conferir sílaba por sílaba.", "Escreve sílabas CVC e CCV completas."],
        ["EF02MA05", "Cálculo relâmpago de pares de 10.", "Responde de memória."],
        ["EF02HI04", "O que o objeto da caixa da memória contava? Lembrar um.", "Lembra a história de um objeto."],
        ["EF02ER01", "Desenhar de memória dois espaços onde convive.", "Lembra e nomeia os espaços."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Quem sabe, ensina", atividades: [
      A("Entrevista com um morador mais velho do bairro, convidado pela escola: a turma faz as perguntas do roteiro e o professor registra (com autorização, grava em áudio).", [
        ["EF02LP22", "Produzir a entrevista, fazendo as perguntas planejadas.", "Faz sua pergunta e escuta a resposta."],
        ["EF02HI08", "O relato oral como fonte da história da comunidade.", "Lembra uma informação contada pelo entrevistado."],
        ["EF02HI02", "Papéis sociais que o entrevistado exerceu na comunidade (trabalho, família, vizinhança).", "Descreve um papel que ele exerceu."],
        ["EF02ERERMESQ02", "Valorizar a memória dos mais velhos como saber da comunidade.", "Trata o convidado como alguém que ensina."]], { dia: "Seg" }),
      A("Organizar a memória: transformar as respostas em cartões e separá-los em caixas rotuladas (trabalho, casa, festas, lugares), descartando o que se repete.", [
        ["EF02ERERMESQ02", "Classificar as informações do passado do bairro com regras lógicas de separação, como pede o currículo integrado.", "Coloca cada cartão na caixa certa e explica o critério."],
        ["EF02HI08", "Compilar a história contada, juntando com fotos e objetos da turma.", "Relaciona o relato a uma foto ou objeto."],
        ["EF02HI05", "Objetos e utensílios de trabalho citados: função e uso.", "Diz para que servia um utensílio citado."],
        ["EF02CO01", "Atributos e grupos: um cartão pode caber em dois grupos? Qual critério escolher?", "Discute o critério com a turma."]], { dia: "Ter" }),
      A("Roteiro do bairro: desenhar o caminho da escola até um lugar citado na entrevista (praça, igreja, feira), marcando entradas e pontos de referência.", [
        ["EF02MA13", "Esboçar um roteiro com pontos de referência.", "Marca início, fim e pelo menos dois pontos de referência."],
        ["EF02GE08", "Representar a paisagem do lugar com desenho e mapa mental.", "O desenho mostra elementos da paisagem do lugar."],
        ["EF02GE09", "Comparar o desenho (visto de cima) com uma foto do lugar (vista de lado).", "Diz a diferença entre as duas vistas."]], { dia: "Qua" }),
      A("Trabalhos de antigamente e de hoje no bairro: a partir da entrevista e das famílias, montar o quadro 'que trabalhos existem aqui?'.", [
        ["EF02HI10", "Formas de trabalho na comunidade, seu significado e importância.", "Cita trabalhos da comunidade e diz para que servem."],
        ["EF02HI02", "Papéis das pessoas na comunidade.", "Relaciona pessoas e trabalhos."],
        ["EF02GE06", "Trabalhos de dia e de noite (padaria, vigia, hospital).", "Dá exemplo de trabalho noturno."]], { dia: "Qui" }),
      A("Reconto coletivo da história contada pelo entrevistado: o professor escreve no quadro e a turma decide a ordem dos fatos; depois, em grupos, a história vira tirinha.", [
        ["EF12LP05", "Planejar e produzir com a turma o reconto e a tirinha.", "Sugere o que vem primeiro e o que vem depois."],
        ["EF02LP28", "Identificar o problema e a resolução na história contada.", "Diz qual foi a dificuldade e como foi resolvida."],
        ["EF15AR04", "Tirinha com desenho e balões (quadrinhos).", "Organiza a história em quadros."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP03", "Bingo de pares (faca/vaca, cola/gola, tia/dia).", "Marca a palavra certa."],
        ["EF02MA04", "Mostrar 46 com palitos de dois jeitos diferentes.", "Decompõe de duas formas."],
        ["EF02CI04", "Descrever um bicho do quintal sem dizer o nome; a turma adivinha.", "Usa características (tamanho, cor, onde vive)."],
        ["EF02GE02", "Lembrar um costume de outra família da turma.", "Lembra com respeito."],
        ["EF02ER02", "Por que é importante respeitar costumes diferentes?", "Dá uma razão."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Livro e mostra 'De onde viemos'", atividades: [
      A("Quadrinhas das famílias: ler, recitar e copiar uma quadrinha para o livro da turma, observando as rimas.", [
        ["EF12LP19", "Reconhecer rimas, sons e jogos de palavras e as sensações que provocam.", "Aponta as rimas e diz o que sentiu."],
        ["EF12LP18", "Apreciar as quadrinhas pelo encantamento e pela brincadeira com as palavras.", "Escolhe a preferida e diz por quê."],
        ["EF12LP03", "Copiar a quadrinha mantendo as linhas e a pontuação.", "A cópia respeita a forma em versos."]], { dia: "Seg" }),
      A("Problemas da mostra: quantas cadeiras para as famílias? Quantos convites faltam? Resolver e explicar as estratégias.", [
        ["EF02MA06", "Problemas de acrescentar e retirar com números até 99.", "Resolve e explica a estratégia."],
        ["EF02MA05", "Usar fatos conhecidos (10 + 10, 20 − 5).", "Usa fatos de memória."],
        ["EF02MA02", "Estimar quantas pessoas virão e depois conferir.", "Faz estimativa razoável."]], { dia: "Ter" }),
      A("Convite gravado: a turma planeja e grava em áudio o convite para a mostra, para as famílias ouvirem (com autorização).", [
        ["EF12LP06", "Planejar e produzir um convite para ser falado e gravado.", "Diz o que o convite precisa informar (o quê, quando, onde)."],
        ["EF02LP16", "Comparar o convite falado com o convite escrito.", "Aponta o que muda e o que continua."],
        ["EF02CO05", "Usar o celular ou o gravador da escola e conversar sobre seus usos.", "Diz para que serve o aparelho no dia a dia."]], { dia: "Qua" }),
      A("Montagem do livro 'De onde viemos': percursos, mapa, cartões da memória, quadrinhas e tirinhas; cada criança escreve uma página.", [
        ["EF02LP01", "Escrever a página com grafia correta, maiúsculas e pontuação.", "Revisa a própria página."],
        ["EF02LP04", "Palavras com sílabas complexas (Pernambuco, trem, trabalho).", "Escreve completas."],
        ["EF02HI08", "O livro reúne histórias das famílias em diferentes fontes.", "Diz quais fontes o livro tem."],
        ["EF02GE01", "A página conta a migração de uma família (ou da própria).", "Conta de onde veio e por quê, se a família quis contar."]], { dia: "Qui" }),
      A("Mostra 'De onde viemos' para as famílias: leitura do livro, cantigas e brincadeiras das famílias (com os professores de Arte e Ed. Física).", [
        ["EF02LP15", "Cantar as cantigas das famílias com ritmo e melodia.", "Canta junto mantendo o ritmo."],
        ["EF15AR24", "Brincadeiras e canções de diferentes matrizes trazidas pelas famílias, com a sua origem contada.", "Diz de onde vem a brincadeira ou canção."],
        ["EF12EF01", "Brincar com as famílias das brincadeiras recriadas.", "Ensina a brincadeira a um adulto."],
        ["EF02ER02", "Celebrar a diversidade de formas de viver da turma.", "Participa respeitando todos."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler os rótulos das caixas da memória (trabalho, casa, festas).", "Lê com precisão."],
        ["EF02MA12", "Dar três comandos para um colega chegar à porta.", "Usa direita, esquerda e repetição."],
        ["EF02CIMESQ02", "Que parte do corpo usamos para cantar? E para dançar?", "Relaciona partes e funções."],
        ["EF02HI10", "Lembrar dois trabalhos do quadro do bairro.", "Lembra e diz para que servem."],
        ["EF02GE10", "Onde está a mesa do professor em relação à porta?", "Usa referências de posição."],
        ["EF02LP26", "Ler com autonomia um trecho do livro 'De onde viemos'.", "Lê e comenta."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ ABRIL */
  if (P.abr) P.abr.sequencia = [
    { titulo: "Semana 1 · Plantar e observar", atividades: [
      A("Experiência do feijão: ler as instruções de plantio, montar três copos (com água e luz, sem água, sem luz) e começar o caderno de observação.", [
        ["EF02CI05", "Investigar a importância da água e da luz para as plantas, com controle.", "Faz uma previsão e explica por que os copos são diferentes."],
        ["EF12LP04", "Ler e seguir instruções de plantio, relacionando a forma (lista numerada) à finalidade.", "Segue os passos na ordem."],
        ["EF02LP23", "Registrar a primeira observação com data, frase e desenho.", "Registra com certa autonomia."]], { dia: "Seg" }),
      A("De onde vem a água da escola? Caminhar pela escola seguindo os canos e torneiras, e conversar sobre os usos da água e do solo na cidade e no campo.", [
        ["EF02GE11", "Importância e usos do solo e da água, e impactos desses usos.", "Cita usos da água e do solo e um impacto."],
        ["EF02CIMESQ01", "Observar se a água está sendo bem usada na escola (torneira pingando, mangueira).", "Identifica um uso adequado e um inadequado."],
        ["EF02ER04", "Placas e símbolos de cuidado (economize água, lixo no lixo) nos espaços de convivência.", "Diz o que um símbolo quer dizer."]], { dia: "Ter" }),
      A("Padrões com sementes e folhas: criar sequências repetitivas e crescentes, descrever a regra e achar o que falta.", [
        ["EF02MA10", "Descrever o padrão de sequências repetitivas e recursivas.", "Explica a regra com palavras."],
        ["EF02MA11", "Descobrir elementos ausentes nas sequências.", "Completa e explica como descobriu."],
        ["EF15AR02", "Linhas, formas e cores na composição com sementes e folhas.", "Explora os elementos visuais."]], { dia: "Qua" }),
      A("O bairro em outras épocas: comparar fotos antigas e atuais de um mesmo lugar (vindas da escola, da SEMED ou das famílias). O que mudou e o que permaneceu?", [
        ["EF02GE05", "Analisar mudanças e permanências comparando imagens de um mesmo lugar em tempos diferentes.", "Aponta uma mudança e uma permanência."],
        ["EF02HI03", "Mudança e pertencimento: o lugar onde vivo também tem história.", "Relaciona a mudança do lugar à vida das pessoas."],
        ["EF15AR01", "Apreciar fotografias como forma de arte e de registro.", "Comenta o que vê na imagem."]], { dia: "Qui" }),
      A("Atividades extrativas e trabalho: de onde vêm a areia, o tijolo, o leite e a água? Seguir o caminho de um produto até a origem e conversar sobre impactos no ambiente.", [
        ["EF02GE07", "Atividades extrativas (minerais, agropecuárias, industriais) de diferentes lugares e seus impactos.", "Diz de onde vem um produto e um impacto da extração."],
        ["EF02HI11", "Impactos no ambiente causados por formas de trabalho da comunidade.", "Dá exemplo de impacto de um trabalho do bairro."],
        ["EF02HI10", "O trabalho que transforma a natureza em produtos.", "Relaciona trabalho e produto."]], { dia: "Sex" }),
      A(RET, [
        ["EF02MA06", "Problema oral: 'na mostra vieram 23 pessoas e depois mais 8; quantas ao todo?'", "Resolve e explica."],
        ["EF02LP03", "Ditado de pares com c/qu (casa, queijo, cola, quilo).", "Usa c ou qu corretamente."],
        ["EF02HI08", "Que fontes usamos no livro 'De onde viemos'?", "Lembra relato, foto, objeto."],
        ["EF02ERERMESQ01", "Refazer de memória, com setas, o percurso de uma família no quadriculado.", "Lembra a sequência."],
        ["EF02HI06", "O que veio antes e depois na história da família entrevistada?", "Ordena e usa antes e depois."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · A água que usamos", atividades: [
      A("Quanto de água sai da torneira em um minuto? Medir com balde e copos, estimar e comparar com a torneira fechada ao escovar os dentes.", [
        ["EF02CIMESQ01", "Analisar se o uso da água é adequado pensando na quantidade e no tempo.", "Explica por que fechar a torneira economiza."],
        ["EF02MA02", "Estimar e contar quantos copos encheram (até 50).", "Estima e confere."],
        ["EF02MA03", "Comparar as duas situações: quantos copos a mais?", "Diz a diferença."]], { dia: "Seg" }),
      A("Pesquisa com o professor em site confiável: o que as plantas e os bichos precisam? Conversa sobre cuidados na internet.", [
        ["EF02LP21", "Explorar com o professor um ambiente digital de pesquisa, conhecendo busca, links e imagens.", "Diz onde a turma achou a informação."],
        ["EF12LP17", "Ler com o professor um verbete ou curiosidade sobre o tema.", "Conta uma informação nova."],
        ["EF02CO06", "Cuidados com a segurança ao usar dispositivos: não clicar em propaganda, não dar dados pessoais.", "Diz um cuidado ao usar a internet."],
        ["EF02CI04", "Características de plantas e animais e o ambiente em que vivem.", "Relaciona um ser vivo ao seu ambiente."]], { dia: "Ter" }),
      A("A escola vista de cima: comparar a foto da fachada com uma imagem aérea, localizar o pátio, a quadra e a rua, e desenhar a planta da escola.", [
        ["EF02GE09", "Identificar a escola em imagem aérea (visão vertical) e em foto (visão oblíqua).", "Localiza a escola e diz a diferença entre as vistas."],
        ["EF02GE08", "Representar a escola em desenho visto de cima.", "Representa os principais espaços."],
        ["EF02MA13", "Marcar entradas, saídas e pontos de referência na planta.", "Marca e nomeia pontos de referência."]], { dia: "Qua" }),
      A("Poema visual da água: ler poemas visuais e criar, em grupos, um poema em que as palavras formam gotas, ondas ou um rio.", [
        ["EF02LP29", "Observar o formato do texto na página e os efeitos visuais.", "Explica como a forma ajuda o sentido."],
        ["EF12LP18", "Apreciar poemas pela brincadeira com as palavras.", "Comenta o que gostou."],
        ["EF15AR05", "Criação coletiva em artes visuais, no espaço da sala ou do pátio.", "Colabora na criação do grupo."]], { dia: "Qui" }),
      A("De dia e de noite: o que o bairro faz em cada hora? Quadro de atividades da família e dos trabalhadores, e o que acontece com o feijão no escuro.", [
        ["EF02GE06", "Relacionar o dia e a noite a diferentes atividades sociais.", "Classifica atividades em dia e noite."],
        ["EF02CI05", "Comparar os feijões (com luz e sem luz) e registrar.", "Registra diferença e relaciona à luz."],
        ["EF02LP23", "Segundo registro no caderno de observação.", "Registra com data e frase."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP04", "Montar com sílabas móveis: planta, folha, flor, terra.", "Monta as palavras completas."],
        ["EF02MA01", "Ordenar números de copos de várias turmas (12, 21, 30, 13).", "Ordena explicando dezenas e unidades."],
        ["EF02GE05", "Lembrar uma mudança do bairro vista nas fotos.", "Lembra e descreve."],
        ["EF02ER04", "Mostrar um símbolo da escola e dizer o que significa.", "Lembra e explica."],
        ["EF02HI11", "Lembrar um trabalho que deixa marcas no ambiente e uma forma de diminuir o impacto.", "Lembra e propõe um cuidado."],
        ["EF02MA10", "Continuar um padrão de palmas e batidas.", "Descreve a regra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Campanha da turma: cuidar da água", atividades: [
      A("Ler notícias e campanhas para crianças sobre água: manchete, foto com legenda e slogan. O que elas pedem?", [
        ["EF12LP08", "Ler, com ajuda, manchete, fotolegenda e lide de notícia infantil.", "Diz o que aconteceu, onde e quando."],
        ["EF12LP09", "Ler campanhas de conscientização para crianças e identificar o pedido.", "Diz o que a campanha quer que a gente faça."],
        ["EF02LP20", "Ler um gráfico ou tabela simples que aparece na notícia.", "Diz o que o dado mostra."]], { dia: "Seg" }),
      A("Escrever a campanha da turma: slogan, cartaz e fotolegendas das fotos da experiência e da escola.", [
        ["EF12LP12", "Escrever com a turma o slogan e o texto da campanha.", "Propõe uma frase curta e clara."],
        ["EF12LP11", "Escrever legendas para as fotos da experiência e da escola.", "A legenda explica a foto."],
        ["EF02LP01", "Revisar maiúsculas, separação de palavras e pontuação.", "Corrige pelo menos um ponto."],
        ["EF15AR04", "Cartaz com desenho, colagem e letras.", "Escolhe materiais para o cartaz."]], { dia: "Ter" }),
      A("Problemas da campanha: quantos cartazes para cada andar? Quantas famílias receberão o bilhete? Juntar, separar, comparar.", [
        ["EF02MA06", "Resolver e elaborar problemas com números até 99.", "Resolve e inventa um problema para o colega."],
        ["EF02MA04", "Decompor para calcular (35 + 20 = 30 + 20 + 5).", "Usa decomposição."],
        ["EF02MA05", "Fatos básicos no cálculo mental.", "Responde de memória."]], { dia: "Qua" }),
      A("Último registro do feijão e conclusão: o que as plantas precisam? Relato oral para outra turma, com o caderno de observação como apoio.", [
        ["EF02CI05", "Concluir a investigação sobre água e luz.", "Conclui com base no que observou."],
        ["EF02LP23", "Registro final da pesquisa, coerente com o tema.", "O registro mostra o resultado."],
        ["EF02CI04", "Descrever a planta: tamanho, cor, fase da vida.", "Usa as características para descrever."]], { dia: "Qui" }),
      A("Circuito de brincadeiras no pátio com a campanha: corrida do balde (levar água sem derramar) e outras propostas da turma para o recreio.", [
        ["EF12EF04", "Propor e organizar brincadeiras para outros momentos e espaços, como o recreio (com o professor de Ed. Física).", "Sugere uma alternativa de brincadeira."],
        ["EF02CIMESQ01", "A brincadeira lembra o cuidado com a água: sem desperdício.", "Explica a ligação com a campanha."],
        ["EF02HI01", "Brincar junto aproxima turmas diferentes.", "Brinca com crianças de outra turma."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler as palavras do cartaz da campanha.", "Lê com precisão."],
        ["EF02MA05", "Dobros relâmpago (4 + 4, 7 + 7).", "Responde de memória."],
        ["EF02GE09", "Apontar a quadra na imagem aérea.", "Localiza sem ajuda."],
        ["EF02HI07", "Quantos dias faltam para o fim do mês? Ver no calendário.", "Usa o calendário."],
        ["EF02ER03", "Que memória do bimestre você guardaria no álbum da turma?", "Escolhe e justifica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 1º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita (a mesma de fevereiro, com outras palavras): ler uma lista e escrever palavras CV, CVC e CCV e uma frase.", [
        ["EF12LP01", "Leitura de palavras de uso frequente e novas.", "Comparar com fevereiro e marcar o andamento."],
        ["EF02LP04", "Escrita de sílabas de diferentes formatos.", "Comparar com fevereiro."],
        ["EF02LP03", "Pares f/v, t/d, p/b, c/qu na escrita.", "Comparar as trocas com fevereiro."],
        ["EF02LP01", "Frase com maiúscula, separação e ponto.", "Observar as convenções."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática em estações: estimar e contar, comparar coleções, mostrar números de dois jeitos, fatos relâmpago, problema da semana.", [
        ["EF02MA01", "Estação do quadro de valor posicional.", "Explica o valor de cada algarismo."],
        ["EF02MA04", "Estação dos palitos: compor e decompor.", "Decompõe de duas formas."],
        ["EF02MA05", "Estação dos fatos.", "Responde de memória; comparar com fevereiro."],
        ["EF02MA06", "Estação do problema.", "Resolve com estratégia própria."],
        ["EF02MA02", "Estação do pote: estimar e contar.", "Estimativa razoável e contagem correta."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito de retomada das outras áreas: caminhos no quadriculado, corpo humano, padrões, a escola vista de cima, os costumes e os trabalhos do bairro.", [
        ["EF02MA12", "Programar o caminho do boneco com setas.", "Executa e corrige a sequência."],
        ["EF02CIMESQ02", "Contorno do corpo: nomear partes e funções.", "Nomeia e explica."],
        ["EF02GE10", "Comandos de posição na maquete ou no mapa.", "Usa as referências corretamente."],
        ["EF02HI06", "Organizar fotos de um acontecimento em ordem.", "Usa antes, durante, depois."],
        ["EF02ER01", "Espaços de convivência: onde e com quem.", "Nomeia e descreve."],
        ["EF02CI04", "Descrever um ser vivo e o ambiente.", "Relaciona características e ambiente."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: cada criança folheia o livro 'Minha história', o livro 'De onde viemos' e o caderno de observação, escolhe o trabalho de que mais se orgulha e diz o que aprendeu e o que ainda quer aprender.", [
        ["EF02HI08", "Rever as fontes reunidas no bimestre.", "Reconhece o que cada fonte contou."],
        ["EF02LP26", "Ler com autonomia um trecho dos livros da turma.", "Lê pelo gosto e comenta."],
        ["EF15AR06", "Dialogar sobre as próprias criações e as dos colegas.", "Explica escolhas e escuta."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: a campanha da água vai para os corredores e a turma apresenta o que aprendeu para outra turma.", [
        ["EF12LP09", "Apresentar a campanha e dizer o que ela pede.", "Explica o pedido da campanha."],
        ["EF02GE11", "Explicar por que a água e o solo são importantes.", "Dá um exemplo de uso e de cuidado."],
        ["EF02HI11", "Relembrar um impacto de trabalho no ambiente.", "Explica com as próprias palavras."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ MAIO */
  if (P.mai) P.mai.sequencia = [
    { titulo: "Semana 1 · A planta por inteiro", atividades: [
      A("Desmontar uma planta inteira (com raiz) e nomear raiz, caule, folhas, flores e frutos; desenho de observação com etiquetas de cada parte.", [
        ["EF02CI06", "Identificar as partes da planta e conversar sobre a função de cada uma (a raiz busca água, a folha precisa de luz).", "Nomeia as partes e diz a função de pelo menos três."],
        ["EF02CI04", "Descrever a planta: tamanho, forma, cor, fase da vida, onde cresce.", "Usa características para descrever."],
        ["EF02LP07", "Escrever as etiquetas com letra de imprensa e, ao lado, em cursiva.", "Escreve nas duas formas, ainda que com apoio de modelo."],
        ["EF15AR02", "Desenho de observação explorando linha, forma e cor (com o professor de Arte).", "Observa e representa detalhes da planta."]], { dia: "Seg" }),
      A("Que parte da planta a gente come? Separar alimentos (cenoura, batata, alface, brócolis, tomate, feijão) em grupos e montar a tabela da turma.", [
        ["EF02CI06", "Classificar alimentos pela parte da planta: raiz, caule, folha, flor, fruto, semente.", "Classifica pelo menos quatro alimentos corretamente."],
        ["EF02CO01", "Criar grupos por um atributo (a parte da planta) e depois por outro (cor, cru ou cozido), percebendo que os grupos mudam.", "Explica o critério usado em cada separação."],
        ["EF02LP05", "Escrever os nomes, com atenção ao til, ao m e ao n (feijão, limão, pimentão, manga, alface).", "Marca a nasalidade corretamente na maioria das palavras."],
        ["EF02MA03", "Comparar os grupos: qual tem mais? Quantos a mais?", "Compara por correspondência ou contagem e diz a diferença."]], { dia: "Ter" }),
      A("Mandioca e milho: ler com o professor um verbete infantil sobre a mandioca, saber que esses alimentos foram cultivados primeiro por povos indígenas e listar comidas das famílias feitas com eles.", [
        ["EF12LP17", "Ler, com a ajuda do professor, um verbete de enciclopédia infantil.", "Conta uma informação nova do verbete."],
        ["EF02LP25", "Observar a organização do verbete: título, definição, imagem com legenda.", "Aponta as partes do verbete."],
        ["EF02GE04", "Comparar como povos indígenas e as famílias da cidade plantam, preparam e comem a mandioca e o milho.", "Diz uma semelhança e uma diferença entre os modos de viver."],
        ["EF02GE02", "Comidas das famílias com mandioca e milho (farofa, cuscuz, pamonha, beiju) e o respeito aos costumes diferentes.", "Respeita costumes diferentes do seu."]], { dia: "Qua" }),
      A("Multiplicação na horta: montar canteiros com fileiras iguais (3 fileiras de 4 mudas, 5 copinhos com 2 sementes), estimar e contar as sementes.", [
        ["EF02MA07", "Resolver problemas de parcelas iguais (4 + 4 + 4) com mudas e desenho, por 2, 3, 4 e 5.", "Usa adição de parcelas iguais ou agrupamentos para achar o total."],
        ["EF02MA02", "Estimar quantas sementes há no saquinho (até 50) e contar agrupando.", "A estimativa é razoável e a contagem é organizada."],
        ["EF02MA10", "Descrever a regularidade das fileiras (sempre 4, uma muda, um espaço).", "Descreve o padrão com palavras ou desenho."]], { dia: "Qui" }),
      A("O caminho da semente: circuito de ginástica em que o corpo imita a semente que brota, a raiz que cresce e a planta que balança (com o professor de Ed. Física).", [
        ["EF12EF07", "Experimentar equilíbrios, saltos e giros representando as fases da planta.", "Experimenta os elementos com segurança."],
        ["EF12EF09", "Perceber o que o próprio corpo consegue e respeitar o jeito de cada colega.", "Respeita diferenças de desempenho."],
        ["EF02CI06", "A ordem do circuito segue a planta: raiz, caule, folhas, flor, fruto.", "Lembra a sequência das partes."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler os nomes dos alimentos da tabela.", "Lê com precisão as palavras novas."],
        ["EF02LP04", "Ditado relâmpago: prato, planta, fruta, flor.", "Escreve as sílabas complexas completas."],
        ["EF02MA05", "Fatos relâmpago com dobros (4 + 4, 5 + 5).", "Responde de memória."],
        ["EF02HI06", "O que veio antes e depois: semente, broto, planta, fruto.", "Ordena e usa antes, durante e depois."],
        ["EF02GE10", "Onde fica a horta? Na frente, atrás, à direita de quê?", "Usa referências espaciais."],
        ["EF02ER01", "A horta como espaço de convivência da escola.", "Diz quem convive ali e como."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Receitas de família", atividades: [
      A("Ler receitas (a da merenda e a de um livro infantil): para que servem os ingredientes e o modo de fazer, e copiar uma receita curta separando bem as palavras.", [
        ["EF12LP04", "Ler e compreender a receita, relacionando a forma (lista, passos numerados) à finalidade.", "Explica para que serve cada parte da receita."],
        ["EF02LP16", "Identificar e reproduzir a formatação da receita.", "Reproduz título, ingredientes e modo de fazer."],
        ["EF02LP08", "Copiar a receita deixando espaço entre as palavras.", "Segmenta as palavras corretamente."]], { dia: "Seg" }),
      A("O livro de receitas da turma: cada família manda uma receita e conta quem ensinou. A turma organiza as receitas por regras (doce ou salgada; de que lugar veio; quem ensinou; quando se faz).", [
        ["EF02HI08", "Reunir histórias da família registradas em receitas e nos relatos de quem ensinou.", "Conta a história da receita da família."],
        ["EF02ERERMESQ02", "Classificar e organizar as informações dos costumes familiares com regras de separação (origem, função, tempo).", "Explica a regra usada para separar as receitas."],
        ["EF02GE02", "Comparar costumes alimentares das famílias, reconhecendo o respeito às diferenças.", "Fala da receita do colega com respeito."]], { dia: "Ter" }),
      A("Dobro e metade na cozinha: a receita serve 4 pessoas; e se forem 8? E se forem só 2? Usar copos, colheres e desenho.", [
        ["EF02MA08", "Resolver problemas de dobro e metade com material e imagens.", "Calcula o dobro e a metade e explica a estratégia."],
        ["EF02MA07", "Juntar porções iguais (2 colheres para cada pessoa, 4 pessoas).", "Usa parcelas iguais."],
        ["EF02MA03", "Comparar as quantidades das duas receitas.", "Diz quantos a mais."]], { dia: "Qua" }),
      A("Alimentos com significado: conversa e imagens sobre alimentos sagrados ou especiais em diferentes tradições (o pão e o vinho no cristianismo, o pão ázimo no judaísmo, as tâmaras no fim do jejum no islamismo, o acarajé e outras comidas votivas no candomblé).", [
        ["EF02ER06", "Exemplificar alimentos considerados sagrados por diferentes tradições religiosas.", "Dá um exemplo e diz de que tradição é."],
        ["EF02ER07", "Conversar sobre os significados que as tradições dão a esses alimentos (partilha, memória, agradecimento).", "Explica um significado com as próprias palavras."],
        ["EF02GE04", "Perceber que pessoas em diferentes lugares e grupos têm hábitos alimentares diferentes.", "Reconhece semelhanças e diferenças sem julgar."]], { dia: "Qui" }),
      A("A música da cozinha: explorar os sons de utensílios (panela, colher de pau, peneira com grãos), criar uma sonorização para a receita e cantar cantigas sobre comida conhecidas pela turma (com o professor de Arte).", [
        ["EF15AR15", "Explorar fontes sonoras de objetos do cotidiano.", "Descobre sons diferentes e os nomeia."],
        ["EF15AR17", "Sonorizar a leitura da receita com os sons criados.", "Participa da sonorização no momento certo."],
        ["EF02LP15", "Cantar cantigas obedecendo ao ritmo e à melodia.", "Acompanha o ritmo."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP03", "Pares f/v e t/d em palavras da cozinha: faca/vaca, tomate/dado.", "Escreve sem trocar as letras."],
        ["EF02MA01", "Ordenar números de receitas (12, 21, 102, 120).", "Ordena explicando o valor de cada algarismo."],
        ["EF02MA04", "Decompor 35 sementes de dois jeitos.", "Decompõe com dezenas e unidades."],
        ["EF02CI04", "Descrever uma planta da horta e o lugar onde cresce.", "Relaciona características e ambiente."],
        ["EF02GE11", "Para que serve o solo na horta e na cidade?", "Dá um uso do solo."],
        ["EF12EF07", "Mostrar um equilíbrio do circuito da semente.", "Lembra e executa."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Comer bem e cuidar do corpo", atividades: [
      A("O prato de cada idade: montar com recortes pratos de um bebê, de uma criança, de um adulto e de uma pessoa idosa, e conversar sobre por que todos precisam de alimentação adequada.", [
        ["EF02CIMESQ04", "Entender que comer bem cuida da saúde em qualquer fase da vida, não só para crescer.", "Explica que a pessoa idosa também precisa comer bem."],
        ["EF02HI02MESQ", "Perceber o tempo biológico: as fases da vida e o que muda em cada uma.", "Ordena as fases da vida."],
        ["EF02LP07", "Escrever a legenda de cada prato em cursiva.", "Escreve a legenda legível."]], { dia: "Seg" }),
      A("Mãos limpas: ler o livreto sobre micróbios e lavagem das mãos, transformar o passo a passo em um algoritmo com repetições ('esfregue 5 vezes') e gravar a instrução em áudio para outra turma.", [
        ["EF02CIMESQ03", "Valorizar a higiene pessoal e dos espaços (mãos, alimentos, sala, refeitório).", "Explica por que lavar as mãos antes de comer."],
        ["EF02CO02", "Escrever e simular o algoritmo, percebendo que uma instrução imprecisa dá errado.", "Corrige um passo impreciso."],
        ["EF12LP06", "Planejar e gravar a instrução em áudio para outra turma.", "A instrução gravada é clara e na ordem."]], { dia: "Ter" }),
      A("Medir o canteiro: medir com palmos, passos e barbante, depois com a fita métrica, e desenhar o mapa do canteiro marcando onde fica cada muda.", [
        ["EF02MA16", "Estimar, medir e comparar comprimentos com unidades não padronizadas e com metro e centímetro.", "Explica por que os palmos dão resultados diferentes e a fita não."],
        ["EF02MA12", "Registrar no mapa onde fica cada muda usando mais de um ponto de referência.", "Localiza usando dois pontos de referência."],
        ["EF02GE08", "Representar o canteiro em desenho visto de cima.", "Representa os elementos principais."]], { dia: "Qua" }),
      A("Da roça à feira: de onde vem o que comemos? Fotos e relatos de agricultores, feirantes e merendeiras; o que o trabalho no campo usa (solo, água) e que impactos pode causar.", [
        ["EF02HI10", "Identificar o trabalho de quem produz, vende e prepara os alimentos e sua importância.", "Descreve o trabalho de pelo menos duas pessoas."],
        ["EF02HI11", "Identificar impactos do trabalho no campo no ambiente (desmatamento, uso de água, lixo).", "Cita um impacto e um cuidado."],
        ["EF02GE07", "Descrever a agropecuária como atividade que retira da natureza, em diferentes lugares, e seus impactos.", "Explica o que é plantar e criar animais para vender."],
        ["EF02GE11", "Usos do solo e da água na plantação, no campo e na cidade.", "Dá um exemplo de uso no campo e na cidade."]], { dia: "Qui" }),
      A("Circuito de ginástica da horta: equilibrar no 'canteiro' (banco), saltar nas 'pedras', rolar como a abóbora; em grupos, planejar a ordem do circuito e depois desenhar os movimentos (com o professor de Ed. Física).", [
        ["EF12EF08", "Planejar e usar estratégias para executar os elementos da ginástica.", "Planeja com o grupo e ajusta o movimento."],
        ["EF12EF10", "Descrever com desenho e fala os elementos do circuito.", "Desenha e explica um movimento."],
        ["EF12EF02.RJ", "Experimentar ginásticas que ajudam a conhecer o corpo.", "Participa e percebe o próprio corpo."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP05", "Ditado com til, m e n: feijão, campo, banana, pimentão.", "Marca a nasalidade."],
        ["EF02LP08", "Reescrever uma frase 'grudada' (agentecomefeijão).", "Separa as palavras."],
        ["EF02MA07", "Problema relâmpago: 3 pratos com 4 bolinhos.", "Usa parcelas iguais."],
        ["EF02CI06", "Mostrar no desenho a parte da planta que é a cenoura.", "Lembra que é raiz."],
        ["EF02ER06", "Lembrar um alimento com significado em uma tradição.", "Lembra e diz a tradição."],
        ["EF15AR15", "Repetir um som da música da cozinha.", "Lembra e reproduz."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Relatos da horta e livro de receitas", atividades: [
      A("O que aprendemos com as sementes: relato coletivo das observações do canteiro e dos feijões no algodão, escrito no caderno e gravado em áudio para o mural da escola.", [
        ["EF02LP24", "Planejar e produzir o relato de experimento para ser repassado em áudio.", "Participa do planejamento e da gravação."],
        ["EF02LP14", "Relato de observação de um processo (a germinação), mantendo a ordem dos fatos.", "Relata na ordem em que aconteceu."],
        ["EF02LP23", "Registro de observação com data e frase coerente com o que foi investigado.", "O registro mostra o resultado."],
        ["EF02CI05", "Concluir sobre a importância da água e da luz para as plantas do canteiro.", "Relaciona o crescimento à água e à luz."]], { dia: "Seg" }),
      A("Pesquisa com o professor em site confiável e no livro do corpo: para que serve cada grupo de alimentos? Onde encontrar a informação, e que tecnologias aparecem na feira e na cozinha (balança digital, celular com a receita).", [
        ["EF02LP21", "Explorar com o professor um ambiente digital de pesquisa.", "Diz onde a turma achou a informação."],
        ["EF12LP02", "Buscar e ler com o professor um texto que responde à pergunta da turma.", "Relaciona a resposta à pergunta."],
        ["EF02CO05", "Reconhecer tecnologias computacionais no dia a dia da feira e da cozinha.", "Dá um exemplo de tecnologia e para que serve."]], { dia: "Ter" }),
      A("Feira da turma: problemas com pacotes de 2, 3 e 5 frutas, dobro e metade das encomendas e a sequência de 5 em 5 a partir de 15.", [
        ["EF02MA07", "Problemas de multiplicação por 2, 3, 4 e 5 com registro pessoal.", "Resolve e explica o registro."],
        ["EF02MA08", "Dobro, metade, triplo e terça parte das encomendas.", "Calcula e confere com material."],
        ["EF02MA09", "Construir sequências crescentes e decrescentes a partir de um número qualquer (15, 20, 25...).", "Continua a sequência e diz a regra."]], { dia: "Qua" }),
      A("Painel 'Da horta ao prato': colagem com sementes e grãos (feijão, milho, arroz) e conversa sobre os modos de fazer comida como patrimônio, como a farinha de mandioca feita nas casas de farinha (com o professor de Arte).", [
        ["EF15AR04", "Experimentar colagem com materiais naturais.", "Experimenta e escolhe materiais."],
        ["EF15AR25", "Conhecer e valorizar modos de fazer da culinária como patrimônio imaterial, de matrizes indígenas, africanas e europeias.", "Reconhece um modo de fazer como patrimônio."],
        ["EF15AR06", "Dialogar sobre o painel e as escolhas de cada grupo.", "Explica a escolha e escuta."]], { dia: "Qui" }),
      A("Lançamento do livro de receitas da turma: cada criança lê ou conta a sua página e a turma escreve o verbete 'Horta da turma' para a enciclopédia da sala; lanche partilhado (com atenção às alergias).", [
        ["EF02LP22", "Planejar e produzir com a turma o verbete da enciclopédia da sala.", "Contribui com uma informação."],
        ["EF02HI01", "Comer junto e partilhar aproximam as pessoas: o que aproxima e o que afasta na hora da refeição.", "Dá um exemplo do que aproxima."],
        ["EF02ER07", "Partilhar a comida como gesto com significado em muitas tradições.", "Explica um significado da partilha."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler o título e os ingredientes de uma receita nova.", "Lê com precisão."],
        ["EF02MA05", "Fatos relâmpago de adição e subtração até 10.", "Responde de memória."],
        ["EF02CIMESQ03", "Ordenar os passos da lavagem das mãos.", "Lembra a ordem."],
        ["EF02LP26", "Ler com autonomia uma receita do livro da turma.", "Lê e explica a receita."],
        ["EF02GE07", "O que é agropecuária?", "Explica com as próprias palavras."],
        ["EF12EF08", "Mostrar a sequência planejada do circuito.", "Lembra e executa."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ JUNHO */
  if (P.jun) P.jun.sequencia = [
    { titulo: "Semana 1 · Quem trabalha na nossa escola", atividades: [
      A("Passeio pela escola: quem trabalha em cada lugar (secretaria, cozinha, portaria, limpeza, direção, biblioteca, salas) e o que faz; marcar na planta da escola e conversar sobre o que a escola significa para cada um.", [
        ["EF02HI02", "Identificar e descrever os papéis de cada pessoa que trabalha na escola.", "Descreve o papel de pelo menos três trabalhadores."],
        ["EF02GE02MESQ", "Conversar sobre a importância da escola na identidade de cada aluno: o que aprendemos e vivemos aqui.", "Diz o que a escola significa para si."],
        ["EF02GE10", "Marcar na planta onde fica cada setor usando frente, atrás, esquerda, direita.", "Localiza os setores com referências."],
        ["EF02CIMESQ03", "Ver como a limpeza da cozinha, dos banheiros e do pátio cuida da saúde de todos, e o que cabe à turma.", "Cita uma atitude da turma para manter os espaços limpos."]], { dia: "Seg" }),
      A("Preparar e fazer a entrevista com um funcionário da escola: escrever as perguntas (com ponto de interrogação), ensaiar, entrevistar e registrar as respostas.", [
        ["EF02LP09", "Usar ponto de interrogação nas perguntas e ponto final e de exclamação nas respostas e comentários.", "Pontua as perguntas corretamente."],
        ["EF02LP22", "Planejar e produzir com a turma a entrevista.", "Faz pergunta pertinente."],
        ["EF02LP25", "Reproduzir o formato da entrevista (nome do entrevistado, pergunta, resposta), também na versão oral.", "Respeita o formato pergunta e resposta."]], { dia: "Ter" }),
      A("Os números da escola: quantos alunos em cada turma e na escola toda? Ordenar, comparar e completar a sequência dos números das salas.", [
        ["EF02MA01", "Comparar e ordenar números até centenas, com atenção ao zero (105, 150, 115).", "Explica o valor de cada algarismo e a função do zero."],
        ["EF02MA09", "Construir a sequência dos números das salas a partir de um número qualquer.", "Continua a sequência."],
        ["EF02MA11", "Descobrir os números que faltam na sequência das salas (101, 102, __, 104).", "Encontra o número ausente e explica."]], { dia: "Qua" }),
      A("Quem sou eu? Jogo teatral em que cada grupo imita gestos, falas e ritmos de um trabalho da escola e do bairro, e a turma adivinha; depois, conversa sobre estereótipos (qualquer pessoa pode ter qualquer profissão) (com o professor de Arte).", [
        ["EF15AR19", "Descobrir teatralidades no trabalho do dia a dia: gestos, entonações, ritmos.", "Usa gestos e voz para representar."],
        ["EF15AR21", "Faz de conta: experimentar-se no lugar do outro.", "Assume o papel com envolvimento."],
        ["EF15AR22", "Criar a personagem discutindo estereótipos de gênero e de cor de pele nas profissões.", "Percebe e questiona um estereótipo."],
        ["EF02HI10", "Reconhecer a importância de cada forma de trabalho.", "Diz por que o trabalho é importante."]], { dia: "Qui" }),
      A("Boliche e alvo: esportes de precisão com garrafas PET e bolas, combinando as regras de segurança e contando os pontos (com o professor de Ed. Física).", [
        ["EF12EF05", "Experimentar esportes de precisão, prezando o trabalho coletivo.", "Participa e coopera com o grupo."],
        ["EF12EF06", "Discutir por que as regras protegem todos (esperar a vez, não atravessar a pista).", "Explica uma regra de segurança."],
        ["EF12EF01.RJ", "Identificar as características dos esportes de precisão e recriar a prática.", "Sugere uma variação do jogo."],
        ["EF02MA03", "Comparar os pinos derrubados por duas equipes: quantos a mais?", "Compara e diz a diferença."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP04", "Escrever: brincadeira, trabalho, prato.", "Escreve as sílabas completas."],
        ["EF02LP08", "Separar as palavras de uma frase sobre a escola.", "Separa corretamente."],
        ["EF02MA07", "Quantas cadeiras em 4 mesas de 3?", "Usa parcelas iguais."],
        ["EF02CIMESQ03", "Quem cuida da limpeza e como a turma ajuda a manter a sala limpa?", "Cita uma atitude."],
        ["EF02HI06", "O que acontece antes, durante e depois do recreio?", "Ordena e usa as noções de tempo."],
        ["EF02ER01", "A escola como espaço de convivência de muitas pessoas.", "Nomeia pessoas com quem convive."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Trabalhos do bairro e de Mesquita", atividades: [
      A("Que profissões existem no bairro e na cidade? Levantar com as famílias as profissões que conhecem, de onde vieram as pessoas que trabalham no bairro e quais profissões há em Mesquita.", [
        ["EF02GE04MESQ", "Identificar as profissões presentes e as disponíveis no município.", "Cita profissões do bairro e da cidade."],
        ["EF02HI10", "Formas de trabalho na comunidade, seus significados e importância.", "Explica a importância de uma profissão."],
        ["EF02GE01", "Trabalhadores que migraram de outros lugares para o bairro e a cidade.", "Relaciona trabalho e migração com um exemplo."]], { dia: "Seg" }),
      A("Placas, avisos e cartazes do bairro: ler com o professor fotos de avisos do comércio, do posto de saúde e da escola, e os símbolos que aparecem neles.", [
        ["EF12LP10", "Ler e compreender avisos e cartazes que organizam a vida na comunidade.", "Diz o que o aviso pede e a quem."],
        ["EF12LP01", "Ler palavras novas dos avisos decodificando.", "Lê com precisão."],
        ["EF02ER04", "Identificar símbolos dos espaços de convivência (placas, logos, sinais).", "Diz o significado de um símbolo."]], { dia: "Ter" }),
      A("Máquinas que ajudam no trabalho: o semáforo, o caixa do mercado, a máquina de lavar, o celular. Cada máquina segue suas próprias instruções; qual parte dá para tocar (hardware) e qual é o programa (software)?", [
        ["EF02CO03", "Identificar que máquinas diferentes executam conjuntos próprios de instruções.", "Diz o que uma máquina 'sabe fazer' e o que não sabe."],
        ["EF02CO04", "Diferenciar componentes físicos e programas.", "Separa exemplos de hardware e de software."],
        ["EF02CO05", "Reconhecer tecnologias no trabalho do bairro.", "Dá exemplo de tecnologia em um trabalho."]], { dia: "Qua" }),
      A("Como as pessoas chegam ao trabalho? Pesquisa na turma (a pé, ônibus, trem, bicicleta, carro), os riscos no trânsito e o uso responsável; e quem trabalha de dia e quem trabalha à noite.", [
        ["EF02GE03", "Comparar meios de transporte e de comunicação, seu papel na ligação entre lugares, os riscos e o uso responsável.", "Compara dois meios e cita um cuidado."],
        ["EF02GE06", "Relacionar dia e noite a horários de trabalho, escola, comércio e sono.", "Classifica trabalhos de dia e de noite."],
        ["EF02MA12", "Descrever o trajeto de casa até o ponto de ônibus com mudanças de direção.", "Indica direção e sentido."]], { dia: "Qui" }),
      A("Artistas e artesãos da comunidade: conhecer o trabalho de um artesão ou artista convidado (ou fotos de obras), saber onde a arte fica guardada e mostrada (museu, centro cultural, feira) (com o professor de Arte).", [
        ["EF15AR07", "Reconhecer categorias do sistema das artes: artistas, artesãos, museus, feiras.", "Diz onde uma obra pode ser vista."],
        ["EF15AR01", "Apreciar formas de artes visuais tradicionais e contemporâneas.", "Comenta o que observou."],
        ["EF15AR06", "Dialogar sobre as obras e o trabalho do artista.", "Faz uma pergunta ou comentário."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP03", "Pares t/d e c/qu: tomate, dado, queijo.", "Escreve sem trocar."],
        ["EF02MA06", "Problema relâmpago: 25 alunos, chegaram 8. Quantos agora?", "Resolve e explica."],
        ["EF02CI04", "Descrever um animal do bairro e onde vive.", "Relaciona ao ambiente."],
        ["EF02LP01", "Escrever uma frase sobre a escola com maiúscula e ponto.", "Usa maiúscula e ponto."],
        ["EF02GE10", "Apontar na planta onde fica a cozinha.", "Localiza com referências."],
        ["EF12EF06", "Lembrar uma regra de segurança do boliche.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · A cidade é de todos", atividades: [
      A("Quem cuida da cidade? Ler com o professor, nas páginas oficiais da Prefeitura e da Câmara de Mesquita, quem são os representantes do município (prefeito ou prefeita, vereadores, secretários) e o que cada um faz.", [
        ["EF02GE03MESQ", "Identificar os representantes do município e suas funções.", "Diz o que faz o prefeito e o que fazem os vereadores."],
        ["EF12LP02", "Buscar e ler com o professor textos em meio digital de acordo com a necessidade da turma.", "Explica o que a turma procurava e achou."],
        ["EF02LP21", "Explorar com o professor um site oficial: menu, busca, links.", "Diz onde clicou para achar a informação."]], { dia: "Seg" }),
      A("A turma tem direitos e pode pedir: escolher um problema da escola ou do entorno (lixo na calçada, falta de faixa de pedestre, brinquedo quebrado) e planejar uma campanha com slogan para gravar em áudio.", [
        ["EF12LP13", "Planejar slogans e uma peça de campanha para crianças, para gravar em áudio.", "Propõe um slogan claro."],
        ["EF02HI03MESQ", "Perceber-se como sujeito de direitos que pode participar e pedir mudanças.", "Diz um direito que a campanha defende."],
        ["EF02LP08", "Escrever o slogan separando bem as palavras.", "Segmenta corretamente."]], { dia: "Ter" }),
      A("Jornal falado da turma: transformar a entrevista da semana 1 em notícia curta, contar os fatos em ordem e gravar.", [
        ["EF02LP19", "Planejar e produzir notícia curta para o jornal falado.", "A notícia diz o quê, quem, onde e quando."],
        ["EF02LP17", "Usar marcadores de tempo para contar a sequência dos fatos (primeiro, depois, ontem).", "Usa pelo menos dois marcadores de tempo."],
        ["EF15AR26", "Gravar o jornal em áudio ou vídeo com os recursos da escola.", "Participa da gravação."]], { dia: "Qua" }),
      A("Os números das casas: na rua, de um lado os números pares, do outro os ímpares. Desenhar a rua da escola vista de cima, numerar as casas e descobrir os números que faltam.", [
        ["EF02MA10", "Descrever a regularidade (de 2 em 2) dos números das casas.", "Descreve a regra."],
        ["EF02MA11", "Descobrir números ausentes na sequência das casas.", "Encontra e explica."],
        ["EF02MA09", "Construir sequências crescentes e decrescentes de 2 em 2 e de 10 em 10.", "Continua a sequência."],
        ["EF02GE09", "Comparar o desenho com uma imagem aérea da rua (visão vertical).", "Localiza a escola e a rua na imagem."]], { dia: "Qui" }),
      A("Ouri: aprender um jogo da família mancala, de povos africanos, feito com caixa de ovos e sementes; conversar sobre de onde vem e como prever jogadas.", [
        ["EF02ERERMESQ03", "Antecipar jogadas e formular estratégias em um jogo tradicional de matriz africana, reconhecido como patrimônio intelectual.", "Explica uma estratégia que usou."],
        ["EF15AR24", "Experimentar um jogo de outra matriz cultural e saber de onde vem.", "Diz de onde vem o jogo."],
        ["EF02MA03", "Comparar as sementes de cada jogador no fim: quem tem mais e quantas a mais.", "Compara e diz a diferença."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler as palavras do slogan de outra turma.", "Lê com precisão."],
        ["EF02MA08", "Dobro e metade relâmpago (dobro de 6, metade de 10).", "Responde e explica."],
        ["EF02CIMESQ04", "Por que a pessoa idosa também precisa comer bem?", "Lembra e explica."],
        ["EF02HI10", "Lembrar uma profissão do bairro e sua importância.", "Lembra e explica."],
        ["EF02ER04", "Que símbolo da escola ou do bairro poderia ilustrar a campanha?", "Lembra um símbolo e o significado."],
        ["EF12EF05", "Arremesso ao alvo: lembrar como se pontua.", "Lembra a regra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Poemas, cantigas e brincadeiras do bairro", atividades: [
      A("Roda de poemas e quadrinhas: ler, recitar e caçar rimas e jogos de palavras; que sensação cada poema provoca?", [
        ["EF12LP18", "Apreciar poemas, observando rimas, sonoridades e jogos de palavras.", "Comenta o que gostou no poema."],
        ["EF12LP19", "Reconhecer rimas, sonoridades e comparações, relacionando a sensações.", "Aponta rimas e diz que sensação o poema traz."],
        ["EF02LP26", "Ler com certa autonomia um poema escolhido na biblioteca.", "Lê pelo gosto e escolhe sozinho."]], { dia: "Seg" }),
      A("Quadrinhas e poema visual da turma: escrever quadrinhas sobre os trabalhos do bairro e transformar uma delas em poema visual.", [
        ["EF12LP05", "Planejar e produzir quadrinhas com a turma, pensando em quem vai ler.", "Contribui com versos que rimam."],
        ["EF02LP29", "Observar e criar o formato do poema na página, com ilustração.", "Explica como a forma ajuda o sentido."],
        ["EF15AR04", "Ilustrar o poema com desenho, colagem ou dobradura.", "Escolhe a técnica e experimenta."]], { dia: "Ter" }),
      A("Brincadeiras de antes e de hoje: as crianças perguntam a alguém da família de que brincava na infância; comparam com as de hoje e com fotos do bairro de outras épocas.", [
        ["EF02HI03", "Perceber mudanças e permanências no brincar e a memória das famílias.", "Diz o que mudou e o que continua."],
        ["EF02GE05", "Comparar imagens do bairro em diferentes tempos (de fontes da escola ou da SEMED).", "Aponta uma mudança e uma permanência."],
        ["EF12EF02", "Explicar oralmente e por desenho uma brincadeira popular da família.", "Explica as regras da brincadeira."]], { dia: "Qua" }),
      A("Rodas cantadas e danças da comunidade: ciranda e jongo (dança de matriz africana do Sudeste, reconhecida como patrimônio do Brasil), percebendo ritmo, gestos e espaço (com os professores de Ed. Física e de Arte).", [
        ["EF12EF11", "Experimentar e recriar rodas cantadas e danças do contexto regional, com respeito.", "Participa e respeita as diferenças."],
        ["EF12EF12", "Identificar ritmo, espaço e gestos das danças.", "Reconhece o ritmo e acompanha."],
        ["EF15AR08", "Apreciar danças presentes em diferentes contextos.", "Comenta o que observou."],
        ["EF15AR11", "Criar e improvisar um movimento novo para a roda, em grupo.", "Cria um movimento com o grupo."]], { dia: "Qui" }),
      A("Festas e celebrações das famílias: cada família vive festas e crenças de jeitos diferentes; conhecer símbolos de algumas tradições religiosas e combinar como respeitar todos.", [
        ["EF02ER05", "Identificar, distinguir e respeitar símbolos de diferentes tradições religiosas.", "Reconhece um símbolo e mostra respeito pelos outros."],
        ["EF02ER02", "Identificar costumes e crenças diversas nos ambientes de convivência.", "Fala de um costume com respeito."],
        ["EF02GE02", "Comparar festas e tradições das populações do bairro, reconhecendo o respeito às diferenças.", "Respeita tradições diferentes da sua."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP09", "Pontuar a fala de um personagem (pergunta ou exclamação).", "Usa a pontuação adequada."],
        ["EF02MA09", "Continuar a sequência 30, 40, 50...", "Continua e diz a regra."],
        ["EF02MA04", "Decompor 48 de dois jeitos.", "Decompõe."],
        ["EF02CI06", "Para que serve a folha?", "Lembra a função."],
        ["EF02HI02", "Lembrar um papel social da entrevista.", "Lembra."],
        ["EF02GE03", "Um cuidado no trânsito a caminho do trabalho.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ JULHO */
  if (P.jul) P.jul.sequencia = [
    { titulo: "Semana 1 · O tempo da vida e os direitos da criança", atividades: [
      A("A linha do tempo da vida: bebê, criança, adulto, pessoa idosa (com fotos ou desenhos) ao lado do calendário dos anos; e a fase da vida das plantas e dos bichos da turma.", [
        ["EF02HI02MESQ", "Diferenciar o tempo biológico (fases da vida) do tempo histórico (anos no calendário).", "Diz a diferença entre idade e ano."],
        ["EF02HI06", "Organizar em ordem fatos da vida, usando antes, durante e depois.", "Ordena e usa as noções de tempo."],
        ["EF02HI07", "Usar o calendário para localizar anos e datas de aniversário.", "Localiza uma data no calendário."],
        ["EF02CI04", "Fase da vida das plantas e dos animais que a turma conhece.", "Relaciona a fase às características."],
        ["EF02ER03", "Fotos, álbuns e relatos da família como formas de registrar a memória de cada fase.", "Diz uma forma de registro usada pela família."]], { dia: "Seg" }),
      A("Documentos que contam quem somos: analisar um modelo de certidão de nascimento e de caderneta de vacinação (sem dados reais). Por que guardamos esses documentos e descartamos outros papéis?", [
        ["EF02HI04", "Compreender documentos pessoais como fontes de memória e de histórias.", "Diz que informação o documento guarda."],
        ["EF02HI05", "Compreender a função, o uso e o significado de documentos pessoais.", "Explica para que serve a certidão."],
        ["EF02HI09", "Discutir por que alguns documentos e objetos são preservados e outros descartados.", "Dá uma razão para guardar."],
        ["EF02HI03MESQ", "O direito ao nome e à saúde garantidos pelos documentos.", "Relaciona documento e direito."]], { dia: "Ter" }),
      A("Leitura de um livro sobre crescer (da biblioteca): conversar sobre o problema da história, como se resolve e como são os personagens; recontar em grupos.", [
        ["EF02LP28", "Reconhecer o conflito e a resolução, e as palavras que caracterizam personagens e ambientes.", "Diz qual é o problema e como se resolve."],
        ["EF02LP26", "Ler com certa autonomia trechos da história.", "Lê um trecho com fluência crescente."],
        ["EF12LP05", "Planejar e produzir o reconto da história com a turma.", "Reconta com início, conflito e final."]], { dia: "Qua" }),
      A("Cartaz dos direitos da turma: ler com o professor alguns direitos da criança (de fonte oficial em versão para crianças), relacionar com a escola e com o dia e a noite (estudar, brincar, descansar, dormir).", [
        ["EF02HI03MESQ", "Perceber-se sujeito de direitos: brincar, estudar, ser cuidado, ser ouvido.", "Cita dois direitos e onde aparecem na escola."],
        ["EF12LP10", "Ler e compreender o cartaz de direitos e regras da turma.", "Explica o que o cartaz diz."],
        ["EF02GE06", "Relacionar dia e noite às atividades e ao direito ao descanso e ao sono.", "Organiza a rotina de um dia e de uma noite."]], { dia: "Qui" }),
      A("Brincar é direito: jogo da onça (jogo de tabuleiro de origem indígena) e ouri, de povos africanos; antes de mexer, prever a jogada do colega.", [
        ["EF02ERERMESQ03", "Antecipar jogadas e formular estratégias em jogos de matriz indígena e africana, como patrimônio intelectual.", "Explica por que escolheu a jogada."],
        ["EF15AR24", "Experimentar jogos de diferentes matrizes culturais e dizer de onde vêm.", "Diz o povo ou a região de origem."],
        ["EF02MA12", "Descrever os movimentos no tabuleiro (para frente, na diagonal, mudar de direção).", "Indica direção e sentido."],
        ["EF12EF04", "Combinar como levar os jogos para o recreio e para casa nas férias (com o professor de Ed. Física).", "Propõe um jeito de jogar em outro momento ou espaço."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP05", "Ditado com til, m e n: criança, direito, nascimento, vacina.", "Marca a nasalidade."],
        ["EF02LP04", "Escrever: brincar, crescer, criança.", "Escreve as sílabas complexas."],
        ["EF02MA07", "Quantas pernas têm 3 cadeiras?", "Usa parcelas iguais."],
        ["EF02GE10", "Na sala: o que está à direita da porta?", "Usa referências."],
        ["EF02ER05", "Lembrar um símbolo e como respeitá-lo.", "Lembra e explica."],
        ["EF12EF11", "Lembrar um passo da ciranda.", "Lembra e executa."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Revisão e avaliação do 2º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita (a mesma de abril, com outras palavras): ler uma lista de palavras e um texto curto; escrever palavras com til, m e n e um bilhete com pontuação.", [
        ["EF12LP01", "Leitura de palavras novas e de um texto curto.", "Comparar com abril e marcar o andamento."],
        ["EF02LP04", "Escrita de sílabas complexas.", "Comparar com abril."],
        ["EF02LP03", "Correspondências regulares.", "Comparar as trocas com abril."],
        ["EF02LP05", "Palavras com marcas de nasalidade.", "Observar til, m e n."],
        ["EF02LP08", "Bilhete com palavras separadas.", "Observar a segmentação."],
        ["EF02LP09", "Pontuação do bilhete.", "Observar ponto final, de interrogação e de exclamação."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática em estações: valor posicional até centenas, fatos relâmpago, parcelas iguais, dobro e metade, sequências e medida com a fita métrica.", [
        ["EF02MA01", "Estação do quadro de valor posicional (até centenas).", "Explica o valor dos algarismos e do zero."],
        ["EF02MA04", "Estação dos palitos: compor e decompor.", "Decompõe de duas formas."],
        ["EF02MA05", "Estação dos fatos.", "Responde de memória; comparar com abril."],
        ["EF02MA07", "Estação das parcelas iguais.", "Resolve com estratégia própria."],
        ["EF02MA08", "Estação do dobro e da metade.", "Calcula com material."],
        ["EF02MA16", "Estação da medida.", "Mede com a fita e compara."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: partes da planta, prato saudável e higiene, quem trabalha na escola e no bairro, representantes do município, a linha do tempo da vida e os alimentos com significado.", [
        ["EF02CI06", "Montar a planta e dizer a função das partes.", "Nomeia e explica."],
        ["EF02CIMESQ04", "Montar um prato para uma idade e justificar.", "Justifica com a saúde."],
        ["EF02HI06", "Ordenar a linha do tempo da vida.", "Usa antes, durante, depois."],
        ["EF02GE10", "Localizar setores na planta da escola.", "Usa referências espaciais."],
        ["EF02GE03MESQ", "Dizer o que faz cada representante do município.", "Explica."],
        ["EF02ER01", "Nomear espaços de convivência e quem convive ali.", "Nomeia e descreve."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: cada criança folheia o livro de receitas, o jornal falado, os poemas e a linha do tempo, escolhe o trabalho de que mais se orgulha e diz o que aprendeu e o que ainda quer aprender.", [
        ["EF02HI08", "Rever as histórias das famílias reunidas no bimestre.", "Reconhece o que cada fonte contou."],
        ["EF02LP26", "Ler com autonomia um poema ou receita da turma.", "Lê pelo gosto e comenta."],
        ["EF15AR06", "Dialogar sobre as próprias criações e as dos colegas.", "Explica escolhas e escuta."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: a turma apresenta o jornal falado e a campanha para outra turma e brinca, no pátio, com os jogos e as rodas aprendidos.", [
        ["EF12LP13", "Apresentar a campanha e o slogan.", "Explica o que a campanha pede."],
        ["EF02HI03MESQ", "Dizer um direito que a turma defendeu.", "Explica com as próprias palavras."],
        ["EF02ERERMESQ03", "Ensinar a outra turma uma estratégia do ouri ou do jogo da onça.", "Explica a estratégia e a origem do jogo."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ AGOSTO */
  if (P.ago) P.ago.sequencia = [
    { titulo: "Semana 1 · Sombras no pátio", atividades: [
      A("A sombra que anda: fincar um cabo de vassoura no pátio e marcar com giz a sombra às 8h, às 10h e às 11h30; medir com barbante e registrar numa tabela.", [
        ["EF02CI07", "Descrever a posição do Sol em cada horário e relacionar ao tamanho da sombra.", "Diz quando a sombra ficou maior e menor e onde estava o Sol."],
        ["EF02HI07", "Usar o relógio da escola para marcar os horários da observação.", "Lê ou confere o horário com ajuda."],
        ["EF02LP23", "Registrar a observação na tabela com horário, desenho e frase.", "O registro é coerente com o que viu."],
        ["EF02LP07", "Escrever o título e as frases da tabela em letra cursiva.", "Escreve de forma legível."]], { dia: "Seg" }),
      A("Dia e noite com lanterna e bola: a Terra gira e o lado iluminado é dia; contar a sequência do dia da turma (acordar, vir à escola, almoçar, dormir) com marcadores de tempo.", [
        ["EF02CIMESQ05", "Demonstrar o giro da Terra em torno de si mesma (dia e noite) e o caminho em volta do Sol.", "Mostra com a bola o lado do dia e o da noite."],
        ["EF02GE06", "Relacionar dia e noite às atividades das pessoas.", "Classifica atividades do dia e da noite."],
        ["EF02HI05MESQ", "Estabelecer a sequência dos acontecimentos vividos no dia.", "Organiza os acontecimentos em ordem."],
        ["EF02LP17", "Contar o dia usando antes, depois, de manhã, à noite.", "Usa marcadores de tempo."]], { dia: "Ter" }),
      A("Que forma tem a sombra? Projetar com a lanterna a sombra de um cubo, de uma lata, de uma bola e de uma caixa e desenhar as formas que aparecem.", [
        ["EF02MA14", "Reconhecer e nomear cubo, bloco retangular, cilindro, esfera, cone e pirâmide em objetos.", "Nomeia pelo menos quatro figuras espaciais."],
        ["EF02MA15", "Reconhecer as figuras planas nas sombras (quadrado, retângulo, círculo, triângulo).", "Relaciona a sombra à figura plana."],
        ["EF02CO01", "A sombra é um modelo do objeto: guarda a forma e perde a cor e o volume.", "Diz o que a sombra mostra e o que esconde."]], { dia: "Qua" }),
      A("Teatro de sombras: em grupos, recontar uma história conhecida com bonecos de papel atrás do lençol iluminado (com o professor de Arte).", [
        ["EF15AR18", "Apreciar e ouvir histórias dramatizadas com sombras.", "Assiste com atenção e comenta."],
        ["EF15AR20", "Criar coletivamente a encenação, decidindo quem faz o quê.", "Colabora no grupo."],
        ["EF12LP05", "Planejar o reconto da história para o teatro.", "Reconta com início, meio e fim."],
        ["EF02LP28", "Reconhecer o conflito da história e como se resolve.", "Diz o problema e a solução."]], { dia: "Qui" }),
      A("Pega-sombra e outras brincadeiras populares de pátio: combinar estratégias para não ter a sombra pisada (com o professor de Ed. Física).", [
        ["EF12EF03", "Planejar estratégias para resolver os desafios da brincadeira.", "Usa uma estratégia, como correr para a sombra da árvore."],
        ["EF12EF02", "Explicar a brincadeira para outra turma, com fala e desenho.", "Explica as regras com clareza."],
        ["EF02HI01", "Brincar junto aproxima: quem ficou de fora e como incluir.", "Propõe um jeito de incluir."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler as palavras da tabela da sombra.", "Lê com precisão."],
        ["EF02LP05", "Escrever: sombra, manhã, lanterna.", "Marca a nasalidade."],
        ["EF02MA07", "Quantas pernas têm 4 crianças?", "Usa parcelas iguais."],
        ["EF02MA05", "Fatos relâmpago.", "Responde de memória."],
        ["EF02GE10", "A sombra está à direita ou à esquerda do cabo?", "Usa referências."],
        ["EF02ER06", "Lembrar um alimento com significado em uma tradição.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · O calor do Sol", atividades: [
      A("O que esquenta mais? Deixar ao Sol copos com 200 mL de água, areia e terra, e papéis preto, branco e alumínio; sentir com a mão depois de uma hora e relatar.", [
        ["EF02CI08", "Comparar o aquecimento e a reflexão em superfícies diferentes.", "Diz qual esquentou mais e qual refletiu mais luz."],
        ["EF02LP14", "Relatar a observação do processo, mantendo a ordem.", "Relata o que fez e o que aconteceu."],
        ["EF02MA17", "Medir a mesma quantidade (200 mL) em cada copo.", "Usa o copo medidor corretamente."]], { dia: "Seg" }),
      A("Campanhas de cuidado com o Sol: ler campanhas para crianças sobre chapéu, água e protetor, e escrever o slogan da turma.", [
        ["EF12LP09", "Ler campanhas de conscientização e identificar o pedido.", "Diz o que a campanha pede."],
        ["EF12LP13", "Planejar o slogan da turma para gravar.", "Propõe um slogan curto."],
        ["EF02LP01", "Escrever o slogan com maiúscula no início e grafia correta das palavras conhecidas.", "Usa maiúscula e escreve bem as palavras conhecidas."]], { dia: "Ter" }),
      A("O calendário da turma: quantos dias faltam para o fim do mês, para o aniversário de um colega, para a mostra? Montar a agenda da turma.", [
        ["EF02MA18", "Indicar a duração entre duas datas com o calendário.", "Conta os dias com estratégia organizada."],
        ["EF12LP04", "Ler e usar o calendário e a agenda, entendendo para que servem.", "Localiza datas e compromissos."],
        ["EF02HI06", "Organizar os fatos do mês em antes, durante e depois.", "Usa as noções de tempo."]], { dia: "Qua" }),
      A("Energia que vem do Sol e energia que gastamos: luz acesa com sol, torneira aberta, papel jogado fora. Que trabalhos e atitudes desperdiçam e quais economizam?", [
        ["EF02CIMESQ06", "Atitudes individuais e coletivas contra o desperdício de água, materiais e energia.", "Cita duas atitudes possíveis na escola."],
        ["EF02GE10MESQ", "Reconhecer possibilidades de desenvolvimento sustentável na cidade (luz solar, reuso de água).", "Dá um exemplo de uso sustentável."],
        ["EF02HI11", "Impactos no ambiente de diferentes formas de trabalho.", "Relaciona um trabalho a um impacto."],
        ["EF02GE11", "Usos da água e do solo e seus impactos na cidade e no campo.", "Dá um exemplo de uso e de impacto."]], { dia: "Qui" }),
      A("Sons do dia e da noite: ouvir e imitar sons da manhã e da noite (galo, trânsito, grilos), criar uma partitura com desenhos e ler a parlenda do Sol batendo o ritmo (com o professor de Arte).", [
        ["EF15AR14", "Explorar altura, intensidade e ritmo nos sons do dia e da noite.", "Diferencia sons fortes e fracos, agudos e graves."],
        ["EF15AR16", "Registrar os sons em partitura não convencional (desenhos).", "Cria e lê o próprio registro."],
        ["EF12LP07", "Identificar rimas e ritmo de uma parlenda ou quadrinha sobre o Sol.", "Bate o ritmo e aponta as rimas."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP03", "Pares t/d e p/b: tarde/dia, praia/brisa.", "Escreve sem trocar."],
        ["EF02LP04", "Escrever: sombra, claro, trovão.", "Escreve as sílabas completas."],
        ["EF02MA01", "Ordenar os horários 8, 10 e 11 e números até 120.", "Ordena e explica."],
        ["EF02MA06", "Problema relâmpago: 18 copos, 7 quebraram. Quantos sobraram?", "Resolve e explica."],
        ["EF02ER05", "Lembrar um símbolo religioso e como respeitá-lo.", "Lembra."],
        ["EF12EF03", "Lembrar a estratégia do pega-sombra.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Antes e hoje: o tempo das pessoas", atividades: [
      A("Antes da luz elétrica: as crianças perguntam a alguém da família como era o dia quando não havia luz em casa ou quando ela faltava (lampião, vela, rádio). Comparar com hoje.", [
        ["EF02HI04MESQ", "Perceber mudanças de comportamento entre o passado e hoje (hora de dormir, brincadeiras, tarefas).", "Diz uma mudança de comportamento."],
        ["EF02HI06MESQ", "Identificar semelhanças e diferenças no modo de vida das pessoas ao longo do tempo.", "Aponta uma semelhança e uma diferença."],
        ["EF02HI03", "Selecionar situações do dia a dia que mostram mudança e memória.", "Escolhe uma situação e explica."],
        ["EF02HI08", "Reunir os relatos das famílias como fonte de história.", "Conta o relato da família."]], { dia: "Seg" }),
      A("O Sol e a Lua: ouvir a leitura de uma narrativa de um povo indígena brasileiro (livro com autoria indicada) e reescrever com a turma; caçar palavras de sentido parecido e contrário.", [
        ["EF02LP27", "Reescrever coletivamente a narrativa lida pelo professor.", "Mantém personagens e sequência."],
        ["EF02LP10", "Identificar sinônimos (claro, iluminado) e formar antônimos com prefixo (feliz, infeliz; fazer, desfazer).", "Dá um sinônimo e forma um antônimo."],
        ["EF02ER02", "Reconhecer que povos diferentes têm formas diversas de explicar o mundo e de viver.", "Fala com respeito da narrativa."]], { dia: "Ter" }),
      A("Mais pesado, mais leve, cabe mais: pesar frutas e mochilas na balança, encher garrafas de 1 litro com copos e calcular dobro e metade.", [
        ["EF02MA17", "Estimar, medir e comparar massa (quilograma, grama) e capacidade (litro, mililitro).", "Estima e confere com a balança e o copo."],
        ["EF02MA08", "Metade de 1 litro, dobro de 2 quilos.", "Calcula e explica."],
        ["EF02MA07", "Quantos copos de 200 mL enchem a garrafa? Somar parcelas iguais.", "Usa parcelas iguais."]], { dia: "Qua" }),
      A("Relógio de sol da escola: marcar no chão a sombra de hora em hora e desenhar a planta do pátio com entrada, saída e o lugar do relógio.", [
        ["EF02CI07", "Associar a posição do Sol e da sombra às horas.", "Usa a sombra para dizer se é cedo ou perto do meio-dia."],
        ["EF02MA13", "Esboçar a planta do pátio com entradas, saídas e pontos de referência.", "Marca pelo menos três pontos de referência."],
        ["EF02GE08", "Representar o pátio em desenho visto de cima.", "Representa os componentes principais."],
        ["EF02GE10", "Localizar o relógio usando frente, atrás, esquerda, direita.", "Usa referências espaciais."]], { dia: "Qui" }),
      A("A dança do Sol e da Lua: criar movimentos lentos (noite) e rápidos (dia), com caminhos e direções no espaço, e conversar sobre como cada um se sentiu (com os professores de Arte e de Ed. Física).", [
        ["EF15AR09", "Relacionar partes do corpo ao todo na construção do movimento.", "Usa partes diferentes do corpo."],
        ["EF15AR10", "Experimentar deslocamentos, direções e ritmos lento, moderado e rápido.", "Muda o ritmo conforme o sinal."],
        ["EF15AR12", "Conversar com respeito sobre a experiência de dançar.", "Fala da experiência e respeita a do colega."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler palavras novas da narrativa.", "Lê com precisão."],
        ["EF02LP04", "Ditado: claro, brilho, planeta.", "Escreve as sílabas complexas."],
        ["EF02MA15", "Achar triângulos e retângulos na sala.", "Reconhece e nomeia."],
        ["EF02CIMESQ05", "Mostrar com a bola por que existe noite.", "Lembra e demonstra."],
        ["EF02GE06", "Dizer dois trabalhos feitos à noite.", "Lembra."],
        ["EF02ER07", "Lembrar o significado da partilha da comida.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Jornal do tempo", atividades: [
      A("Ler a previsão do tempo com o professor em um site oficial de meteorologia e no jornal: símbolos, temperaturas, dias da semana.", [
        ["EF12LP02", "Buscar e ler com o professor a previsão do tempo em meio digital e impresso.", "Diz o que a previsão informa."],
        ["EF12LP17", "Ler diagramas e símbolos (sol, nuvem, chuva) com a ajuda do professor.", "Interpreta os símbolos."],
        ["EF02MA18", "Contar os dias entre hoje e o dia de chuva previsto.", "Indica a duração em dias."],
        ["EF02CO06", "Cuidados ao usar a internet com o professor: site confiável, sem clicar em propagandas.", "Diz um cuidado."]], { dia: "Seg" }),
      A("Solzinho, solzão: formar aumentativos e diminutivos com -ão e -inho/-zinho e brincar com palavras do tempo; atenção ao o e ao e no fim das palavras.", [
        ["EF02LP11", "Formar aumentativo e diminutivo com -ão e -inho/-zinho.", "Forma corretamente a maioria das palavras."],
        ["EF02LP03", "Correspondências contextuais: e e o no fim das palavras (tarde, vento).", "Escreve sem trocar por i e u."],
        ["EF02LP04", "Ler e escrever palavras com sílabas CVC e CCV (trovão, chuvisco).", "Escreve as sílabas completas."]], { dia: "Ter" }),
      A("Gravar o jornal do tempo da turma: a notícia do experimento das sombras e do calor, e um aviso sobre os trabalhos que dependem do tempo (agricultor, pescador, vendedor de praia).", [
        ["EF02LP19", "Planejar e produzir notícia curta para o jornal falado.", "A notícia diz o quê, quando e onde."],
        ["EF12LP06", "Planejar e gravar um aviso em áudio.", "O aviso é claro para quem ouve."],
        ["EF02HI10", "Formas de trabalho que dependem do tempo e sua importância.", "Relaciona um trabalho ao tempo."]], { dia: "Qua" }),
      A("O dia dos avós e o nosso: comparar, em linha do tempo, a rotina de um dia de criança antigamente (conforme os relatos) e hoje, e o modo de viver em lugares diferentes (campo e cidade).", [
        ["EF02HI02", "Descrever papéis e tarefas das pessoas em cada época.", "Descreve um papel de antes e um de hoje."],
        ["EF02HI05MESQ", "Pôr em sequência os acontecimentos do dia.", "Organiza em ordem."],
        ["EF02HI06", "Usar antes, durante, ao mesmo tempo e depois.", "Usa as noções de tempo."],
        ["EF02GE04", "Comparar hábitos de quem vive no campo e na cidade.", "Diz uma semelhança e uma diferença."]], { dia: "Qui" }),
      A("Mural do dia e da noite: a turma junta desenhos, a partitura dos sons, fotos do teatro de sombras e o relógio de sol num mural para a escola (com o professor de Arte).", [
        ["EF15AR23", "Relacionar linguagens artísticas (visual, música, teatro) num projeto temático.", "Explica como as partes se juntam."],
        ["EF15AR06", "Dialogar sobre as criações da turma.", "Comenta e escuta."],
        ["EF02CIMESQ05", "Mostrar no mural a sequência dia e noite.", "Explica o movimento da Terra."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler o roteiro do jornal.", "Lê com precisão."],
        ["EF02MA12", "Descrever o caminho do relógio de sol até a porta da sala.", "Usa referências e mudanças de direção."],
        ["EF12EF03", "Lembrar uma estratégia do pega-sombra.", "Lembra e explica."],
        ["EF02CI08", "O que esquentou mais: papel preto ou branco?", "Lembra e explica."],
        ["EF02LP26", "Ler sozinho um trecho da narrativa do Sol e da Lua.", "Lê e comenta."],
        ["EF02ER01", "O pátio como espaço de convivência de todas as turmas.", "Diz quem convive ali."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ SETEMBRO */
  if (P.set) P.set.sequencia = [
    { titulo: "Semana 1 · Os bairros e as ruas de Mesquita", atividades: [
      A("Mesquita no mapa: achar o município e os bairros num mapa oficial impresso e, com o professor, num mapa digital; localizar o bairro da escola e ver a escola de cima.", [
        ["EF02GE07MESQ", "Conhecer os bairros que compõem o município.", "Localiza o bairro da escola e diz outros bairros."],
        ["EF02GE13MESQ", "Usar localização e orientação num mapa digital, com o professor.", "Aproxima, afasta e encontra a escola no mapa."],
        ["EF02GE09", "Identificar a escola em imagem aérea e em foto.", "Diferencia visão vertical e oblíqua."],
        ["EF02CO06", "Cuidados com a segurança ao usar o mapa digital (não publicar a própria casa).", "Diz um cuidado."]], { dia: "Seg" }),
      A("As ruas e as placas: caminhar no entorno da escola, ler nomes de ruas e placas e conversar sobre as regras de convivência no trânsito.", [
        ["EF02GE08MESQ", "Reconhecer as ruas da cidade, a começar pelas do entorno da escola.", "Diz o nome de duas ruas do entorno."],
        ["EF02GE05MESQ", "Conhecer e respeitar sinalizações e regras do trânsito.", "Explica o significado de três placas."],
        ["EF12LP10", "Ler e compreender placas e avisos que organizam a vida na comunidade.", "Diz o que a placa pede."],
        ["EF02LP01", "Escrever nomes de ruas com letra maiúscula (nomes próprios).", "Usa maiúscula nos nomes próprios."]], { dia: "Ter" }),
      A("Roteiro até a escola: desenhar o caminho de um ponto conhecido (praça, mercado) até a escola, com entrada, saída e pontos de referência; e conversar sobre de onde vieram as famílias até chegar ao bairro.", [
        ["EF02MA13", "Esboçar o roteiro com entradas, saídas e pontos de referência.", "O roteiro tem começo, fim e referências."],
        ["EF02GE08", "Representar o caminho em mapa mental.", "Representa ruas e referências."],
        ["EF02GE01", "Descrever a história das migrações das famílias até o bairro.", "Conta com um exemplo de onde vieram as famílias."]], { dia: "Qua" }),
      A("Como a cidade se liga: ônibus, trem, bicicleta e carro; o papel dos transportes na vida e no trabalho das pessoas, e bilhetes e cartões de transporte de antes e de hoje.", [
        ["EF02GE06MESQ", "Valorizar os meios de transporte e reconhecer seu papel no desenvolvimento das sociedades.", "Explica como um transporte ajuda a cidade."],
        ["EF02GE03", "Comparar transportes e comunicação, riscos e uso responsável.", "Compara dois e cita um risco."],
        ["EF02HI05", "Comparar objetos (bilhetes, cartões) e entender sua função e uso.", "Explica para que serve o objeto."],
        ["EF02MA07", "Problemas: 4 vagões com 5 crianças em cada.", "Usa parcelas iguais."]], { dia: "Qui" }),
      A("Circuito do trânsito no pátio: pedestres, ciclistas e semáforo humano; brincadeiras populares adaptadas com as regras de trânsito (com o professor de Ed. Física).", [
        ["EF12EF01", "Experimentar e recriar brincadeiras populares com as regras do trânsito.", "Participa e respeita as regras."],
        ["EF12EF04", "Propor alternativas de prática para o recreio.", "Sugere uma variação."],
        ["EF02GE05MESQ", "Respeitar o semáforo e a faixa durante o circuito.", "Segue a sinalização."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler nomes de placas.", "Lê com precisão."],
        ["EF02LP08", "Separar as palavras de uma placa escrita junta.", "Separa corretamente."],
        ["EF02MA18", "Quantos dias até a semana de avaliação?", "Usa o calendário."],
        ["EF02CI04", "Um animal ou planta que vive perto do rio ou na praça.", "Relaciona ao ambiente."],
        ["EF02HI04MESQ", "Uma mudança de antes para hoje.", "Lembra."],
        ["EF02ER04", "Um símbolo que aparece nas ruas e o que significa.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Rios, água e solo de Mesquita", atividades: [
      A("Por que tantas cidades nasceram perto de rios? Ver no mapa os rios que passam pelo município (fontes da escola ou da SEMED) e conversar sobre sua importância para as comunidades e para o trabalho.", [
        ["EF02GE14MESQ", "Reconhecer a importância dos rios para a formação das comunidades, na economia e no ambiente.", "Diz uma razão econômica e uma ambiental."],
        ["EF02GE11", "Usos da água e do solo na cidade e seus impactos.", "Dá um exemplo de uso e impacto."],
        ["EF02HI11", "Impactos do trabalho e da ocupação nos rios.", "Relaciona uma atividade a um impacto."],
        ["EF12LP02", "Ler com o professor um texto da SEMED ou da escola sobre os rios.", "Conta uma informação do texto."]], { dia: "Seg" }),
      A("De onde vem a água da torneira? O caminho da água até as casas da cidade e os tipos de solo que a turma encontra no pátio e no bairro (cor, textura, se a água infiltra).", [
        ["EF02GE15MESQ", "Conhecer as particularidades do abastecimento de água e dos tipos de solo do município.", "Descreve o caminho da água e compara dois solos."],
        ["EF02CIMESQ06", "Atitudes individuais e coletivas para não desperdiçar água.", "Cita uma atitude."],
        ["EF02MA17", "Medir quanta água cada solo deixa passar (em mL).", "Mede e compara."]], { dia: "Ter" }),
      A("Carta da turma: escolher um cuidado com o rio, a rua ou a praça e escrever uma carta à direção ou à prefeitura, com slogan para a campanha.", [
        ["EF02LP13", "Planejar e produzir a carta considerando para quem e para quê.", "Contribui com o pedido e o argumento."],
        ["EF02LP16", "Reproduzir o formato da carta: local e data, saudação, texto, despedida, assinatura.", "Identifica as partes da carta."],
        ["EF02GE10MESQ", "Propor uma possibilidade de desenvolvimento sustentável e preservação.", "Explica a proposta."],
        ["EF12LP13", "Criar o slogan da campanha.", "Propõe um slogan."]], { dia: "Qua" }),
      A("O trabalho e o rio, antes e hoje: lavadeiras, pescadores, olarias, agricultores; por que o trabalho é parte de quem somos e como mudou.", [
        ["EF02HI10", "Formas de trabalho na comunidade, seus significados e importância.", "Explica a importância de um trabalho."],
        ["EF02GE11MESQ", "Compreender o trabalho como parte da vida e da identidade das pessoas.", "Diz o que o trabalho significa para alguém da família."],
        ["EF02GE04", "Comparar modos de viver e relações com a natureza em lugares diferentes.", "Diz uma diferença."],
        ["EF02HI03", "Perceber mudança e permanência no trabalho ligado ao rio.", "Diz o que mudou e o que ficou."]], { dia: "Qui" }),
      A("A paisagem do rio: comparar fotos do mesmo lugar em épocas diferentes e pintar, em grupos, uma paisagem do rio como a turma quer que ele seja (com o professor de Arte).", [
        ["EF02GE05", "Analisar mudanças e permanências em imagens do mesmo lugar em tempos diferentes.", "Aponta uma mudança e uma permanência."],
        ["EF15AR02", "Explorar linha, forma, cor e espaço na pintura.", "Usa cores e formas com intenção."],
        ["EF15AR05", "Criar de modo coletivo e colaborativo.", "Colabora no grupo."],
        ["EF15AR04", "Experimentar pintura e colagem.", "Experimenta técnicas."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP04", "Ditado: praça, trânsito, ponte.", "Escreve as sílabas completas."],
        ["EF02MA08", "Metade de 20, dobro de 15.", "Calcula e explica."],
        ["EF02MA04", "Decompor 64 de dois jeitos.", "Decompõe."],
        ["EF02CI08", "Por que a água do rio esquenta menos que a areia?", "Lembra e explica."],
        ["EF02HI07", "Que dia é hoje e que dia será daqui a uma semana?", "Usa o calendário."],
        ["EF02ER02", "Uma forma diferente de viver que a turma conheceu.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Costumes, trabalhos e memórias dos bairros", atividades: [
      A("Festas, feiras e costumes dos bairros: o que acontece em cada lugar (feira, festa, culto, roda de samba, futebol) e por que respeitamos todos.", [
        ["EF02GE09MESQ", "Diferenciar ambientes e valorizar costumes e tradições diferentes.", "Diz um costume de outro lugar com respeito."],
        ["EF02GE02", "Comparar costumes e tradições das populações do bairro.", "Reconhece a importância do respeito."],
        ["EF02HI01", "Espaços de sociabilidade do bairro e o que aproxima as pessoas.", "Cita um espaço e quem se encontra ali."],
        ["EF02ER02", "Costumes, crenças e formas diversas de viver nos ambientes de convivência.", "Fala de um costume com respeito."]], { dia: "Seg" }),
      A("Profissões da cidade: listar com as famílias os trabalhos que existem em Mesquita e os que as crianças conhecem; quais pessoas da turma querem ser e por quê.", [
        ["EF02GE12MESQ", "Identificar profissões presentes e disponíveis no município.", "Cita profissões da cidade."],
        ["EF02HI02", "Práticas e papéis sociais nas comunidades.", "Descreve um papel social."],
        ["EF02HI10", "O significado e a importância de cada trabalho.", "Explica a importância."]], { dia: "Ter" }),
      A("Formas da cidade: caçar figuras planas e espaciais em fotos de casas, prédios, praças e na maquete do bairro; copiar as legendas com cuidado.", [
        ["EF02MA14", "Relacionar figuras espaciais a construções e objetos da cidade.", "Nomeia e relaciona."],
        ["EF02MA15", "Reconhecer figuras planas em fachadas e placas.", "Nomeia e compara."],
        ["EF12LP03", "Copiar as legendas mantendo espaços e letras, voltando ao texto quando tiver dúvida.", "Copia sem pular palavras."]], { dia: "Qua" }),
      A("Álbum da memória do bairro: fotos, objetos e relatos de moradores organizados por regras (época, tipo de lugar, quem contou); por que alguns são guardados e outros descartados.", [
        ["EF02HI04", "Objetos e documentos como fontes de memória comunitária.", "Explica o que o objeto conta."],
        ["EF02HI08", "Compilar histórias da comunidade em diferentes fontes.", "Junta pelo menos duas fontes."],
        ["EF02HI09", "Discutir por que alguns objetos são preservados e outros descartados.", "Dá uma razão."],
        ["EF02ERERMESQ02", "Classificar as informações do passado do bairro com regras de separação (época, função, origem).", "Explica a regra usada."]], { dia: "Qui" }),
      A("Parlendas e trava-línguas dos lugares: brincar com trava-línguas e criar parlendas com nomes de ruas e lugares do bairro, batendo o ritmo (com o professor de Arte).", [
        ["EF12LP07", "Identificar e produzir rimas, aliterações e ritmo em parlendas e trava-línguas.", "Cria um verso com rima ou aliteração."],
        ["EF12LP01", "Ler os trava-línguas com precisão e cada vez mais rápido.", "Lê com precisão."],
        ["EF15AR14", "Explorar ritmo e intensidade na fala ritmada.", "Mantém o ritmo."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP03", "Pares f/v: feira, vila.", "Escreve sem trocar."],
        ["EF02MA05", "Fatos relâmpago.", "Responde de memória."],
        ["EF02CIMESQ06", "Uma atitude para não desperdiçar água.", "Lembra."],
        ["EF02MA06", "Problema relâmpago: 30 bilhetes de trem, 12 usados. Quantos faltam?", "Resolve e explica."],
        ["EF12EF01", "Lembrar uma regra do circuito do trânsito.", "Lembra."],
        ["EF02ER05", "Respeitar símbolos de tradições diferentes: por quê?", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 3º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita (a mesma de julho, com outras palavras): ler palavras e um texto curto; escrever palavras e uma frase com maiúscula e ponto; formar aumentativos, diminutivos e antônimos.", [
        ["EF12LP01", "Leitura de palavras novas e de um texto curto.", "Comparar com julho."],
        ["EF02LP04", "Escrita de sílabas complexas.", "Comparar com julho."],
        ["EF02LP03", "Correspondências regulares e contextuais.", "Comparar as trocas."],
        ["EF02LP01", "Maiúscula e grafia de palavras conhecidas.", "Observar as convenções."],
        ["EF02LP11", "Aumentativo e diminutivo.", "Forma corretamente."],
        ["EF02LP10", "Sinônimos e antônimos.", "Forma e explica."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática em estações: valor posicional, fatos, parcelas iguais e dobro e metade, figuras, massa e capacidade, calendário.", [
        ["EF02MA01", "Estação do valor posicional.", "Explica o valor dos algarismos."],
        ["EF02MA05", "Estação dos fatos.", "Comparar com julho."],
        ["EF02MA07", "Estação das parcelas iguais.", "Resolve com estratégia própria."],
        ["EF02MA14", "Estação das figuras espaciais.", "Nomeia e relaciona a objetos."],
        ["EF02MA17", "Estação da balança e do litro.", "Estima e mede."],
        ["EF02MA18", "Estação do calendário.", "Calcula a duração entre datas."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: sombra e Sol, superfícies ao Sol, dia e noite, bairros no mapa, placas de trânsito, antes e hoje.", [
        ["EF02CI07", "Mostrar onde estaria a sombra em cada horário.", "Explica."],
        ["EF02CIMESQ05", "Demonstrar dia e noite com a bola.", "Demonstra."],
        ["EF02GE07MESQ", "Localizar bairros no mapa.", "Localiza."],
        ["EF02GE05MESQ", "Explicar placas e regras.", "Explica."],
        ["EF02HI06", "Ordenar acontecimentos do bimestre.", "Usa as noções de tempo."],
        ["EF02ER01", "Espaços de convivência do bairro.", "Nomeia e descreve."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: cada criança revê a tabela das sombras, o jornal do tempo, a carta e o álbum do bairro, escolhe o trabalho de que mais se orgulha e diz o que aprendeu e o que ainda quer aprender.", [
        ["EF02HI08", "Rever as fontes reunidas no bimestre.", "Reconhece o que cada fonte contou."],
        ["EF02LP26", "Ler com autonomia um texto da turma.", "Lê e comenta."],
        ["EF15AR06", "Dialogar sobre as criações.", "Explica e escuta."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: exposição do mural do dia e da noite e do álbum do bairro para as famílias ou outra turma, com a leitura da carta.", [
        ["EF02LP13", "Ler a carta para o público.", "Lê com segurança."],
        ["EF02GE14MESQ", "Explicar por que os rios são importantes.", "Explica."],
        ["EF02ERERMESQ02", "Apresentar o álbum organizado por regras.", "Explica a organização."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ OUTUBRO */
  if (P.out) P.out.sequencia = [
    { titulo: "Semana 1 · De que são feitos os objetos", atividades: [
      A("A mesa dos materiais: separar objetos de metal, madeira, vidro, plástico, papel e tecido; para que serve cada um e com quais objetos ele aparece em casa e na escola.", [
        ["EF02CI01", "Identificar de que materiais são feitos objetos do cotidiano e como são usados.", "Diz o material de pelo menos cinco objetos."],
        ["EF02CO01", "Agrupar os objetos por material e depois por uso, percebendo que o critério muda os grupos.", "Explica o critério de cada separação."],
        ["EF02LP07", "Escrever as etiquetas dos grupos em imprensa e cursiva.", "Escreve nas duas formas."]], { dia: "Seg" }),
      A("Que material é melhor para...? Testar propriedades (dobra, quebra, deixa passar luz, molha) e propor o material de um copo para a merenda, de um guarda-chuva e de uma cadeira; registrar o teste.", [
        ["EF02CI02", "Propor materiais para objetos de uso cotidiano a partir das propriedades.", "Justifica a escolha pela propriedade."],
        ["EF02LP24", "Planejar e produzir o relato do experimento, para gravar em áudio.", "O relato diz o que testou e o resultado."],
        ["EF02LP22", "Produzir com a turma a ficha do teste (material, propriedade, uso).", "Contribui com uma informação."]], { dia: "Ter" }),
      A("Pesquisa da turma: de que material é o seu brinquedo preferido? Cada criança responde, a turma organiza a lista, a tabela de dupla entrada (material e tipo de brinquedo) e o gráfico de colunas.", [
        ["EF02MA23", "Realizar pesquisa com até 30 respostas e organizar em lista, tabela e gráfico.", "Organiza os dados com a turma."],
        ["EF02MA22", "Comparar as informações da tabela de dupla entrada e do gráfico.", "Diz qual material apareceu mais e quantos a mais."],
        ["EF02LP20", "Reconhecer para que serve um texto que apresenta resultados de pesquisa.", "Explica para que serve o gráfico."]], { dia: "Qua" }),
      A("Em casa, com cuidado: ler rótulos e avisos de produtos de limpeza e remédios (símbolos de perigo) e montar o cartaz 'Acidente em casa? Prevenir é melhor'.", [
        ["EF02CI03", "Discutir cuidados para prevenir acidentes com objetos cortantes, inflamáveis, eletricidade, produtos de limpeza e remédios.", "Cita três cuidados."],
        ["EF12LP10", "Ler e compreender avisos e rótulos que orientam a segurança.", "Diz o que o aviso pede."],
        ["EF12LP04", "Ler instruções de uso e avisos de embalagem com a ajuda do professor.", "Relaciona a instrução ao cuidado."],
        ["EF02LP03", "Escrever palavras do cartaz com atenção a c/qu e t/d (cuidado, quente, tomada).", "Escreve sem trocar as letras."]], { dia: "Qui" }),
      A("Mãos na argila e na fibra: conhecer potes de cerâmica e cestos feitos por povos indígenas, por comunidades de matriz africana e por artesãos da região, e modelar ou trançar um objeto (com o professor de Arte).", [
        ["EF15AR03", "Reconhecer a influência de matrizes indígenas e africanas nas artes visuais e no artesanato locais e regionais.", "Diz de onde vem a técnica e o que ela mostra."],
        ["EF15AR04", "Experimentar modelagem e trançado.", "Experimenta e conclui um objeto."],
        ["EF02GE02", "Comparar costumes e modos de fazer de diferentes populações, com respeito.", "Respeita modos de fazer diferentes."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler os nomes dos materiais.", "Lê com precisão."],
        ["EF02LP04", "Ditado: vidro, plástico, prato.", "Escreve as sílabas completas."],
        ["EF02MA05", "Fatos relâmpago.", "Responde de memória."],
        ["EF02HI07", "Quantos dias faltam para a exposição?", "Usa o calendário."],
        ["EF02GE10", "O que está em cima e embaixo da mesa dos materiais?", "Usa referências."],
        ["EF02ER04", "Um símbolo de perigo nos rótulos e o que significa.", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Moradias de ontem e de hoje", atividades: [
      A("Casas de antes e de hoje: comparar fotos de moradias de épocas e lugares diferentes (taipa, madeira, palafita, alvenaria, prédio) e o que mudou com a luz elétrica, a água encanada e os eletrodomésticos.", [
        ["EF02GE18MESQ", "Caracterizar tipos de moradia e as mudanças tecnológicas ao longo do tempo.", "Compara duas moradias e diz uma mudança tecnológica."],
        ["EF02GE05", "Analisar mudanças e permanências em imagens do mesmo lugar em tempos diferentes.", "Aponta uma mudança e uma permanência."],
        ["EF02HI03", "Situações do cotidiano que mostram mudança e memória na casa.", "Diz uma lembrança ligada à casa."],
        ["EF02GE04", "Semelhanças e diferenças no modo de viver e morar em lugares diferentes.", "Respeita as diferenças."]], { dia: "Seg" }),
      A("Maquete da rua da escola com bússola: marcar o norte (com o professor) e os pontos cardeais, colocar a escola, as casas e as ruas, e descrever caminhos.", [
        ["EF02GE19MESQ", "Identificar os bairros e suas ruas usando os pontos cardeais como referência.", "Usa norte, sul, leste e oeste na maquete."],
        ["EF02GE08", "Representar a rua em maquete.", "Representa os componentes principais."],
        ["EF02MA12", "Descrever deslocamentos na maquete com mais de um ponto de referência e mudanças de direção.", "Indica direção e sentido."],
        ["EF02GE09", "Comparar a maquete com a imagem aérea (visão vertical).", "Relaciona a maquete à imagem."]], { dia: "Ter" }),
      A("O nome das letras: brincar de descobrir que o nome de muitas letras começa com o som que elas representam (bê de bebê, dê de dedo, pê de peteca) e montar o abecedário dos objetos da casa.", [
        ["EF02LP06", "Perceber o princípio acrofônico nos nomes das letras.", "Relaciona o nome da letra ao som inicial."],
        ["EF02LP04", "Ler e escrever os nomes dos objetos, inclusive com sílabas CVC e CCV.", "Escreve as sílabas completas."],
        ["EF12LP01", "Ler os nomes do abecedário dos objetos.", "Lê com precisão."]], { dia: "Qua" }),
      A("Objetos da casa de antes: cada criança traz (ou desenha) um objeto antigo da família (ferro de passar, rádio, panela, máquina de costura) e conta a história; por que esse objeto foi guardado?", [
        ["EF02HI04", "Objetos como fontes de memória pessoal e familiar.", "Conta a história do objeto."],
        ["EF02HI09", "Discutir por que alguns objetos são preservados e outros descartados.", "Dá uma razão para guardar."],
        ["EF02HI08MESQ", "Registrar a experiência com imagens, objetos e relatos.", "Registra com desenho, foto ou frase."],
        ["EF02HI05", "Compreender a função, o uso e o significado do objeto.", "Explica para que servia e quem usava."]], { dia: "Qui" }),
      A("Brinquedos de antigamente com materiais simples: pião, bilboquê de garrafa, perna de lata, peteca; aprender, brincar e explicar como se faz (com o professor de Ed. Física).", [
        ["EF12EF01", "Experimentar e recriar brincadeiras e jogos populares com brinquedos de antigamente.", "Participa e respeita as diferenças."],
        ["EF12EF02", "Explicar com fala e desenho como se brinca e como se faz o brinquedo.", "Explica com clareza."],
        ["EF02CI02", "Que material faz o brinquedo funcionar (flexível, duro, leve)?", "Relaciona material e função."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP03", "Pares f/v: faca, vaso.", "Escreve sem trocar."],
        ["EF02MA01", "Ordenar anos das fotos das casas (1980, 2000, 2020).", "Ordena e explica."],
        ["EF02MA04", "Decompor 75 de dois jeitos.", "Decompõe."],
        ["EF02CI01", "De que material é este objeto?", "Lembra."],
        ["EF02ER01", "A casa como espaço de convivência.", "Diz quem convive e como."],
        ["EF15AR04", "Mostrar o objeto modelado e contar como fez.", "Lembra a técnica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Relógios e dinheiro: objetos de medir e de trocar", atividades: [
      A("Relógios de ontem e de hoje: ampulheta, relógio de ponteiros e digital. Medir com o relógio digital quanto tempo dura o lanche e a leitura, registrando início e fim, e comparar com o que as crianças já sabiam.", [
        ["EF02MA19", "Medir a duração de um intervalo com relógio digital e registrar o início e o fim.", "Registra os horários e calcula a duração com ajuda."],
        ["EF02HI07MESQ", "Relacionar o que já sabiam sobre medir o tempo com o que aprenderam na escola.", "Diz algo que sabia e algo novo."],
        ["EF02HI07", "Usar relógio e calendário como marcadores do tempo.", "Lê a hora no relógio digital."],
        ["EF02GE06", "Relacionar horários do dia a atividades (escola, comércio, sono).", "Relaciona horário e atividade."]], { dia: "Seg" }),
      A("Mercadinho da turma: moedas e cédulas, quanto vale cada uma, trocar uma cédula de 10 por moedas, pagar e dar troco; e moedas antigas da família, quando houver.", [
        ["EF02MA20", "Estabelecer equivalência entre moedas e cédulas em situações de compra.", "Troca corretamente valores simples."],
        ["EF02MA08", "Metade e dobro de preços (metade de 10 reais, dobro de 5).", "Calcula e explica."],
        ["EF02HI05", "O dinheiro como objeto de uso e significado, e como mudou.", "Explica para que serve o dinheiro."]], { dia: "Ter" }),
      A("Álbum de fotos da exposição: ler fotolegendas de notícias para crianças e escrever a legenda da foto de cada objeto da família.", [
        ["EF12LP08", "Ler fotolegendas e manchetes de notícias para crianças.", "Diz o que a legenda acrescenta à foto."],
        ["EF12LP14", "Identificar e reproduzir o formato da fotolegenda e do álbum noticioso.", "Escreve legenda curta e informativa."],
        ["EF02HI08MESQ", "Registrar experiências com imagens e objetos.", "A legenda conta a experiência."]], { dia: "Qua" }),
      A("Sorteio dos objetos: num saco com 8 objetos de plástico e 2 de madeira, o que é muito provável, pouco provável, improvável ou impossível de sair? Jogar, registrar e contar o que aconteceu.", [
        ["EF02MA21", "Classificar resultados como muito provável, pouco provável, improvável e impossível.", "Classifica e justifica."],
        ["EF02LP17", "Relatar o jogo na ordem, com primeiro, depois, no fim.", "Usa marcadores de tempo."],
        ["EF02MA23", "Registrar os resultados dos sorteios em tabela.", "Registra e conta."]], { dia: "Qui" }),
      A("Cantigas e canções dos objetos e do trabalho (como as de roda conhecidas na comunidade): ler a letra com autonomia, cantar, achar rimas e criar acompanhamento com objetos sonoros (com o professor de Arte).", [
        ["EF02LP12", "Ler com certa autonomia letras de cantigas.", "Lê a letra e acompanha."],
        ["EF12LP07", "Identificar rimas, aliterações e ritmo.", "Aponta rimas."],
        ["EF15AR17", "Sonorizar a cantiga com objetos do cotidiano.", "Acompanha no ritmo."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler legendas de outra turma.", "Lê com precisão."],
        ["EF02LP08", "Separar as palavras de uma legenda escrita junta.", "Separa corretamente."],
        ["EF02MA05", "Fatos relâmpago com moedas (5 + 5, 10 - 3).", "Responde de memória."],
        ["EF02CI04", "Descrever um bicho de estimação e onde ele vive.", "Relaciona características e ambiente."],
        ["EF02ER02", "Um costume de outra família que a turma conheceu na exposição.", "Lembra com respeito."],
        ["EF12EF01", "Lembrar como se brinca de pião ou peteca.", "Lembra e explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Exposição 'Objetos que contam histórias'", atividades: [
      A("Fichas da exposição: pesquisar com o professor, em site confiável e em livros, informações sobre os objetos (para que serviam, de que eram feitos) e escrever a ficha de cada um.", [
        ["EF02LP21", "Explorar com o professor textos informativos em ambientes digitais de pesquisa.", "Diz onde achou a informação."],
        ["EF12LP17", "Ler com o professor curiosidades e verbetes sobre os objetos.", "Conta uma curiosidade."],
        ["EF02LP22", "Produzir a ficha (verbete) do objeto.", "A ficha tem nome, uso e material."],
        ["EF12LP02", "Buscar e selecionar com o professor o texto que responde à pergunta.", "Relaciona a resposta à pergunta."]], { dia: "Seg" }),
      A("Cartaz e folheto da exposição: título grande, data, local, convite e imagem que chama a atenção.", [
        ["EF02LP18", "Planejar e produzir cartaz e folheto com linguagem persuasiva e elementos visuais.", "Usa título, data, local e imagem."],
        ["EF02LP07", "Escrever o convite em letra cursiva.", "Escreve de forma legível."],
        ["EF15AR02", "Explorar cor, forma e tamanho das letras e imagens no cartaz.", "Faz escolhas visuais com intenção."]], { dia: "Ter" }),
      A("Quanto custou a exposição? Problemas com os materiais comprados (preços, troco, dobro e metade) e o gráfico dos objetos por material e por época.", [
        ["EF02MA20", "Resolver situações com moedas e cédulas.", "Resolve e explica."],
        ["EF02MA08", "Dobro, metade, triplo e terça parte em quantidades da exposição.", "Calcula com material."],
        ["EF02MA22", "Ler o gráfico dos objetos por material e época.", "Compara as colunas."]], { dia: "Qua" }),
      A("Tecnologia e bem viver: os aparelhos facilitaram a vida em casa, mas também gastam energia, viram lixo e exigem extração de materiais. O que é viver bem sem estragar o ambiente? O que é físico e o que é programa nos aparelhos?", [
        ["EF02HI09MESQ", "Perceber a relação entre tecnologia, bem viver e degradação ambiental.", "Dá um exemplo de benefício e de impacto."],
        ["EF02HI11", "Impactos no ambiente causados pelo trabalho e pela produção.", "Relaciona produção e impacto."],
        ["EF02GE07", "Descrever atividades extrativas (minerais, como os metais dos aparelhos) e seus impactos.", "Diz de onde vem um material."],
        ["EF02CO04", "Diferenciar o aparelho (hardware) do programa (software).", "Separa exemplos."]], { dia: "Qui" }),
      A("Abertura da exposição para outra turma ou para as famílias: as crianças apresentam seus objetos, as fichas e o álbum; conversa sobre o que aproxima as pessoas nas memórias.", [
        ["EF02HI01", "A exposição como espaço de encontro: o que aproxima as famílias nas memórias.", "Diz algo em comum entre as memórias."],
        ["EF02HI08", "Compilar as histórias das famílias registradas nos objetos.", "Apresenta a história do objeto."],
        ["EF02ER03", "Objetos, fotos e relatos como formas de registrar memórias.", "Explica a forma de registro."],
        ["EF15AR06", "Dialogar sobre as criações e escolhas da turma.", "Explica e escuta."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP04", "Ditado: relógio, cédula, troco.", "Escreve as sílabas completas."],
        ["EF02MA06", "Problema relâmpago com os objetos da exposição.", "Resolve e explica."],
        ["EF02LP26", "Ler sozinho uma ficha da exposição.", "Lê e comenta."],
        ["EF02CI02", "Que material serve para um copo que não pode quebrar?", "Lembra e justifica."],
        ["EF02HI06", "O que veio antes e depois na montagem da exposição?", "Ordena."],
        ["EF12EF02", "Explicar a um colega como se faz a peteca.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ NOVEMBRO */
  if (P.nov) P.nov.sequencia = [
    { titulo: "Semana 1 · Precisar ou querer?", atividades: [
      A("Lista de compras: preciso ou quero? Montar a lista de compras de uma festa da turma, separar o que é necessário do que é desejo e calcular com o dinheiro de brinquedo.", [
        ["EF02HI10MESQ", "Compreender a importância do consumo consciente.", "Separa necessidade e desejo e explica."],
        ["EF12LP04", "Ler e produzir a lista de compras, relacionando a forma à finalidade.", "A lista tem itens e quantidades."],
        ["EF02MA20", "Calcular o total com moedas e cédulas.", "Paga e confere o troco."]], { dia: "Seg" }),
      A("Como o anúncio convence? Ler anúncios e campanhas para crianças, ver como o slogan é montado (rima, repetição, palavra forte) e o que a imagem promete.", [
        ["EF12LP15", "Identificar a forma de composição de slogans publicitários.", "Aponta rima, repetição ou palavra forte."],
        ["EF12LP16", "Identificar e reproduzir a formatação de anúncios e campanhas para crianças.", "Reconhece imagem, slogan e informação."],
        ["EF12LP09", "Ler campanhas de conscientização e identificar o pedido.", "Diz o que a campanha pede."]], { dia: "Ter" }),
      A("Da natureza ao objeto: de onde vêm o plástico, o papel e o metal? Extração, fábrica e transporte até a loja; o que é bom (empregos, produtos) e o que é ruim (impactos) em cada etapa.", [
        ["EF02GE16MESQ", "Relacionar pontos econômicos, ambientais e sociais das atividades extrativas.", "Diz um ponto econômico e um ambiental."],
        ["EF02GE17MESQ", "Compreender os impactos que a extração pode causar à natureza.", "Cita um impacto."],
        ["EF02GE11", "Usos do solo e da água na extração de materiais.", "Relaciona extração e solo ou água."],
        ["EF02GE03", "O transporte das mercadorias, seu papel e seus riscos para o ambiente.", "Diz um meio de transporte de mercadorias e um risco."]], { dia: "Qua" }),
      A("Pesquisa: o que mais vai para o lixo da nossa sala? Contar e classificar o lixo de um dia (com luvas), organizar em tabela de dupla entrada (material e se pode reciclar) e em gráfico.", [
        ["EF02MA23", "Pesquisar com até três variáveis categóricas e organizar os dados.", "Classifica e registra."],
        ["EF02MA22", "Comparar as informações na tabela e no gráfico.", "Tira uma conclusão."],
        ["EF02LP20", "Reconhecer a função do texto que apresenta os resultados.", "Explica para quem é o gráfico."]], { dia: "Qui" }),
      A("Jogos com materiais reaproveitados: vai-e-vem de garrafa, boliche de latas e alvo de tampinhas; combinar estratégias e criar um jogo novo para o recreio (com o professor de Ed. Física).", [
        ["EF12EF04", "Propor e produzir alternativas de jogos para o recreio com materiais reaproveitados.", "Sugere e testa um jogo."],
        ["EF12EF03", "Planejar estratégias para vencer os desafios do jogo.", "Usa uma estratégia."],
        ["EF02CI02", "Escolher o material do brinquedo pela propriedade.", "Justifica a escolha."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler os itens da lista de compras.", "Lê com precisão."],
        ["EF02LP03", "Pares p/b: papel, bola, preço.", "Escreve sem trocar."],
        ["EF02MA07", "Quantas balas em 4 pacotes de 5?", "Usa parcelas iguais."],
        ["EF02CI01", "De que material é a garrafa do jogo?", "Lembra."],
        ["EF02LP01", "Escrever um item da lista com maiúscula no nome próprio da loja.", "Usa maiúscula."],
        ["EF02ER06", "Lembrar um alimento com significado especial.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Lixo, reciclagem e saneamento", atividades: [
      A("Cada coisa no seu lugar: separar resíduos nas lixeiras coloridas, conhecer o símbolo da reciclagem e o que fazer com pilhas, remédios e óleo de cozinha; escrever o algoritmo da separação.", [
        ["EF02GE21MESQ", "Reconhecer a função da reciclagem e do tratamento de resíduos tóxicos.", "Diz o destino de pilha e óleo."],
        ["EF02CI01", "Identificar o material de cada resíduo.", "Classifica pelo material."],
        ["EF02ER04", "Identificar o símbolo da reciclagem e outros símbolos dos espaços de convivência.", "Explica o símbolo."],
        ["EF02CO02", "Algoritmo da separação: pegar, olhar o material, escolher a lixeira, repetir.", "Executa e corrige o algoritmo."]], { dia: "Seg" }),
      A("Para onde vai o esgoto e o lixo da cidade? Ver imagens de rio poluído e de estação de tratamento, e conversar sobre os impactos do consumo e das atividades econômicas.", [
        ["EF02GE20MESQ", "Analisar impactos das atividades econômicas, do esgoto e do consumo.", "Cita um impacto e um cuidado."],
        ["EF02HI11", "Impactos do trabalho e da produção no ambiente.", "Relaciona."],
        ["EF02GE04", "Comparar relações com a natureza em lugares diferentes (com e sem saneamento).", "Diz uma diferença e por que importa."]], { dia: "Ter" }),
      A("Problemas do lixo: se a sala junta 6 garrafas por dia, quantas em 2 dias? E o triplo? Metade foi para reciclar? Conferir com o gráfico da pesquisa.", [
        ["EF02MA08", "Resolver problemas de dobro, metade, triplo e terça parte.", "Resolve e explica."],
        ["EF02MA22", "Usar o gráfico da pesquisa para responder.", "Lê o gráfico corretamente."],
        ["EF02MA21", "O lixo de amanhã vai ter garrafa? Muito provável ou impossível?", "Classifica e justifica."]], { dia: "Qua" }),
      A("Quem trabalha com o que jogamos fora: catadores, cooperativas, garis. Conversa com um convidado (se possível) ou vídeo, a importância desse trabalho e os riscos (cortes, peso, sol, trânsito).", [
        ["EF02HI11MESQ", "Conhecer relações de trabalho diferentes das conhecidas e os riscos de algumas formas de trabalho.", "Cita um risco e uma proteção."],
        ["EF02HI10", "Importância e significado do trabalho de catadores e garis.", "Explica a importância."],
        ["EF02HI02", "Papéis sociais na cooperativa e na limpeza da cidade.", "Descreve um papel."]], { dia: "Qui" }),
      A("Arte com o que sobrou: em grupos, criar uma instalação no pátio com materiais recicláveis limpos e dar um título a ela (com o professor de Arte).", [
        ["EF15AR05", "Criar coletivamente em diferentes espaços da escola.", "Colabora no grupo."],
        ["EF15AR04", "Experimentar instalação e colagem.", "Experimenta."],
        ["EF15AR01", "Apreciar obras de artistas que usam materiais reaproveitados.", "Comenta uma obra."]], { dia: "Sex" }),
      A(RET, [
        ["EF02LP04", "Ditado: lixo, reciclar, plástico.", "Escreve as sílabas completas."],
        ["EF02MA05", "Fatos relâmpago.", "Responde de memória."],
        ["EF02MA01", "Ordenar números de garrafas recolhidas (105, 150, 115).", "Ordena."],
        ["EF02CI04", "Um animal que vive perto do lixo ou do rio e por quê.", "Relaciona ao ambiente."],
        ["EF02ER01", "A escola como espaço de convivência que todos cuidam.", "Diz um cuidado coletivo."],
        ["EF12EF04", "Lembrar o jogo inventado para o recreio.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · A campanha da turma", atividades: [
      A("Planejar a campanha 'Consumir com consciência': público, mensagem, slogan; produzir cartazes e folhetos com linguagem persuasiva.", [
        ["EF12LP13", "Planejar slogans e a peça de campanha para crianças.", "Propõe slogan e mensagem."],
        ["EF02LP18", "Produzir cartazes e folhetos com título, imagem e convite à ação.", "O cartaz chama a atenção e convence."],
        ["EF12LP16", "Reproduzir a formatação de uma campanha para crianças.", "Usa slogan, imagem e informação."]], { dia: "Seg" }),
      A("Jornal falado da campanha: notícia sobre a pesquisa do lixo e relato do experimento de separação, gravados para a rádio da escola ou o grupo das famílias (com autorização).", [
        ["EF02LP19", "Planejar e produzir notícia para o jornal falado.", "A notícia tem o quê, quem, onde."],
        ["EF02LP24", "Produzir o relato do experimento para ser ouvido.", "Relata com clareza."],
        ["EF02LP17", "Contar os fatos em ordem com marcadores de tempo.", "Usa marcadores."]], { dia: "Ter" }),
      A("Mapa da campanha: onde colocar cartazes e lixeiras na escola para muita gente ver? Planta da escola, pontos de referência e caminhos.", [
        ["EF02MA12", "Registrar localização e deslocamentos com mais de um ponto de referência.", "Indica lugar e caminho."],
        ["EF02GE10", "Usar frente, atrás, esquerda, direita na planta da escola.", "Usa referências."],
        ["EF02GE09", "Comparar a planta com a imagem aérea da escola.", "Localiza."]], { dia: "Qua" }),
      A("Antes e depois da campanha: a turma compara o lixo da sala antes e depois, conta como foi em ordem e o que mudou nos hábitos.", [
        ["EF02HI06", "Organizar os fatos em antes, durante e depois.", "Usa as noções de tempo."],
        ["EF02HI03", "Perceber a mudança de hábitos na turma.", "Diz uma mudança."],
        ["EF02MA23", "Nova contagem do lixo e comparação com a primeira.", "Compara as duas pesquisas."]], { dia: "Qui" }),
      A("Partilhar e não desperdiçar: em muitas tradições, a comida e os bens são partilhados; a turma organiza a troca de livros e brinquedos (sem dinheiro) e conversa sobre o que significa partilhar.", [
        ["EF02ER07", "Significados de partilha e cuidado com os alimentos e os bens em diferentes tradições.", "Explica um significado de partilhar."],
        ["EF02HI01", "A troca como momento que aproxima as pessoas.", "Diz o que aproximou."],
        ["EF15AR24", "Brincar com os brinquedos trocados, de diferentes origens.", "Brinca e respeita."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler o slogan de outra turma.", "Lê com precisão."],
        ["EF02LP03", "c ou qu: cartaz, quadro, campanha.", "Escreve corretamente."],
        ["EF02MA04", "Decompor 90 de dois jeitos.", "Decompõe."],
        ["EF02CI02", "Material ideal para a lixeira da sala.", "Justifica."],
        ["EF02GE21MESQ", "Onde vai o óleo de cozinha?", "Lembra."],
        ["EF12EF03", "Estratégia do vai-e-vem.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Poemas, histórias e o bem viver", atividades: [
      A("Roda de poemas sobre a natureza e as coisas simples: ler, recitar e caçar palavras de sentido parecido e contrário; formar aumentativos e diminutivos.", [
        ["EF12LP18", "Apreciar poemas, rimas e jogos de palavras.", "Comenta o poema preferido."],
        ["EF02LP26", "Ler com certa autonomia um poema escolhido.", "Lê pelo gosto."],
        ["EF02LP10", "Identificar sinônimos e formar antônimos (útil, inútil; usar, reusar).", "Forma e explica."],
        ["EF02LP11", "Aumentativo e diminutivo de palavras do poema.", "Forma corretamente."]], { dia: "Seg" }),
      A("Reescrever uma história lida pelo professor sobre um objeto que ganha nova vida (conserto, reaproveitamento).", [
        ["EF02LP27", "Reescrever coletivamente a narrativa lida pelo professor.", "Mantém sequência e personagens."],
        ["EF02LP26", "Ler trechos da história com autonomia.", "Lê com fluência crescente."],
        ["EF02LP07", "Escrever a reescrita em cursiva, em duplas.", "Escreve legível."]], { dia: "Ter" }),
      A("Quanto tempo leva? Medir com o relógio digital quanto tempo a turma leva para separar o lixo da semana e para arrumar a sala; prever se vai dar tempo.", [
        ["EF02MA19", "Medir intervalos com relógio digital, registrando início e fim.", "Registra e calcula."],
        ["EF02MA21", "Classificar previsões: muito provável dar tempo? Impossível?", "Classifica e justifica."],
        ["EF02HI07", "Usar o relógio como marcador do tempo da rotina.", "Lê a hora."]], { dia: "Qua" }),
      A("Bem viver em outros lugares: como povos indígenas, comunidades quilombolas e moradores do campo e da cidade se relacionam com a natureza e com o consumo, a partir de textos e vídeos indicados pela SEMED ou por fontes oficiais.", [
        ["EF02GE04", "Reconhecer semelhanças e diferenças nos hábitos e nas relações com a natureza em diferentes lugares.", "Diz uma semelhança e uma diferença."],
        ["EF02GE02", "Comparar costumes com respeito às diferenças.", "Respeita os modos de viver."],
        ["EF02HI09MESQ", "Bem viver e degradação ambiental.", "Explica o que é viver bem sem estragar."]], { dia: "Qui" }),
      A("Dança das coisas que se transformam: criar, em grupo, movimentos que mostram um objeto que vira outro (garrafa que vira brinquedo), com ritmos e níveis diferentes (com os professores de Arte e Ed. Física).", [
        ["EF15AR11", "Criar e improvisar movimentos dançados em grupo.", "Cria e repete a sequência."],
        ["EF15AR10", "Experimentar níveis, direções e ritmos.", "Varia ritmo e nível."],
        ["EF12EF11", "Recriar uma roda cantada com nova coreografia.", "Participa e respeita."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler palavras novas do poema.", "Lê com precisão."],
        ["EF02LP04", "Ditado: troca, brinquedo, prato.", "Escreve as sílabas completas."],
        ["EF02MA20", "Trocar 10 reais em moedas de 1 e de 5.", "Troca corretamente."],
        ["EF02CI03", "Um cuidado com a tomada.", "Lembra."],
        ["EF02HI11MESQ", "Um risco no trabalho dos catadores.", "Lembra."],
        ["EF02ER07", "O que significa partilhar.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ DEZEMBRO */
  if (P.dez) P.dez.sequencia = [
    { titulo: "Semana 1 · Revisão e avaliação do 4º bimestre e do ano", tipo: "avaliacao", atividades: [
      A("Sondagem final de leitura e escrita (a mesma de fevereiro, com outras palavras): ler palavras novas e um texto curto; escrever palavras CV, CVC e CCV, com til, m e n, e um pequeno texto com maiúscula e pontuação.", [
        ["EF12LP01", "Leitura de palavras novas e de um texto curto.", "Comparar com fevereiro, abril, julho e setembro."],
        ["EF02LP04", "Escrita de sílabas complexas.", "Comparar com fevereiro."],
        ["EF02LP03", "Correspondências regulares e contextuais.", "Comparar as trocas."],
        ["EF02LP05", "Marcas de nasalidade.", "Observar."],
        ["EF02LP08", "Segmentação das palavras.", "Observar."],
        ["EF02LP26", "Ler um texto literário curto com autonomia.", "Observar a fluência e a compreensão."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito final de Matemática: valor posicional até centenas, fatos básicos, composição, problemas, dinheiro, relógio digital e gráfico.", [
        ["EF02MA01", "Estação do valor posicional.", "Comparar com fevereiro."],
        ["EF02MA04", "Estação de compor e decompor.", "Comparar com fevereiro."],
        ["EF02MA05", "Estação dos fatos.", "Comparar com fevereiro."],
        ["EF02MA06", "Estação do problema.", "Resolve com estratégia própria."],
        ["EF02MA20", "Estação do mercadinho.", "Troca valores."],
        ["EF02MA22", "Estação do gráfico.", "Lê e compara."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: materiais e acidentes, moradias, consumo e reciclagem, trabalho e riscos, pontos cardeais e as plantas e o corpo do começo do ano.", [
        ["EF02CI01", "Classificar objetos por material.", "Classifica."],
        ["EF02CI03", "Dizer cuidados para prevenir acidentes.", "Cita três."],
        ["EF02GE21MESQ", "Separar resíduos.", "Separa e explica."],
        ["EF02HI10MESQ", "Necessidade ou desejo?", "Classifica e explica."],
        ["EF02GE10", "Localizar na planta da escola.", "Usa referências."],
        ["EF02ER01", "Espaços de convivência do ano.", "Nomeia e descreve."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio do ano e autoavaliação: cada criança folheia os portfólios dos quatro bimestres, escolhe três trabalhos de que se orgulha e diz o que aprendeu no 2º ano e o que quer aprender no 3º.", [
        ["EF02HI08", "Rever as fontes e registros do ano.", "Reconhece o que cada registro mostra."],
        ["EF02HI06", "Organizar os trabalhos do ano em ordem.", "Usa antes e depois."],
        ["EF15AR06", "Dialogar sobre as criações do ano.", "Explica e escuta."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento da avaliação: brincadeiras e jogos aprendidos no ano, escolhidos pela turma (pega-sombra, ouri, jogo da onça, boliche, rodas).", [
        ["EF12EF01", "Brincar com as brincadeiras populares do ano.", "Participa e respeita."],
        ["EF02ERERMESQ03", "Jogar ouri ou jogo da onça explicando a estratégia e a origem.", "Explica estratégia e origem."],
        ["EF12EF11", "Rodas cantadas do ano.", "Participa."]], { dia: "Sex", tipo: "avaliacao" })
    ] },
    { titulo: "Semana 2 · Jornal e mostra da turma", atividades: [
      A("Linha do tempo do ano: colocar em ordem fotos e registros de cada mês (a caixa da memória, a horta, o jornal do tempo, a exposição, a campanha) e escrever uma frase para cada mês.", [
        ["EF02HI06", "Organizar os fatos do ano usando antes, durante e depois.", "Ordena e explica."],
        ["EF02HI07", "Usar o calendário para localizar os meses.", "Localiza os meses."],
        ["EF02LP17", "Escrever o relato do ano com marcadores de tempo.", "Usa marcadores."],
        ["EF02HI03", "Escolher situações que mostram mudança e pertencimento na turma.", "Diz o que mudou e o que permaneceu."]], { dia: "Seg" }),
      A("Jornal da turma: notícias e fotolegendas dos melhores momentos do ano, com manchete, para o jornal falado e o mural.", [
        ["EF02LP19", "Produzir notícias curtas para o jornal falado.", "A notícia informa o essencial."],
        ["EF12LP08", "Ler manchetes e fotolegendas de jornais infantis como modelo.", "Usa o modelo."],
        ["EF12LP14", "Reproduzir o formato da fotolegenda e do álbum noticioso.", "Escreve legendas informativas."],
        ["EF02LP24", "Gravar relatos do ano para serem ouvidos.", "Relata com clareza."]], { dia: "Ter" }),
      A("Mapa das famílias da turma: retomar de onde vieram as famílias e os costumes que trouxeram, e preparar o painel da mostra (sem expor endereços).", [
        ["EF02GE01", "Descrever a história das migrações das famílias até o bairro.", "Conta com um exemplo."],
        ["EF02GE02", "Comparar costumes e tradições com respeito.", "Respeita as diferenças."],
        ["EF02HI08", "Reunir as histórias das famílias em diferentes fontes.", "Junta fontes."],
        ["EF02MA12", "Marcar no mapa os caminhos com direção e sentido.", "Indica caminhos."]], { dia: "Qua" }),
      A("Festa de leitura: cada criança escolhe um poema ou texto preferido do ano para ler ou recitar; a turma canta as cantigas das famílias.", [
        ["EF12LP18", "Apreciar e recitar poemas.", "Recita com expressão."],
        ["EF02LP26", "Ler com autonomia o texto escolhido.", "Lê com fluência."],
        ["EF02LP12", "Ler e cantar letras de cantigas.", "Lê e canta."],
        ["EF12LP07", "Brincar com rimas e ritmo.", "Mantém o ritmo."]], { dia: "Qui" }),
      A("Mostra da turma para as famílias ou outras turmas: jornal falado, mural, linha do tempo, painel das famílias e a campanha; despedida do 2º ano.", [
        ["EF02HI01", "A mostra como espaço de encontro de famílias e escola.", "Recebe e conversa com os visitantes."],
        ["EF15AR06", "Apresentar e dialogar sobre as produções.", "Explica as escolhas."],
        ["EF02HI10MESQ", "Apresentar a campanha do consumo consciente.", "Explica o que a campanha pede."],
        ["EF02ER03", "A mostra como forma de registrar a memória do ano.", "Diz o que quer lembrar."],
        ["EF12EF04", "Organizar com o professor de Ed. Física uma brincadeira do ano para receber os visitantes no pátio.", "Propõe e ajuda a organizar."],
        ["EF02CI03", "Combinar cuidados de segurança na montagem da mostra (tomadas, fios, tesouras, cola quente só com adulto).", "Cita e segue dois cuidados."]], { dia: "Sex" }),
      A(RET, [
        ["EF12LP01", "Ler as manchetes do jornal da turma.", "Lê com precisão."],
        ["EF02LP03", "Palavras do ano com f/v e c/qu.", "Escreve sem trocar."],
        ["EF02MA05", "Fatos relâmpago.", "Responde de memória."],
        ["EF02CI04", "Plantas e bichos que a turma observou no ano.", "Lembra e descreve."],
        ["EF02GE07MESQ", "O bairro da escola e um vizinho.", "Lembra."],
        ["EF12EF04", "O jogo do recreio inventado pela turma.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ------------------------------------------------------------------------------------------------
     A lista "habilidades" de cada mês = habilidades das atividades novas (não retomadas, não avaliação), na ordem.
     Assim nenhuma habilidade do mês fica sem atividade. */
  Object.keys(P).forEach(k => {
    const p = P[k]; if (!p.sequencia || !p.sequencia.length) return;
    const ids = [];
    p.sequencia.forEach(s => s.atividades.forEach(a => { if (a.tipo === "retomada" || a.tipo === "avaliacao") return; a.hab.forEach(([id]) => { if (!ids.includes(id)) ids.push(id); }); }));
    p.habilidades = ids;
    const m = (window.MAPA_ANO_2ANO || []).find(x => x.id === k); if (m) m.pronto = true;
  });
})();

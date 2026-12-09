/* Atividades das propostas mensais do 4º ano, com o MAPA atividade × habilidade e a SEMANA ORGANIZADA.
   Mesmas regras dos outros anos: uma atividade trabalha várias habilidades; para cada uma, COMO a atividade a contempla e
   O QUE O PROFESSOR OBSERVA. Todas as disciplinas em todas as semanas (nova ou retomada); 1 atividade principal por dia
   (Seg a Sex); a retomada da semana é o 2º momento da sexta (tipo "retomada"); última semana do bimestre = revisão e
   avaliação (tipo "avaliacao"); dia de continuação = tipo "continuacao".
   SUGESTÃO DO APP, não é texto oficial. Só ligações legítimas. Validar com a equipe pedagógica.
   Formato: A("texto", [["CÓDIGO", "como", "o que observar"], ...], { dia, tipo }) */
(function () {
  const A = (t, hab, o) => Object.assign({ t, hab }, o || {});
  const P = window.PROPOSTAS_4ANO || {};
  const RET = "Retomada da semana (sexta, 2º momento, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, escrevendo, desenhando, mostrando) e só depois o professor confirma e explica.";

  /* ============================================================ FEVEREIRO */
  if (P.fev) P.fev.sequencia = [
    { titulo: "Semana 1 · Reencontro e sondagens", atividades: [
      A("Reencontro no pátio com uma brincadeira popular de outra região do Brasil e uma que a turma já conhece; na sala, roda 'o que nos faz bem' e os combinados do 4º ano como um pequeno rito de começo de ano.", [
        ["EF35EF01", "Vivenciar e recriar uma brincadeira popular de outra região e uma conhecida, dizendo de onde vêm (com o professor de Ed. Física).", "Participa e diz a origem da brincadeira."],
        ["EF35EF02", "Combinar antes como todos participam com segurança.", "Propõe uma estratégia para ninguém ficar de fora."],
        ["EF04CIMESQ01", "Na roda, listar o que nos faz bem no corpo, na mente e na convivência, e apresentar a ideia de saúde da OMS (bem-estar físico, mental e social).", "Cita algo além de 'não estar doente'."],
        ["EF04ER01", "Perceber os combinados e a acolhida do primeiro dia como ritos do cotidiano escolar.", "Explica a diferença entre um hábito e um rito com um exemplo."]], { dia: "Seg" }),
      A("Sondagem de leitura e escrita: ler um texto curto em silêncio e responder a perguntas (uma delas pede o que o texto não diz com todas as letras); ditado de palavras com regras de r/rr, s/ss, c/qu, g/gu, m antes de p e b, e de palavras frequentes irregulares.", [
        ["EF04LP01", "Ditado diagnóstico com correspondências diretas e contextuais.", "Registrar quais regras já usa e quais ainda troca."],
        ["EF35LP13", "Ditado de palavras frequentes irregulares (hoje, homem, também).", "Anotar quais já escreve de memória."],
        ["EF35LP03", "Pergunta: do que trata o texto?", "Diz a ideia central ou só repete detalhes?"],
        ["EF35LP04", "Pergunta de inferência: o que o texto deixa a gente perceber sem dizer?", "Usa pista do texto para justificar a inferência."]], { dia: "Ter" }),
      A("Números grandes: distâncias, anos e quantidades da escola e da cidade (dados oficiais trazidos pela escola). Ler, escrever por extenso, ordenar no quadro de ordens e decompor com fichas sobrepostas.", [
        ["EF04MA01", "Ler, escrever e ordenar números até dezenas de milhar.", "Lê corretamente números com zeros intercalados (20.305)?"],
        ["EF04MA02", "Decompor os números em adições de mais de um jeito.", "Decompõe de dois jeitos diferentes?"]], { dia: "Qua" }),
      A("Mesa de mapas: em grupos, a turma compara o mapa político do estado, um mapa de ruas e uma imagem de satélite de acesso público; contorna Mesquita, escreve os municípios vizinhos e preenche a ficha 'quem fez, para quê, o que mostra'.", [
        ["EF04GE10", "Comparar tipos de mapas: título, legenda, quem fez, para que serve, o que tem de igual e diferente.", "Diz uma diferença entre o mapa e a imagem de satélite."],
        ["EF04GE03MESQ", "Localizar Mesquita no mapa do estado e na imagem de satélite.", "Acha o município nas duas representações."],
        ["EF04GE01MESQ", "Contornar os limites do município e escrever os vizinhos.", "Nomeia ao menos dois municípios vizinhos."]], { dia: "Qui" }),
      A("O bairro de antes e de hoje: fotos antigas e atuais (cedidas pela escola ou pelas famílias) lado a lado. A turma lista o que mudou e o que permaneceu e quem fez essas mudanças.", [
        ["EF04HI01", "Reconhecer a história como ação das pessoas: quem mudou o lugar e o que continuou.", "Aponta uma mudança e uma permanência e diz quem a fez."],
        ["EF04HI03", "Discutir como as mudanças da cidade afetaram o jeito de viver, partindo do presente.", "Relaciona a mudança a algo do dia a dia (transporte, lazer, trabalho)."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Duas palavras do ditado com a regra explicada.", "Explica a regra."],
        ["EF04MA02", "Decompor 30.405.", "Decompõe."],
        ["EF04GE10", "Uma diferença entre mapa e imagem de satélite.", "Lembra."],
        ["EF04HI01", "Uma mudança e uma permanência no bairro.", "Lembra."],
        ["EF04ER01", "Um rito do dia a dia da escola.", "Dá exemplo."],
        ["EF04CIMESQ01", "Saúde é só não ter doença?", "Explica com a ideia da OMS."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Fichas das famílias e a sombra do gnômon", atividades: [
      A("Ficha da família (se a família quiser preencher): de onde veio, uma comida, uma palavra, uma música e uma festa. Na sala, cada informação tem um nome (campo) e a turma agrupa as fichas por campo.", [
        ["EF04GE01", "Reconhecer elementos de distintas culturas nas famílias (indígenas, afro-brasileiras, de outras regiões e países) e o que cada uma contribui.", "Nomeia a origem de um costume, sem hierarquizar."],
        ["EF04GE02", "Ligar as origens das famílias às migrações que formaram a sociedade brasileira.", "Explica por que tantas famílias vieram de outros lugares."],
        ["EF04CO02", "A ficha como registro: cada informação é achada pelo nome do campo; separar fichas por um campo (ex.: região de origem).", "Encontra a informação pelo nome do campo e agrupa."]], { dia: "Seg" }),
      A("Jeitos de falar: ouvir canções e gravações de falas de várias regiões e das famílias; comparar 'como a gente fala' e 'como a gente escreve' em palavras como peixe, cadeira e outro.", [
        ["EF35LP11", "Identificar marcas regionais, urbanas e rurais da fala e respeitá-las.", "Fala das variedades sem riso ou correção."],
        ["EF04LP02", "Escrever certo palavras com ditongo que a fala reduz (ai, ei, ou).", "Escreve peixe, cadeira, outro mesmo falando 'pexe'."],
        ["EF35LP05", "Descobrir pelo contexto o sentido de palavras regionais das canções.", "Explica o sentido usando a frase."]], { dia: "Ter" }),
      A("Gnômon no pátio: uma vareta em pé; de hora em hora a turma marca a ponta da sombra com giz e anota o horário e o tamanho; à tarde, descobre de que lado o Sol nasceu e se põe.", [
        ["EF04CI09", "Identificar os pontos cardeais pelas posições da sombra ao longo do dia.", "Relaciona a sombra menor ao meio do dia e acha o leste e o oeste."],
        ["EF04MA22", "Registrar horário de cada marcação e calcular quanto tempo passou entre elas.", "Calcula a duração em horas e minutos."]], { dia: "Qua" }),
      A("Problemas com os números da turma e das fichas: quantas famílias vieram de cada região, diferença entre anos de chegada, estimar antes de calcular; montar tabela de dupla entrada (região × geração).", [
        ["EF04MA03", "Resolver e criar problemas de adição e subtração, estimando antes.", "Estima e confere a estimativa."],
        ["EF04MA27", "Ler a tabela de dupla entrada e escrever uma síntese.", "Escreve duas frases corretas sobre a tabela."]], { dia: "Qui" }),
      A("Artes visuais de diferentes matrizes: observar obras de artistas indígenas, afro-brasileiros, europeus e de outras regiões do Brasil (com autoria e povo indicados) e perceber o que aparece nas manifestações da cultura local (com o professor de Arte).", [
        ["EF15AR03", "Reconhecer a influência de distintas matrizes estéticas na cultura local.", "Liga uma obra a uma manifestação que conhece."],
        ["EF15AR01", "Apreciar artes visuais tradicionais e contemporâneas.", "Descreve o que vê e o que imagina."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP13", "Ditado relâmpago de 5 palavras frequentes.", "Escreve de memória."],
        ["EF04MA01", "Ordenar três números de cinco algarismos.", "Ordena."],
        ["EF04HI03", "Uma mudança no bairro e o que ela mudou na vida das pessoas.", "Lembra."],
        ["EF04GE03MESQ", "Onde fica Mesquita no mapa do estado?", "Aponta."],
        ["EF04ER01", "Diferença entre rito e hábito.", "Explica."],
        ["EF04CI09", "Por que a sombra muda de lugar?", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · O bairro conta a sua história", atividades: [
      A("Tutorial de brincadeira: assistir a um vídeo infantil que ensina um jogo; em grupos, planejar o tutorial de uma brincadeira da família (materiais, passos numerados, dica final) e apresentar ou gravar com equipamento da escola.", [
        ["EF04LP12", "Assistir a vídeo de instruções e planejar e produzir tutorial em áudio ou vídeo.", "O tutorial tem materiais, passos em ordem e dica."],
        ["EF35EF03", "Descrever a brincadeira por linguagem oral e audiovisual.", "Explica as regras de forma que outro grupo consiga brincar."]], { dia: "Seg" }),
      A("Entrevista com um morador antigo (convidado pela escola ou em vídeo de acervo público): preparar o roteiro, fazer as perguntas e registrar as respostas sobre como o lugar se formou e o que mudou.", [
        ["EF35LP10", "Conhecer a entrevista como gênero oral: abertura, perguntas, escuta, agradecimento.", "Faz pergunta clara e escuta a resposta."],
        ["EF04HI01MESQ", "Reconhecer, na fala do entrevistado e em fontes da escola, como a região se formou.", "Registra um fato sobre a formação da região."],
        ["EF04HI03", "Comparar o que o entrevistado conta com o bairro de hoje.", "Relaciona passado e presente."],
        ["EF35LP12", "Consultar o dicionário para escrever as perguntas sem erro.", "Usa o dicionário com autonomia."]], { dia: "Ter" }),
      A("Quadro de ordens com os anos e números da entrevista: ler, decompor, comparar e calcular quanto tempo passou.", [
        ["EF04MA02", "Decompor os números da entrevista em adições.", "Decompõe de mais de um jeito."],
        ["EF04MA01", "Ordenar os números no quadro de ordens.", "Posiciona corretamente cada algarismo."],
        ["EF04MA03", "Calcular quantos anos se passaram entre dois fatos.", "Escolhe a operação e confere."]], { dia: "Qua" }),
      A("Rosa dos ventos no pátio a partir do gnômon: marcar norte, sul, leste e oeste no chão e descobrir em que direção ficam alguns municípios vizinhos de Mesquita no mapa.", [
        ["EF04CI09", "Usar as marcações da sombra para fixar os pontos cardeais.", "Indica o norte a partir do leste e do oeste."],
        ["EF04GE01MESQ", "Situar os limites do município e os vizinhos em cada direção.", "Diz um vizinho e a direção dele."]], { dia: "Qui" }),
      A("Ritos da família e da comunidade: quem quiser conta um costume que se repete com significado (almoço de domingo, aniversário, festa da rua, celebração religiosa ou não), e a turma reconhece o que é rito e o que é hábito.", [
        ["EF04ER01", "Identificar ritos no cotidiano pessoal, familiar e comunitário.", "Dá exemplo e explica o significado."],
        ["EF04GE01", "Perceber nos ritos das famílias elementos de diferentes culturas.", "Fala com respeito das diferenças."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Completar palavras com r ou rr, s ou ss.", "Aplica a regra."],
        ["EF04LP02", "Escrever três palavras com ai, ei, ou.", "Escreve certo."],
        ["EF35LP04", "Ler um bilhete curto e dizer o que ele deixa perceber.", "Infere com pista."],
        ["EF04MA22", "Começou 8h15, terminou 9h; quanto durou?", "Calcula."],
        ["EF04HI01", "Quem muda um lugar ao longo do tempo?", "Explica."],
        ["EF04GE02", "Por que muitas famílias vieram de outros lugares?", "Lembra."],
        ["EF04CO02", "Achar uma informação numa ficha pelo nome do campo.", "Acha."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ MARÇO */
  if (P.mar) P.mar.sequencia = [
    { titulo: "Semana 1 · Grandes marcos da humanidade", atividades: [
      A("Linha do tempo da humanidade no corredor: nomadismo, agricultura e pastoreio, escrita, cidades, indústria. Para cada marco, a pergunta: o que mudou na vida das pessoas e o que continua até hoje?", [
        ["EF04HI02", "Identificar mudanças e permanências e discutir o sentido dos grandes marcos.", "Explica o que um marco mudou e o que permanece."],
        ["EF04HI01", "Reconhecer que esses marcos foram feitos por pessoas, em tempos e lugares diferentes.", "Situa o marco no tempo e no espaço."]], { dia: "Seg" }),
      A("Pesquisa com o professor: cada grupo busca, em livros do acervo e em dois sites indicados, informações sobre um marco; marca palavras desconhecidas e descobre o sentido pelo contexto.", [
        ["EF35LP17", "Buscar e selecionar informações em textos impressos e digitais, com o apoio do professor.", "Seleciona informação que responde à pergunta do grupo."],
        ["EF35LP05", "Inferir o sentido de palavras desconhecidas pelo contexto.", "Explica a palavra usando a frase."],
        ["EF35LP04", "Inferir informações que o texto não diz explicitamente.", "Justifica com pista do texto."]], { dia: "Ter" }),
      A("Carteiras em fileiras: quantas há na sala? Desenhar a arrumação retangular, escrever a multiplicação e a divisão correspondentes e conferir uma com a outra.", [
        ["EF04MA06", "Resolver problemas de multiplicação com arrumação retangular e parcelas iguais.", "Escreve a multiplicação a partir do desenho."],
        ["EF04MA04", "Usar a relação entre multiplicação e divisão para conferir.", "Confere com a operação inversa."]], { dia: "Qua" }),
      A("Gnômon e bússola: a turma volta à rosa dos ventos de fevereiro com uma bússola (ou aplicativo num aparelho da escola), compara as direções e localiza o que fica ao norte, sul, leste e oeste da escola.", [
        ["EF04CI10", "Comparar os pontos cardeais da sombra com os da bússola.", "Explica se as direções coincidem."],
        ["EF04GE09", "Usar as direções cardeais para localizar elementos da paisagem em volta da escola.", "Descreve a localização com direção cardeal."]], { dia: "Qui" }),
      A("Faz de conta: um grupo nômade e um grupo que planta. A turma encena o que cada grupo leva, come, constrói e teme, e depois conversa sobre a fixação das primeiras comunidades (com o professor de Arte).", [
        ["EF04HI04", "Discutir o nomadismo e a fixação das primeiras comunidades na relação com a natureza.", "Diz o que muda quando o grupo passa a plantar."],
        ["EF15AR21", "Exercitar o faz de conta, colocando-se no lugar do outro.", "Cria ações coerentes com o personagem."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado de 5 palavras com regras contextuais.", "Aplica a regra."],
        ["EF04MA02", "Decompor 45.070.", "Decompõe."],
        ["EF04CI09", "Para que serve o gnômon?", "Lembra."],
        ["EF04GE10", "Para que serve um mapa de ruas?", "Lembra."],
        ["EF04ER01", "Um rito da sua família ou da escola.", "Dá exemplo."],
        ["EF35LP11", "Um jeito de falar de outra região e o respeito a ele.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Verbetes, malhas e a Lua", atividades: [
      A("Enciclopédia da turma: comparar verbetes impressos e digitais e escrever, em duplas, o verbete do marco pesquisado (título, definição, explicação, curiosidade), conferindo a grafia no dicionário.", [
        ["EF04LP22", "Planejar e produzir verbete de enciclopédia infantil.", "O verbete tem título, definição e curiosidade."],
        ["EF35LP12", "Usar o dicionário para tirar dúvidas de grafia.", "Confere palavras em dúvida."],
        ["EF35LP03", "Reler o verbete do colega e dizer a ideia central.", "Resume em uma frase."]], { dia: "Seg" }),
      A("Revisão do verbete: caça aos erros de ortografia (regras do cartaz), às palavras irregulares do mural e aos verbos que não combinam com quem faz a ação.", [
        ["EF04LP01", "Revisar a grafia usando as regras de correspondência.", "Corrige pela regra, não só pela memória."],
        ["EF35LP13", "Conferir as palavras do mural.", "Escreve certo as do mural."],
        ["EF04LP06", "Ajustar a concordância do verbo com o sujeito.", "Percebe e corrige 'os povos plantava'."]], { dia: "Ter" }),
      A("Robô humano na malha do chão: uma dupla escreve o caminho até um 'tesouro' (passos, vire à direita, vire à esquerda, com repetições) e outra executa; depois, a planta da escola em papel quadriculado com coordenadas (B3, D5).", [
        ["EF04MA16", "Descrever deslocamentos em malha e planta com direita, esquerda e mudanças de direção.", "O colega chega ao destino seguindo a descrição."],
        ["EF04CO03", "Escrever o caminho com repetições simples e aninhadas ('repita 2 vezes: ande 3, vire à direita').", "Usa repetição em vez de escrever passo por passo."],
        ["EF04CO01", "Localizar pontos na malha por coordenadas (linha e coluna).", "Acha e registra a posição certa."]], { dia: "Qua" }),
      A("Calendário da Lua: a turma começa a registrar a fase da Lua em um calendário-matriz (semanas × dias), com observação em casa, e conhece calendários de diferentes povos baseados na Lua e no Sol.", [
        ["EF04CI11", "Associar os ciclos da Lua e da Terra a períodos regulares e aos calendários de diferentes culturas.", "Explica por que o mês tem cerca de 30 dias."],
        ["EF04CO01", "Registrar a fase na célula certa do calendário (semana, dia).", "Preenche a célula correta."],
        ["EF04MA22", "Contar dias e semanas entre duas fases.", "Conta e registra."]], { dia: "Qui" }),
      A("Cantos e gestos de diferentes tradições: ouvir cantos de tradições religiosas variadas e cantos de trabalho e de roda; conversar sobre o que expressam e criar movimentos com direções e ritmos (com os professores de Arte e Ed. Física).", [
        ["EF04ER04", "Identificar formas de expressão da espiritualidade (cantos, gestos, dança) em diferentes tradições.", "Fala de cada tradição com respeito; quem não tem religião também participa ouvindo."],
        ["EF15AR10", "Experimentar deslocamentos, direções e ritmos de movimento.", "Varia direção e ritmo."],
        ["EF35EF04", "Recriar uma brincadeira cantada popular.", "Propõe uma variação."]], { dia: "Sex" }),
      A(RET, [
        ["EF04HI02", "Um grande marco e o que ele mudou.", "Lembra."],
        ["EF04GE09", "O que fica ao norte da escola?", "Responde com a direção."],
        ["EF04MA06", "6 fileiras de 7 carteiras.", "Calcula e explica."],
        ["EF04MA03", "Estimar e depois calcular 1.250 + 980.", "Estima e calcula."],
        ["EF04CIMESQ01", "Três coisas que nos fazem bem.", "Lembra."],
        ["EF35LP17", "Onde buscamos as informações da pesquisa?", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Plantar muda a paisagem", atividades: [
      A("Mata e plantação: comparar imagens de uma mata, de uma plantação e de uma cidade; listar o que as pessoas mudaram, o que a natureza mudou sozinha e o que se ganhou e se perdeu.", [
        ["EF04HI05", "Relacionar a ocupação do campo às intervenções na natureza e avaliar os resultados.", "Aponta um ganho e uma perda."],
        ["EF04HI02MESQ", "Entender a modificação da paisagem pelas ações humanas e naturais ao longo do tempo.", "Separa mudança humana de mudança natural."]], { dia: "Seg" }),
      A("Estudo do meio no entorno da escola: com a rosa dos ventos e uma ficha, a turma registra relevo, vegetação, água, construções e o que está cuidado ou degradado.", [
        ["EF04GE11", "Identificar características naturais e humanas da paisagem e a ação humana na conservação ou degradação.", "Registra um elemento natural, um humano e um problema."],
        ["EF04GE09", "Registrar em que direção cardeal fica cada elemento observado.", "Usa as direções na ficha."]], { dia: "Ter" }),
      A("Quantas combinações? Com 3 sementes e 4 canteiros, ou 3 camisetas e 4 bermudas, a turma desenha, faz tabela ou árvore e descobre jeitos rápidos de calcular trocando a ordem dos fatores.", [
        ["EF04MA08", "Resolver problemas simples de contagem combinando cada elemento de um grupo com os de outro.", "Organiza todas as combinações sem repetir."],
        ["EF04MA05", "Usar propriedades (trocar a ordem, decompor) para calcular.", "Mostra que 3 × 4 = 4 × 3 e usa isso."]], { dia: "Qua" }),
      A("Relatório da pesquisa: cada grupo escreve o relatório curto (pergunta, como pesquisou, o que descobriu, com uma tabela ou imagem, e conclusão), usando a pontuação para separar listas e o diálogo com o entrevistado.", [
        ["EF04LP21", "Planejar e produzir texto com base em pesquisa, com imagem ou tabela simples.", "O relatório tem pergunta, resultado e conclusão."],
        ["EF04LP05", "Usar ponto, vírgula em enumerações, dois-pontos e travessão no relato da entrevista.", "Pontua a lista e o diálogo."],
        ["EF35LP04", "Concluir algo que os dados mostram sem estar escrito.", "Faz inferência justificada."]], { dia: "Qui" }),
      A("Poemas da terra: ler poemas sobre plantar, a chuva e a terra, observar rimas e aliterações e criar um poema concreto em papel quadriculado no formato de uma semente ou de uma folha.", [
        ["EF35LP23", "Apreciar poemas observando rimas, aliterações e divisão dos versos.", "Aponta uma rima e uma aliteração."],
        ["EF04LP26", "Observar e criar poemas concretos, com a forma na página.", "A forma do poema combina com o sentido."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP02", "Ditado de 4 palavras com ai, ei, ou.", "Escreve certo."],
        ["EF04MA01", "Escrever por extenso 18.060.", "Escreve."],
        ["EF04CI10", "Gnômon e bússola apontam o mesmo norte?", "Explica."],
        ["EF04HI04", "O que muda quando um grupo deixa de ser nômade?", "Explica."],
        ["EF04GE01", "Uma cultura presente nas famílias da turma.", "Lembra com respeito."],
        ["EF04ER04", "Uma forma de expressar a espiritualidade.", "Dá exemplo com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Exposição e o mapa da cidade", atividades: [
      A("Preparar a exposição: cada grupo transforma o relatório em roteiro de fala (quem fala o quê, tempo de cada um) e prepara um cartaz com imagem e tabela.", [
        ["EF35LP20", "Expor trabalho com apoio de imagens e tabela, guiando-se por roteiro e planejando o tempo.", "Segue o roteiro e respeita o tempo."],
        ["EF04LP05", "Pontuar o roteiro para marcar pausas e perguntas.", "Usa a pontuação para ler melhor."]], { dia: "Seg" }),
      A("Dia das exposições: os grupos apresentam; a plateia anota a ideia principal de cada apresentação e faz uma pergunta.", [
        ["EF35LP18", "Escutar com atenção e formular perguntas pertinentes.", "Faz pergunta ligada ao tema."],
        ["EF35LP19", "Recuperar as ideias principais da exposição.", "Anota a ideia principal de cada grupo."],
        ["EF04HI02", "Ouvir e relacionar os marcos apresentados pelos grupos.", "Liga dois marcos na linha do tempo."]], { dia: "Ter" }),
      A("Mapa da cidade em quadrantes: sobre um mapa de Mesquita dividido em quadrados (linhas e colunas), a turma marca, com informações da escola e das famílias, espaços de sociabilidade e de cultura negra e indígena (rodas, quadras, terreiros com autorização, feiras, grupos culturais) e discute por que alguns são pouco conhecidos.", [
        ["EF04ERERMESQ02", "Mapear em matriz espaços de sociabilidade e resistência negra e indígena e discutir a visibilidade e o direito à cidade.", "Explica por que um espaço é importante e por que é pouco visível."],
        ["EF04GE01", "Valorizar a contribuição das culturas indígenas e afro-brasileiras à cultura local.", "Fala de cada espaço com respeito."],
        ["EF04MA16", "Localizar os espaços no mapa por linha e coluna.", "Registra a posição correta."]], { dia: "Qua" }),
      A("Calendários e celebrações: a turma completa o calendário da Lua do mês e descobre celebrações que dependem da Lua ou do Sol em diferentes tradições, conhecendo o rito e para que ele serve.", [
        ["EF04CI11", "Concluir o registro da Lua e relacionar ao calendário.", "Explica o ciclo de fases."],
        ["EF04ER02", "Identificar ritos e suas funções em diferentes tradições religiosas, sempre nomeando a tradição.", "Explica a função de um rito sem julgar."]], { dia: "Qui" }),
      A("Jogos com regras e esportes de rede e de invasão: experimentar, comparar o que têm em comum e criar estratégias em grupo (com o professor de Ed. Física); na sala, o grupo desenha uma jogada.", [
        ["EF35EF05", "Experimentar esportes de rede e de invasão e criar estratégias.", "Participa e propõe uma estratégia."],
        ["EF15AR02", "Desenhar a jogada explorando linha, forma e movimento.", "Usa linhas e setas para mostrar o movimento."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Corrigir 3 palavras com erro de regra.", "Corrige e explica."],
        ["EF35LP03", "Ideia central de um parágrafo do verbete.", "Resume."],
        ["EF04MA06", "Problema de proporção: 1 pacote tem 8 figurinhas; e 5 pacotes?", "Calcula."],
        ["EF04MA02", "Decompor 70.809.", "Decompõe."],
        ["EF04HI05", "Um ganho e uma perda quando se ocupa o campo.", "Lembra."],
        ["EF04GE11", "Um problema da paisagem em volta da escola.", "Lembra."],
        ["EF04CIMESQ01", "Saúde depende só de cada um?", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ ABRIL */
  if (P.abr) P.abr.sequencia = [
    { titulo: "Semana 1 · Laboratório de misturas", atividades: [
      A("Laboratório de misturas: água e areia, água e sal, água e óleo, café com leite. Prever, misturar, observar se dá para ver os componentes e registrar no relatório da turma.", [
        ["EF04CI01", "Identificar misturas pelas propriedades observáveis e reconhecer os componentes.", "Classifica a mistura e diz os componentes."],
        ["EF04LP21", "Registrar em relatório: previsão, procedimento, observação e conclusão, com tabela.", "O relatório separa previsão e resultado."]], { dia: "Seg" }),
      A("Problema real para a carta: a partir do estudo do meio, a turma escolhe um problema coletivo da escola ou do entorno, levanta argumentos e descobre quem pode resolver.", [
        ["EF04LP11", "Planejar a carta de reclamação: problema, opinião, argumentos, pedido e destinatário.", "Formula o problema e dois argumentos."],
        ["EF35LP04", "Perceber, nas fotos e na ficha do estudo do meio, causas que não estão escritas.", "Faz inferência justificada."]], { dia: "Ter" }),
      A("Balança de igualdades: com tampinhas em dois pratos, a turma mostra que somar ou tirar o mesmo número dos dois lados mantém o equilíbrio e descobre o número escondido em cartões-mistério.", [
        ["EF04MA14", "Mostrar que a igualdade se mantém ao somar ou subtrair o mesmo número dos dois lados.", "Explica com a balança."],
        ["EF04MA15", "Descobrir o número desconhecido que torna a igualdade verdadeira.", "Usa a operação inversa."]], { dia: "Qua" }),
      A("Teia do ambiente: cada criança é um elemento (árvore, rio, pássaro, pessoa, solo) ligado por barbante; o que acontece quando um elemento é retirado ou poluído?", [
        ["EF04GE04MESQ", "Compreender o equilíbrio do ambiente e como a ação humana contribui para destruí-lo.", "Explica o efeito de tirar um elemento."],
        ["EF04GE11", "Relacionar a teia às paisagens observadas no entorno.", "Dá exemplo do entorno."]], { dia: "Qui" }),
      A("Caminhos das mercadorias: de onde vêm os produtos da cantina e da feira? A turma marca no mapa os caminhos por estrada, rio e mar e compara meios de transporte de antes e de hoje, perguntando quem consegue usar cada um.", [
        ["EF04HI07", "Descrever a importância dos caminhos terrestres, fluviais e marítimos para o comércio.", "Explica por que um produto viaja por aquele caminho."],
        ["EF04HI06", "Identificar mudanças nos transportes e quem se adaptou ou ficou de fora.", "Aponta quem fica de fora de um meio de transporte."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP22", "Partes de um verbete.", "Lembra."],
        ["EF04MA06", "4 caixas com 12 ovos.", "Calcula."],
        ["EF04CI11", "Quanto tempo dura o ciclo da Lua?", "Lembra."],
        ["EF04HI01", "Quem faz a história?", "Explica."],
        ["EF04GE09", "Direção do nascer do Sol.", "Lembra."],
        ["EF04ER02", "Um rito e para que ele serve.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · A carta da turma e o poder público", atividades: [
      A("Volta ou não volta? O professor faz as demonstrações com calor (gelo que derrete e volta a congelar, chocolate que derrete, pão que torra, papel que queima) e a turma classifica e cronometra.", [
        ["EF04CI03", "Concluir que algumas mudanças por aquecimento e resfriamento são reversíveis e outras não.", "Classifica e justifica com o que viu."],
        ["EF04MA22", "Cronometrar quanto tempo leva para o gelo derreter.", "Registra início, fim e duração."]], { dia: "Seg" }),
      A("Escrita e revisão da carta: carta coletiva no quadro e depois em duplas; antes de afirmar algo, conferir a informação em fonte confiável; revisão de acentos e pontuação.", [
        ["EF04LP11", "Produzir a carta de reclamação com a estrutura do gênero.", "Tem problema, opinião, argumentos e pedido."],
        ["EF04LP04", "Acentuar paroxítonas terminadas em i(s), l, r, ão(s) (fácil, possível, órgão).", "Acentua as palavras da carta."],
        ["EF04LP05", "Usar vírgula no vocativo ('Senhor vereador, ...') e nas enumerações.", "Pontua o vocativo."],
        ["EF04CO08", "Conferir em mais de uma fonte se a informação da carta é verdadeira.", "Diz onde conferiu."]], { dia: "Ter" }),
      A("Restos iguais: distribuir tampinhas em grupos de 5 e de 3 e descobrir quais quantidades deixam o mesmo resto; registrar e procurar a regra.", [
        ["EF04MA12", "Investigar grupos de números com o mesmo resto na divisão.", "Descreve a regularidade (7, 12, 17...)."],
        ["EF04MA04", "Conferir a divisão com a multiplicação mais o resto.", "Confere."]], { dia: "Qua" }),
      A("Quem decide na cidade: o que faz a Prefeitura, a Câmara e os conselhos; quem são pessoas, inclusive lideranças negras e indígenas, que atuam pela garantia de direitos; visita (se a escola organizar), convidado ou sessão em vídeo público; simulação de sessão para votar a proposta da turma.", [
        ["EF04GE03", "Distinguir funções do poder público municipal e canais de participação.", "Diz quem faz as leis e quem executa."],
        ["EF04GE02MESQ", "Conhecer a Prefeitura e a Câmara por visita ou alternativa.", "Faz uma pergunta preparada."],
        ["EF04ERERMESQ01", "Identificar e registrar o protagonismo de lideranças negras e indígenas locais e nacionais na garantia de direitos.", "Conta o que a liderança fez, com fonte."]], { dia: "Qui" }),
      A("Tabela das mercadorias: com os dados da semana anterior, montar tabela de dupla entrada (produto × meio de transporte) e um gráfico de colunas; escrever a síntese.", [
        ["EF04MA27", "Analisar dados em tabela de dupla entrada e gráfico e produzir síntese.", "A síntese diz o que é mais e menos comum."],
        ["EF04HI07", "Relacionar os dados aos caminhos do comércio.", "Explica um caminho a partir da tabela."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado de 5 palavras do relatório.", "Aplica a regra."],
        ["EF04MA02", "Decompor 52.300 de dois jeitos.", "Decompõe."],
        ["EF04CI01", "Uma mistura em que não dá para ver os componentes.", "Lembra."],
        ["EF04HI06", "Quem fica de fora de um meio de transporte?", "Lembra."],
        ["EF04GE04MESQ", "O que acontece na teia se o rio é poluído?", "Explica."],
        ["EF04ER01", "Um rito da comunidade.", "Dá exemplo."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Poesia e cena", atividades: [
      A("Roda de poemas: ler com certa autonomia poemas com jogos de palavras, rimas e imagens poéticas; descobrir o efeito do ritmo e das metáforas ('o rio é uma cobra de prata').", [
        ["EF35LP27", "Ler e compreender textos em versos, explorando rimas, sons e imagens poéticas.", "Explica uma imagem poética."],
        ["EF35LP31", "Identificar efeitos de sentido de recursos rítmicos, sonoros e metáforas.", "Diz o efeito de uma metáfora."],
        ["EF35LP23", "Observar a divisão em versos e estrofes.", "Conta versos e estrofes."]], { dia: "Seg" }),
      A("Teatro na sala: ler uma cena curta marcando com cores as falas dos personagens e as rubricas; ensaiar e criar a voz e o movimento de cada personagem, discutindo como evitar estereótipos (com o professor de Arte).", [
        ["EF04LP27", "Identificar marcadores das falas das personagens e de cena.", "Diferencia fala de rubrica."],
        ["EF15AR22", "Criar movimento e voz para o personagem, discutindo estereótipos.", "Cria personagem sem caricatura."],
        ["EF15AR18", "Apreciar a cena dos colegas, aprendendo a ver e a ouvir.", "Comenta a cena com respeito."]], { dia: "Ter" }),
      A("Desafios do número escondido: cartões com as quatro operações (__ × 6 = 54; 120 − __ = 75) e a turma cria desafios para outra dupla, usando as propriedades para calcular rápido.", [
        ["EF04MA15", "Determinar o número desconhecido em igualdades com as quatro operações.", "Resolve e explica a estratégia."],
        ["EF04MA05", "Usar propriedades das operações para calcular.", "Decompõe ou troca a ordem para facilitar."]], { dia: "Qua" }),
      A("Arte e sagrado: observar imagens de templos, esculturas, pinturas e símbolos de diferentes tradições religiosas (incluindo as de matriz africana e indígena, nomeadas) e descrever formas, cores e materiais, sem hierarquizar.", [
        ["EF04ER05", "Identificar representações religiosas em expressões artísticas como parte da identidade das culturas.", "Descreve a obra e diz a qual tradição pertence."],
        ["EF15AR07", "Reconhecer onde a arte fica e quem a faz (museus, templos, artistas, artesãos).", "Diz onde a obra está e quem a fez."]], { dia: "Qui" }),
      A("Sarau da turma: declamar poemas, mostrar os poemas concretos e apresentar a cena; no pátio, uma dança popular de roda para encerrar (com o professor de Ed. Física).", [
        ["EF35LP28", "Declamar poemas com entonação, postura e interpretação.", "Declama com ritmo e expressão."],
        ["EF04LP26", "Expor os poemas concretos explicando a forma.", "Explica a forma escolhida."],
        ["EF35EF09", "Experimentar uma dança popular do Brasil, dizendo de onde vem.", "Participa e diz a origem."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP02", "Completar com ai, ei ou ou.", "Escreve certo."],
        ["EF04MA06", "Quantas carteiras em 5 fileiras de 6?", "Calcula."],
        ["EF04CI03", "Uma mudança que volta e uma que não volta.", "Lembra."],
        ["EF04HI05", "Um efeito da agricultura na natureza.", "Lembra."],
        ["EF04GE03", "Quem faz as leis no município?", "Lembra."],
        ["EF04CIMESQ01", "Uma coisa da saúde que depende da comunidade.", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 1º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita (a mesma de fevereiro, com outro texto e outras palavras): ler em silêncio e responder, inclusive à pergunta de inferência; ditado com regras e palavras frequentes.", [
        ["EF04LP01", "Ditado com regras de correspondência.", "Comparar com fevereiro e marcar o andamento."],
        ["EF35LP13", "Palavras frequentes irregulares.", "Comparar com fevereiro."],
        ["EF35LP03", "Ideia central do texto.", "Comparar com fevereiro."],
        ["EF35LP04", "Pergunta de inferência.", "Comparar com fevereiro."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática em estações: números até dezenas de milhar, decomposição, problemas com estimativa, multiplicação e número escondido.", [
        ["EF04MA01", "Estação dos números: ler, escrever e ordenar.", "Lê e ordena."],
        ["EF04MA02", "Estação da decomposição.", "Decompõe de dois jeitos."],
        ["EF04MA03", "Estação dos problemas com estimativa.", "Estima e confere."],
        ["EF04MA06", "Estação da arrumação retangular.", "Escreve a multiplicação."],
        ["EF04MA15", "Estação do número escondido.", "Usa a operação inversa."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: rosa dos ventos e bússola, misturas, linha do tempo, mapa de Mesquita e ritos.", [
        ["EF04CI10", "Achar o norte com a bússola e comparar com a rosa dos ventos.", "Indica as direções."],
        ["EF04CI01", "Classificar misturas.", "Classifica e explica."],
        ["EF04HI02", "Ordenar marcos na linha do tempo.", "Ordena e explica um."],
        ["EF04GE09", "Localizar elementos com as direções cardeais.", "Usa as direções."],
        ["EF04GE01MESQ", "Contornar Mesquita e nomear vizinhos.", "Nomeia."],
        ["EF04ER01", "Diferença entre rito e hábito.", "Explica com exemplo."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: cada criança folheia a ficha da família, o verbete, o relatório, a carta e os poemas, escolhe o trabalho de que mais se orgulha e diz o que aprendeu e o que quer aprender.", [
        ["EF04LP22", "Reler o próprio verbete.", "Reconhece o próprio avanço."],
        ["EF04HI01", "Rever a linha do tempo e as mudanças do bairro.", "Conta o que aprendeu."],
        ["EF15AR02", "Comentar os próprios desenhos e cartazes.", "Explica escolhas."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: a turma lê a carta enviada (e a resposta, se chegou), declama um poema para outra turma e conta o que aprendeu sobre a cidade.", [
        ["EF04LP11", "Ler a carta para outra turma.", "Lê com clareza."],
        ["EF04GE03", "Explicar a quem a carta foi enviada e por quê.", "Explica o papel do órgão."],
        ["EF35LP28", "Declamar um poema.", "Declama com expressão."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ MAIO */
  if (P.mai) P.mai.sequencia = [
    { titulo: "Semana 1 · Do campo à mesa", atividades: [
      A("De onde vem a merenda? A turma escolhe um alimento da merenda e descobre, com a merendeira e as embalagens, de onde vem, quem planta, como chega e onde é vendido; desenha o caminho no mapa.", [
        ["EF04GE04", "Reconhecer o que é do campo e da cidade e como um depende do outro (produtos, pessoas, informações).", "Explica uma dependência nos dois sentidos."],
        ["EF04GE09MESQ", "Identificar como o produto circula e é consumido no campo e na cidade.", "Diz por onde o produto passa até chegar à escola."]], { dia: "Seg" }),
      A("Escuta de fluência e leitura repetida: cada criança lê um minuto de um texto informativo sobre agricultura para o professor; depois, em duplas, leitura repetida do mesmo trecho e conversa sobre palavras e informações que o texto não diz com todas as letras.", [
        ["EF35LP01", "Ler em silêncio e depois em voz alta, com precisão, ritmo e entonação.", "Registrar palavras lidas por minuto e precisão; comparar em julho."],
        ["EF35LP05", "Descobrir pelo contexto o sentido de palavras do campo (estufa, colheita, adubo).", "Explica pela frase."],
        ["EF35LP04", "Inferir informações do texto.", "Justifica com pista."]], { dia: "Ter" }),
      A("Feira na sala: com encartes, a turma calcula preços de 2, 3, 5 e 10 unidades (proporcionalidade) e organiza tudo numa tabela de dupla entrada (produto × quantidade).", [
        ["EF04MA06", "Resolver problemas de multiplicação com a ideia de proporcionalidade.", "Usa o preço de 1 para achar o de vários."],
        ["EF04MA27", "Ler e escrever uma síntese da tabela de dupla entrada.", "Escreve duas conclusões corretas."]], { dia: "Qua" }),
      A("Cadeia alimentar da horta: com cartões de seres vivos da horta e do pátio, montar cadeias alimentares, começando pela planta e pelo Sol, e discutir a água que a horta usa.", [
        ["EF04CI04", "Construir cadeias alimentares simples, com o Sol como fonte de energia para as plantas.", "Começa pela planta e explica o papel do Sol."],
        ["EF04CIMESQ02", "Reconhecer a importância da água para a vida e a produção de alimentos.", "Explica o que acontece com a horta sem água."]], { dia: "Qui" }),
      A("Músicas do trabalho: ouvir cantos de trabalho do campo, cocos e cantigas de colheita de diferentes regiões (com origem indicada) e explorar ritmo, altura e intensidade (com o professor de Arte).", [
        ["EF15AR13", "Apreciar gêneros musicais e reconhecer a função da música no trabalho.", "Diz para que a música servia no trabalho."],
        ["EF15AR14", "Perceber e explorar ritmo, altura e intensidade.", "Acompanha o ritmo e varia a intensidade."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado de 5 palavras com regras contextuais.", "Aplica a regra."],
        ["EF35LP03", "Ideia central de um parágrafo sobre a horta.", "Resume."],
        ["EF04MA02", "Decompor 63.050.", "Decompõe."],
        ["EF04HI01", "Quem muda os lugares ao longo do tempo?", "Explica."],
        ["EF04GE09", "A horta fica a que direção da sala?", "Responde."],
        ["EF04ER02", "Um rito e sua função.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Trabalho no campo e na cidade", atividades: [
      A("Entrevista com trabalhadores do campo e da cidade (familiares, feirantes, merendeira, porteiro): preparar o roteiro, entrevistar e comparar tarefas, horários e ferramentas; conversar sobre como o campo foi ocupado e transformado.", [
        ["EF04GE07", "Comparar as características do trabalho no campo e na cidade.", "Aponta duas diferenças e uma semelhança."],
        ["EF35LP10", "Usar a entrevista como gênero oral, com perguntas e escuta.", "Faz perguntas abertas e escuta."],
        ["EF04HI05", "Relacionar o trabalho no campo às mudanças feitas na natureza.", "Dá um exemplo de mudança na natureza."]], { dia: "Seg" }),
      A("Texto da entrevista em parágrafos: cada parágrafo um assunto; trocar nomes repetidos por pronomes; revisar ortografia com o cartaz de regras e o mural de palavras.", [
        ["EF35LP09", "Organizar o texto em parágrafos por assunto.", "Cada parágrafo trata de um assunto."],
        ["EF35LP14", "Usar pronomes pessoais, possessivos e demonstrativos para não repetir.", "Troca repetições por pronomes adequados."],
        ["EF35LP07", "Revisar ortografia, concordância e pontuação.", "Corrige ao revisar."],
        ["EF04LP01", "Revisar a grafia pelas regras de correspondência.", "Corrige pela regra."],
        ["EF35LP13", "Conferir palavras frequentes do mural.", "Escreve de memória."]], { dia: "Ter" }),
      A("Volta ao começo: na calculadora, somar e depois subtrair o mesmo número, multiplicar e depois dividir; usar a ideia para achar valores que faltam nas contas da feira.", [
        ["EF04MA13", "Investigar com a calculadora as relações inversas entre adição e subtração.", "Explica por que volta ao número inicial."],
        ["EF04MA04", "Usar as relações entre as operações para calcular e conferir.", "Confere com a operação inversa."]], { dia: "Qua" }),
      A("A agricultura de Mesquita: com informações trazidas pela escola, fontes públicas e conversa com agricultores ou feirantes (se possível), a turma descobre o que se planta no município e marca no mapa áreas de produção agrícola.", [
        ["EF04GE07MESQ", "Conhecer as especificidades da agricultura do município.", "Cita um produto e quem produz."],
        ["EF04GE10MESQ", "Reconhecer e localizar espaços de produção agrícola do município.", "Marca no mapa com legenda."]], { dia: "Qui" }),
      A("Jogo ou esporte? Experimentar um jogo popular e um esporte com regras oficiais; comparar o que muda e criar uma regra nova para que todos participem (com o professor de Ed. Física).", [
        ["EF35EF06", "Diferenciar jogo e esporte e suas características.", "Explica uma diferença."],
        ["EF35EF02.RJ", "Criar e experimentar novas regras para a inclusão de todos.", "Propõe regra que inclui."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP01", "Ler de novo o trecho da semana passada para um colega.", "Lê com mais ritmo."],
        ["EF04MA06", "3 kg custam R$ 12; quanto custam 5 kg?", "Calcula."],
        ["EF04CI04", "Monte uma cadeia com capim, gafanhoto e sapo.", "Monta."],
        ["EF04HI01", "Uma mudança e uma permanência do bairro desde abril.", "Lembra."],
        ["EF04GE04", "Uma coisa que a cidade recebe do campo e uma que o campo recebe da cidade.", "Responde."],
        ["EF04ER01", "Um rito do cotidiano.", "Dá exemplo."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Receitas, transformações e verbetes", atividades: [
      A("Do trigo ao pão: etapas da produção, da plantação à padaria, e os meios de transporte que levam a farinha; comparar com o tempo em que tudo era feito perto de casa.", [
        ["EF04GE08", "Descrever produção (transformação da matéria-prima), circulação e consumo.", "Ordena as etapas e diz onde ocorre cada uma."],
        ["EF04HI06", "Identificar mudanças no transporte de mercadorias.", "Compara antes e hoje."]], { dia: "Seg" }),
      A("Experimento do pão: fatias em saquinhos com e sem umidade, no claro e no escuro, na geladeira e fora; observar por alguns dias e registrar em relatório com tabela.", [
        ["EF04CI02", "Testar e relatar transformações de materiais expostos a calor, frio, luz e umidade.", "Relaciona a condição à transformação."],
        ["EF04LP21", "Registrar o experimento em relatório com tabela.", "O relatório tem previsão, registro e conclusão."]], { dia: "Ter" }),
      A("Receita é algoritmo: alguém da comunidade ou da cozinha da escola ensina o preparo de um prato de origem africana ou indígena presente na cidade (com o nome da origem). A turma escreve os passos com repetições ('para cada porção, mexa 10 vezes'), grava um tutorial e calcula a receita em dobro e em triplo.", [
        ["EF04COMESQ01", "Descrever o processo cultural com sequência e repetições aninhadas.", "O algoritmo tem repetição dentro de repetição."],
        ["EF04LP12", "Planejar e produzir o tutorial da receita em vídeo ou áudio.", "O tutorial tem ingredientes, passos e dica."],
        ["EF04MA11", "Dobrar e triplicar as quantidades e observar as sequências de múltiplos.", "Completa a sequência de múltiplos."]], { dia: "Qua" }),
      A("Dicionário e enciclopédia: procurar 'fermento', 'massa', 'colheita' e escolher o sentido que serve ao texto; escrever o verbete de um alimento para a enciclopédia da turma, cuidando da concordância (as massas fermentadas).", [
        ["EF04LP03", "Localizar palavras no dicionário e escolher o significado mais adequado ao contexto.", "Escolhe o sentido certo e explica."],
        ["EF04LP22", "Produzir verbete de enciclopédia infantil.", "Tem título, definição e curiosidade."],
        ["EF04LP07", "Fazer concordar artigo, substantivo e adjetivo.", "Corrige grupos que não combinam."],
        ["EF35LP12", "Tirar dúvidas de grafia no dicionário.", "Consulta quando tem dúvida."]], { dia: "Qui" }),
      A("Comida que marca a vida: em muitas tradições, nascimento, casamento e despedida dos mortos têm ritos com alimentos partilhados. A turma conhece exemplos de tradições diferentes, nomeadas, e conversa sobre o sentido de partilhar.", [
        ["EF04ER03", "Caracterizar ritos de passagem (nascimento, casamento e morte) em diferentes grupos religiosos.", "Explica o sentido de um rito de passagem com respeito."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP09", "Separar um texto em parágrafos.", "Separa por assunto."],
        ["EF04LP05", "Pontuar uma fala com dois-pontos e travessão.", "Pontua."],
        ["EF04MA13", "Some 345 e depois subtraia 345.", "Explica."],
        ["EF04MA27", "Uma conclusão da tabela da feira.", "Escreve."],
        ["EF04HI05", "Um efeito do trabalho no campo na natureza.", "Lembra."],
        ["EF04GE07", "Uma diferença entre trabalho no campo e na cidade.", "Lembra."],
        ["EF04CIMESQ02", "Por que a horta precisa de água limpa?", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Indústria e consumo", atividades: [
      A("Indústria por perto: visita a uma indústria local (se a escola puder organizar) ou entrevista com quem trabalha em uma; antes, a turma busca informações com o professor e prepara perguntas.", [
        ["EF04GE08MESQ", "Visitar ou conhecer de perto uma indústria local.", "Faz uma pergunta preparada e registra a resposta."],
        ["EF35LP17", "Buscar e selecionar informações sobre a indústria com o apoio do professor.", "Seleciona informação útil."],
        ["EF04GE08", "Relacionar a indústria à transformação de matérias-primas.", "Diz qual matéria-prima é transformada."]], { dia: "Seg" }),
      A("Hora do conto: leitura autônoma de um conto sobre comida, feira ou campo; leitura em voz alta de um trecho escolhido, com ensaio antes.", [
        ["EF35LP21", "Ler textos literários de forma autônoma e dizer preferências.", "Diz por que gostou ou não."],
        ["EF35LP01", "Ler em voz alta com fluência o trecho ensaiado.", "Lê com ritmo e entonação."],
        ["EF35LP05", "Inferir o sentido de expressões do conto.", "Explica pelo contexto."]], { dia: "Ter" }),
      A("O que a turma consome: gráfico de colunas com os alimentos mais consumidos no lanche; olhar o código de barras das embalagens e descobrir que ele guarda dados em código para a máquina ler.", [
        ["EF04MA27", "Analisar dados em gráfico de colunas e escrever síntese.", "Escreve o que é mais e menos consumido."],
        ["EF04CO04", "Entender que o código de barras é uma forma de codificar dados para a máquina.", "Explica que as barras guardam números."],
        ["EF04MA06", "Calcular o total de embalagens consumidas por semana pela turma.", "Usa multiplicação."]], { dia: "Qua" }),
      A("Água que produz alimento: quanto de água é preciso para produzir alimentos? A turma calcula, com dados de fontes públicas trazidos pela escola, e discute por que as primeiras comunidades se fixaram perto de rios.", [
        ["EF04CIMESQ02", "Relacionar o uso e a preservação da água à produção de alimentos.", "Explica o cuidado com a água na produção."],
        ["EF04HI04", "Relacionar a fixação das primeiras comunidades à natureza (rios, terra fértil).", "Explica por que se fixaram perto da água."]], { dia: "Qui" }),
      A("Colagem com rótulos: a turma cria uma colagem com embalagens e rótulos sobre o caminho dos alimentos (com o professor de Arte).", [
        ["EF15AR04", "Experimentar a colagem como forma de expressão.", "Organiza a colagem com intenção."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Completar palavras com c/qu, g/gu.", "Aplica a regra."],
        ["EF35LP07", "Corrigir uma frase com erro de concordância e pontuação.", "Corrige."],
        ["EF04MA11", "Múltiplos de 6 até 60.", "Completa."],
        ["EF04CI04", "O papel do Sol na cadeia alimentar.", "Explica."],
        ["EF04HI06", "Como o pão chega à padaria hoje e antes?", "Compara."],
        ["EF04ER03", "Um rito de passagem e seu sentido.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ JUNHO */
  if (P.jun) P.jun.sequencia = [
    { titulo: "Semana 1 · Por que as pessoas migram?", atividades: [
      A("Por que as pessoas migram? A turma lista motivos (trabalho, estudo, família, guerra, seca, escravização forçada) em tempos e lugares diferentes e discute o que muda nos lugares onde as pessoas chegam, inclusive na nossa cidade.", [
        ["EF04HI09", "Identificar motivações das migrações em diferentes tempos e avaliar o papel da migração nos lugares de destino.", "Cita duas motivações e um efeito no destino."],
        ["EF04HI11", "Analisar se a migração trouxe mudanças para a sociedade onde a turma vive.", "Dá um exemplo do bairro ou da cidade."]], { dia: "Seg" }),
      A("Leitura de uma narrativa de migração (livro do acervo): cenário, personagens, narrador e o que o texto deixa perceber sobre os sentimentos de quem chega; leitura em voz alta de um trecho.", [
        ["EF35LP26", "Ler narrativas observando enredo, tempo, espaço, personagens e narrador.", "Identifica os elementos."],
        ["EF35LP04", "Inferir sentimentos e intenções não ditos.", "Justifica com pista."],
        ["EF35LP01", "Ler um trecho em voz alta com fluência.", "Lê com ritmo."]], { dia: "Ter" }),
      A("Mala de viagem: com 3 camisetas e 4 bermudas, quantas roupas? E com 2 mochilas? A turma desenha, faz árvore e tabela; depois, desafios de número escondido.", [
        ["EF04MA08", "Resolver problemas de contagem com combinações.", "Lista todas sem repetir."],
        ["EF04MA15", "Descobrir o número desconhecido numa igualdade.", "Usa a operação inversa."]], { dia: "Qua" }),
      A("A cozinha das migrações: pratos trazidos por diferentes grupos (com a origem nomeada); observar misturas dos ingredientes e o que o calor muda (o professor faz o que envolve fogo); discutir como o lugar de origem aparece na comida.", [
        ["EF04CI01", "Identificar misturas nos ingredientes e seus componentes.", "Diz os componentes da mistura."],
        ["EF04CI03", "Identificar mudanças reversíveis e não reversíveis no preparo.", "Classifica e justifica."],
        ["EF04HI03MESQ", "Relacionar a formação das culturas ao espaço ocupado (ingredientes do lugar de origem).", "Liga um ingrediente ao lugar de origem."]], { dia: "Qui" }),
      A("Lutas de matriz africana e indígena: capoeira e huka-huka (povos do Alto Xingu), com contexto, rituais de respeito e regras de segurança (com o professor de Ed. Física).", [
        ["EF35EF13", "Experimentar lutas de matriz africana e indígena.", "Participa respeitando as regras."],
        ["EF35EF15", "Identificar características das lutas e diferenciar luta de briga.", "Explica a diferença."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP02", "Escrever palavras com ditongo reduzido na fala.", "Escreve certo."],
        ["EF35LP09", "Dividir um texto em parágrafos.", "Divide."],
        ["EF04MA06", "Proporção: 2 pacotes = 16 balas; 6 pacotes?", "Calcula."],
        ["EF04MA03", "Problema: 1.250 pessoas chegaram e 380 partiram.", "Resolve."],
        ["EF04MA02", "Decompor 40.708 de dois jeitos.", "Decompõe."],
        ["EF04GE04", "Uma ligação entre campo e cidade.", "Lembra."],
        ["EF04ER03", "Um rito de passagem.", "Explica com respeito."],
        ["EF04CIMESQ02", "Água e produção de alimentos.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Quem formou o Brasil", atividades: [
      A("Painel dos povos que formaram o Brasil: povos indígenas (nomeados), portugueses, africanos de diferentes regiões trazidos à força e imigrantes de outros países; o que cada grupo trouxe para a língua, a comida, o trabalho e a música; lideranças negras e indígenas que resistiram e garantiram direitos, com fonte.", [
        ["EF04HI10", "Analisar os fluxos populacionais e suas contribuições para a sociedade brasileira.", "Cita a contribuição de dois povos."],
        ["EF04ERERMESQ01", "Identificar e documentar o protagonismo de lideranças negras e indígenas, locais e nacionais.", "Conta a trajetória de uma liderança com respeito e fonte."]], { dia: "Seg" }),
      A("Narrativa de chegada: cada criança cria uma narrativa ficcional de alguém que chega a uma nova cidade, com cenário, conflito, resolução e diálogos com travessão; revisão de pronomes e de palavras com ditongo.", [
        ["EF35LP25", "Criar narrativa ficcional com detalhes, sequência de eventos e marcadores de tempo, espaço e fala.", "Tem conflito e resolução."],
        ["EF35LP08", "Usar pronomes e conectivos (depois, porque, mas) para dar coesão.", "Usa conectivos variados."],
        ["EF04LP05", "Pontuar diálogos com dois-pontos e travessão.", "Pontua as falas."],
        ["EF04LP02", "Escrever certo palavras com ditongo que a fala reduz.", "Escreve peixe, beijo, outro."]], { dia: "Ter" }),
      A("Qual sai mais? Sorteios com bolinhas de cores em quantidades diferentes: prever, sortear, registrar e explicar; balança de igualdades com os resultados.", [
        ["EF04MA26", "Identificar o resultado com mais chance, sem usar frações.", "Explica pela quantidade de bolinhas."],
        ["EF04MA14", "Manter a igualdade somando ou subtraindo o mesmo dos dois lados.", "Mantém o equilíbrio."]], { dia: "Qua" }),
      A("Territórios indígenas e quilombolas: ler mapas oficiais, conhecer um povo indígena e uma comunidade quilombola pelo nome e discutir por que a demarcação é um direito; com informações da escola, territórios e características étnico-culturais de Mesquita.", [
        ["EF04GE06", "Identificar territórios étnico-culturais e reconhecer a legitimidade da demarcação.", "Explica por que o território é um direito."],
        ["EF04GE06MESQ", "Identificar territórios do município com suas características étnico-culturais.", "Cita um lugar e sua importância."]], { dia: "Qui" }),
      A("Brincadeiras, histórias e patrimônio de diferentes matrizes: brinquedos e brincadeiras indígenas e africanas (com o povo ou a região de origem) e a conversa sobre o que é patrimônio cultural (com o professor de Arte).", [
        ["EF15AR24", "Experimentar brinquedos, brincadeiras e histórias de diferentes matrizes.", "Brinca e diz a origem."],
        ["EF15AR25", "Valorizar o patrimônio cultural material e imaterial, com suas matrizes indígenas e africanas.", "Explica por que é patrimônio."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado de 5 palavras da narrativa.", "Aplica a regra."],
        ["EF35LP03", "Ideia central da narrativa lida.", "Resume."],
        ["EF35LP01", "Reler em voz alta o trecho da segunda-feira passada.", "Lê com fluência."],
        ["EF04MA08", "Quantas combinações com 2 sucos e 3 lanches?", "Calcula."],
        ["EF04MA01", "Ler e escrever a população de dois municípios do Rio de Janeiro.", "Lê e escreve."],
        ["EF04GE09", "Para que direção fica o Rio de Janeiro a partir de Mesquita?", "Responde."],
        ["EF04CI01", "Uma mistura da cozinha.", "Lembra."],
        ["EF04HI09", "Uma motivação para migrar.", "Lembra."],
        ["EF04ER02", "Um rito e sua função.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Mesquita, o Rio e o Brasil", atividades: [
      A("Encaixe dos territórios: distrito, município, estado e grande região, com mapas em escalas diferentes; de que estados e regiões vieram as famílias que migraram para cá (quem quiser contar).", [
        ["EF04GE05", "Distinguir unidades político-administrativas, fronteiras e hierarquia, localizando os lugares de vivência.", "Ordena do menor ao maior e localiza."],
        ["EF04HI11", "Relacionar a migração interna às mudanças na cidade.", "Dá exemplo."]], { dia: "Seg" }),
      A("O que dizem sobre a Baixada? A turma compara uma notícia de fora com relatos de moradores, confere quem publicou e com que intenção, identifica estereótipos e prepara um debate sobre um tema da comunidade, com argumentos e respeito aos jeitos de falar.", [
        ["EF35LP15", "Opinar e defender ponto de vista sobre tema da escola ou da comunidade com argumentos.", "Defende com argumento e escuta o outro."],
        ["EF04COMESQ02", "Avaliar a confiabilidade de fontes sobre a Baixada e combater estereótipos.", "Diz quem produziu e identifica um estereótipo."],
        ["EF35LP11", "Respeitar as variedades da fala no debate.", "Não corrige nem ri do jeito de falar."]], { dia: "Ter" }),
      A("Restos iguais: distribuir objetos em grupos de 4 e descobrir quais quantidades sobram 1; escrever igualdades com números escondidos.", [
        ["EF04MA12", "Investigar grupos de números com o mesmo resto.", "Descreve a regra."],
        ["EF04MA15", "Achar o número desconhecido.", "Resolve e explica."]], { dia: "Qua" }),
      A("Muitos nomes para o sagrado: roda de conversa sobre como as pessoas da comunidade chamam e representam o sagrado (quem quiser contar), sem hierarquizar e respeitando quem não tem religião.", [
        ["EF04ER06", "Identificar nomes, significados e representações de divindades no contexto familiar e comunitário.", "Fala com respeito das diferentes representações."]], { dia: "Qui" }),
      A("Teatro de chegada: ler um texto dramático curto, perceber que ele é escrito para ser encenado (falas, rubricas) e improvisar em grupo a cena de uma família que chega à cidade (com o professor de Arte).", [
        ["EF35LP24", "Identificar funções e organização do texto dramático.", "Explica para que servem as rubricas."],
        ["EF15AR20", "Experimentar improvisação teatral colaborativa.", "Contribui com a cena do grupo."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP02", "Ditado com ai, ei, ou.", "Escreve certo."],
        ["EF35LP25", "Uma parte da sua narrativa: qual era o conflito?", "Lembra."],
        ["EF04MA26", "Qual cor tem mais chance de sair?", "Explica."],
        ["EF04CI03", "Uma mudança que não volta atrás na cozinha.", "Lembra."],
        ["EF04HI10", "Uma contribuição de um povo para o Brasil.", "Lembra."],
        ["EF04HI01", "O que a migração mudou e o que permaneceu na cidade?", "Explica."],
        ["EF04GE06", "Por que a demarcação é um direito?", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · A pesquisa da turma e a tecnologia que cuida", atividades: [
      A("Tecnologia que cuida: tratamento de água e de esgoto, reflorestamento, energia solar. Para que servem, quem se beneficia e o que a cidade pode fazer.", [
        ["EF04GE05MESQ", "Valorizar o uso da técnica e da tecnologia para conservar o ambiente e a qualidade de vida.", "Explica o benefício de uma tecnologia."],
        ["EF04CIMESQ02", "Relacionar o tratamento da água à vida e à produção de alimentos.", "Explica por que tratar a água."]], { dia: "Seg" }),
      A("Pesquisa da turma: formulário anônimo sobre a origem das famílias e dos avós (estado ou país), combinando antes como os dados serão guardados e usados; tabela e conclusões sobre a migração na turma.", [
        ["EF04CO07", "Demonstrar postura ética na coleta, guarda e uso dos dados.", "Respeita o anonimato e explica o combinado."],
        ["EF04MA27", "Organizar os dados em tabela e escrever a síntese.", "A síntese bate com a tabela."],
        ["EF04HI11", "Analisar as mudanças associadas à migração na turma e na cidade.", "Tira uma conclusão."]], { dia: "Ter" }),
      A("Cálculo esperto com os dados da pesquisa: somar os totais trocando a ordem, decompondo e conferindo com a operação inversa.", [
        ["EF04MA05", "Usar propriedades das operações para calcular.", "Escolhe um jeito rápido e explica."],
        ["EF04MA04", "Conferir com a operação inversa.", "Confere."]], { dia: "Qua" }),
      A("Poemas de saudade e de chegada: ler poemas sobre a terra natal e a cidade nova, observar rimas e divisão dos versos, ensaiar e declamar; atenção aos acentos das palavras do poema.", [
        ["EF35LP23", "Apreciar poemas observando rimas e divisão em versos e estrofes.", "Aponta rimas e estrofes."],
        ["EF35LP28", "Declamar com entonação, postura e interpretação.", "Declama com expressão."],
        ["EF04LP04", "Acentuar paroxítonas do poema (saudável, possível).", "Acentua corretamente."]], { dia: "Qui" }),
      A("Carta ao jornal do bairro: a turma escolhe um problema ambiental da cidade e escreve carta de reclamação com proposta de solução, revisando a concordância do verbo e a ortografia.", [
        ["EF04LP11", "Produzir carta de reclamação com problema, opinião, argumentos e proposta.", "Tem argumento e proposta."],
        ["EF04LP06", "Revisar a concordância verbal.", "Corrige verbos."],
        ["EF35LP07", "Revisar ortografia e pontuação.", "Corrige ao revisar."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Corrigir 3 palavras do rascunho.", "Corrige e explica."],
        ["EF35LP13", "Ditado relâmpago do mural.", "Escreve de memória."],
        ["EF04MA12", "Quais números deixam resto 1 na divisão por 4?", "Responde."],
        ["EF04HI09", "Uma motivação para migrar.", "Lembra."],
        ["EF04GE05", "Do menor ao maior: Brasil, Mesquita, Sudeste, Rio de Janeiro.", "Ordena."],
        ["EF04ER06", "Respeito às diferentes formas de chamar o sagrado.", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ JULHO */
  if (P.jul) P.jul.sequencia = [
    { titulo: "Semana 1 · Formas, áreas e a maquete", atividades: [
      A("Caixas que viram prédios: montar prismas e pirâmides a partir de planificações, contar faces, vértices e arestas numa tabela e começar a maquete coletiva da cidade (com o professor de Arte).", [
        ["EF04MA17", "Associar prismas e pirâmides às planificações e comparar atributos.", "Associa e completa a tabela."],
        ["EF15AR05", "Criar coletivamente em artes visuais, explorando espaços da escola.", "Colabora com o grupo."]], { dia: "Seg" }),
      A("Área em pixels: desenhar figuras na malha, contar a área em quadradinhos e metades, achar figuras diferentes com a mesma área e transformá-las em imagem codificada (1 = pintado, 0 = em branco).", [
        ["EF04MA21", "Medir e comparar áreas em malha quadriculada.", "Mostra duas figuras de formatos diferentes com a mesma área."],
        ["EF04CO05", "Codificar uma imagem em pixels (0 e 1).", "O colega reconstrói a imagem pelo código."]], { dia: "Ter" }),
      A("Narrativas de diferentes tradições: leitura de mitos de criação e narrativas sagradas de tradições diferentes (indígenas, africanas, judaico-cristãs e outras, nomeadas), com leitura fluente em voz alta e conversa sobre o respeito às ideias de cada tradição.", [
        ["EF35LP26", "Ler narrativas observando enredo, personagens e narrador.", "Identifica os elementos."],
        ["EF35LP01", "Ler em voz alta com fluência.", "Lê com ritmo e entonação."],
        ["EF04ER07", "Reconhecer e respeitar as ideias de divindades de diferentes tradições.", "Fala das narrativas sem dizer qual é a certa."]], { dia: "Qua" }),
      A("Maquete da cidade: campo e cidade ligados por estradas e rios, a horta e o parque com uma cadeia alimentar representada e uma placa com o que mudou na cidade ao longo do tempo.", [
        ["EF04GE04", "Representar a interdependência do campo e da cidade.", "Mostra um fluxo entre campo e cidade."],
        ["EF04CI04", "Representar uma cadeia alimentar do lugar.", "Explica a cadeia na maquete."],
        ["EF04HI01", "Mostrar mudanças e permanências da cidade.", "Explica uma mudança."]], { dia: "Qui" }),
      A("Ginástica em grupo: equilíbrios, saltos e giros combinados numa pequena apresentação coletiva, planejada e ensaiada (com o professor de Ed. Física).", [
        ["EF35EF07", "Experimentar combinações de elementos da ginástica geral.", "Executa a combinação."],
        ["EF35EF08", "Planejar estratégias para a apresentação coletiva.", "Propõe solução para um desafio do grupo."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado de 5 palavras.", "Aplica a regra."],
        ["EF35LP07", "Revisar uma frase.", "Corrige."],
        ["EF04MA06", "4 fileiras de 9 cadeiras.", "Calcula."],
        ["EF04CI02", "O que aconteceu com o pão no escuro e úmido?", "Lembra."],
        ["EF04HI11", "Uma mudança trazida pela migração.", "Lembra."],
        ["EF04GE06MESQ", "Um território com característica étnico-cultural em Mesquita.", "Lembra com respeito."],
        ["EF04ER03", "Um rito de passagem.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Revisão e avaliação do 2º bimestre", tipo: "avaliacao", atividades: [
      A("Escuta de fluência (a mesma de maio, com outro texto) e sondagem de escrita: ler um minuto em voz alta, responder a uma pergunta de inferência e escrever um parágrafo revisado.", [
        ["EF35LP01", "Leitura em voz alta de um minuto.", "Comparar com maio e marcar o andamento."],
        ["EF35LP04", "Pergunta de inferência.", "Comparar com abril."],
        ["EF04LP01", "Ditado com regras.", "Comparar com abril."],
        ["EF35LP13", "Palavras frequentes.", "Comparar."],
        ["EF35LP07", "Parágrafo revisado.", "Revisa ortografia e concordância."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática: decomposição, proporção, operações inversas, combinações, chances e planificações.", [
        ["EF04MA02", "Estação da decomposição.", "Decompõe."],
        ["EF04MA06", "Estação da proporção.", "Resolve."],
        ["EF04MA13", "Estação da calculadora.", "Explica a operação inversa."],
        ["EF04MA08", "Estação das combinações.", "Lista todas."],
        ["EF04MA26", "Estação do sorteio.", "Explica a chance."],
        ["EF04MA17", "Estação das planificações.", "Associa."],
        ["EF04MA03", "Estação dos problemas de adição e subtração.", "Resolve."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: cadeia alimentar, transformações dos materiais, migrações, campo e cidade, territórios e ritos.", [
        ["EF04CI04", "Montar uma cadeia alimentar.", "Monta e explica."],
        ["EF04CI02", "Explicar uma transformação.", "Explica."],
        ["EF04HI09", "Uma motivação para migrar.", "Explica."],
        ["EF04HI10", "Contribuição de um povo.", "Explica."],
        ["EF04GE04", "Campo e cidade.", "Explica."],
        ["EF04GE06", "Territórios indígenas e quilombolas.", "Explica."],
        ["EF04ER02", "Um rito e sua função.", "Explica com respeito."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: a entrevista, o relatório do pão, a narrativa, a carta e a maquete; cada criança escolhe um trabalho e diz o que aprendeu e o que quer melhorar.", [
        ["EF35LP25", "Reler a própria narrativa.", "Reconhece o avanço."],
        ["EF04HI01", "Rever as mudanças da cidade na maquete.", "Conta o que aprendeu."],
        ["EF15AR05", "Rever a criação coletiva da maquete e dialogar sobre ela.", "Explica escolhas do grupo."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Mostra do semestre: a maquete, os poemas declamados e os tutoriais para outra turma; a turma explica o caminho do alimento e as histórias de chegada.", [
        ["EF35LP28", "Declamar um poema.", "Declama com expressão."],
        ["EF04GE05", "Explicar onde fica Mesquita no estado, na região e no Brasil.", "Explica o encaixe."],
        ["EF04MA21", "Mostrar figuras com a mesma área.", "Explica."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ AGOSTO */
  if (P.ago) P.ago.sequencia = [
    { titulo: "Semana 1 · Do mensageiro ao celular", atividades: [
      A("Linha do tempo da comunicação: contadores de histórias e griôs, cartas, jornal impresso, rádio, TV, internet. Com imagens e relatos de avós e vizinhos, a turma ordena os meios, discute quem tinha acesso a cada um e o que mudou na vida das pessoas.", [
        ["EF04HI08", "Identificar as transformações dos meios de comunicação e o que significaram para diferentes grupos.", "Ordena os meios e diz quem tinha acesso."],
        ["EF04HI07MESQ", "Perceber grandes mudanças na vida das pessoas ao longo dos anos.", "Compara a vida dos avós com a sua."]], { dia: "Seg" }),
      A("Leitura de notícias: a turma lê notícias curtas de jornal infantil, acha a ideia central de cada uma, descobre o que a notícia dá a entender sem dizer e marca as palavras que substituem o nome do personagem principal (ele, o garoto, o estudante).", [
        ["EF35LP03", "Identificar a ideia central da notícia.", "Resume em uma frase."],
        ["EF35LP04", "Inferir informações implícitas.", "Justifica com pista do texto."],
        ["EF35LP06", "Identificar sinônimos e pronomes que retomam um nome ao longo do texto.", "Liga a palavra ao nome que ela retoma."],
        ["EF35LP05", "Inferir o sentido de palavras pelo contexto.", "Explica pela frase."]], { dia: "Ter" }),
      A("Pesquisa com as famílias: por onde sua família recebe notícias? A turma decide as perguntas (categorias e números), coleta, organiza em tabela e faz gráfico de colunas, à mão e, se houver, no computador.", [
        ["EF04MA28", "Fazer pesquisa com variáveis categóricas e numéricas e organizar em tabela e gráfico.", "A tabela e o gráfico batem com os dados."],
        ["EF04MA15", "Descobrir o número que falta nas somas da tabela.", "Usa a operação inversa."]], { dia: "Qua" }),
      A("O que é uma célula? Observar, com lupa ou microscópio (ou imagens), a casca da cebola e a pele de uma folha; desenhar o que viu e montar um relatório com desenho, legenda e tabela do que foi observado.", [
        ["EF04CIMESQ03", "Conceituar e identificar o que é uma célula.", "Explica que os seres vivos são formados por células."],
        ["EF04LP24", "Reproduzir tabelas e diagramas em relatórios de observação.", "O relatório tem desenho com legenda e tabela."]], { dia: "Qui" }),
      A("Arte digital para o jornal: fotos da escola, animação simples ou cartaz digital, com a ferramenta que a escola tiver (celular, computador ou tablet); cada grupo escolhe uma ferramenta e conta por que escolheu (com o professor de Arte).", [
        ["EF15AR26", "Explorar tecnologias e recursos digitais na criação artística.", "Usa um recurso digital com intenção."],
        ["EF04CO06", "Usar ferramentas computacionais para criar conteúdo (texto, imagem, áudio, vídeo).", "Escolhe a ferramenta adequada e cria o conteúdo."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado de 5 palavras com regras contextuais.", "Aplica a regra."],
        ["EF35LP13", "Ditado relâmpago do mural.", "Escreve de memória."],
        ["EF04MA02", "Decompor 70.305.", "Decompõe."],
        ["EF04MA06", "Proporção: 3 jornais custam R$ 6; e 7?", "Calcula."],
        ["EF04CI04", "Montar uma cadeia alimentar do rio.", "Monta."],
        ["EF04GE06", "Um território indígena ou quilombola e por que é um direito.", "Explica."],
        ["EF04ER06", "Respeito às diferentes formas de chamar o sagrado.", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Notícia e entrevista", atividades: [
      A("Jornal falado: ouvir trechos de um jornal de rádio e de uma entrevista; observar o roteiro, a fala do repórter e a do entrevistado e reescrever falas em discurso direto e indireto (Ela disse: \"...\" / Ela disse que...).", [
        ["EF04LP17", "Conhecer o jornal falado e a entrevista e planejar o roteiro da turma.", "O roteiro tem abertura, notícias e encerramento."],
        ["EF35LP10", "Identificar características do jornal falado e da entrevista.", "Diz como o repórter fala."],
        ["EF35LP30", "Diferenciar discurso direto e indireto e o efeito dos verbos de dizer (afirmou, reclamou).", "Transforma uma fala de um jeito no outro."],
        ["EF35LP11", "Perceber as variedades da fala de locutores e entrevistados de regiões diferentes, sem preconceito.", "Descreve a diferença sem rir ou corrigir."]], { dia: "Seg" }),
      A("Oficina de palavras do jornal: reportagem, perigoso, beleza, organizar, analisar. A turma descobre a família de palavras, escreve as derivadas com -agem, -oso, -eza, -izar/-isar e confere no dicionário; ditado com regras e palavras do mural.", [
        ["EF04LP08", "Escrever palavras derivadas com -agem, -oso, -eza, -izar/-isar.", "Escreve a derivada correta."],
        ["EF35LP12", "Consultar o dicionário para tirar dúvida de grafia.", "Consulta quando tem dúvida."],
        ["EF04LP03", "Escolher no dicionário o significado que serve à notícia.", "Escolhe o sentido certo."],
        ["EF04LP01", "Grafar pelas regras de correspondência.", "Aplica a regra."],
        ["EF04LP02", "Escrever palavras com ditongo.", "Escreve certo."],
        ["EF35LP13", "Memorizar palavras de uso frequente.", "Escreve de memória."]], { dia: "Ter" }),
      A("Distribuir o jornal: 240 exemplares para 12 turmas; 96 páginas em cadernos de 8. A turma resolve divisões de repartir e de medir, estimando antes e conferindo depois.", [
        ["EF04MA07", "Resolver problemas de divisão (repartir e medir) com divisor de até dois algarismos.", "Estima, resolve e confere."],
        ["EF04MA11", "Usar múltiplos para estimar o quociente.", "Usa a tabuada como apoio."]], { dia: "Qua" }),
      A("Da escrita em pedra ao celular: como as primeiras comunidades guardavam e passavam informação (pinturas rupestres, como as da Serra da Capivara, no Piauí, tradição oral, primeiras escritas) e o que disso permanece hoje; como cada nova tecnologia mudou a sociedade.", [
        ["EF04HI04MESQ", "Compreender a influência das antigas comunidades na sociedade atual.", "Dá um exemplo do que permanece."],
        ["EF04HI06MESQ", "Usar as tecnologias para discutir transformações na sociedade.", "Explica o que uma tecnologia mudou."]], { dia: "Qui" }),
      A("Danças do Brasil e do mundo: experimentar uma dança popular, uma de matriz africana e uma de matriz indígena (com o povo ou a origem nomeada), comparando ritmo, espaço e gestos (com o professor de Ed. Física).", [
        ["EF35EF10", "Comparar elementos comuns e diferentes de danças populares e de matriz indígena e africana.", "Aponta uma semelhança e uma diferença."],
        ["EF35EF11", "Usar estratégias para executar os passos.", "Executa e ajuda o colega."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP01", "Leitura em voz alta de uma notícia curta.", "Lê com fluência."],
        ["EF04LP05", "Pontuar a fala do entrevistado.", "Pontua."],
        ["EF04MA01", "Ler e escrever números da pesquisa.", "Lê e escreve."],
        ["EF04CIMESQ03", "O que é uma célula?", "Explica."],
        ["EF04HI08", "Um meio de comunicação e quem tinha acesso.", "Lembra."],
        ["EF04GE09", "Em que direção fica a banca de jornal da escola?", "Responde."],
        ["EF04ER02", "Um rito e sua função.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Mapas, horários e histórias", atividades: [
      A("Muitos mapas: político, rodoviário, de bairro, digital e mapa feito por um povo indígena (cartografia indígena, com o povo nomeado). Quem fez, para quê, o que mostra e o que não mostra. Depois, cada criança faz o mapa simples do caminho de uma notícia do bairro.", [
        ["EF04GE10", "Comparar tipos de mapas, seus elaboradores e finalidades.", "Diz quem fez e para que serve."],
        ["EF04GE11MESQ", "Ler, interpretar e representar o espaço em mapa simples.", "O mapa tem título, legenda e orientação."],
        ["EF04GE09", "Usar as direções cardeais no mapa.", "Orienta o mapa."]], { dia: "Seg" }),
      A("Leitura de um conto em primeira pessoa e outro em terceira: cenário, personagem central, conflito, resolução e quem conta a história; leitura em voz alta de um trecho ensaiado.", [
        ["EF35LP29", "Identificar cenário, personagem, conflito, resolução e ponto de vista (1ª e 3ª pessoa).", "Diz quem conta a história em cada conto."],
        ["EF35LP21", "Ler textos literários de forma autônoma.", "Diz por que gostou."],
        ["EF35LP01", "Ler um trecho com fluência.", "Lê com ritmo e entonação."]], { dia: "Ter" }),
      A("A grade do jornal falado: cada bloco tem início, término e duração; calcular quanto tempo dura o programa e quanto falta para o fim, em horas, minutos e segundos.", [
        ["EF04MA22", "Ler e registrar intervalos de tempo em horas, minutos e segundos.", "Calcula a duração."],
        ["EF04MA15", "Achar o tempo que falta numa igualdade.", "Resolve."]], { dia: "Qua" }),
      A("Culturas no nosso lugar: comidas, palavras, músicas, festas e nomes de ruas do bairro que vêm de culturas diferentes (indígenas, afro-brasileiras, de outras regiões, de outros países), e as formas de expressão da espiritualidade presentes na comunidade (cantos, orações, gestos, meditação), sempre com a tradição nomeada e só com quem quiser contar. A turma faz um painel em grupos que trocam descobertas.", [
        ["EF04GE01", "Selecionar elementos de distintas culturas nos lugares de vivência e valorizar sua contribuição.", "Cita elementos de duas culturas e diz de onde vêm."],
        ["EF04HI10", "Relacionar esses elementos aos fluxos populacionais.", "Liga o elemento ao povo que o trouxe."],
        ["EF04GE13MESQ", "Colaborar e trocar experiências entre grupos.", "Compartilha e escuta o outro grupo."],
        ["EF04ER04", "Identificar formas de expressão da espiritualidade em diferentes tradições.", "Fala com respeito e sem hierarquizar."]], { dia: "Qui" }),
      A("Vinheta do jornal falado: explorar sons do corpo, de objetos e da natureza, registrar a vinheta numa partitura inventada (desenhos e símbolos) e gravar (com o professor de Arte).", [
        ["EF15AR15", "Explorar fontes sonoras do corpo, da natureza e de objetos.", "Usa fontes sonoras variadas."],
        ["EF15AR16", "Registrar a música em partitura criativa e em áudio.", "O colega toca pela partitura."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP08", "Escrever 3 derivadas com -eza e -oso.", "Escreve."],
        ["EF35LP07", "Revisar uma frase da notícia.", "Corrige."],
        ["EF04MA07", "Repartir 84 jornais entre 7 turmas.", "Resolve."],
        ["EF04MA03", "Resolver um problema de adição e subtração com os dados da pesquisa.", "Resolve."],
        ["EF04CI04", "Papel do Sol na cadeia alimentar.", "Explica."],
        ["EF04HI01", "Uma mudança e uma permanência na comunicação do bairro.", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · O jornal da turma", atividades: [
      A("Cartas de leitores: ler cartas de reclamação publicadas em jornais e revistas infantis (quem escreve, para quem, qual o problema, que solução pede); a turma escreve cartas ao próprio jornal sobre um problema da escola e uma resposta do editor.", [
        ["EF04LP10", "Ler e compreender cartas de reclamação.", "Identifica o problema e o pedido."],
        ["EF04LP11", "Produzir carta de reclamação com argumentos.", "Tem argumento e proposta."],
        ["EF35LP15", "Defender ponto de vista com argumentos.", "Argumenta com respeito."]], { dia: "Seg" }),
      A("Escrever a notícia: título, lide (o quê, quem, quando, onde), parágrafos e fala de entrevistado; revisão em duplas com lista de conferência (parágrafo, pronomes, concordância, pontuação, ortografia).", [
        ["EF35LP09", "Organizar a notícia em parágrafos.", "Cada parágrafo tem um assunto."],
        ["EF35LP08", "Usar pronomes e conectivos para dar coesão.", "Evita repetições."],
        ["EF35LP14", "Usar pronomes pessoais, possessivos e demonstrativos.", "Usa com sentido."],
        ["EF04LP06", "Revisar a concordância verbal.", "Corrige o verbo."],
        ["EF04LP07", "Revisar a concordância nominal.", "Corrige artigo e adjetivo."],
        ["EF35LP07", "Revisar ortografia e pontuação.", "Corrige ao revisar."],
        ["EF04LP05", "Pontuar a notícia e as falas (dois-pontos, travessão, aspas).", "Pontua corretamente."]], { dia: "Ter" }),
      A("Logotipo do jornal: criar o logo com dobradura e malha, usando simetria; procurar ângulos retos e não retos nas letras e nas figuras com o esquadro ou a dobra de papel.", [
        ["EF04MA19", "Reconhecer simetria de reflexão e usá-la no desenho.", "Desenha a metade simétrica."],
        ["EF04MA18", "Reconhecer ângulos retos e não retos com dobraduras ou esquadros.", "Classifica os ângulos."]], { dia: "Qua" }),
      A("Lançamento do jornal: apresentação do jornal mural e do jornal falado para outra turma, com roteiro, tempo combinado e cartazes; a plateia faz perguntas e anota as ideias principais. Um grupo grava o tutorial \"como fazer um jornal mural\".", [
        ["EF35LP20", "Expor o trabalho com roteiro, recursos visuais e tempo planejado.", "Segue o roteiro e fala para a plateia."],
        ["EF35LP18", "Escutar apresentações e fazer perguntas pertinentes.", "Faz pergunta ligada ao tema."],
        ["EF35LP19", "Recuperar as ideias principais de uma apresentação.", "Anota duas ideias principais."],
        ["EF04LP12", "Produzir tutorial em vídeo ou áudio.", "O tutorial tem materiais e passos."]], { dia: "Qui" }),
      A("Dança para todos: a turma lembra situações de preconceito nas danças e brincadeiras (\"isso é coisa de menina\", rir de quem erra) e cria regras novas para que todos dancem e joguem (com o professor de Ed. Física).", [
        ["EF35EF12", "Identificar injustiça e preconceito nas danças e práticas corporais e discutir alternativas.", "Propõe uma alternativa."],
        ["EF35EF03.RJ", "Criar regras novas para a inclusão de todos no esporte.", "A regra inclui."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Corrigir 3 palavras da notícia.", "Corrige e explica a regra."],
        ["EF35LP04", "Uma pergunta de inferência sobre uma carta de leitor.", "Responde com pista."],
        ["EF04MA06", "Proporção: 2 páginas por notícia; 9 notícias?", "Calcula."],
        ["EF04HI08", "Um meio de comunicação que mudou a vida das famílias.", "Explica."],
        ["EF04GE11MESQ", "Ler o mapa simples de um colega.", "Lê e explica."],
        ["EF04MA28", "Uma conclusão do gráfico da pesquisa.", "Escreve."],
        ["EF04CIMESQ03", "Desenhar uma célula observada.", "Desenha e legenda."],
        ["EF04ER03", "Um rito de passagem.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ SETEMBRO */
  if (P.set) P.set.sequencia = [
    { titulo: "Semana 1 · Os rios da cidade", atividades: [
      A("Os rios de Mesquita: com mapa do município, fotos antigas e atuais e relatos de moradores, a turma localiza um rio ou canal, observa a paisagem (o que é natural e o que é construído) e investiga por que há poluição e enchentes.", [
        ["EF04GE12MESQ", "Reconhecer aspectos físicos e humanos nas paisagens de Mesquita.", "Separa elementos naturais e construídos."],
        ["EF04GE15MESQ", "Conscientizar sobre a poluição dos rios pela ação humana.", "Cita duas causas da poluição."],
        ["EF04GE16MESQ", "Relacionar poluição dos rios e enchentes.", "Explica como o lixo contribui para a enchente."]], { dia: "Seg" }),
      A("Enciclopédia da turma: pesquisar, com o professor, em fontes públicas (ANA, IBGE) sobre rios e água; escrever verbetes respeitando a formatação do gênero (título, definição, detalhamento, curiosidade).", [
        ["EF04LP23", "Reproduzir a formatação do verbete de enciclopédia.", "Tem as quatro partes."],
        ["EF04LP22", "Produzir verbete com certa autonomia.", "A definição é clara."],
        ["EF35LP17", "Buscar e selecionar informações com o apoio do professor.", "Seleciona informação da fonte."],
        ["EF04LP21", "Produzir texto com base em pesquisa.", "Cita a fonte."]], { dia: "Ter" }),
      A("Termômetro da escola: ler o termômetro, conhecer o grau Celsius e começar a tabela diária das temperaturas máxima e mínima no pátio e na sala.", [
        ["EF04MA23", "Reconhecer temperatura como grandeza e o grau Celsius como unidade.", "Lê o termômetro."],
        ["EF04MA24", "Registrar as máximas e mínimas diárias.", "Preenche a tabela."]], { dia: "Qua" }),
      A("Matéria que circula, energia que passa: no rio, a folha que cai vira alimento de seres vivos e volta ao solo; a energia do Sol passa pela cadeia e não volta. A turma compara os dois caminhos num diagrama.", [
        ["EF04CI05", "Comparar o ciclo da matéria e o fluxo de energia no ecossistema.", "Explica a diferença no diagrama."],
        ["EF04CI04", "Montar a cadeia alimentar do rio.", "Monta e explica."]], { dia: "Qui" }),
      A("Corpo que dança: explorar partes do corpo e o movimento inteiro e apreciar danças de contextos diferentes, inclusive danças que falam das águas, com a origem indicada (com o professor de Arte).", [
        ["EF15AR08", "Experimentar e apreciar danças de diferentes contextos.", "Experimenta e diz de onde vem a dança."],
        ["EF15AR09", "Relacionar partes do corpo ao todo no movimento dançado.", "Combina movimentos de partes diferentes."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP01", "Ditado com palavras do rio (enchente, margem, poluição).", "Aplica a regra."],
        ["EF35LP03", "Ideia central de um verbete.", "Resume."],
        ["EF04MA02", "Decompor 15.420.", "Decompõe."],
        ["EF04MA07", "Dividir 96 garrafas em 8 grupos.", "Resolve."],
        ["EF04HI08", "Como as notícias de enchente chegavam antes e hoje?", "Compara."],
        ["EF04GE10", "Que mapa usar para achar o rio?", "Explica."],
        ["EF04ER07", "Respeito às narrativas de diferentes tradições.", "Explica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Decompositores e reaproveitamento", atividades: [
      A("Composteira da turma: restos de frutas e folhas em garrafa PET; observar fungos e bactérias trabalhando, e propor outros reaproveitamentos de materiais na escola.", [
        ["EF04CI06", "Relacionar fungos e bactérias à decomposição e à sua importância ambiental.", "Explica por que a decomposição é importante."],
        ["EF04GE14MESQ", "Propor formas de reaproveitamento de materiais.", "Propõe uma forma viável na escola."]], { dia: "Seg" }),
      A("A viagem de uma gota: cada criança cria uma narrativa em que uma gota viaja do céu ao rio e ao mar, escolhendo narrar em primeira ou terceira pessoa; revisão de pronomes, acentos e palavras do mural.", [
        ["EF35LP25", "Criar narrativa com detalhes, sequência e marcadores de tempo e espaço.", "Tem começo, conflito e final."],
        ["EF35LP08", "Usar pronomes e conectivos.", "Usa com sentido."],
        ["EF04LP04", "Acentuar paroxítonas.", "Acentua certo."],
        ["EF35LP13", "Escrever palavras frequentes.", "Escreve certo."]], { dia: "Ter" }),
      A("Medindo a composteira: pesar os restos (gramas e quilos), medir a altura da terra e o perímetro da caixa, medir a água em mililitros e litros, comparando com medidas usadas em casa e na feira.", [
        ["EF04MA20", "Medir e estimar comprimentos, massas e capacidades com unidades padronizadas.", "Escolhe a unidade e mede."],
        ["EF04MA21", "Comparar a área do fundo de duas caixas na malha.", "Compara."]], { dia: "Qua" }),
      A("Micróbios do bem e do mal: iogurte, pão e vacinas (microrganismos úteis); água contaminada, mãos sujas e mosquitos (transmissão de doenças). A turma faz o teste da tinta nas mãos e propõe atitudes de prevenção para a escola.", [
        ["EF04CI07", "Verificar a participação de microrganismos na produção de alimentos e medicamentos.", "Dá um exemplo de microrganismo útil."],
        ["EF04CI08", "Propor atitudes de prevenção de doenças transmitidas por microrganismos.", "Propõe duas atitudes."]], { dia: "Qui" }),
      A("Lutas da nossa região: retomar a capoeira e experimentar lutas do contexto comunitário, planejando estratégias simples, com respeito ao colega e normas de segurança (com o professor de Ed. Física).", [
        ["EF35EF14", "Planejar e usar estratégias básicas de lutas comunitárias e de matriz indígena e africana.", "Usa uma estratégia e respeita o colega."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP01", "Leitura em voz alta do verbete.", "Lê com fluência."],
        ["EF35LP04", "Inferência num texto sobre enchentes.", "Responde com pista."],
        ["EF04MA24", "Qual foi o dia mais quente?", "Lê a tabela."],
        ["EF04MA07", "Repartir 120 g de adubo em 6 vasos.", "Resolve."],
        ["EF04HI01", "O que mudou no rio ao longo do tempo?", "Explica."],
        ["EF04GE15MESQ", "Uma causa da poluição do rio.", "Lembra."],
        ["EF04ER02", "Um rito e sua função.", "Explica com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Cuidar do lugar", atividades: [
      A("Praças e rios de antes e de hoje: com fotos, mapas e relatos, a turma compara um espaço público de Mesquita no passado e no presente, quem o usava, que culturas se encontravam ali e como ele se liga a outros lugares (de onde vem a água, para onde vai o lixo).", [
        ["EF04HI05MESQ", "Reconhecer as interações entre pessoas, natureza e culturas nos espaços públicos.", "Explica uma interação."],
        ["EF04HI08MESQ", "Compreender a transformação do lugar e sua ligação com outros lugares.", "Liga o lugar a outro lugar."],
        ["EF04HI01", "Reconhecer a ação humana no tempo e no espaço.", "Diz uma mudança e uma permanência."]], { dia: "Seg" }),
      A("Carta à comunidade: a turma escreve uma carta coletiva à associação de moradores ou à direção da escola com uma proposta para cuidar do rio ou do lixo no bairro, com argumentos dos dados que reuniu.", [
        ["EF04LP11", "Produzir carta de reclamação com problema, argumentos e proposta.", "Tem proposta."],
        ["EF35LP15", "Defender ponto de vista com argumentos.", "Usa dados como argumento."],
        ["EF35LP05", "Explicar palavras novas da carta pelo contexto.", "Explica."]], { dia: "Ter" }),
      A("Gráfico das temperaturas: com as duas semanas de registro, montar o gráfico de colunas agrupadas (máxima e mínima) à mão e, se houver, no computador; calcular a diferença entre máxima e mínima e escrever a síntese.", [
        ["EF04MA24", "Elaborar gráfico de colunas com as máximas e mínimas.", "O gráfico tem título, legenda e escala."],
        ["EF04MA28", "Organizar os dados em tabela e gráfico agrupado.", "Escreve uma conclusão."],
        ["EF04MA23", "Comparar temperaturas em graus Celsius.", "Diz qual é maior e quanto."]], { dia: "Qua" }),
      A("A água em ritos de diferentes tradições: em várias religiões a água aparece em ritos (batismo cristão, abluções no islã, oferendas às águas em religiões de matriz africana, rituais de povos indígenas). A turma conhece exemplos nomeados e conversa sobre a função de cada rito e o cuidado com as águas.", [
        ["EF04ER02", "Identificar ritos e suas funções em diferentes tradições.", "Explica a função de um rito com respeito."],
        ["EF04GE06", "Relacionar territórios indígenas e quilombolas à proteção de rios e nascentes.", "Explica a relação."]], { dia: "Qui" }),
      A("Teatro do rio: descobrir teatralidade no dia a dia (vozes, gestos, personagens do bairro) e montar uma cena sobre o rio que junte teatro, música da vinheta e desenhos da turma (com o professor de Arte).", [
        ["EF15AR19", "Descobrir teatralidades na vida cotidiana.", "Imita um personagem do bairro com voz e gesto."],
        ["EF15AR23", "Relacionar linguagens artísticas num projeto temático.", "A cena junta teatro, música e visual."],
        ["EF15AR17", "Sonorizar a cena com vozes e sons corporais.", "Cria um som para a cena."]], { dia: "Sex" }),
      A(RET, [
        ["EF04LP05", "Pontuar a fala de um personagem da cena.", "Pontua."],
        ["EF35LP07", "Revisar a carta.", "Corrige."],
        ["EF04MA01", "Ler números grandes de habitantes de Mesquita (IBGE).", "Lê."],
        ["EF04MA03", "Problema com a massa da composteira.", "Resolve."],
        ["EF04CI06", "Quem decompõe as folhas?", "Explica."],
        ["EF04GE09", "Para que lado corre o rio no mapa?", "Responde."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 3º bimestre", tipo: "avaliacao", atividades: [
      A("Escuta de fluência (para comparar com julho) e sondagem de escrita: ler um minuto em voz alta, responder a perguntas de ideia central e inferência e escrever um verbete curto revisado.", [
        ["EF35LP01", "Leitura em voz alta de um minuto.", "Comparar com julho."],
        ["EF35LP03", "Ideia central.", "Comparar."],
        ["EF35LP04", "Inferência.", "Comparar."],
        ["EF04LP01", "Ditado com regras.", "Comparar com julho."],
        ["EF35LP13", "Palavras frequentes.", "Comparar."],
        ["EF04LP23", "Verbete revisado.", "Tem as partes do gênero."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática: decomposição, divisão, frações simples, tempo, temperatura e gráfico, simetria.", [
        ["EF04MA02", "Estação da decomposição.", "Decompõe."],
        ["EF04MA07", "Estação da divisão.", "Resolve."],
        ["EF04MA20", "Estação das medidas.", "Mede com a unidade adequada."],
        ["EF04MA22", "Estação do tempo.", "Calcula a duração."],
        ["EF04MA24", "Estação do gráfico de temperaturas.", "Lê e conclui."],
        ["EF04MA19", "Estação da simetria.", "Completa a figura."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: células, decomposição, prevenção de doenças, meios de comunicação, rios e enchentes, mapas e ritos.", [
        ["EF04CIMESQ03", "O que é uma célula.", "Explica."],
        ["EF04CI06", "Decomposição.", "Explica."],
        ["EF04CI08", "Prevenção de doenças.", "Propõe atitudes."],
        ["EF04HI08", "Meios de comunicação no tempo.", "Ordena."],
        ["EF04HI01", "Mudança e permanência no lugar.", "Explica."],
        ["EF04GE16MESQ", "Poluição e enchente.", "Explica."],
        ["EF04GE10", "Tipos de mapas.", "Compara."],
        ["EF04ER02", "Um rito e sua função.", "Explica com respeito."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: o jornal, o relatório das células, a narrativa da gota, a carta e o gráfico das temperaturas; cada criança escolhe um trabalho e diz o que aprendeu e o que quer melhorar.", [
        ["EF35LP25", "Reler a narrativa.", "Reconhece o avanço."],
        ["EF04MA28", "Explicar o próprio gráfico.", "Explica."],
        ["EF15AR26", "Comentar a criação digital do grupo.", "Explica escolhas."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Mostra do bimestre: o jornal falado, a cena do rio e a composteira apresentados a outra turma; a turma explica o que pode ser feito para cuidar dos rios.", [
        ["EF35LP20", "Apresentar com roteiro.", "Segue o roteiro."],
        ["EF04GE14MESQ", "Explicar uma forma de reaproveitamento.", "Explica."],
        ["EF15AR23", "Apresentar a cena com várias linguagens.", "Participa."]], { dia: "Sex", tipo: "avaliacao" })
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
    const m = (window.MAPA_ANO_4ANO || []).find(x => x.id === k); if (m) m.pronto = true;
  });
})();

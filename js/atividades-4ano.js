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

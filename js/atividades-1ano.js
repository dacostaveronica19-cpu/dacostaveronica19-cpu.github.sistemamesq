/* Atividades das propostas mensais do 1º ano, com o MAPA atividade × habilidade (v0.8) e a SEMANA ORGANIZADA (v0.13).
   Uma atividade bem planejada trabalha várias habilidades ao mesmo tempo. Para cada habilidade ligada a uma
   atividade, o app diz COMO a atividade a contempla e O QUE O PROFESSOR OBSERVA para saber que ela foi trabalhada.
   Regras da v0.13 (Verônica, 04/12/2026): TODAS as disciplinas em TODAS as semanas; habilidades se repetem como
   revisão (retomadas espaçadas, tipo "retomada", sempre na sexta); a última semana de cada bimestre é de revisão e
   avaliação (semana tipo "avaliacao"). Cada atividade tem um dia sugerido (Seg a Sex).
   SUGESTÃO DO APP, não é texto oficial. Só ligações legítimas. Validar com a equipe pedagógica.
   Formato: A("texto", [["CÓDIGO", "como", "o que observar"], ...], { dia, tipo })
   Arquivo gerado a partir dos planos de semana; pode ser editado à mão. */
(function () {
  const A = (t, hab, o) => Object.assign({ t, hab }, o || {});
  const P = window.PROPOSTAS_1ANO || {};

  /* ============================================================ FEVEREIRO */
  if (P.fev) P.fev.sequencia = [
    { titulo: "Semana 1 · Chegada e acolhimento", atividades: [
      A("Roda de apresentação com uma parlenda de nomes e confecção dos crachás.", [
        ["EF01LP19", "A parlenda é recitada em coro, com ritmo, encaixando o nome de cada criança na rima.", "Recita junto, acompanha o ritmo e completa a rima com o nome."],
        ["EF01ER01", "Cada criança se apresenta e escuta a apresentação dos colegas: o eu, o outro e o nós.", "Diz algo sobre si e escuta o colega sem interromper."],
        ["EF01LP10", "No crachá, a criança vê o próprio nome escrito e nomeia as letras com o professor.", "Aponta e nomeia a primeira letra do próprio nome."],
        ["EF01HI03MESQ", "O crachá e a roda marcam a entrada no grupo: “eu faço parte desta turma”.", "Reconhece-se e reconhece colegas como parte da turma."]], {dia: "Seg"}),
      A("Lista da chamada afixada na sala e lida todos os dias: quem veio hoje?", [
        ["EF12LP01", "Lendo a lista todo dia, a criança passa a reconhecer nomes dos colegas de uma vez, por memória.", "Lê globalmente o próprio nome e o de alguns colegas."],
        ["EF01LP10", "Para achar um nome, a turma usa a letra inicial e outras letras conhecidas.", "Encontra o próprio nome e o de colegas na lista."],
        ["EF01LP01", "O professor lê passando o dedo da esquerda para a direita e de cima para baixo.", "Ao “ler”, acompanha a direção correta da escrita."],
        ["EF01MA04", "Contar quantos vieram e quantos faltaram e registrar o número no quadro.", "Conta um a um, sem pular nem repetir, e diz o total."],
        ["EF01MA01", "O número de cada um na chamada não diz quantidade: é um código de identificação.", "Explica que o número da chamada não “conta” nada."]], {dia: "Ter"}),
      A("Sondagem individual de escrita: quatro palavras e uma frase do mesmo campo (ex.: brinquedos), ditadas sem modelo.", [
        ["EF01LP02", "A escrita espontânea mostra como a criança pensa a relação entre fala e escrita.", "Registrar a hipótese de escrita de cada criança e marcar o andamento."]], {dia: "Qua"}),
      A("Roda cantada que nomeia e movimenta as partes do corpo.", [
        ["EF12EF11", "Experimentar e recriar uma roda cantada da comunidade.", "Participa da roda e cria um gesto novo para a canção."],
        ["EF01CI02", "Cada parte nomeada na canção é associada à sua função (ver, ouvir, andar).", "Aponta a parte do corpo e diz para que serve."]], {dia: "Qui"}),
      A("Passeio para conhecer a escola (sala, pátio, refeitório, banheiros, secretaria, biblioteca) e desenho do lugar de que mais gostou, com o nome do lugar escrito pelo professor.", [
        ["EF01GE01MESQ", "Conhecer e reconhecer a escola como novo lugar de vivência, percorrendo e nomeando seus espaços.", "Nomeia três lugares da escola e diz para que servem."],
        ["EF15AR04", "Registrar o passeio em desenho, escolhendo cores e materiais.", "Desenha o lugar escolhido e conta o que desenhou."],
        ["EF01HI03MESQ", "Conhecer a escola é começar a se sentir parte dela.", "Diz “a minha escola” e mostra onde fica a sua sala."]], {dia: "Sex"})
    ] },
    { titulo: "Semana 2 · Meu nome", atividades: [
      A("Sondagem de contagem: contar até 10 objetos e registrar como souber.", [
        ["EF01MA04", "Contar uma coleção e registrar o resultado (desenho, tracinhos ou algarismo).", "Faz correspondência um a um e sabe que o último número diz quantos são."],
        ["EF01MA02", "Observar a estratégia: aponta, arrasta, agrupa de 2 em 2?", "Usa alguma estratégia para não se perder na contagem."]], {dia: "Seg"}),
      A("Análise dos nomes: com que letra começa, quantas letras tem, quem tem nome parecido.", [
        ["EF01LP05", "Nomes que começam com o mesmo som começam com a mesma letra: a escrita representa a fala.", "Percebe que “Ana” e “Antônio” começam igual na fala e na escrita."],
        ["EF01LP03", "Comparar o nome escrito no crachá com o jeito que a criança escreveu na sondagem.", "Aponta diferenças entre a própria escrita e a convencional."],
        ["EF01LP10", "Comparar nomes exige nomear e reconhecer letras.", "Nomeia as letras do próprio nome e de um colega."],
        ["EF01MA04", "Contar as letras de cada nome e registrar.", "Conta as letras e registra a quantidade."],
        ["EF01ER02", "Nomes parecidos, mas nunca iguais: o nome identifica e diferencia cada pessoa.", "Diz que cada pessoa tem o seu nome e que ele a diferencia."]], {dia: "Ter"}),
      A("Painel do alfabeto da turma com os nomes; classificar fichas em letras, números e outros sinais.", [
        ["EF12LP03", "Copiar o próprio nome e o de dois colegas do painel, voltando ao modelo quando tiver dúvida.", "Copia conferindo letra por letra no modelo."],
        ["EF01LP10", "Ordenar os nomes no painel segue a ordem do alfabeto.", "Recita o alfabeto apoiado no painel e localiza letras."],
        ["EF01LP04", "Separar letras de números, setas, ícones e outros sinais.", "Classifica corretamente letras e outros sinais gráficos."]], {dia: "Qua"}),
      A("Tarefa com a família: “Por que me chamo assim?”, com desenho ou um objeto que conte quem eu sou.", [
        ["EF01ER02", "A história do nome mostra que ele foi escolhido e tem significado.", "Conta à turma algo sobre o próprio nome."],
        ["EF01ERERMESQ01", "O objeto trazido (foto, adorno, brinquedo) é um marcador de identidade.", "Explica por que o objeto fala de quem ela é."],
        ["EF01HI01MESQ", "A criança registra um assunto do seu mundo pessoal e familiar.", "Traz e apresenta o registro feito em casa."],
        ["EF01HI02MESQ", "Contar a história do próprio nome é se perceber autora da própria história.", "Fala de si como alguém que tem uma história."]], {dia: "Qui"}),
      A("Desenho “Onde eu moro”: a casa e o que tem perto dela (praça, mercado, igreja, rio), sem escrever o endereço completo.", [
        ["EF01GE01MESQ", "Reconhecer o local de vivência e indicar referências espaciais perto de casa.", "Desenha a casa com pelo menos uma referência próxima e a nomeia."],
        ["EF01GE02MESQ", "Na roda, cada um mostra o seu lugar: as histórias e os lugares dos colegas são diferentes e merecem respeito.", "Escuta o colega e fala do lugar dele com respeito."],
        ["EF01CO07", "O lugar pode ser mostrado; o endereço completo é dado pessoal.", "Explica por que não escreveu o número da casa."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI02", "“Mostre e diga”: o professor aponta uma parte do corpo e a criança diz o nome e para que serve (da roda cantada da semana 1).", "Nomeia pelo menos três partes do corpo e uma função, sem ajuda."],
        ["EF12EF11", "A turma tenta fazer a roda cantada das partes do corpo de memória, antes de o professor cantar.", "Lembra a sequência de gestos da roda."],
        ["EF15AR04", "Cada criança mostra o desenho do passeio e lembra com que materiais desenhou.", "Lembra o lugar desenhado e o material usado."],
        ["EF01MA04", "Contar de novo uma coleção de até 10 objetos e mostrar o número com os dedos e com o algarismo.", "Conta sem pular e mostra o total; comparar com a sondagem."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Meu corpo, minha turma", atividades: [
      A("Roda: números que identificam (chamada, idade, número da casa) e o que não se conta para estranhos, nem na internet.", [
        ["EF12LP10", "Ler com o professor o cartaz de combinados da sala (inclusive sobre o que não se compartilha).", "Diz o que o cartaz pede e para que serve."],
        ["EF01MA01", "Diferenciar números que contam de números que identificam.", "Dá um exemplo de número que conta e um que identifica."],
        ["EF01CO07", "Nome completo, endereço e idade são dados pessoais que precisam de proteção.", "Diz que não passa seus dados a desconhecidos."]], {dia: "Seg"}),
      A("Autorretrato com espelho e diferentes materiais.", [
        ["EF15AR04", "Experimentar desenho, pintura ou colagem para se representar.", "Explora os materiais e escolhe como se representar."],
        ["EF01ER03", "Observar e valorizar as próprias características físicas e as dos colegas.", "Descreve as próprias características com respeito e sem comparação negativa."],
        ["EF01CI02", "Representar graficamente partes do corpo (olhos, nariz, boca, orelhas, cabelo).", "Desenha e nomeia as partes do rosto e do corpo."]], {dia: "Ter"}),
      A("Gráfico da turma: quantas letras tem cada nome? Registrar com tracinhos, desenho e algarismo.", [
        ["EF01MA04", "Contar letras e registrar a quantidade de formas diferentes.", "Registra a mesma quantidade em mais de uma forma."],
        ["EF01MA02", "Agrupar os nomes que têm a mesma quantidade de letras.", "Agrupa e compara grupos."],
        ["EF01CO05", "A mesma informação (a quantidade) representada em diferentes codificações.", "Diz que tracinhos, desenho e algarismo “dizem a mesma coisa”."],
        ["EF01LP10", "Para contar, é preciso identificar cada letra do nome.", "Separa as letras do nome ao contar."]], {dia: "Qua"}),
      A("Primeira página do livro “Quem sou eu” e roda: o que é igual e o que é diferente em nós.", [
        ["EF01HI01MESQ", "Registro do mundo pessoal: nome, autorretrato, do que gosto.", "Completa a página com desenho e escrita do nome."],
        ["EF01HI02MESQ", "O livro é a história da própria criança, escrita por ela.", "Reconhece o livro como “a minha história”."],
        ["EF01HI03MESQ", "A roda reforça o pertencimento ao grupo.", "Fala de algo que tem em comum com a turma."],
        ["EF01ER01", "Semelhanças e diferenças entre o eu, o outro e o nós.", "Cita uma semelhança e uma diferença com um colega, com respeito."],
        ["EF01LP02", "Escrever o próprio nome e uma legenda, do jeito que sabe.", "Comparar com a sondagem da semana 1."]], {dia: "Qui"}),
      A("Continuação (2º dia) de “Primeira página do livro “Quem sou eu” e roda”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01HI01MESQ", "2º dia: Registro do mundo pessoal: nome, autorretrato, do que gosto.", "Completa a página com desenho e escrita do nome."],
        ["EF01HI02MESQ", "2º dia: O livro é a história da própria criança, escrita por ela.", "Reconhece o livro como “a minha história”."],
        ["EF01HI03MESQ", "2º dia: A roda reforça o pertencimento ao grupo.", "Fala de algo que tem em comum com a turma."],
        ["EF01ER01", "2º dia: Semelhanças e diferenças entre o eu, o outro e o nós.", "Cita uma semelhança e uma diferença com um colega, com respeito."],
        ["EF01LP02", "2º dia: Escrever o próprio nome e uma legenda, do jeito que sabe.", "Comparar com a sondagem da semana 1."]], {dia: "Sex", tipo: "continuacao"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01GE01MESQ", "Sem olhar o desenho, a criança diz o que tem perto da sua casa e um lugar da escola.", "Lembra pelo menos dois lugares do seu entorno."],
        ["EF01GE02MESQ", "“Onde você está agora?”: descrever o espaço da sala (porta, janelas, quadro).", "Descreve o espaço com palavras como perto, longe, ao lado."],
        ["EF01LP10", "Mostrar uma ficha com a primeira letra do nome de um colega: de quem é? que letra é?", "Nomeia a letra e associa ao colega."],
        ["EF01ER02", "“O que o meu nome conta?”: lembrar uma coisa da tarefa sobre o próprio nome.", "Lembra a origem ou o motivo do nome, ou diz quem escolheu."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ MARÇO */
  if (P.mar) P.mar.sequencia = [
    { titulo: "Semana 1 · O convite às famílias", atividades: [
      A("Escrita coletiva de um bilhete às famílias pedindo uma cantiga ou parlenda e o nome de quem ensinou (professor como escriba).", [
        ["EF01LP17", "Planejar um texto com finalidade e destinatário: o bilhete precisa explicar o pedido.", "Sugere o que o bilhete precisa dizer."],
        ["EF01LP08", "Ao escrever, o professor pergunta: “cantiga começa com que letra?”.", "Relaciona o som inicial de palavras com uma letra."],
        ["EF01ERERMESQ03", "O pedido reconhece a família como fonte de saber.", "Diz quem em casa sabe cantigas."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Escrita coletiva de um bilhete às famílias pedindo uma cantiga ou p…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01LP17", "2º dia: Planejar um texto com finalidade e destinatário: o bilhete precisa explicar o pedido.", "Sugere o que o bilhete precisa dizer."],
        ["EF01LP08", "2º dia: Ao escrever, o professor pergunta: “cantiga começa com que letra?”.", "Relaciona o som inicial de palavras com uma letra."],
        ["EF01ERERMESQ03", "2º dia: O pedido reconhece a família como fonte de saber.", "Diz quem em casa sabe cantigas."]], {dia: "Ter", tipo: "continuacao"}),
      A("Leitura e brincadeira com parlendas já conhecidas pela turma.", [
        ["EF12LP18", "Apreciar parlendas e quadrinhas pelo jogo de palavras, pela graça e pelo encantamento.", "Pede para repetir, ri, comenta o que gostou."],
        ["EF01LP16", "Ler, com o professor, textos que a criança sabe de cor e compreender do que tratam.", "Acompanha a leitura apontando o texto."],
        ["EF01LP19", "Recitar com entonação adequada.", "Recita com ritmo e entonação."],
        ["EF12LP07", "Perceber rimas e repetições na parlenda.", "Identifica palavras que rimam."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Leitura e brincadeira com parlendas já conhecidas pela turma”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP18", "2º dia: Apreciar parlendas e quadrinhas pelo jogo de palavras, pela graça e pelo encantamento.", "Pede para repetir, ri, comenta o que gostou."],
        ["EF01LP16", "2º dia: Ler, com o professor, textos que a criança sabe de cor e compreender do que tratam.", "Acompanha a leitura apontando o texto."],
        ["EF01LP19", "2º dia: Recitar com entonação adequada.", "Recita com ritmo e entonação."],
        ["EF12LP07", "2º dia: Perceber rimas e repetições na parlenda.", "Identifica palavras que rimam."]], {dia: "Qui", tipo: "continuacao"}),
      A("Roda cantada no pátio.", [
        ["EF12EF11", "Experimentar e recriar rodas cantadas.", "Participa e respeita o ritmo do grupo."],
        ["EF15AR14", "Perceber pulso, ritmo e intensidade da canção.", "Bate o pulso junto com a turma."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA04", "Contar os bilhetes que vão para casa e escrever o número no quadro.", "Conta e registra o total."],
        ["EF01MA02", "Contar os bilhetes de 2 em 2 ou separando em montes.", "Usa um agrupamento para contar."],
        ["EF01CI02", "Desenhar de memória o próprio corpo com cinco partes nomeadas (lembrando o autorretrato).", "Desenha e nomeia as partes sem modelo."],
        ["EF01HI02MESQ", "Lembrar o que escreveu na página “Quem sou eu” e contar ao colega.", "Conta algo sobre si que registrou em fevereiro."],
        ["EF01ER01", "Roda “parecidos e diferentes”: uma coisa em comum e uma diferente entre dois colegas, com respeito.", "Acolhe semelhanças e diferenças."],
        ["EF01GE01MESQ", "Sem olhar, apontar na escola o caminho até o refeitório e a secretaria.", "Lembra os espaços da escola."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · Chegam as cantigas", atividades: [
      A("Roda de memórias: quem ensinou? quando aprendeu?", [
        ["EF01HI01", "A cantiga puxa lembranças da criança e da família.", "Conta uma lembrança ligada à cantiga."],
        ["EF01ER05", "Acolher lembranças, memórias e saberes de cada um.", "Escuta e respeita a memória do colega."],
        ["EF01ERERMESQ03", "Valorizar quem ensinou como fonte de saber.", "Diz o nome de quem ensinou e o que aprendeu."]], {dia: "Seg"}),
      A("Recitar as cantigas recebidas e bater palmas nas sílabas.", [
        ["EF01LP07", "Nos trava-línguas, um som se repete (o /t/ de “três tigres tristes”): qual letra escreve esse som?", "Identifica o som que se repete e a letra que o representa."],
        ["EF01LP19", "Recitar com entonação as cantigas trazidas.", "Recita com o grupo."],
        ["EF01LP06", "Cada palma marca uma sílaba falada.", "Separa oralmente palavras em sílabas, com palmas."],
        ["EF15AR14", "Ritmo da fala e ritmo da música.", "Mantém o ritmo das palmas."]], {dia: "Ter"}),
      A("Caça às rimas e às palavras que começam igual.", [
        ["EF12LP19", "Brincar com as rimas e jogos de palavras e dizer que sensação a cantiga provoca (graça, susto, calma).", "Relaciona a rima ou o som a uma sensação."],
        ["EF12LP07", "Encontrar rimas nas cantigas.", "Diz pares de palavras que rimam."],
        ["EF01LP09", "Comparar sons iniciais e finais das palavras.", "Agrupa palavras pelo som inicial ou final."],
        ["EF01LP08", "Ver que palavras que começam igual muitas vezes começam com a mesma letra.", "Relaciona o som inicial à letra escrita."]], {dia: "Qua"}),
      A("Contar as cantigas recebidas e comparar: chegaram mais parlendas ou mais cantigas?", [
        ["EF01MA04", "Contar as folhas recebidas e registrar.", "Conta e registra o total."],
        ["EF01MA03", "Comparar duas coleções: tem mais, tem menos, tem igual.", "Diz qual grupo tem mais, por contagem ou pareamento."]], {dia: "Qui"}),
      A("Saberes de cuidado: o que aprendemos em casa para cuidar do corpo (lavar as mãos antes de comer, escovar os dentes) e quem faz o quê em casa.", [
        ["EF01CI03", "Discutir por que esses hábitos protegem a saúde.", "Explica, com suas palavras, por que lavar as mãos antes de comer."],
        ["EF01HI03", "Descrever papéis e responsabilidades de cada um em casa, inclusive os da criança.", "Diz uma responsabilidade que tem em casa."],
        ["EF01CO02", "Lavar as mãos é uma sequência de passos: montar a ordem com cartões e seguir.", "Ordena os passos e percebe o que acontece se um passo sai do lugar."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01LP10", "Recitar o alfabeto apontando o painel e depois, sem o painel, até onde lembrar.", "Recita a ordem das letras; anotar até onde vai sozinho."],
        ["EF01GE02MESQ", "Lembrar como estava o tempo na semana passada (sol, chuva) e comparar com hoje.", "Descreve o tempo e compara dois dias."],
        ["EF12LP01", "Leitura relâmpago de cinco palavras frequentes da turma (nomes, dias, palavras do tema) em fichas.", "Lê globalmente as conhecidas e decodifica as novas."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Quem sabe, ensina", atividades: [
      A("Visita (ou áudio enviado) de um familiar ou pessoa mais velha da comunidade que ensina uma cantiga ou brincadeira.", [
        ["EF01LP25", "Depois da visita, a turma reconta o que ouviu e o professor escreve.", "Reconta com começo, meio e fim."],
        ["EF01ERERMESQ03", "O relato de alguém da comunidade é reconhecido como saber histórico.", "Reconta algo que o convidado ensinou."],
        ["EF01HI06", "Conhecer histórias da família e da comunidade e o papel de quem as conta.", "Diz quem é o convidado e o que ele faz ou fazia."],
        ["EF15AR13", "Conversar sobre onde e para que a cantiga era cantada.", "Diz em que situação a música era usada."]], {dia: "Seg"}),
      A("Preparar perguntas e gravar a conversa em áudio, com autorização.", [
        ["EF01CO04", "A memória do convidado vira informação guardada e transmitida em áudio.", "Diz que a gravação guarda a conversa para ouvir depois."],
        ["EF01HI02", "As perguntas ligam a história da criança à da família e da comunidade.", "Faz uma pergunta que compara “antes” e “agora”."]], {dia: "Ter"}),
      A("Comidas e roupas da família ao longo do ano: o que se come e se veste nos dias quentes e nos dias frios ou chuvosos? Cada família envia uma receita ou lista.", [
        ["EF01GE11", "Associar mudanças de comida e vestuário na comunidade à variação do tempo.", "Dá um exemplo de comida ou roupa de dia frio e de dia quente."],
        ["EF01LP17", "Organizar, com o professor, a receita ou a lista no formato certo.", "Reconhece que receita tem ingredientes e modo de fazer."]], {dia: "Qua"}),
      A("Conversa sobre como as famílias eram e como são hoje, a partir de relatos e fotos, com respeito a todas as configurações familiares.", [
        ["EF01HI07", "Mudanças e permanências nas formas de organização familiar.", "Cita algo que mudou e algo que continua."],
        ["EF01HI02", "A história da criança faz parte da história da família.", "Relaciona um fato da própria vida a um da família."]], {dia: "Qui"}),
      A("Roda cantada com a cantiga de uma das famílias, recriando os gestos com a turma.", [
        ["EF12EF11", "Experimentar e recriar uma roda cantada trazida por uma família, respeitando o ritmo de cada criança.", "Participa da roda e propõe um gesto."],
        ["EF01ERERMESQ03", "A roda vem do saber de uma família, que é nomeada.", "Diz de qual família veio a roda."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA03", "Sem olhar o registro, estimar: chegaram mais parlendas ou mais cantigas? Depois conferir.", "Estima e confere por correspondência ou contagem."],
        ["EF01CI03", "Por que lavamos as mãos antes de comer? Cada criança lembra um cuidado aprendido na semana passada.", "Explica a razão de um hábito de higiene."],
        ["EF01ER05", "Lembrar uma memória contada por um colega na roda de memórias.", "Lembra e respeita a memória do outro."],
        ["EF01LP05", "Escrever com o professor uma frase do tema da semana, falando devagar: cada som vira letra.", "Escreve letras que correspondem aos sons da fala."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Cancioneiro da turma", atividades: [
      A("Registro escrito das cantigas, com o nome de quem ensinou (professor como escriba).", [
        ["EF12LP05", "Criar coletivamente uma estrofe nova para uma cantiga, com o professor como escriba.", "Sugere versos que mantêm a rima e o ritmo."],
        ["EF01LP18", "Registrar cantigas em colaboração, considerando a finalidade (o livro da turma).", "Dita o texto e sugere como organizá-lo."],
        ["EF01ERERMESQ03", "O nome de quem ensinou fica registrado como autoria do saber.", "Lembra de incluir quem ensinou."],
        ["EF01CO04", "Escrever é outra forma de guardar a informação, além do áudio.", "Compara o livro e o áudio como formas de guardar."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Registro escrito das cantigas, com o nome de quem ensinou (professo…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP05", "2º dia: Criar coletivamente uma estrofe nova para uma cantiga, com o professor como escriba.", "Sugere versos que mantêm a rima e o ritmo."],
        ["EF01LP18", "2º dia: Registrar cantigas em colaboração, considerando a finalidade (o livro da turma).", "Dita o texto e sugere como organizá-lo."],
        ["EF01ERERMESQ03", "2º dia: O nome de quem ensinou fica registrado como autoria do saber.", "Lembra de incluir quem ensinou."],
        ["EF01CO04", "2º dia: Escrever é outra forma de guardar a informação, além do áudio.", "Compara o livro e o áudio como formas de guardar."]], {dia: "Ter", tipo: "continuacao"}),
      A("Texto lacunado: completar palavras que faltam numa cantiga conhecida.", [
        ["EF01LP08", "Como a criança sabe o texto, procura a escrita da palavra que falta pelo som.", "Escolhe ou escreve a palavra relacionando sons e letras."],
        ["EF01LP06", "Contar as sílabas da palavra que falta ajuda a escolher.", "Conta as sílabas para decidir."],
        ["EF01LP16", "Ler o texto com apoio da memória.", "Acompanha o texto escrito ao recitar."]], {dia: "Qua"}),
      A("Criar sequências de palmas, pés e sons e descobrir o que vem depois.", [
        ["EF01MA01MESQ", "Construir sequências que se repetem (palma, palma, pé).", "Cria uma sequência com regra."],
        ["EF01MA10", "Descobrir o elemento que falta numa sequência.", "Completa a sequência e explica a regra."],
        ["EF15AR14", "Ritmo e timbre de sons do corpo.", "Executa a sequência no tempo certo."]], {dia: "Qui"}),
      A("Apresentação às famílias: livro e áudio da turma.", [
        ["EF12LP06", "Planejar o convite da apresentação, gravado em áudio para circular pelo canal da escola.", "Ajuda a decidir o que o convite precisa dizer (o quê, quando, onde)."],
        ["EF15AR13", "Apresentar o repertório musical e falar dos seus usos.", "Apresenta e diz de onde veio a cantiga."],
        ["EF01LP19", "Recitar com entonação para um público.", "Recita com clareza."],
        ["EF01ER05", "Partilhar memórias e saberes de cada família.", "Mostra a cantiga da própria família com orgulho."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI02", "Apontar e nomear as partes do corpo usadas numa atividade da semana e dizer para que servem.", "Nomeia partes do corpo e suas funções."],
        ["EF01HI07", "Lembrar uma coisa que mudou e uma que continua igual nas famílias (da conversa da semana 3).", "Diz uma mudança e uma permanência."],
        ["EF01GE11", "O que se veste e se come nos dias quentes e nos dias frios? Lembrar sem o cartaz.", "Associa roupa e comida ao tempo."],
        ["EF01MA04", "Contar as cantigas do cancioneiro e registrar o total.", "Conta e registra."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ ABRIL */
  if (P.abr) P.abr.sequencia = [
    { titulo: "Semana 1 · Meu corpo no espaço", atividades: [
      A("Brincadeiras de comando: frente, atrás, direita, esquerda, em cima, embaixo.", [
        ["EF01MA11", "A criança localiza objetos e colegas a partir do próprio corpo.", "Usa direita, esquerda, frente e atrás corretamente em relação a si."]], {dia: "Seg"}),
      A("Brincadeiras populares de comando (como “Seu mestre mandou” e “morto-vivo”) com direções.", [
        ["EF12EF01", "Experimentar brincadeiras da cultura popular e respeitar o desempenho de cada colega.", "Participa, segue as regras e respeita quem erra."],
        ["EF01MA11", "Os comandos pedem direita, esquerda, frente e atrás a partir do próprio corpo.", "Executa o comando de direção sem confundir os lados."]], {dia: "Ter"}),
      A("Percursos dançados com direções e ritmos lento, moderado e rápido.", [
        ["EF15AR10", "Orientação no espaço e ritmos de movimento na dança.", "Muda direção e velocidade conforme o comando."],
        ["EF01MA11", "Cada direção é dita a partir do próprio corpo.", "Vira para o lado certo ao ouvir “direita”."]], {dia: "Qua"}),
      A("O colega robô: seguir e depois criar comandos para chegar a um objeto da sala.", [
        ["EF01CO02", "Seguir uma sequência de passos para resolver um problema.", "Executa os comandos na ordem."],
        ["EF01CO03", "Criar e corrigir a sequência de passos (algoritmo).", "Cria comandos que levam ao objetivo e corrige o erro."],
        ["EF01MA11", "Os comandos usam o corpo do robô como referência.", "Percebe que a direita do robô depende de para onde ele está virado."]], {dia: "Qui"}),
      A("Lista dos comandos do colega robô escrita com o professor (um comando por linha, com setas) e copiada pelas duplas para testar de novo.", [
        ["EF01LP20", "Identificar e reproduzir a forma de uma lista de instruções: um comando por linha, setas e números.", "Mantém um comando por linha ao copiar."],
        ["EF01LP12", "Copiar deixando espaço entre as palavras.", "Separa as palavras na cópia."],
        ["EF01CO03", "Reorganizar a lista quando o robô não chega ao objeto: a sequência de passos é um algoritmo.", "Encontra e corrige o passo errado."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01LP08", "Ditado de sílabas das cantigas do cancioneiro: o professor fala, a criança escreve ou monta com letras móveis.", "Relaciona o som à sílaba escrita (crítica: atualizar o andamento)."],
        ["EF01CI02", "Desenhar de memória o contorno do corpo e marcar cinco partes com suas funções.", "Representa e explica as partes do corpo."],
        ["EF01HI06", "Lembrar quem visitou a turma em março e o que ensinou.", "Lembra o nome e o saber da pessoa."],
        ["EF01ER01", "“Eu, você, nós”: cada criança diz algo que faz sozinha, algo que faz com um colega e algo que a turma faz junta.", "Reconhece o eu, o outro e o nós."],
        ["EF01GE11", "Ao escolher a roupa do passeio, lembrar a relação entre o tempo e a roupa.", "Escolhe a roupa pelo tempo."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · O caminho", atividades: [
      A("Desenho do caminho de casa até a escola, com os lugares importantes para a criança.", [
        ["EF01GE08", "Mapa mental com base no itinerário real.", "Desenha um caminho com começo, fim e lugares no meio."],
        ["EF01GE01MESQ", "Reconhecer o local de vivência e criar referências espaciais.", "Nomeia pelo menos dois lugares de referência."]], {dia: "Seg"}),
      A("Passeio ao redor da escola (com autorização): placas, avisos, comércio, praças.", [
        ["EF01GE01MESQ", "Conhecer os lugares do entorno da escola.", "Aponta e nomeia lugares vistos."],
        ["EF01GE02MESQ", "Reconhecer o espaço físico onde está inserido.", "Descreve o que existe perto da escola."],
        ["EF01LP20", "Observar como placas e avisos organizam a informação.", "Diz para que serve uma placa e como ela é."]], {dia: "Ter"}),
      A("Entrevista com alguém que trabalha há muito tempo na escola: como eram a escola e a rua antes? Quem faz o quê na escola?", [
        ["EF01HI06", "Conhecer a história da escola e o papel de diferentes pessoas nela.", "Reconta uma mudança na escola ou na rua contada pelo entrevistado."],
        ["EF01HI03", "Identificar papéis e responsabilidades na escola.", "Diz o que fazem duas pessoas que trabalham na escola."]], {dia: "Qua"}),
      A("Lista coletiva dos lugares vistos, contando quantos de cada tipo.", [
        ["EF01LP02", "Escrever nomes de lugares do jeito que sabe.", "Escreve palavras relacionando sons e letras."],
        ["EF01LP08", "Analisar a escrita de palavras novas com o professor.", "Diz que letra representa um som da palavra."],
        ["EF01MA04", "Contar e registrar quantos lugares de cada tipo.", "Conta e registra corretamente."]], {dia: "Qui"}),
      A("Conversa e registro: o tempo no bairro (chuva, sol, vento) e o cuidado com o rio.", [
        ["EF01GE10", "Descrever o lugar de vivência pelos ritmos da natureza.", "Relaciona a chuva com mudanças no bairro."],
        ["EF01GE02MESQ", "Identificar e descrever mudanças do tempo.", "Registra o tempo do dia."],
        ["EF01CIMESQ01", "Preservação da natureza e bem-estar de todos.", "Propõe um cuidado com o rio ou o bairro."],
        ["EF01ER04", "Plantas, peixes, aves e pessoas dependem do rio: valorizar a diversidade de formas de vida.", "Cita seres vivos diferentes que dependem do rio."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF15AR10", "Refazer de memória o percurso dançado com mudanças de ritmo.", "Lembra a sequência e varia a velocidade."],
        ["EF12EF01", "Brincadeira de comando escolhida pela turma, sem o professor explicar as regras de novo.", "Lembra e explica as regras."],
        ["EF01MA11", "“Onde está?”: dizer a posição de objetos em relação a si (direita, esquerda, frente, atrás).", "Usa direita e esquerda pelo próprio corpo (crítica)."],
        ["EF01LP10", "Ordenar pela primeira letra fichas com palavras do tema da semana.", "Nomeia as letras e usa a ordem alfabética."],
        ["EF01LP07", "Troca de um som: mudar a primeira letra de uma palavra conhecida e ler a nova (bala, mala, sala).", "Identifica o som novo e a letra que o representa."],
        ["EF12LP01", "Ler em dupla o cartaz ou a lista da semana, apontando as palavras.", "Lê as palavras do cartaz com precisão."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Mapas e o Rio Dona Eugênia", atividades: [
      A("Mapa da sala visto de cima, com referências.", [
        ["EF01GE09", "Elaborar um mapa simples tendo o corpo e objetos como referência.", "Posiciona no mapa pelo menos três objetos da sala."],
        ["EF01MA11", "A posição dos objetos é descrita a partir de onde a criança está.", "Descreve a posição de objetos em relação a si."]], {dia: "Seg"}),
      A("Caça ao tesouro com mapa e comandos de direção.", [
        ["EF12LP04", "Ler, com o professor, as instruções das pistas e segui-las.", "Compreende e segue a instrução escrita."],
        ["EF01GE09", "Usar o mapa para localizar algo.", "Encontra o tesouro usando o mapa."],
        ["EF01CO02", "Seguir a sequência de pistas e comandos.", "Segue as pistas na ordem."],
        ["EF12EF03", "Planejar estratégias em equipe para vencer o desafio da brincadeira.", "Combina com a equipe um jeito de procurar."],
        ["EF01MA11", "Interpretar direita, esquerda, frente e atrás.", "Segue as direções sem confundir os lados."]], {dia: "Ter"}),
      A("Continuação (2º dia) de “Caça ao tesouro com mapa e comandos de direção”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP04", "2º dia: Ler, com o professor, as instruções das pistas e segui-las.", "Compreende e segue a instrução escrita."],
        ["EF01GE09", "2º dia: Usar o mapa para localizar algo.", "Encontra o tesouro usando o mapa."],
        ["EF01CO02", "2º dia: Seguir a sequência de pistas e comandos.", "Segue as pistas na ordem."],
        ["EF12EF03", "2º dia: Planejar estratégias em equipe para vencer o desafio da brincadeira.", "Combina com a equipe um jeito de procurar."],
        ["EF01MA11", "2º dia: Interpretar direita, esquerda, frente e atrás.", "Segue as direções sem confundir os lados."]], {dia: "Qua", tipo: "continuacao"}),
      A("Legendas do mapa escritas em duplas, cuidando do espaço entre as palavras.", [
        ["EF01LP02", "Escrever legendas de forma alfabética, do jeito que sabe.", "Compara a escrita com a sondagem de fevereiro."],
        ["EF01LP08", "Discutir em dupla que letras usar para cada som.", "Negocia letras com o colega."],
        ["EF01LP12", "Separar as palavras por espaços.", "Deixa espaço entre as palavras da legenda."]], {dia: "Qui"}),
      A("Leitura compartilhada de texto informativo sobre o Rio Dona Eugênia.", [
        ["EF12LP02", "Buscar e escolher, com o professor, textos sobre o rio em livros, jornais do bairro ou sites seguros.", "Ajuda a escolher o texto que responde à pergunta da turma."],
        ["EF12LP17", "Ler e compreender, com o professor, um texto do campo investigativo.", "Diz uma informação nova que aprendeu no texto."],
        ["EF01ERERMESQ02", "Reconhecer a função social da escrita: o texto informa sobre o rio da cidade.", "Explica para que serve um texto informativo."],
        ["EF01CIMESQ01", "O texto apoia a conversa sobre preservar a natureza.", "Diz por que é importante cuidar do rio."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI02", "Contar ao colega algo da história da família ligado ao tema da semana.", "Relaciona a própria história à da família e da comunidade."],
        ["EF01ER04", "Lembrar seres vivos que dependem da chuva e do rio (conversa da semana 2).", "Cita seres vivos diferentes."],
        ["EF01LP10", "Bingo de letras: o professor diz o nome da letra e a criança marca.", "Reconhece as letras pelo nome (crítica)."],
        ["EF01LP05", "Três palavras do tema da semana escritas sem modelo e depois comparadas com a escrita do professor.", "Registra os sons da palavra e percebe o que faltou."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 1º bimestre", tipo: "avaliacao", atividades: [
      A("Escrevivência coletiva “O meu lugar em Mesquita” e mural ilustrado da turma.", [
        ["EF01ERERMESQ04", "Registrar, em escrita coletiva, as vivências das crianças no município.", "Contribui com uma frase sobre o seu lugar."],
        ["EF15AR05", "Criação coletiva em artes visuais sobre a comunidade.", "Participa do mural com uma imagem própria."],
        ["EF01LP12", "Na escrita coletiva, observar os espaços entre as palavras.", "Aponta onde termina uma palavra e começa outra."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Escrevivência coletiva “O meu lugar em Mesquita” e mural ilustrado …”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01ERERMESQ04", "2º dia: Registrar, em escrita coletiva, as vivências das crianças no município.", "Contribui com uma frase sobre o seu lugar."],
        ["EF15AR05", "2º dia: Criação coletiva em artes visuais sobre a comunidade.", "Participa do mural com uma imagem própria."],
        ["EF01LP12", "2º dia: Na escrita coletiva, observar os espaços entre as palavras.", "Aponta onde termina uma palavra e começa outra."]], {dia: "Ter", tipo: "continuacao"}),
      A("Fechamento do bimestre: nova sondagem de escrita e de contagem.", [
        ["EF01LP02", "Mesma sondagem de fevereiro, com outras palavras.", "Comparar a hipótese com fevereiro e atualizar o andamento."],
        ["EF01MA04", "Nova contagem com registro.", "Comparar com fevereiro e atualizar o andamento."]], {dia: "Qua"}),
      A("Circuito de retomada em estações (sem nota, em grupos pequenos): letras e sons, números e posições, corpo e cuidados, mapas e lugares, memórias. Em cada estação a criança tenta lembrar e fazer sozinha antes de receber ajuda; o professor anota o que observou.", [
        ["EF01LP06", "Estação das letras e sons: separar em sílabas, com palmas, nomes de colegas e palavras das cantigas.", "Segmenta palavras de 2 e 3 sílabas (crítica: atualizar o andamento)."],
        ["EF01LP10", "Estação das letras e sons: nomear as letras do próprio nome e de um colega.", "Nomeia as letras (crítica: atualizar o andamento)."],
        ["EF01MA04", "Estação dos números: contar coleções de até 10 e registrar.", "Conta e registra (crítica: atualizar o andamento)."],
        ["EF01MA10", "Estação dos números: completar uma sequência de palmas e sons ou de cores.", "Descobre o elemento que falta."],
        ["EF01CI02", "Estação do corpo: montar o boneco do corpo e dizer funções.", "Nomeia partes e funções."],
        ["EF01CI03", "Estação do corpo: dizer por que fazemos um cuidado de higiene.", "Explica a razão."],
        ["EF01GE09", "Estação dos mapas: achar um objeto usando o mapa da sala.", "Usa o mapa e as referências."],
        ["EF12EF03", "Estação dos mapas: planejar o caminho mais curto para achar o tesouro.", "Explica a estratégia."],
        ["EF01HI02", "Estação das memórias: contar uma história da família aprendida no bimestre.", "Relaciona a sua história à da família."],
        ["EF01ER03", "Estação das memórias: dizer uma característica sua e uma de um colega, com respeito.", "Valoriza a característica do outro."],
        ["EF01ER01", "Lembrar uma situação da semana em que a turma acolheu um jeito diferente de alguém.", "Acolhe as diferenças com respeito."],
        ["EF01LP07", "Caça ao som: achar no cartaz da semana palavras com um som combinado (/f/, /v/, /m/) e circular a letra.", "Relaciona o som à letra."],
        ["EF12LP01", "Leitura relâmpago de cinco palavras frequentes da turma (nomes, dias, palavras do tema) em fichas.", "Lê globalmente as conhecidas e decodifica as novas."],
        ["EF01LP08", "Montar com sílabas móveis duas palavras do tema da semana.", "Escolhe as sílabas pelo som."],
        ["EF01MA11", "Comandos de posição na sala ou no pátio: direita, esquerda, frente, atrás.", "Usa os termos a partir do próprio corpo."],
        ["EF01LP05", "“Que palavra eu escrevi?”: o professor escreve devagar e a turma lê junto, som por som.", "Junta os sons para ler a palavra."]], {dia: "Qui", tipo: "avaliacao"}),
      A("Autoavaliação com o portfólio: a criança vê a escrita do nome e o desenho de fevereiro e os de agora e diz o que já sabe fazer; o professor registra a fala.", [
        ["EF01LP03", "Comparar a própria escrita de fevereiro e de agora com a escrita convencional.", "Aponta o que mudou na própria escrita."],
        ["EF01HI01MESQ", "Registrar o próprio crescimento como aprendiz.", "Diz uma coisa que aprendeu no bimestre."],
        ["EF15AR14", "Retomar uma sequência de sons e palmas do bimestre e apresentá-la ao grupo.", "Lembra e reproduz a sequência."]], {dia: "Sex", tipo: "avaliacao"})
    ] }
  ];

  /* ============================================================ MAIO */
  if (P.mai) P.mai.sequencia = [
    { titulo: "Semana 1 · Do que brincamos?", atividades: [
      A("Roda de conversa: cada criança mostra ou desenha a brincadeira de que mais gosta e explica como se brinca.", [
        ["EF12EF02", "A criança explica a brincadeira com gestos, fala e desenho, valorizando o que se brinca na comunidade.", "Explica as regras de forma que um colega entenda; usa mais de uma linguagem."],
        ["EF01ER01", "Ouvir que cada um gosta de brincadeiras diferentes, e que algumas são iguais: o eu, o outro e o nós.", "Reconhece gostos parecidos e diferentes sem desvalorizar o do colega."],
        ["EF01HI05", "As brincadeiras atuais da turma são o ponto de partida para comparar com outras épocas.", "Nomeia brincadeiras que faz hoje, em casa, na rua e na escola."]], {dia: "Seg"}),
      A("Pesquisa da turma: “Qual é a sua brincadeira preferida?” Coleta com tracinhos no quadro, tabela e gráfico de colunas montado com quadradinhos de papel.", [
        ["EF01MA22", "A turma escolhe a pergunta, coleta as respostas (até 30) e organiza os dados primeiro com uma representação própria.", "Participa da coleta e propõe um jeito de registrar (tracinhos, desenhos)."],
        ["EF01MA21", "Ler a tabela e o gráfico: qual brincadeira teve mais votos? quantos a mais que a outra?", "Encontra a coluna mais alta e diz o que ela significa."],
        ["EF01MA05", "Comparar os totais das colunas, com apoio da reta numérica.", "Diz qual número é maior e justifica (contando ou pela reta)."],
        ["EF01CO01", "Organizar respostas por categoria é organizar informações por uma característica.", "Põe cada voto no grupo certo."]], {dia: "Ter"}),
      A("Continuação (2º dia) de “Pesquisa da turma”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01MA22", "2º dia: A turma escolhe a pergunta, coleta as respostas (até 30) e organiza os dados primeiro com uma representação própria.", "Participa da coleta e propõe um jeito de registrar (tracinhos, desenhos)."],
        ["EF01MA21", "2º dia: Ler a tabela e o gráfico: qual brincadeira teve mais votos? quantos a mais que a outra?", "Encontra a coluna mais alta e diz o que ela significa."],
        ["EF01MA05", "2º dia: Comparar os totais das colunas, com apoio da reta numérica.", "Diz qual número é maior e justifica (contando ou pela reta)."],
        ["EF01CO01", "2º dia: Organizar respostas por categoria é organizar informações por uma característica.", "Põe cada voto no grupo certo."]], {dia: "Qua", tipo: "continuacao"}),
      A("Caixa de brinquedos: separar e ordenar os brinquedos trazidos de casa por cor, forma, tamanho ou material; a turma adivinha o critério usado pelo colega.", [
        ["EF01MA09", "Organizar e ordenar objetos familiares por atributos.", "Separa por um atributo e diz qual usou; ordena do menor ao maior."],
        ["EF01CO01", "Organizar objetos segundo suas características, com critério explícito.", "Explica o critério e descobre o critério do colega."],
        ["EF01ERERMESQ01", "Os brinquedos como objetos que contam quem somos: de onde veio, quem deu, com quem brinca.", "Conta a história de um brinquedo seu."]], {dia: "Qui"}),
      A("Parlendas de pular corda (“Um, dois, feijão com arroz”; “Suco gelado”): recitar pulando, bater as sílabas no pulo e ler o texto no cartaz.", [
        ["EF01LP19", "Recitar com o ritmo da corda, observando as rimas.", "Recita com entonação e encaixa o pulo no ritmo."],
        ["EF12LP07", "Perceber rima, ritmo e repetição que fazem a parlenda “funcionar” no pulo.", "Aponta as palavras que rimam."],
        ["EF01LP06", "Cada pulo é uma sílaba: segmentar oralmente as palavras.", "Separa a palavra em sílabas no pulo ou na palma."],
        ["EF01LP16", "Ler o texto com o professor e os colegas, sabendo-o de cor.", "Acompanha a leitura apontando no cartaz."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI02", "Mímica: o professor diz uma ação (cheirar, segurar, ouvir) e a criança mostra a parte do corpo.", "Relaciona a parte do corpo à função."],
        ["EF01GE09", "No mapa da sala feito em abril, mostrar onde fica a caixa de brinquedos.", "Usa o mapa e as referências para localizar."],
        ["EF01LP10", "Ditado de letras iniciais dos nomes das brincadeiras (Pião, Bola, Corda).", "Nomeia e escreve a letra inicial (crítica)."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · Brincadeiras de antigamente", atividades: [
      A("Entrevista com um familiar mais velho: “Do que você brincava quando era criança? Onde? Com quem?” Roteiro de perguntas montado com a turma e levado para casa.", [
        ["EF01ERERMESQ03", "Os familiares mais velhos são fonte de saber sobre a infância de antigamente.", "Traz a resposta e diz o nome de quem contou."],
        ["EF01LP24", "Observar como um roteiro de entrevista se organiza: uma pergunta por linha, com ponto de interrogação.", "Reconhece no papel onde está cada pergunta."],
        ["EF01HI05", "As respostas trazem brincadeiras de outra época para comparar com as de hoje.", "Diz uma brincadeira que o familiar fazia."]], {dia: "Seg"}),
      A("Quadro comparativo “Antes e hoje / aqui e em outros lugares”: o que mudou, o que continua igual; incluir uma brincadeira de outro estado ou país trazida por um familiar ou por um livro.", [
        ["EF01HI05", "Comparar brincadeiras atuais com as de outras épocas.", "Aponta uma semelhança e uma diferença (ex.: pião antes de madeira, hoje de plástico)."],
        ["EF01GE02", "Comparar brincadeiras de diferentes lugares.", "Reconhece que a mesma brincadeira pode ter outro nome ou outra regra em outro lugar."],
        ["EF01ER01", "Brincadeiras diferentes não são melhores nem piores: acolher as diferenças.", "Comenta a brincadeira do outro com respeito."]], {dia: "Ter"}),
      A("Mancala e peteca: história e prática. A mancala, jogo de origem africana, é feita com caixa de ovos e sementes; a peteca, de origem indígena, é apresentada com seu nome e sua história.", [
        ["EF15AR24", "Caracterizar e experimentar brinquedos e jogos de diferentes matrizes culturais.", "Diz de onde vem o jogo e brinca seguindo as regras."],
        ["EF01ERERMESQ01", "Os objetos (tabuleiro, sementes, peteca) como marcadores de cultura e identidade, sem tratá-los como exóticos.", "Fala do jogo com respeito, como conhecimento de um povo."],
        ["EF12EF03", "Na mancala e na peteca, a criança planeja estratégias (de onde tirar as sementes, como bater na peteca).", "Explica uma jogada que planejou."],
        ["EF01MA06", "Na mancala, contar e distribuir sementes casa a casa e somar as que ficaram no depósito.", "Soma pequenas quantidades sem recontar tudo desde o 1."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Mancala e peteca”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF15AR24", "2º dia: Caracterizar e experimentar brinquedos e jogos de diferentes matrizes culturais.", "Diz de onde vem o jogo e brinca seguindo as regras."],
        ["EF01ERERMESQ01", "2º dia: Os objetos (tabuleiro, sementes, peteca) como marcadores de cultura e identidade, sem tratá-los como exóticos.", "Fala do jogo com respeito, como conhecimento de um povo."],
        ["EF12EF03", "2º dia: Na mancala e na peteca, a criança planeja estratégias (de onde tirar as sementes, como bater na peteca).", "Explica uma jogada que planejou."],
        ["EF01MA06", "2º dia: Na mancala, contar e distribuir sementes casa a casa e somar as que ficaram no depósito.", "Soma pequenas quantidades sem recontar tudo desde o 1."]], {dia: "Qui", tipo: "continuacao"}),
      A("Jogo de dados “Corrida ao 20”: cada jogada soma os pontos dos dois dados; anota-se o placar e vence quem chega primeiro a 20.", [
        ["EF01MA06", "Somar os dois dados várias vezes constrói os fatos básicos da adição.", "Usa fatos que já memorizou (5 + 5, 6 + 1) em vez de contar nos dedos."],
        ["EF01MA07", "Ver quanto falta para 20 e decompor o número (15 é 10 + 5).", "Diz quanto falta usando a dezena como apoio."],
        ["EF01MA05", "Comparar os placares: quem está na frente? por quanto?", "Compara números de dois algarismos."],
        ["EF01MA20", "Conversa: tirar 13 com dois dados é possível? tirar 2 é certo? talvez?", "Classifica eventos como certo, talvez ou impossível e justifica."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CIMESQ01", "Lembrar um cuidado com o Rio Dona Eugênia conversado em abril.", "Cita um cuidado com a natureza."],
        ["EF01LP06", "Pular corda batendo as sílabas de nomes de brincadeiras novas (bo-li-che, pe-te-ca).", "Segmenta palavras novas em sílabas (crítica)."],
        ["EF01MA04", "Contar as sementes de uma casa da mancala e registrar com algarismo.", "Conta e registra (crítica, retomada de abril)."],
        ["EF01MA09", "Desafio: em que critério o colega organizou estes brinquedos?", "Descobre o atributo usado."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Brincar com números", atividades: [
      A("Problemas da hora do recreio, inventados e resolvidos pela turma: “Eu tinha 8 bolinhas de gude e ganhei 5”; “Tínhamos 12 pulos e erramos no 7”.", [
        ["EF01MA08", "Problemas de juntar, acrescentar, separar e retirar com números de até dois algarismos, com material e desenho.", "Resolve com uma estratégia própria e explica; elabora um problema para o colega."],
        ["EF01MA06", "Usar fatos básicos conhecidos no cálculo.", "Usa um fato conhecido como atalho."]], {dia: "Seg"}),
      A("Amarelinha numerada e boliche de latas com placar: contar pontos e registrar.", [
        ["EF12EF03", "Planejar estratégias para acertar a casa ou derrubar mais latas.", "Ajusta a força ou a mira depois de errar."],
        ["EF01MA05", "Comparar os pontos de cada equipe.", "Diz qual equipe fez mais e quantos a mais."],
        ["EF01MA08", "Quantas latas caíram e quantas ficaram de pé: problema de retirar.", "Calcula o que restou sem recontar todas."]], {dia: "Ter"}),
      A("Continuação (2º dia) de “Amarelinha numerada e boliche de latas com placar”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12EF03", "2º dia: Planejar estratégias para acertar a casa ou derrubar mais latas.", "Ajusta a força ou a mira depois de errar."],
        ["EF01MA05", "2º dia: Comparar os pontos de cada equipe.", "Diz qual equipe fez mais e quantos a mais."],
        ["EF01MA08", "2º dia: Quantas latas caíram e quantas ficaram de pé: problema de retirar.", "Calcula o que restou sem recontar todas."]], {dia: "Qua", tipo: "continuacao"}),
      A("Acervo de parlendas das famílias: cada criança traz uma parlenda aprendida em casa; o professor registra no cartaz com a turma e escreve o nome de quem ensinou.", [
        ["EF01LP18", "Registrar coletivamente parlendas ditadas pela turma.", "Dita a parlenda em partes para o professor escrever."],
        ["EF01ERERMESQ03", "A família e os mais velhos como fonte da tradição oral.", "Diz quem ensinou a parlenda."],
        ["EF01LP16", "Ler e compreender a parlenda registrada.", "Encontra no texto uma palavra que conhece."]], {dia: "Qui"}),
      A("Jogo de palavras das parlendas: com sílabas móveis, montar palavras do texto (“feijão”, “arroz”, “corda”) e comparar sons iniciais e finais.", [
        ["EF01LP08", "Relacionar a sílaba falada com a sua escrita ao montar a palavra.", "Escolhe as sílabas certas e diz por quê (som)."],
        ["EF01LP09", "Comparar palavras que começam ou terminam igual.", "Agrupa palavras pelo som inicial ou final."],
        ["EF01LP06", "Contar as sílabas da palavra antes de montar.", "Diz quantos pedaços tem a palavra."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI05", "Sem o quadro, lembrar uma brincadeira de antigamente e dizer o que mudou.", "Lembra a brincadeira e uma mudança."],
        ["EF01GE02", "Lembrar uma brincadeira que tem outro nome ou outra regra em outro lugar.", "Dá um exemplo."],
        ["EF15AR24", "Jogar mancala de novo e contar de onde vem o jogo.", "Lembra a origem e as regras."],
        ["EF01ER01", "“Eu gosto, você gosta”: lembrar a brincadeira preferida de um colega.", "Lembra o gosto do outro com respeito."],
        ["EF01CI02", "Na amarelinha, dizer que partes do corpo usamos para pular e equilibrar.", "Nomeia partes do corpo e funções (retomada de fevereiro)."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Regras, recriações e mostra de brincadeiras", atividades: [
      A("Leitura de instruções de brincadeiras em cartaz e produção coletiva das regras de uma brincadeira inventada pela turma (título, materiais, passos numerados).", [
        ["EF12LP04", "Ler com o professor instruções reais de brincadeiras.", "Localiza no texto onde estão os materiais e onde estão os passos."],
        ["EF01LP20", "Identificar e reproduzir a forma das instruções: título, lista de materiais, passos numerados.", "Usa números ou marcadores para separar os passos."],
        ["EF01LP17", "Planejar e produzir as instruções, tendo o professor como escriba.", "Propõe um passo em linguagem clara."],
        ["EF01CO03", "As regras são uma sequência de passos que precisa estar na ordem certa (algoritmo).", "Percebe quando um passo está fora de ordem ou faltando."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Leitura de instruções de brincadeiras em cartaz e produção coletiva…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP04", "2º dia: Ler com o professor instruções reais de brincadeiras.", "Localiza no texto onde estão os materiais e onde estão os passos."],
        ["EF01LP20", "2º dia: Identificar e reproduzir a forma das instruções: título, lista de materiais, passos numerados.", "Usa números ou marcadores para separar os passos."],
        ["EF01LP17", "2º dia: Planejar e produzir as instruções, tendo o professor como escriba.", "Propõe um passo em linguagem clara."],
        ["EF01CO03", "2º dia: As regras são uma sequência de passos que precisa estar na ordem certa (algoritmo).", "Percebe quando um passo está fora de ordem ou faltando."]], {dia: "Ter", tipo: "continuacao"}),
      A("Recriação: brincar a brincadeira inventada no pátio, mudar uma regra para todos participarem e combinar outros lugares e horários para brincar (casa, praça, recreio).", [
        ["EF12EF04", "Propor e produzir alternativas para praticar as brincadeiras em outros momentos e espaços.", "Sugere uma adaptação ou um lugar para brincar fora da aula."],
        ["EF12EF02", "Explicar a brincadeira recriada para outra turma.", "Explica a regra nova com clareza."],
        ["EF01CI04", "Para adaptar a regra, a turma compara características físicas (altura, alcance, ritmo) sem excluir ninguém.", "Propõe uma adaptação pensando no colega, sem rir das diferenças."],
        ["EF01CO03", "Testar o passo a passo escrito e corrigir o que não funcionou.", "Identifica um passo que precisou mudar."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Recriação”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12EF04", "2º dia: Propor e produzir alternativas para praticar as brincadeiras em outros momentos e espaços.", "Sugere uma adaptação ou um lugar para brincar fora da aula."],
        ["EF12EF02", "2º dia: Explicar a brincadeira recriada para outra turma.", "Explica a regra nova com clareza."],
        ["EF01CI04", "2º dia: Para adaptar a regra, a turma compara características físicas (altura, alcance, ritmo) sem excluir ninguém.", "Propõe uma adaptação pensando no colega, sem rir das diferenças."],
        ["EF01CO03", "2º dia: Testar o passo a passo escrito e corrigir o que não funcionou.", "Identifica um passo que precisou mudar."]], {dia: "Qui", tipo: "continuacao"}),
      A("Mostra de brincadeiras para outra turma: cada grupo apresenta uma brincadeira de antigamente ou de outro lugar com um cartaz desenhado, ensina as regras e conta de onde ela vem.", [
        ["EF01HI05", "Apresentar semelhanças e diferenças entre brincadeiras de antes e de hoje.", "Explica ao público o que mudou e o que continua."],
        ["EF01GE02", "Mostrar que brincadeiras variam conforme o lugar.", "Diz de que lugar vem a brincadeira."],
        ["EF15AR24", "Experimentar e caracterizar brinquedos e brincadeiras de diferentes matrizes culturais, como a mancala e a peteca.", "Apresenta o brinquedo com sua origem."],
        ["EF01ER01", "Acolher as brincadeiras diferentes trazidas pelos grupos.", "Participa da brincadeira do outro grupo com respeito."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA08", "Problemas rápidos com os placares do mês: “quantos pontos a mais?”, “quantos faltam para 20?”.", "Resolve com estratégia própria e explica."],
        ["EF01MA21", "Ler de novo o gráfico da brincadeira preferida, sem ajuda: qual teve menos votos?", "Lê o gráfico sozinho."],
        ["EF01MA20", "Certo, talvez ou impossível? Cartões com situações das brincadeiras.", "Classifica e justifica."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."],
        ["EF01MA11", "“Onde está?”: a criança descreve onde está um objeto em relação a si e o colega encontra.", "Descreve posições com precisão."],
        ["EF01LP05", "Escrever com o professor uma frase do tema da semana, falando devagar: cada som vira letra.", "Escreve letras que correspondem aos sons da fala."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ JUNHO */
  if (P.jun) P.jun.sequencia = [
    { titulo: "Semana 1 · Que festas fazemos?", atividades: [
      A("Roda com fotos de festas trazidas pelas famílias (aniversário, festa da escola, festa do bairro, festa religiosa): cada criança conta o que se comemora e como.", [
        ["EF01HI08", "Diferenciar festas da escola, da família e da comunidade e falar do seu significado.", "Classifica a foto em escola, família ou comunidade e diz o que se comemora."],
        ["EF01ER06", "As pessoas manifestam sentimentos, memórias e crenças de formas diferentes nas festas; algumas famílias não fazem certas festas, e isso é respeitado.", "Fala da festa da sua família e escuta a do colega sem julgar."],
        ["EF01ERERMESQ01", "Roupas, comidas, enfeites e instrumentos como objetos que contam quem somos.", "Identifica um objeto da festa e o que ele significa para a família."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Roda com fotos de festas trazidas pelas famílias (aniversário, fest…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01HI08", "2º dia: Diferenciar festas da escola, da família e da comunidade e falar do seu significado.", "Classifica a foto em escola, família ou comunidade e diz o que se comemora."],
        ["EF01ER06", "2º dia: As pessoas manifestam sentimentos, memórias e crenças de formas diferentes nas festas; algumas famílias não fazem certas festas, e isso é respeitado.", "Fala da festa da sua família e escuta a do colega sem julgar."],
        ["EF01ERERMESQ01", "2º dia: Roupas, comidas, enfeites e instrumentos como objetos que contam quem somos.", "Identifica um objeto da festa e o que ele significa para a família."]], {dia: "Ter", tipo: "continuacao"}),
      A("Passeio ou fotos de praças e ruas de Mesquita em dia de festa e em dia comum: quem usa? para quê?", [
        ["EF01GE03", "Observar usos do espaço público para o lazer e para manifestações.", "Diz como o mesmo lugar é usado de jeitos diferentes."],
        ["EF01HI08", "Festas da comunidade acontecem em espaços públicos; festas da família, em casa.", "Relaciona o tipo de festa ao lugar onde ela acontece."]], {dia: "Qua"}),
      A("Leitura de cartazes e convites reais de festas (escola, bairro, aniversário): o que está escrito, quando é, onde é?", [
        ["EF12LP10", "Ler e compreender, com o professor, cartazes e avisos da comunidade escolar.", "Localiza a data, o lugar e o nome da festa."],
        ["EF12LP02", "Buscar e ler, com mediação, textos que circulam em papel e em meios digitais.", "Diz para que serve aquele texto."],
        ["EF01LP04", "Distinguir letras de números, horários e outros sinais (@, setas, emojis).", "Separa no cartaz o que é letra e o que é outro sinal."],
        ["EF01LP11", "Observar letras maiúsculas e minúsculas, de imprensa e cursivas, nos títulos e no texto.", "Encontra a mesma letra em formatos diferentes."]], {dia: "Qui"}),
      A("Continuação (2º dia) de “Leitura de cartazes e convites reais de festas (escola, bairro, ani…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP10", "2º dia: Ler e compreender, com o professor, cartazes e avisos da comunidade escolar.", "Localiza a data, o lugar e o nome da festa."],
        ["EF12LP02", "2º dia: Buscar e ler, com mediação, textos que circulam em papel e em meios digitais.", "Diz para que serve aquele texto."],
        ["EF01LP04", "2º dia: Distinguir letras de números, horários e outros sinais (@, setas, emojis).", "Separa no cartaz o que é letra e o que é outro sinal."],
        ["EF01LP11", "2º dia: Observar letras maiúsculas e minúsculas, de imprensa e cursivas, nos títulos e no texto.", "Encontra a mesma letra em formatos diferentes."]], {dia: "Sex", tipo: "continuacao"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA07", "Mostrar 15 com palitos amarrados de 10 em 10: um amarrado e mais 5.", "Compõe o número com dezena e unidades (crítica)."],
        ["EF01MA08", "Problema da corrida ao 20: “tenho 12, quantos faltam?”.", "Resolve com material ou desenho."],
        ["EF01CI04", "Lembrar uma adaptação feita para todos brincarem e por quê.", "Fala das diferenças com respeito."],
        ["EF12EF04", "Contar onde brincou fora da escola da brincadeira aprendida em maio.", "Relata uma prática fora da escola."],
        ["EF01LP07", "O professor fala um som e a criança mostra a letra na cartela.", "Mostra a letra correta para o som."],
        ["EF12LP01", "Ler em dupla o cartaz ou a lista da semana, apontando as palavras.", "Lê as palavras do cartaz com precisão."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · Dançar e cantar", atividades: [
      A("Rodas e danças da comunidade: ciranda, quadrilha e jongo. O jongo é apresentado com sua história (patrimônio cultural do Sudeste, registrado pelo IPHAN) e, se possível, com a visita de um grupo ou vídeo de jongueiros.", [
        ["EF15AR08", "Experimentar e apreciar formas distintas de dança.", "Experimenta os movimentos e observa os colegas dançando."],
        ["EF12EF12", "Identificar ritmo, espaço e gestos de cada dança.", "Diz se a dança é em roda, em fila ou em pares e marca o ritmo."],
        ["EF15AR25", "Conhecer e valorizar o patrimônio cultural, com destaque para a matriz africana do jongo.", "Diz de onde vem o jongo e o que ele celebra."],
        ["EF01ERERMESQ01", "Saia rodada, tambor e roupa da quadrilha como símbolos de cada manifestação.", "Relaciona o objeto à dança."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Rodas e danças da comunidade”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF15AR08", "2º dia: Experimentar e apreciar formas distintas de dança.", "Experimenta os movimentos e observa os colegas dançando."],
        ["EF12EF12", "2º dia: Identificar ritmo, espaço e gestos de cada dança.", "Diz se a dança é em roda, em fila ou em pares e marca o ritmo."],
        ["EF15AR25", "2º dia: Conhecer e valorizar o patrimônio cultural, com destaque para a matriz africana do jongo.", "Diz de onde vem o jongo e o que ele celebra."],
        ["EF01ERERMESQ01", "2º dia: Saia rodada, tambor e roupa da quadrilha como símbolos de cada manifestação.", "Relaciona o objeto à dança."]], {dia: "Ter", tipo: "continuacao"}),
      A("Conversa depois da dança: como cada um se sentiu? Todos dançam do mesmo jeito? O corpo de cada um é diferente e todos podem dançar.", [
        ["EF15AR12", "Discutir com respeito e sem preconceito as experiências de dança.", "Comenta a própria experiência e a do colega sem zombar."],
        ["EF01CI04", "Comparar características físicas entre colegas (altura, tamanho dos passos) com acolhimento e respeito.", "Fala das diferenças físicas sem ranquear nem fazer piada."],
        ["EF12EF12", "Valorizar as manifestações de diferentes culturas.", "Reconhece o valor de uma dança que não conhecia."]], {dia: "Qua"}),
      A("Cantigas e quadrinhas da festa: recitar, ler no cartaz e registrar a que a turma mais gostou; apreciar um poema sobre festa.", [
        ["EF12LP18", "Apreciar textos versificados, rimas e sonoridades.", "Diz o trecho de que mais gostou."],
        ["EF12LP05", "Produzir com a turma uma nova estrofe para a cantiga.", "Propõe um verso que rima."],
        ["EF01LP07", "Trocar um som e ver o que muda: “balão / talão”, “fogueira / bandeira”.", "Identifica o som que mudou e a letra que o representa."]], {dia: "Qui"}),
      A("Bandeirinhas: cada criança faz duas; a turma conta de 2 em 2 e calcula quantas faltam para enfeitar a sala.", [
        ["EF01MA06", "Juntar parcelas iguais e somar.", "Conta de 2 em 2 com segurança."],
        ["EF01MA07", "Agrupar de 10 em 10 para contar mais rápido.", "Forma grupos de 10 sem que o professor peça."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI08", "Mostrar uma foto de festa: é da escola, da família ou da comunidade?", "Classifica sem ajuda."],
        ["EF01GE03", "Lembrar como a praça é usada em dia de festa e em dia comum.", "Compara os dois usos."],
        ["EF01ER06", "Lembrar uma forma diferente de celebrar que um colega contou.", "Lembra com respeito."],
        ["EF01HI02", "Lembrar uma pessoa da família ou da comunidade que ensinou algo à turma neste ano e o que ensinou.", "Liga a história da turma à da comunidade."],
        ["EF01LP10", "Bingo de letras: o professor diz o nome da letra.", "Reconhece a letra pelo nome."],
        ["EF01GE09", "Usar o mapa da sala ou da escola para achar um objeto escondido.", "Usa o mapa e os referenciais."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Convite e preparação da festa", atividades: [
      A("Planejamento e escrita coletiva do convite da festa da turma (o quê, quando, onde, quem convida), com o professor como escriba; depois, cada criança copia o seu convite.", [
        ["EF12LP06", "Planejar e produzir um convite, considerando a situação e a finalidade.", "Indica o que precisa ter num convite."],
        ["EF01LP12", "Na escrita coletiva, observar os espaços entre as palavras.", "Aponta onde termina uma palavra."],
        ["EF01LP05", "Ao escrever com o professor, perceber que se escreve o que se fala, som por som.", "Diz que letra vem a seguir a partir do som."],
        ["EF01LP04", "A data e o horário usam números e sinais, não letras.", "Escreve a data com algarismos no lugar certo."]], {dia: "Seg"}),
      A("Convite em vários meios: cartaz na porta, bilhete na agenda e áudio gravado no celular da escola para as famílias que preferem ouvir.", [
        ["EF01CO04", "A mesma informação pode ser registrada e transmitida em meios diferentes.", "Diz que o cartaz, o bilhete e o áudio dizem a mesma coisa."],
        ["EF01CO06", "O celular da escola é um artefato computacional usado para uma necessidade da turma (avisar as famílias).", "Explica para que o aparelho foi usado."],
        ["EF01LP10", "Antes de gravar, soletrar o nome da festa e do lugar nomeando as letras.", "Nomeia as letras de uma palavra do convite."]], {dia: "Ter"}),
      A("Leitura de nomes de comidas e enfeites da festa: ler palavras conhecidas de uma vez e decifrar as novas.", [
        ["EF12LP01", "Ler globalmente palavras frequentes (milho, bolo, pipoca) e decodificar as novas.", "Lê uma palavra nova pelas sílabas."],
        ["EF01LP05", "As letras representam os sons: ler “pi-po-ca” juntando os sons.", "Junta os sons para ler a palavra."],
        ["EF01LP11", "Ler as palavras em letra de imprensa e em cursiva.", "Reconhece a mesma palavra nos dois formatos."],
        ["EF01LP08", "Relacionar cada sílaba falada com sua escrita ao decifrar a palavra.", "Aponta a sílaba escrita enquanto a fala."]], {dia: "Qua"}),
      A("Lista de compras e de tarefas da festa: quantos copos, pratos e bandeirinhas precisamos? Material dourado ou palitos amarrados de 10 em 10.", [
        ["EF01MA07", "Compor e decompor números com material: 24 é 10 + 10 + 4.", "Monta o número com dezenas e unidades e explica."],
        ["EF01MA08", "“Já temos 12 copos e precisamos de 20: quantos faltam?” Problemas de completar e retirar.", "Resolve com material e registra a conta como souber."],
        ["EF01MA05", "Comparar quantidades: temos mais pratos ou mais copos?", "Compara e diz quantos a mais."],
        ["EF01MA06", "Usar fatos básicos (10 + 10, 5 + 5) no cálculo.", "Usa um fato conhecido como atalho."]], {dia: "Qui"}),
      A("Ensaio da dança da festa: a turma escolhe a dança, combina o espaço (roda, fila, pares) e ensaia o ritmo com palmas antes da música.", [
        ["EF15AR08", "Experimentar a dança escolhida, com atenção aos movimentos.", "Acompanha o ritmo e os movimentos do grupo."],
        ["EF12EF12", "Identificar ritmo, espaço e gestos da dança ao ensaiar.", "Diz se a dança é em roda, fila ou pares e marca o ritmo."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI02", "Apontar e nomear as partes do corpo usadas numa atividade da semana e dizer para que servem.", "Nomeia partes do corpo e suas funções."],
        ["EF01HI02", "Mostrar um objeto ou foto (com autorização) e contar de quem era e o que ele conta da família.", "Relaciona objetos à história da família."],
        ["EF01GE09", "Marcar no mapa da sala ou da escola onde aconteceu uma atividade da semana.", "Localiza no mapa com referências."],
        ["EF01ER01", "Roda “parecidos e diferentes”: uma coisa em comum e uma diferente entre dois colegas, com respeito.", "Acolhe semelhanças e diferenças."],
        ["EF01MA04", "Contar uma coleção da sala e registrar com algarismo.", "Conta sem pular e registra o total."],
        ["EF01LP06", "Bater palmas nas sílabas de palavras do tema da semana e dizer quantas são.", "Segmenta palavras de 2 a 4 sílabas."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · A festa e o depois", atividades: [
      A("A festa da turma: dança, cantigas e brincadeiras, sem caráter religioso obrigatório; depois, desenho e frase sobre a festa.", [
        ["EF01HI08", "Viver uma festa escolar e diferenciá-la de outras festas.", "Diz o que se comemora na festa da escola."],
        ["EF15AR08", "Apresentar a dança ensaiada.", "Dança com o grupo, seguindo o ritmo."],
        ["EF01ER06", "Cada família participa do seu jeito; ninguém é obrigado a usar roupa típica nem a seguir uma crença.", "Respeita quem participa de outro jeito."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “A festa da turma”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01HI08", "2º dia: Viver uma festa escolar e diferenciá-la de outras festas.", "Diz o que se comemora na festa da escola."],
        ["EF15AR08", "2º dia: Apresentar a dança ensaiada.", "Dança com o grupo, seguindo o ritmo."],
        ["EF01ER06", "2º dia: Cada família participa do seu jeito; ninguém é obrigado a usar roupa típica nem a seguir uma crença.", "Respeita quem participa de outro jeito."]], {dia: "Ter", tipo: "continuacao"}),
      A("Continuação (3º dia) de “A festa da turma”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01HI08", "3º dia: Viver uma festa escolar e diferenciá-la de outras festas.", "Diz o que se comemora na festa da escola."],
        ["EF15AR08", "3º dia: Apresentar a dança ensaiada.", "Dança com o grupo, seguindo o ritmo."],
        ["EF01ER06", "3º dia: Cada família participa do seu jeito; ninguém é obrigado a usar roupa típica nem a seguir uma crença.", "Respeita quem participa de outro jeito."]], {dia: "Qua", tipo: "continuacao"}),
      A("Depois da festa: texto coletivo “Como foi a nossa festa”, com o professor como escriba, e leitura em voz alta das palavras do convite e da lista de compras.", [
        ["EF01LP12", "Observar os espaços entre as palavras no texto coletivo.", "Aponta onde termina uma palavra."],
        ["EF01LP05", "Escrever com o professor: cada som vira letra.", "Antecipa letras pelo som."],
        ["EF12LP01", "Ler globalmente palavras já conhecidas do convite e da lista.", "Lê palavras do tema sem soletrar."]], {dia: "Qui"}),
      A("Continuação (2º dia) de “Depois da festa”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01LP12", "2º dia: Observar os espaços entre as palavras no texto coletivo.", "Aponta onde termina uma palavra."],
        ["EF01LP05", "2º dia: Escrever com o professor: cada som vira letra.", "Antecipa letras pelo som."],
        ["EF12LP01", "2º dia: Ler globalmente palavras já conhecidas do convite e da lista.", "Lê palavras do tema sem soletrar."]], {dia: "Sex", tipo: "continuacao"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA07", "Quantos copos usamos? Mostrar com dezenas e unidades.", "Compõe e decompõe (crítica)."],
        ["EF01MA06", "Fatos rápidos: 10 + 5, 5 + 5, 8 + 2 com os dedos ou palitos.", "Usa fatos conhecidos."],
        ["EF01CI02", "Desenhar de memória o contorno do corpo e marcar cinco partes com suas funções.", "Representa e explica as partes do corpo."],
        ["EF01GE09", "Desenhar um mapa simples do pátio com três referências e trocar com o colega.", "Elabora e lê um mapa simples."],
        ["EF12EF12", "Dançar de novo, de memória, a dança da festa.", "Lembra os gestos e o ritmo."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ JULHO */
  if (P.jul) P.jul.sequencia = [
    { titulo: "Semana 1 · Combinados, a sala que queremos e esportes de precisão", atividades: [
      A("Leitura de uma história sobre amizade e convivência e roda de conversa: quem são os personagens? o que aconteceu? quando? onde?", [
        ["EF01LP26", "Identificar personagens, enredo, tempo e espaço na história lida.", "Nomeia os personagens e conta o problema da história."],
        ["EF01LP01", "O professor lê apontando a direção da escrita.", "Acompanha a direção ao “ler” uma página."],
        ["EF01ER03", "A história mostra personagens diferentes que se respeitam.", "Diz uma característica de um personagem e de si mesmo."]], {dia: "Seg"}),
      A("Assembleia da turma: o que nos ajuda a conviver bem na sala, no pátio e no refeitório? Escrita coletiva da lista de combinados (professor como escriba) e cópia individual.", [
        ["EF01GE04", "Discutir e elaborar coletivamente regras de convívio em diferentes espaços.", "Propõe um combinado e diz em que lugar ele vale."],
        ["EF01LP21", "Escrever, com a ajuda do professor, uma lista de regras da comunidade escolar.", "Dita um combinado em frase curta e clara."],
        ["EF12LP03", "Copiar a lista mantendo a forma: um combinado por linha, espaço entre as palavras.", "Volta ao cartaz quando tem dúvida e copia mantendo os espaços."],
        ["EF01LP03", "Comparar a própria escrita de uma palavra com a escrita do cartaz.", "Aponta o que ficou igual e o que mudou."],
        ["EF01LP08", "Ao copiar, relacionar sílabas faladas e escritas.", "Lê em voz alta o que copiou, apontando as sílabas."]], {dia: "Ter"}),
      A("Escrevivência coletiva “Como somos e como convivemos”: cada criança diz uma coisa de que gosta em si e uma coisa que aprendeu com um colega.", [
        ["EF01ERERMESQ04", "Registrar, em escrita coletiva, as vivências da turma.", "Contribui com uma frase sobre si e sobre a turma."],
        ["EF01CI04", "Comparar características físicas e de jeito com valorização e respeito.", "Fala de si e do outro sem comparações que desvalorizam."],
        ["EF01ER03", "Reconhecer e respeitar as características físicas e subjetivas de cada um.", "Valoriza uma característica de um colega."],
        ["EF01LP25", "O texto é produzido com o professor como escriba.", "Ajuda a organizar as frases do texto."]], {dia: "Qua"}),
      A("Dramatização: a turma encena uma situação de conflito no recreio e mostra outro jeito de resolver; depois, conversa sobre as cenas.", [
        ["EF15AR21", "Faz de conta e experimentar-se no lugar do outro.", "Assume um papel e muda o jeito de falar ou agir."],
        ["EF15AR06", "Dialogar sobre a sua criação e a dos colegas.", "Diz o que entendeu da cena do colega."],
        ["EF01ER03", "Colocar-se no lugar do outro com respeito.", "Explica como o personagem se sentiu."]], {dia: "Qui"}),
      A("Esportes de precisão: boliche com garrafas PET e arremesso de saquinhos ao alvo; a turma combina as regras de segurança, joga, anota quantos pinos caíram e recria o jogo.", [
        ["EF12EF05", "Experimentar esportes de precisão em equipe.", "Participa em equipe e ajusta a mira."],
        ["EF12EF06", "Discutir por que as regras (distância, vez de cada um) protegem todos.", "Explica uma regra e o risco que ela evita."],
        ["EF12EF01.RJ", "Identificar o que boliche e alvo têm em comum e recriar o jogo.", "Propõe uma variação (outra distância, outro alvo)."],
        ["EF01MA08", "Quantos caíram, quantos ficaram de pé: problema de retirar.", "Calcula o que restou e registra."],
        ["EF01HI05", "Comparar com jogos de precisão de outras épocas e lugares (bocha nas praças, bolinha de gude, jogo de malha), perguntando aos mais velhos.", "Aponta uma semelhança entre o boliche de hoje e um jogo antigo."]], {dia: "Sex"})
    ] },
    { titulo: "Semana 2 · Revisão e avaliação do 2º bimestre", tipo: "avaliacao", atividades: [
      A("Combinados para usar os aparelhos da escola (celular, computador, câmera): pedir ajuda, não tirar foto de colegas sem permissão, cuidar do aparelho.", [
        ["EF01CO07", "Combinados para uso seguro e responsável da tecnologia e dos dados.", "Explica por que não se fotografa um colega sem perguntar."],
        ["EF01LP21", "O combinado entra na lista da turma.", "Ajuda a escrever o combinado."],
        ["EF12LP17", "Ler com o professor um aviso ou enunciado com instruções sobre os aparelhos.", "Localiza a instrução no texto."]], {dia: "Seg"}),
      A("Reorganizar a sala: desenhar a planta (vista de cima), com a porta, o quadro, as janelas e as mesas; depois, mudar as mesas de lugar segundo a planta. Em seguida: Jogo “Onde está?”: um objeto escondido e pistas dadas pelos colegas (perto da janela, à esquerda da porta).", [
        ["EF01MA02MESQ", "Fazer o esboço de uma planta simples da sala.", "Representa os objetos vistos de cima, na posição aproximada."],
        ["EF01MA12", "Descrever a localização dos objetos a partir de um ponto de referência (a porta, o quadro).", "Diz onde fica algo usando um ponto de referência."],
        ["EF01MA11", "Descrever posições em relação a si: à minha direita, atrás de mim.", "Usa direita e esquerda a partir do próprio corpo."],
        ["EF01GE01", "Comparar a sala com outros lugares de vivência (casa, pátio).", "Diz uma semelhança e uma diferença entre a sala e a casa."]], {dia: "Ter"}),
      A("Fechamento do bimestre: sondagem de escrita (acompanhamento) e de contagem e cálculo; atualização do andamento das habilidades críticas.", [
        ["EF01LP08", "Sondar a relação entre sons e letras.", "Comparar com abril e atualizar o andamento."],
        ["EF01MA11", "Sondar a descrição de posições.", "Atualizar o andamento."]], {dia: "Qua"}),
      A("Circuito de retomada em estações (sem nota, em grupos pequenos): parlendas e palavras, números e placares, festas e brincadeiras, corpo e dança. A criança tenta primeiro sozinha, com pistas, e recebe retorno na hora; o professor anota.", [
        ["EF01LP06", "Estação das parlendas: bater as sílabas de palavras das parlendas e do convite.", "Segmenta palavras de 3 sílabas (crítica: atualizar o andamento)."],
        ["EF01LP19", "Estação das parlendas: recitar uma parlenda do acervo da turma.", "Recita com entonação e rima."],
        ["EF01LP11", "Estação das palavras: ligar a mesma palavra em letra maiúscula, minúscula e cursiva.", "Relaciona os formatos."],
        ["EF01MA07", "Estação dos números: montar números até 30 com amarrados de 10.", "Compõe e decompõe (crítica: atualizar o andamento)."],
        ["EF01MA08", "Estação dos números: problemas de juntar e retirar com placares.", "Resolve e explica."],
        ["EF01MA04", "Estimar quantos objetos há num pote e depois contar para conferir.", "Conta e compara com a estimativa."],
        ["EF01HI02", "Contar ao colega algo da história da família ligado ao tema da semana.", "Relaciona a própria história à da família e da comunidade."],
        ["EF01HI08", "Estação das festas e brincadeiras: festa da escola, da família ou da comunidade?", "Classifica e explica."],
        ["EF01GE09", "Usar o mapa da sala ou da escola para achar um objeto escondido.", "Usa o mapa e os referenciais."],
        ["EF01CI02", "Mímica: o professor diz uma ação (cheirar, segurar, ouvir) e a criança mostra a parte do corpo.", "Relaciona a parte do corpo à função."],
        ["EF15AR08", "Estação do corpo e da dança: dançar um trecho da dança da festa.", "Acompanha o ritmo."],
        ["EF12EF06", "Estação do corpo e da dança: explicar uma regra de segurança do boliche.", "Explica a regra e o risco."],
        ["EF01ER01", "“Eu, você, nós”: cada criança diz algo que faz sozinha, algo que faz com um colega e algo que a turma faz junta.", "Reconhece o eu, o outro e o nós."],
        ["EF01LP10", "Ordenar pela primeira letra fichas com palavras do tema da semana.", "Nomeia as letras e usa a ordem alfabética."],
        ["EF01MA05", "Comparar dois números do dia (a data, quantos vieram, quantos faltaram): qual é maior? Conferir na reta numérica.", "Compara números de dois algarismos e justifica."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."],
        ["EF01LP05", "Três palavras do tema da semana escritas sem modelo e depois comparadas com a escrita do professor.", "Registra os sons da palavra e percebe o que faltou."],
        ["EF12LP01", "Leitura relâmpago de cinco palavras frequentes da turma (nomes, dias, palavras do tema) em fichas.", "Lê globalmente as conhecidas e decodifica as novas."],
        ["EF01MA06", "Fatos rápidos da adição com dedos ou palitos: pares que dão 10 e dobros.", "Usa fatos conhecidos sem contar tudo de novo."]], {dia: "Qui", tipo: "avaliacao"}),
      A("Autoavaliação com o portfólio do semestre: comparar a escrita de fevereiro, abril e julho e escolher a produção de que mais gosta; o professor registra a fala.", [
        ["EF01LP07", "Troca de um som: mudar a primeira letra de uma palavra conhecida e ler a nova (bala, mala, sala).", "Identifica o som novo e a letra que o representa."],
        ["EF01ERERMESQ04", "Juntar à escrevivência da turma uma frase sobre o semestre.", "Contribui com uma frase sobre si."],
        ["EF15AR06", "Dialogar sobre a produção escolhida e as dos colegas.", "Explica a escolha."]], {dia: "Sex", tipo: "avaliacao"})
    ] }
  ];

  /* ============================================================ AGOSTO */
  if (P.ago) P.ago.sequencia = [
    { titulo: "Semana 1 · O meu dia e o calendário", atividades: [
      A("Cartões da rotina: a turma desenha o que faz ao acordar, na escola, à tarde e à noite e coloca os cartões em ordem; depois, troca dois cartões de lugar e discute o que dá errado.", [
        ["EF01MA16", "Relatar a sequência de acontecimentos de um dia, com desenhos e fala, usando horários quando possível.", "Ordena os cartões e conta o dia na sequência certa."],
        ["EF01CI05", "Nomear os períodos do dia: manhã, tarde e noite.", "Coloca cada cartão no período certo."],
        ["EF01CO02", "A rotina é uma sequência de passos do dia a dia; fora de ordem, não funciona (calçar o sapato antes da meia).", "Percebe e explica um passo fora de ordem."]], {dia: "Seg"}),
      A("Teatro da rotina: em grupos, a turma encena sem falar um momento do dia (acordar, tomar banho, pegar o ônibus) e os colegas adivinham o que é e em que período acontece.", [
        ["EF15AR19", "Descobrir a teatralidade dos gestos do cotidiano.", "Usa gestos e expressões que os colegas reconhecem."],
        ["EF01CI05", "Relacionar a ação ao período do dia.", "Diz se a cena é de manhã, de tarde ou de noite."]], {dia: "Ter"}),
      A("Relógio e horários: a turma marca no relógio de parede a hora de chegar, do lanche e da saída, e escreve os horários no quadro da rotina.", [
        ["EF01MA16", "Associar acontecimentos do dia a horários.", "Diz o que acontece em um horário marcado."],
        ["EF01MA01", "Os números do relógio indicam ordem e hora, não quantidade de objetos.", "Explica que “10 horas” não é “10 coisas”."]], {dia: "Qua"}),
      A("Brincadeira “Lobo, que horas são?” no pátio: o lobo responde uma hora e a turma dá aquele número de passos; na hora do jantar, o lobo pega.", [
        ["EF12EF01", "Experimentar e recriar uma brincadeira popular, respeitando as diferenças de desempenho.", "Brinca respeitando as regras e os colegas mais lentos."],
        ["EF12EF03", "Planejar estratégias para não ser pego (dar passos menores, ficar perto da linha).", "Explica a estratégia que usou."],
        ["EF01MA01", "O número da hora vira quantidade de passos: o mesmo número em dois usos.", "Conta os passos de acordo com a hora dita."]], {dia: "Qui"}),
      A("Calendário da turma: todos os dias, uma criança marca a data, diz o dia da semana e o professor escreve a data completa no quadro; a turma marca os aniversários e os eventos do mês.", [
        ["EF01MA17", "Relacionar dias da semana e meses do ano usando o calendário.", "Diz que dia da semana foi ontem e qual será amanhã."],
        ["EF01MA18", "Escrever a data com dia, mês e ano, consultando o calendário.", "Escreve a data completa do dia."],
        ["EF01CO04", "O calendário guarda informações da turma (aniversários, passeios) e as transmite a todos.", "Explica que o calendário serve para lembrar e avisar."],
        ["EF01CO05", "A data é uma informação escrita num código (04/08/2026 ou “4 de agosto”).", "Lê uma data escrita em números e por extenso."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI02", "Lembrar uma pessoa da família ou da comunidade que ensinou algo à turma neste ano e o que ensinou.", "Liga a história da turma à da comunidade."],
        ["EF01GE04", "Ler juntos os combinados de julho: qual combinado vale também no pátio?", "Lembra e aplica um combinado."],
        ["EF01MA11", "No teatro da rotina, o colega diz: “a cama está à sua esquerda”; a criança aponta.", "Usa direita e esquerda pelo próprio corpo (crítica)."],
        ["EF01ER01", "Lembrar uma situação da semana em que a turma acolheu um jeito diferente de alguém.", "Acolhe as diferenças com respeito."],
        ["EF01LP08", "Ditado de sílabas de nomes dos dias (SE, GUN, DA).", "Relaciona som e escrita (crítica)."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · Dia, noite e seres vivos", atividades: [
      A("Leitura dos nomes dos dias e dos meses: palavras que se repetem (“feira”) e jogo de sílabas.", [
        ["EF12LP01", "Ler globalmente palavras frequentes (segunda, sexta, feira) e decodificar as novas.", "Lê os nomes dos dias sem ajuda."],
        ["EF01LP08", "Relacionar sílabas faladas e escritas (SE-GUN-DA, SEX-TA).", "Aponta a sílaba escrita ao falar."],
        ["EF01LP06", "Contar as sílabas dos nomes dos meses.", "Separa o nome do mês em sílabas."],
        ["EF01LP07", "Comparar “sexta” e “sesta”, “dia” e “tia”: um som diferente, uma letra diferente.", "Identifica a letra que muda."]], {dia: "Seg"}),
      A("Investigação: quem vive de dia e quem vive de noite? Imagens de animais diurnos e noturnos (coruja, morcego, galo, borboleta) e plantas que se abrem ou se fecham; a turma separa e explica.", [
        ["EF01CI06", "Exemplos de como dia e noite orientam o ritmo de animais, plantas e pessoas.", "Dá um exemplo de animal noturno e diz o que ele faz à noite."],
        ["EF01ER04", "Valorizar a diversidade das formas de vida: cada ser vive do seu jeito.", "Fala com respeito e curiosidade sobre animais diferentes."],
        ["EF12LP17", "Ler com o professor pequenas curiosidades sobre os animais.", "Localiza no texto uma informação nova."]], {dia: "Ter"}),
      A("Página de curiosidades da turma “Bichos da noite”: cada grupo escolhe um animal e o professor escreve o que eles descobriram; a turma ilustra.", [
        ["EF01LP22", "Planejar e produzir, com o professor, um texto de curiosidades do campo investigativo.", "Contribui com uma informação e sugere o título."],
        ["EF01LP05", "Ao ditar, a criança vê o professor transformar sons em letras.", "Antecipa a letra de um som conhecido."],
        ["EF01LP01", "O professor escreve da esquerda para a direita e de cima para baixo.", "Aponta onde o texto começa e para onde segue."]], {dia: "Qua"}),
      A("Trabalhos de dia e de noite: conversa com familiares ou funcionários da escola (padeiro, vigia, enfermeira, motorista de ônibus) sobre o horário e o que fazem.", [
        ["EF01GE07", "Descrever atividades de trabalho da comunidade.", "Conta o que faz um trabalhador e em que horário."],
        ["EF01CI06", "A noite e o dia também organizam o trabalho das pessoas.", "Dá um exemplo de trabalho noturno."],
        ["EF01ERERMESQ03", "O relato do familiar ou do funcionário é fonte de saber sobre a comunidade.", "Diz quem contou e o que aprendeu."]], {dia: "Qui"}),
      A("Saberes da família sobre a lua, o plantio e o tempo: cada criança traz um saber de casa (lua para plantar, cortar o cabelo, pescar) e a turma registra num cartaz, com o nome de quem ensinou.", [
        ["EF01ERERMESQ03", "Valorizar a tradição oral das famílias como fonte de saber.", "Traz um saber e diz quem ensinou."],
        ["EF01CI06", "Relacionar ciclos da natureza (dia, noite, lua) ao ritmo das atividades humanas.", "Relaciona o saber a uma atividade do dia ou da noite."],
        ["EF01ER05", "Acolher saberes e memórias de cada família.", "Escuta o saber do colega sem desvalorizar."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA16", "Sem os cartões, contar a rotina do dia em ordem e dizer em que horário almoça.", "Relata a sequência do dia."],
        ["EF01MA17", "Que dia da semana foi ontem? E amanhã? Em que mês estamos?", "Responde usando o calendário só para conferir."],
        ["EF01HI02", "Mostrar um objeto ou foto (com autorização) e contar de quem era e o que ele conta da família.", "Relaciona objetos à história da família."],
        ["EF15AR19", "Mímica de um momento do dia (do teatro da semana 1); a turma adivinha.", "Usa gestos que os colegas reconhecem."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Agenda e linha do tempo", atividades: [
      A("Apreciação de poemas sobre a noite e a lua: ler, repetir os versos de que gostaram e procurar as rimas.", [
        ["EF12LP18", "Apreciar poemas, rimas e sonoridades, no mundo do imaginário.", "Diz o verso de que mais gostou e por quê."],
        ["EF01LP19", "Recitar trechos com entonação.", "Recita um verso com expressão."]], {dia: "Seg"}),
      A("Agenda da turma: leitura de agendas reais e produção, com o professor, da agenda da semana (o que faremos em cada dia).", [
        ["EF12LP04", "Ler e compreender agendas e calendários com o professor.", "Encontra na agenda o que acontece em um dia."],
        ["EF01LP17", "Planejar e produzir, com o professor, uma agenda.", "Dita uma tarefa e diz em que dia colocá-la."],
        ["EF01MA17", "A agenda segue os dias da semana em ordem.", "Coloca os dias na ordem certa."],
        ["EF01LP10", "Nomear as letras dos dias da semana e dos meses e recitar o alfabeto para organizar nomes de aniversariantes.", "Nomeia as letras e ordena alguns nomes pela primeira letra."]], {dia: "Ter"}),
      A("Continuação (2º dia) de “Agenda da turma”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP04", "2º dia: Ler e compreender agendas e calendários com o professor.", "Encontra na agenda o que acontece em um dia."],
        ["EF01LP17", "2º dia: Planejar e produzir, com o professor, uma agenda.", "Dita uma tarefa e diz em que dia colocá-la."],
        ["EF01MA17", "2º dia: A agenda segue os dias da semana em ordem.", "Coloca os dias na ordem certa."],
        ["EF01LP10", "2º dia: Nomear as letras dos dias da semana e dos meses e recitar o alfabeto para organizar nomes de aniversariantes.", "Nomeia as letras e ordena alguns nomes pela primeira letra."]], {dia: "Qua", tipo: "continuacao"}),
      A("Linha do tempo da minha vida: com a família, a criança escolhe fotos ou desenhos de quando nasceu, de quando começou a andar, de quando entrou na escola; na sala, monta a linha e o professor ajuda a escrever as legendas.", [
        ["EF01HI02", "Relacionar a própria história com a da família.", "Conta um fato da sua vida e quem estava presente."],
        ["EF01ER05", "Acolher lembranças e memórias de cada um.", "Partilha uma lembrança e escuta a dos colegas."],
        ["EF12LP11", "Escrever, com o professor, legendas para o álbum de fotos da linha do tempo.", "Dita uma legenda curta que combina com a imagem."],
        ["EF01MA16", "Ordenar acontecimentos no tempo.", "Coloca os fatos na ordem em que aconteceram."]], {dia: "Qui"}),
      A("Brincadeira “Dia e noite” no pátio: duas equipes; quando o professor diz “dia”, a equipe do dia corre para pegar a da noite, e o contrário; depois, a turma diz um animal do dia ou da noite para mudar de lado.", [
        ["EF12EF01", "Experimentar e recriar uma brincadeira popular de reação, respeitando o desempenho de cada um.", "Brinca e respeita quem é pego."],
        ["EF12EF03", "Planejar onde ficar para fugir ou pegar mais rápido.", "Explica a estratégia."],
        ["EF01CI06", "Dizer um animal diurno ou noturno para mudar de lado.", "Classifica animais pelo período em que são ativos."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01GE07", "Lembrar um trabalho que acontece à noite e quem o faz.", "Dá um exemplo de trabalho noturno."],
        ["EF01MA07", "Montar com amarrados de 10 o número do dia de hoje no calendário (ex.: 23 = 10 + 10 + 3).", "Compõe e decompõe o número (crítica)."],
        ["EF01MA06", "Fatos rápidos da adição com os dias do calendário: 7 + 7, 10 + 4.", "Usa fatos conhecidos (retomada de maio)."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Sons da noite e o mês que passou", atividades: [
      A("Cantigas de ninar trazidas de casa: cada criança canta ou conta a que ouvia; o professor registra as letras no cartaz, com o nome de quem ensinou.", [
        ["EF01LP18", "Registrar coletivamente cantigas ditadas pela turma.", "Dita a cantiga em partes."],
        ["EF01LP16", "Ler a cantiga registrada, sabendo-a de cor.", "Acompanha a leitura apontando."],
        ["EF01LP19", "Cantar e recitar com entonação, observando as rimas.", "Recita com entonação e aponta a rima."],
        ["EF01ERERMESQ03", "As cantigas de ninar são saber passado pelas famílias.", "Diz quem cantava a cantiga."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Cantigas de ninar trazidas de casa”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01LP18", "2º dia: Registrar coletivamente cantigas ditadas pela turma.", "Dita a cantiga em partes."],
        ["EF01LP16", "2º dia: Ler a cantiga registrada, sabendo-a de cor.", "Acompanha a leitura apontando."],
        ["EF01LP19", "2º dia: Cantar e recitar com entonação, observando as rimas.", "Recita com entonação e aponta a rima."],
        ["EF01ERERMESQ03", "2º dia: As cantigas de ninar são saber passado pelas famílias.", "Diz quem cantava a cantiga."]], {dia: "Ter", tipo: "continuacao"}),
      A("Paisagem sonora da noite: a turma faz os sons da noite com o corpo, a voz e objetos (grilo, vento, chuva, coruja), inventa símbolos para cada som e grava a peça no celular da escola.", [
        ["EF15AR15", "Explorar fontes sonoras do corpo, da natureza e de objetos.", "Produz um som com o corpo ou com um objeto e o controla (forte, fraco)."],
        ["EF15AR16", "Registrar sons de forma não convencional (partitura inventada) e em áudio.", "Lê o próprio símbolo e toca na hora certa."],
        ["EF01CO05", "Os símbolos inventados são um código para representar sons.", "Explica o que significa cada símbolo."]], {dia: "Qua"}),
      A("Sonorização de uma história da noite lida pelo professor: cada grupo faz os sons de uma parte, seguindo o roteiro.", [
        ["EF15AR17", "Sonorizar uma história com vozes, sons do corpo e objetos.", "Entra com o som no momento certo da história."],
        ["EF01CO02", "Seguir um roteiro de sons em sequência.", "Segue a ordem do roteiro."],
        ["EF15AR19", "Variar a entonação da voz para os personagens.", "Muda a voz para fazer um personagem."]], {dia: "Qui"}),
      A("Diário de agosto: a turma relê o calendário do mês, conta os dias de aula e os fins de semana, marca os aniversários e escreve a data de hoje e a do último dia do mês.", [
        ["EF01MA17", "Relacionar dias da semana e mês no calendário.", "Conta os dias de aula e os fins de semana."],
        ["EF01MA18", "Escrever datas completas.", "Escreve a data com dia, mês e ano."],
        ["EF01MA01", "Os números do calendário indicam ordem (o dia 15 vem depois do 14), não quantidade.", "Explica a diferença entre ordem e quantidade."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI05", "Ordenar cartões: manhã, tarde, noite; dia, semana, mês, ano.", "Ordena sem ajuda."],
        ["EF01CI06", "Por que a coruja dorme de dia? Lembrar o que aprendemos.", "Relaciona o animal ao período em que é ativo."],
        ["EF01HI02", "Mostrar a linha do tempo e contar um fato da família ligado à sua história.", "Relaciona a própria história à da família."],
        ["EF01GE09", "Marcar no mapa da sala ou da escola onde aconteceu uma atividade da semana.", "Localiza no mapa com referências."],
        ["EF01ER01", "Roda “parecidos e diferentes”: uma coisa em comum e uma diferente entre dois colegas, com respeito.", "Acolhe semelhanças e diferenças."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ SETEMBRO */
  if (P.set) P.set.sequencia = [
    { titulo: "Semana 1 · Casas de muitos jeitos", atividades: [
      A("Galeria de moradias: fotos de casas de alvenaria, madeira, pau a pique, palafitas, prédios e casas de diferentes povos indígenas (nomeando o povo); a turma compara materiais e técnicas.", [
        ["EF01GE06", "Descrever e comparar tipos de moradia, materiais e técnicas.", "Diz de que material uma casa é feita e uma diferença entre duas casas."],
        ["EF01ERERMESQ01", "A moradia e seus objetos são marcadores de identidade de cada povo e família.", "Fala de uma moradia com respeito, sem chamar de “estranha” ou “feia”."],
        ["EF01ER01", "Famílias diferentes moram de jeitos diferentes; há semelhanças também.", "Diz uma semelhança entre a sua casa e uma casa da galeria."]], {dia: "Seg"}),
      A("Apreciação do poema “A Casa” (Vinicius de Moraes): ler, recitar e conversar sobre a casa “engraçada” que não tinha nada.", [
        ["EF12LP18", "Apreciar o poema, suas rimas e o jogo do imaginário.", "Diz por que a casa do poema é impossível."],
        ["EF01LP09", "Comparar palavras do poema pelos sons finais (engraçada / nada; rede / parede).", "Encontra pares de palavras que terminam igual."],
        ["EF12LP05", "Produzir, com o professor, uma nova estrofe sobre uma casa inventada.", "Propõe um verso para a nova estrofe."]], {dia: "Ter"}),
      A("Casa, escola e bairro: em cada lugar, o que fazemos e quais são as nossas tarefas? Quadro comparativo coletivo.", [
        ["EF01HI04", "Identificar diferenças entre os ambientes doméstico, escolar e da comunidade.", "Diz uma regra ou uso diferente em casa e na escola."],
        ["EF01HI03", "Descrever papéis e responsabilidades na família, na escola e na comunidade.", "Diz uma tarefa sua em casa e uma na escola."],
        ["EF01LP25", "O quadro é produzido com o professor como escriba.", "Dita uma frase completa para o quadro."]], {dia: "Qua"}),
      A("Fotografar e legendar: com o celular da escola, a turma fotografa portas, janelas, telhados e muros do entorno da escola (sem pessoas) e escreve, com o professor, fotolegendas para o álbum.", [
        ["EF12LP11", "Escrever, com o professor, fotolegendas para um álbum de fotos.", "Propõe uma legenda que descreve a foto."],
        ["EF15AR23", "Projeto que junta fotografia, desenho e escrita.", "Relaciona a foto ao desenho que fez depois."],
        ["EF01GE06", "Observar materiais das construções do bairro.", "Identifica o material de um muro ou telhado."]], {dia: "Qui"}),
      A("Caixa de embalagens: separar latas, caixas, bolas e funis e nomear as figuras espaciais (cilindro, bloco retangular, esfera, cone); que objetos rolam? quais ficam em pé?", [
        ["EF01MA13", "Relacionar figuras espaciais a objetos familiares.", "Agrupa objetos pela forma e nomeia algumas figuras."],
        ["EF01CO01", "Classificar objetos por características (rola ou não rola, tem ponta ou não).", "Explica o critério e descobre o critério do colega."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI02", "Apontar e nomear as partes do corpo usadas numa atividade da semana e dizer para que servem.", "Nomeia partes do corpo e suas funções."],
        ["EF01MA18", "Escrever a data de hoje sem olhar o calendário e depois conferir.", "Escreve a data completa."],
        ["EF01LP10", "Ordem alfabética: ordenar as fichas com os nomes das partes da casa.", "Ordena pela primeira letra (crítica)."],
        ["EF01MA04", "Contar uma coleção da sala e registrar com algarismo.", "Conta sem pular e registra o total."],
        ["EF01MA05", "Jogo “quem tem mais?” com cartas de números até 50.", "Diz o maior e explica como sabe."],
        ["EF01MA08", "Um problema da vida da turma (juntar, acrescentar, separar ou retirar), resolvido com material ou desenho.", "Resolve com estratégia própria e explica."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · As formas das coisas e o vivo", atividades: [
      A("Carimbo de formas: carimbar as faces das embalagens no papel e descobrir círculos, quadrados, retângulos e triângulos em várias posições.", [
        ["EF01MA14", "Identificar e nomear figuras planas em diferentes disposições.", "Reconhece o quadrado mesmo quando está “de ponta”."],
        ["EF15AR02", "Explorar ponto, linha, forma e cor na composição.", "Combina formas e cores com intenção."]], {dia: "Seg"}),
      A("Padrões que contam histórias: conhecer alguns símbolos Adinkra (povos acã, da África Ocidental) e o grafismo kusiwa dos Wajãpi (Amapá, patrimônio registrado pelo IPHAN), com seus significados; encontrar neles formas geométricas e criar um padrão próprio.", [
        ["EF15AR03", "Reconhecer a influência de matrizes africanas e indígenas nas artes visuais.", "Diz de que povo é o símbolo e o que ele significa."],
        ["EF01MA14", "Encontrar círculos, quadrados e triângulos nos padrões.", "Aponta figuras planas no símbolo."],
        ["EF01ERERMESQ01", "Símbolos como marcadores de identidade e de significado.", "Trata o símbolo como linguagem de um povo, não como enfeite."],
        ["EF01CO01", "Perceber padrões (o que se repete) e criar um padrão.", "Cria um padrão e explica o que se repete."]], {dia: "Ter"}),
      A("Visita (virtual ou presencial) a um museu ou ateliê, ou conversa com um artesão da comunidade; apreciar obras de artistas brasileiros, inclusive negros e indígenas, e conversar sobre formas e cores.", [
        ["EF15AR01", "Apreciar artes visuais tradicionais e contemporâneas.", "Diz o que vê na obra e o que sente."],
        ["EF15AR07", "Reconhecer museus, galerias, artistas e artesãos.", "Diz o que é um museu ou o que faz um artesão."],
        ["EF15AR02", "Reconhecer forma, linha e cor nas obras.", "Aponta uma forma ou uma cor marcante na obra."]], {dia: "Qua"}),
      A("Vivo ou não vivo? A turma separa imagens e objetos (planta, pedra, formiga, mesa de madeira, água, criança, cadeira de plástico) e explica por quê.", [
        ["EF01CIMESQ02", "Diferenciar seres vivos de objetos e recursos naturais.", "Classifica corretamente e explica (nasce, cresce, se alimenta)."],
        ["EF01CO01", "Classificar com um critério explícito.", "Diz o critério usado na separação."],
        ["EF01ER01", "Acolher as diferentes respostas dos colegas e conversar sobre elas.", "Escuta a explicação do colega antes de discordar."]], {dia: "Qui"}),
      A("Circuito de ginástica: equilíbrios, rolamentos, saltos e “formas com o corpo” (bola, ponte, triângulo), com colchonetes, arcos e cordas.", [
        ["EF12EF07", "Experimentar elementos básicos da ginástica com e sem materiais.", "Realiza equilíbrios, saltos e rolamentos com segurança."],
        ["EF12EF02.RJ", "Conhecer o próprio corpo pela ginástica.", "Diz que parte do corpo usou mais em cada estação."],
        ["EF12EF09", "Respeitar limites e diferenças de desempenho.", "Ajuda o colega e respeita quem prefere a versão mais fácil."],
        ["EF01MA14", "Formar figuras planas com o corpo, sozinho ou em grupo.", "Forma um triângulo com os colegas."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI04", "Lembrar uma diferença entre as regras de casa e as da escola.", "Diz uma diferença."],
        ["EF01MA11", "No circuito de ginástica, dar e seguir comandos: “o arco está à sua direita”.", "Usa direita e esquerda pelo próprio corpo (crítica)."],
        ["EF01GE06", "Lembrar de que materiais são feitas duas casas da galeria.", "Nomeia materiais e técnicas."],
        ["EF01LP06", "Jogo da sílaba que falta: o professor fala “ca-...-lo” e a turma completa.", "Identifica a sílaba que falta."],
        ["EF01LP08", "Ditado de três palavras do tema; depois a criança confere com o colega e com o cartaz.", "Relaciona sons e letras ao escrever."],
        ["EF01LP07", "Caça ao som: achar no cartaz da semana palavras com um som combinado (/f/, /v/, /m/) e circular a letra.", "Relaciona o som à letra."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Do que são feitas as coisas e a campanha", atividades: [
      A("Leitura de cartazes e avisos da escola sobre o cuidado com materiais e com a sala; conversa sobre os sinais: por que tem ponto de exclamação?", [
        ["EF12LP10", "Ler e compreender, com o professor, cartazes e regras da comunidade escolar.", "Diz o que o cartaz pede."],
        ["EF01LP14", "Identificar ponto final, interrogação e exclamação e seus efeitos.", "Lê a frase com a entonação do sinal."],
        ["EF01LP04", "Distinguir letras de outros sinais (pontos, setas, números).", "Separa letras de sinais no cartaz."],
        ["EF12LP02", "Buscar e ler, com mediação, textos impressos e digitais da escola.", "Diz onde encontrou o texto e para que serve."]], {dia: "Seg"}),
      A("Medir e comparar: qual objeto é mais comprido (barbante), qual cabe mais água (copos e garrafas), qual é mais pesado (balança de dois pratos ou cabide)?", [
        ["EF01MA15", "Comparar comprimentos, capacidades e massas com os termos adequados.", "Usa “mais comprido”, “cabe mais”, “mais pesado” corretamente."],
        ["EF01CIMESQ02", "Os objetos são feitos de materiais vindos de recursos naturais (madeira da árvore, vidro da areia).", "Relaciona um objeto ao recurso natural de onde veio."]], {dia: "Ter"}),
      A("Maquete da rua da escola com sucata: cada grupo faz uma casa ou prédio; a turma organiza a rua e descreve onde fica cada construção.", [
        ["EF01MA12", "Descrever a localização segundo um ponto de referência (a escola, a esquina).", "Diz onde fica a casa do grupo usando um ponto de referência."],
        ["EF01MA13", "Usar caixas, latas e rolos como blocos, cilindros e cones nas construções.", "Nomeia a forma da embalagem que usou."],
        ["EF01GE06", "Escolher materiais e técnicas para a construção.", "Explica como fez a casa e com que material."]], {dia: "Qua"}),
      A("Palavras da casa: montar com letras móveis “janela”, “telhado”, “porta”, “tijolo” e comparar com a escrita do cartaz.", [
        ["EF01LP08", "Relacionar sílabas e fonemas com a escrita.", "Escolhe as letras pelo som."],
        ["EF01LP06", "Segmentar as palavras em sílabas antes de montar.", "Diz quantas sílabas tem a palavra."],
        ["EF01LP03", "Comparar a palavra montada com a escrita convencional.", "Aponta o que ficou diferente e corrige."],
        ["EF01LP11", "Escrever a mesma palavra em letra de imprensa maiúscula e minúscula.", "Relaciona maiúscula e minúscula da mesma letra."]], {dia: "Qui"}),
      A("Planejar e contar a sequência: em grupo, criar uma sequência de três movimentos, desenhá-la e apresentá-la; depois, descrever com palavras o que fizeram.", [
        ["EF12EF08", "Planejar estratégias para executar a sequência.", "Combina com o grupo a ordem e o tempo dos movimentos."],
        ["EF12EF10", "Descrever os elementos da ginástica em linguagem corporal, desenho e fala.", "Nomeia os movimentos (equilíbrio, giro, salto) ao descrever."],
        ["EF01MA12", "Usar posições no espaço do circuito (na frente do colchonete, à direita do arco).", "Descreve onde fica cada estação."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI03", "Lembrar uma responsabilidade sua em casa e uma na escola.", "Diz as duas responsabilidades."],
        ["EF15AR03", "Mostrar um símbolo Adinkra ou um padrão kusiwa e lembrar o povo e o significado.", "Lembra o povo e o significado."],
        ["EF15AR02", "Desenhar de memória um padrão com formas e cores.", "Usa forma e cor com intenção."],
        ["EF01ER01", "Lembrar uma semelhança entre casas e famílias diferentes.", "Diz uma semelhança com respeito."],
        ["EF12LP01", "Ler em dupla o cartaz ou a lista da semana, apontando as palavras.", "Lê as palavras do cartaz com precisão."],
        ["EF01LP05", "“Que palavra eu escrevi?”: o professor escreve devagar e a turma lê junto, som por som.", "Junta os sons para ler a palavra."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 3º bimestre", tipo: "avaliacao", atividades: [
      A("Campanha da turma “Cuidar das coisas da escola”: escrever com o professor as regras de cuidado e um slogan curto; cada criança copia o slogan num cartaz e escolhe a pontuação.", [
        ["EF12LP12", "Escrever, com o professor, slogan e texto de campanha de conscientização.", "Propõe uma frase curta e fácil de lembrar."],
        ["EF01LP21", "Escrever, com o professor, uma lista de regras da comunidade escolar.", "Dita uma regra clara."],
        ["EF12LP06", "Planejar o cartaz considerando quem vai ler e onde vai ficar.", "Diz para quem é o cartaz e onde colocá-lo."],
        ["EF12LP03", "Copiar o slogan mantendo espaços e pontuação.", "Volta ao modelo quando tem dúvida."],
        ["EF01LP12", "Manter os espaços entre as palavras na cópia.", "Deixa espaço entre as palavras."],
        ["EF01LP14", "Escolher o ponto de exclamação para dar força ao slogan.", "Explica por que usou a exclamação."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Campanha da turma “Cuidar das coisas da escola””: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP12", "2º dia: Escrever, com o professor, slogan e texto de campanha de conscientização.", "Propõe uma frase curta e fácil de lembrar."],
        ["EF01LP21", "2º dia: Escrever, com o professor, uma lista de regras da comunidade escolar.", "Dita uma regra clara."],
        ["EF12LP06", "2º dia: Planejar o cartaz considerando quem vai ler e onde vai ficar.", "Diz para quem é o cartaz e onde colocá-lo."],
        ["EF12LP03", "2º dia: Copiar o slogan mantendo espaços e pontuação.", "Volta ao modelo quando tem dúvida."],
        ["EF01LP12", "2º dia: Manter os espaços entre as palavras na cópia.", "Deixa espaço entre as palavras."],
        ["EF01LP14", "2º dia: Escolher o ponto de exclamação para dar força ao slogan.", "Explica por que usou a exclamação."]], {dia: "Ter", tipo: "continuacao"}),
      A("Álbum da turma “Casas e formas”: reunir fotos, desenhos, carimbos e legendas do mês e apresentar às famílias.", [
        ["EF15AR23", "Relacionar fotografia, desenho e escrita num projeto.", "Escolhe o que vai para o álbum e explica."],
        ["EF01LP22", "Organizar, com o professor, as descobertas do mês em forma de curiosidades.", "Dita uma curiosidade aprendida."],
        ["EF12LP11", "Revisar as fotolegendas do álbum.", "Confere se a legenda combina com a foto."]], {dia: "Qua"}),
      A("Circuito de retomada em estações (sem nota, em grupos pequenos): palavras e pontuação, tempo e calendário, formas e medidas, seres vivos e materiais, corpo e ginástica. A criança tenta primeiro sozinha, com pistas, e recebe retorno na hora; o professor anota.", [
        ["EF01LP06", "Estação das palavras: separar em sílabas palavras da casa e do calendário.", "Segmenta (crítica: atualizar o andamento)."],
        ["EF01LP08", "Estação das palavras: escrever palavras novas ditadas, de duas e três sílabas.", "Relaciona sons e letras (crítica: atualizar o andamento)."],
        ["EF01LP10", "Estação das palavras: nomear as letras e ordenar fichas pela primeira letra.", "Nomeia e ordena (crítica: atualizar o andamento)."],
        ["EF01LP14", "Estação das palavras: ler a mesma frase com ponto final, de interrogação e de exclamação.", "Muda a entonação conforme o sinal."],
        ["EF01MA07", "Montar o número do dia com amarrados de 10 e unidades.", "Compõe e decompõe o número."],
        ["EF01MA06", "Jogo de dados: somar os dois dados o mais rápido possível, sem contar os pontinhos um a um.", "Reconhece e soma quantidades pequenas de memória."],
        ["EF01MA13", "Estação das formas: relacionar objetos a figuras espaciais.", "Associa e nomeia."],
        ["EF01MA15", "Estação das formas: comparar comprimentos e massas.", "Usa os termos de comparação."],
        ["EF01CI02", "Desenhar de memória o contorno do corpo e marcar cinco partes com suas funções.", "Representa e explica as partes do corpo."],
        ["EF01CIMESQ02", "Estação dos seres vivos: separar vivo e não vivo.", "Classifica e explica."],
        ["EF01HI02", "Estação das memórias: apresentar a linha do tempo.", "Relaciona a sua história à da família."],
        ["EF01GE09", "Desenhar um mapa simples do pátio com três referências e trocar com o colega.", "Elabora e lê um mapa simples."],
        ["EF12EF07", "Estação do corpo: fazer um equilíbrio e um rolamento.", "Executa com segurança."],
        ["EF01ER01", "“Eu, você, nós”: cada criança diz algo que faz sozinha, algo que faz com um colega e algo que a turma faz junta.", "Reconhece o eu, o outro e o nós."],
        ["EF01MA04", "Estimar quantos objetos há num pote e depois contar para conferir.", "Conta e compara com a estimativa."],
        ["EF01MA05", "Comparar dois números do dia (a data, quantos vieram, quantos faltaram): qual é maior? Conferir na reta numérica.", "Compara números de dois algarismos e justifica."],
        ["EF01MA08", "A criança inventa um problema para o colega com os números da semana.", "Elabora e resolve problemas de adição e subtração."],
        ["EF01MA11", "Comandos de posição na sala ou no pátio: direita, esquerda, frente, atrás.", "Usa os termos a partir do próprio corpo."],
        ["EF01LP07", "O professor fala um som e a criança mostra a letra na cartela.", "Mostra a letra correta para o som."],
        ["EF01LP05", "Escrever com o professor uma frase do tema da semana, falando devagar: cada som vira letra.", "Escreve letras que correspondem aos sons da fala."],
        ["EF12LP01", "Leitura relâmpago de cinco palavras frequentes da turma (nomes, dias, palavras do tema) em fichas.", "Lê globalmente as conhecidas e decodifica as novas."]], {dia: "Qui", tipo: "avaliacao"}),
      A("Autoavaliação com o portfólio: comparar a escrita de julho e a de agora e apresentar à turma a produção do bimestre de que mais gosta (poema, padrão, maquete ou página de curiosidades).", [
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."],
        ["EF01ER01", "Lembrar uma situação da semana em que a turma acolheu um jeito diferente de alguém.", "Acolhe as diferenças com respeito."],
        ["EF15AR15", "Repetir com a turma um trecho da paisagem sonora da noite.", "Lembra e produz os sons."]], {dia: "Sex", tipo: "avaliacao"})
    ] }
  ];

  /* ============================================================ OUTUBRO */
  if (P.out) P.out.sequencia = [
    { titulo: "Semana 1 · De que são feitas as coisas?", atividades: [
      A("Caixas de materiais: a turma separa objetos de plástico, papel, vidro, metal, madeira e tecido, testando o que é duro, mole, transparente, o que quebra e o que dobra.", [
        ["EF01CI01", "Comparar características de materiais de objetos do dia a dia.", "Diz de que material é o objeto e uma característica dele."],
        ["EF01CO01", "Classificar objetos por características, explicando o critério.", "Explica por que o objeto vai para aquela caixa."],
        ["EF01MA15", "Comparar massas: o que é mais pesado, o que é mais leve?", "Usa “mais pesado” e “mais leve” comparando dois objetos."]], {dia: "Seg"}),
      A("De onde vem? A turma investiga a origem de cada material (papel e madeira vêm das árvores, vidro da areia, plástico do petróleo) e monta um cartaz com setas.", [
        ["EF01CI01", "Discutir a origem dos materiais.", "Relaciona um material à sua origem."],
        ["EF01LP22", "Produzir, com o professor, um diagrama (cartaz com setas) do campo investigativo.", "Ajuda a organizar as setas na ordem certa."],
        ["EF01LP01", "Ler o diagrama na direção certa, da esquerda para a direita, seguindo as setas.", "Lê o cartaz seguindo a direção."]], {dia: "Ter"}),
      A("Tecnologias de muitos povos: cestaria e cerâmica de povos indígenas (nomeando o povo, como os Baniwa e os Kadiwéu) e trabalhos de artesãs e artesãos da Baixada Fluminense; de que material são feitos e como.", [
        ["EF01ERERMESQ01", "Objetos como marcadores de identidade e como tecnologias atuais.", "Diz o nome do povo ou do artesão e o material usado."],
        ["EF01CI01", "Comparar o material natural (fibra, barro) com o industrializado (plástico).", "Compara a cesta de fibra com a sacola de plástico."],
        ["EF01CO01", "Perceber padrões nos trançados e desenhos.", "Aponta o que se repete no trançado."]], {dia: "Qua"}),
      A("Palavras dos materiais: ler e escrever “papel”, “vidro”, “lata”, “metal”, “plástico”; comparar sons iniciais e finais e trocar letras.", [
        ["EF12LP01", "Ler palavras frequentes do tema e decodificar as novas.", "Lê as etiquetas das caixas."],
        ["EF01LP07", "Identificar fonemas e trocar letras (lata / pata / mata).", "Diz a letra que mudou e o som novo."],
        ["EF01LP09", "Comparar palavras pelo som inicial e final.", "Agrupa palavras que começam igual."],
        ["EF01LP08", "Relacionar sílabas e letras ao escrever as etiquetas.", "Escolhe as letras pelo som."]], {dia: "Qui"}),
      A("Diário do tempo de outubro: a cada dia, a turma registra sol, chuva, nuvens, calor e frio e, com um termômetro simples, a temperatura; no fim da semana, compara os dias.", [
        ["EF01GE05", "Observar e descrever ritmos naturais (temperatura, chuva, umidade) e comparar dias e lugares.", "Descreve o tempo do dia e compara com outro dia."],
        ["EF01MA01", "A temperatura é um número que mede, não conta objetos.", "Explica que 30 graus não são “30 coisas”."],
        ["EF01LP17", "Produzir o quadro do tempo com o professor.", "Registra o tempo do dia com desenho e palavra."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI02", "Mostrar de novo a linha do tempo de agosto: qual objeto da família aparece nela?", "Relaciona um objeto à história da família."],
        ["EF01ER01", "Roda “parecidos e diferentes”: uma coisa em comum e uma diferente entre dois colegas, com respeito.", "Acolhe semelhanças e diferenças."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · Eu cresci e quem cuida do que jogamos fora", atividades: [
      A("O que não me serve mais: a turma conversa sobre roupas e sapatos que ficaram pequenos (com fotos ou desenhos) e sobre lembranças contadas pela família de quando a criança era bebê.", [
        ["EF01HI01", "Identificar aspectos do crescimento por meio das lembranças da criança e da família.", "Conta uma mudança de quando era bebê para agora."],
        ["EF01ER05", "Acolher lembranças e memórias de cada um.", "Partilha uma lembrança e escuta a do colega."],
        ["EF01MA15", "Comparar tamanhos: o sapato de bebê é mais curto, a roupa é mais estreita.", "Usa termos de comparação de medidas."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “O que não me serve mais”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01HI01", "2º dia: Identificar aspectos do crescimento por meio das lembranças da criança e da família.", "Conta uma mudança de quando era bebê para agora."],
        ["EF01ER05", "2º dia: Acolher lembranças e memórias de cada um.", "Partilha uma lembrança e escuta a do colega."],
        ["EF01MA15", "2º dia: Comparar tamanhos: o sapato de bebê é mais curto, a roupa é mais estreita.", "Usa termos de comparação de medidas."]], {dia: "Ter", tipo: "continuacao"}),
      A("Doar, consertar ou reaproveitar? A turma decide o destino de objetos que não servem mais e escreve com o professor a lista “O que fazer com…”.", [
        ["EF01CI01", "Discutir modos de descarte e de reaproveitamento.", "Propõe um destino adequado para um objeto."],
        ["EF01LP17", "Planejar e produzir uma lista com o professor.", "Dita um item da lista."],
        ["EF01LP11", "Escrever o título em letra maiúscula e a lista em minúscula, observando a relação entre elas.", "Relaciona a letra maiúscula à minúscula."]], {dia: "Qua"}),
      A("Entrevista com uma catadora, um gari ou alguém de cooperativa de reciclagem (na escola ou por vídeo): a turma monta o roteiro de perguntas com o professor, entrevista e grava no celular da escola, com autorização.", [
        ["EF01LP23", "Planejar e produzir, com o professor, uma entrevista do campo investigativo.", "Propõe uma pergunta e a faz ao entrevistado."],
        ["EF01CO06", "O celular é um artefato usado para uma necessidade da turma: guardar a entrevista.", "Explica para que o aparelho foi usado."],
        ["EF01CI01", "Saber o que acontece com cada material depois do descarte.", "Diz o que aprendeu sobre um material."]], {dia: "Qui"}),
      A("Reportagem da turma: fotos da visita ou da entrevista com fotolegendas escritas com o professor.", [
        ["EF12LP11", "Escrever fotolegendas com o professor.", "Propõe uma legenda que explica a foto."],
        ["EF01LP05", "Escrever a legenda com o professor: os sons viram letras.", "Antecipa letras pelo som."],
        ["EF01LP04", "Diferenciar letras de números e outros sinais (datas, símbolo da reciclagem).", "Separa letras e símbolos na reportagem."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01GE05", "Sem olhar o diário, dizer como foi o tempo na semana passada e comparar com hoje.", "Compara dois períodos."],
        ["EF12EF09", "Desafio de equilíbrio em dupla, respeitando o limite de cada um.", "Ajuda o colega e respeita o limite."],
        ["EF01MA07", "Quantos objetos na caixa de plástico? Agrupar de 10 em 10 e dizer o número.", "Compõe o número com dezenas e unidades (crítica)."],
        ["EF01LP10", "Ordenar pela primeira letra as etiquetas das caixas de materiais.", "Ordena e nomeia as letras (crítica)."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Números nos objetos e teatro de sucata", atividades: [
      A("Números nos objetos: código de barras, número do lote, validade, preço, símbolo de reciclagem com número dentro; quais números contam, quais medem e quais são códigos?", [
        ["EF01MA01", "Reconhecer números que indicam quantidade, ordem, medida ou código.", "Separa números que contam dos que são código."],
        ["EF01LP04", "Distinguir letras de números e outros sinais nas embalagens.", "Aponta letras, números e símbolos."],
        ["EF01LP10", "Nomear as letras das marcas e organizar embalagens pela letra inicial.", "Nomeia letras e ordena pela ordem alfabética."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Números nos objetos”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01MA01", "2º dia: Reconhecer números que indicam quantidade, ordem, medida ou código.", "Separa números que contam dos que são código."],
        ["EF01LP04", "2º dia: Distinguir letras de números e outros sinais nas embalagens.", "Aponta letras, números e símbolos."],
        ["EF01LP10", "2º dia: Nomear as letras das marcas e organizar embalagens pela letra inicial.", "Nomeia letras e ordena pela ordem alfabética."]], {dia: "Ter", tipo: "continuacao"}),
      A("Oficina de brinquedos: ler com o professor as instruções de montagem de um vai e vem e de um bilboquê de garrafa PET; montar em duplas e escrever as instruções de um brinquedo inventado.", [
        ["EF12LP06", "Planejar e produzir instruções de montagem com o professor.", "Dita os passos na ordem."],
        ["EF01CI01", "Reaproveitar materiais escolhendo os adequados.", "Explica por que escolheu aquele material."],
        ["EF01CO01", "Separar as peças por características antes de montar.", "Organiza as peças antes de começar."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Oficina de brinquedos”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP06", "2º dia: Planejar e produzir instruções de montagem com o professor.", "Dita os passos na ordem."],
        ["EF01CI01", "2º dia: Reaproveitar materiais escolhendo os adequados.", "Explica por que escolheu aquele material."],
        ["EF01CO01", "2º dia: Separar as peças por características antes de montar.", "Organiza as peças antes de começar."]], {dia: "Qui", tipo: "continuacao"}),
      A("Teatro de objetos: cada grupo transforma uma sucata (garrafa, caixa, lata) em personagem e cria uma pequena cena; depois, a turma conversa: os personagens repetem estereótipos?", [
        ["EF15AR20", "Experimentar trabalho colaborativo e autoral em improvisação teatral.", "Contribui com uma ideia para a cena do grupo."],
        ["EF15AR22", "Criar um personagem com movimento e voz, discutindo estereótipos.", "Dá voz e movimento ao personagem e evita caricaturas."],
        ["EF01ER05", "Partilhar sentimentos e ideias na criação.", "Diz como se sentiu ao apresentar."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI01", "Lembrar uma coisa que já não serve porque você cresceu.", "Relaciona o objeto ao próprio crescimento."],
        ["EF01MA11", "No teatro de objetos, dizer onde cada personagem está em relação a você.", "Usa termos de posição (crítica)."],
        ["EF01GE09", "Usar o mapa da sala ou da escola para achar um objeto escondido.", "Usa o mapa e os referenciais."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Brincar com sucata e a exposição", atividades: [
      A("Brincar com os brinquedos de sucata no pátio e combinar onde e quando brincar deles fora da escola.", [
        ["EF12EF01", "Experimentar e recriar brincadeiras populares com os brinquedos construídos, respeitando o desempenho de cada um.", "Brinca respeitando o ritmo dos colegas."],
        ["EF12EF04", "Propor outros momentos e espaços para brincar.", "Sugere onde e com quem brincar."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Brincar com os brinquedos de sucata no pátio e combinar onde e quan…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12EF01", "2º dia: Experimentar e recriar brincadeiras populares com os brinquedos construídos, respeitando o desempenho de cada um.", "Brinca respeitando o ritmo dos colegas."],
        ["EF12EF04", "2º dia: Propor outros momentos e espaços para brincar.", "Sugere onde e com quem brincar."]], {dia: "Ter", tipo: "continuacao"}),
      A("Exposição “De onde vêm e para onde vão”: cada grupo mostra um objeto, o material, a origem e o melhor destino depois do uso, com legendas escritas com o professor; as famílias e outras turmas visitam.", [
        ["EF01CI01", "Explicar a origem, o descarte e o reaproveitamento do material.", "Explica ao visitante a origem e o destino."],
        ["EF12LP11", "Escrever, com o professor, as legendas da exposição.", "Propõe uma legenda curta e clara."],
        ["EF01ERERMESQ01", "Incluir na exposição a cestaria e a cerâmica dos povos estudados, com o nome do povo.", "Apresenta o objeto com o nome do povo."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Exposição “De onde vêm e para onde vão””: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01CI01", "2º dia: Explicar a origem, o descarte e o reaproveitamento do material.", "Explica ao visitante a origem e o destino."],
        ["EF12LP11", "2º dia: Escrever, com o professor, as legendas da exposição.", "Propõe uma legenda curta e clara."],
        ["EF01ERERMESQ01", "2º dia: Incluir na exposição a cestaria e a cerâmica dos povos estudados, com o nome do povo.", "Apresenta o objeto com o nome do povo."]], {dia: "Qui", tipo: "continuacao"}),
      A("Fechamento do diário do tempo de outubro: quantos dias de sol, de chuva e de nuvens? Montar uma tabela e comparar.", [
        ["EF01GE05", "Descrever o ritmo do tempo no mês e comparar semanas.", "Diz se o mês teve mais sol ou mais chuva."],
        ["EF01MA01", "Contar os dias de cada tipo e ler o número na tabela.", "Conta e registra os totais."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI02", "Contar ao colega algo da história da família ligado ao tema da semana.", "Relaciona a própria história à da família e da comunidade."],
        ["EF15AR22", "Apresentar de novo o personagem de sucata, com voz e gesto.", "Lembra o personagem sem caricatura."],
        ["EF01ER01", "“Eu, você, nós”: cada criança diz algo que faz sozinha, algo que faz com um colega e algo que a turma faz junta.", "Reconhece o eu, o outro e o nós."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."],
        ["EF01LP06", "Bater palmas nas sílabas de palavras do tema da semana e dizer quantas são.", "Segmenta palavras de 2 a 4 sílabas."],
        ["EF01MA04", "Contar uma coleção da sala e registrar com algarismo.", "Conta sem pular e registra o total."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ NOVEMBRO */
  if (P.nov) P.nov.sequencia = [
    { titulo: "Semana 1 · Conhecer o rio", atividades: [
      A("Leitura compartilhada de textos informativos sobre o Rio Dona Eugênia (fornecidos pela escola ou pela SEMED), com fotos e mapa.", [
        ["EF01ERERMESQ02", "Reconhecer a função social da escrita em textos informativos sobre o Rio Dona Eugênia.", "Diz uma informação nova sobre o rio e para que o texto serve."],
        ["EF01LP03", "Comparar palavras do texto com a própria escrita delas.", "Aponta uma diferença entre a sua escrita e a do texto."],
        ["EF01ER04", "Valorizar as formas de vida que dependem do rio (peixes, aves, plantas, pessoas).", "Cita seres vivos que dependem do rio."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Leitura compartilhada de textos informativos sobre o Rio Dona Eugên…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01ERERMESQ02", "2º dia: Reconhecer a função social da escrita em textos informativos sobre o Rio Dona Eugênia.", "Diz uma informação nova sobre o rio e para que o texto serve."],
        ["EF01LP03", "2º dia: Comparar palavras do texto com a própria escrita delas.", "Aponta uma diferença entre a sua escrita e a do texto."],
        ["EF01ER04", "2º dia: Valorizar as formas de vida que dependem do rio (peixes, aves, plantas, pessoas).", "Cita seres vivos que dependem do rio."]], {dia: "Ter", tipo: "continuacao"}),
      A("Como era o rio antes? Um familiar ou morador antigo conta à turma suas lembranças do rio; a turma prepara perguntas.", [
        ["EF01ERERMESQ03", "Valorizar o relato de moradores e lideranças como fonte de saber histórico.", "Diz quem contou e uma coisa que mudou no rio."],
        ["EF01HI02", "Relacionar a própria história com a da família e da comunidade (retomada).", "Relaciona o relato com o lugar onde mora hoje."],
        ["EF01CO04", "A memória do morador é informação que pode ser guardada (gravação, escrita).", "Explica como guardar o relato para não esquecer."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Como era o rio antes? Um familiar ou morador antigo conta à turma s…”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01ERERMESQ03", "2º dia: Valorizar o relato de moradores e lideranças como fonte de saber histórico.", "Diz quem contou e uma coisa que mudou no rio."],
        ["EF01HI02", "2º dia: Relacionar a própria história com a da família e da comunidade (retomada).", "Relaciona o relato com o lugar onde mora hoje."],
        ["EF01CO04", "2º dia: A memória do morador é informação que pode ser guardada (gravação, escrita).", "Explica como guardar o relato para não esquecer."]], {dia: "Qui", tipo: "continuacao"}),
      A("Chuva e cheia: registro da chuva da semana no diário do tempo e conversa sobre o que acontece com o rio e as ruas quando chove muito; comparar com outros rios e outras épocas do ano.", [
        ["EF01GE05", "Observar ritmos naturais (chuva, umidade) em diferentes escalas.", "Relaciona chuva forte com a cheia do rio."],
        ["EF01CI01", "O lixo descartado de forma errada entope bueiros e vai para o rio.", "Explica o caminho do lixo até o rio."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA05", "Jogo “quem tem mais?” com cartas de números até 50.", "Diz o maior e explica como sabe."],
        ["EF01LP08", "Ditado de palavras do rio (peixe, água, chuva).", "Relaciona sons e letras (crítica)."],
        ["EF01MA06", "Fatos rápidos da adição com dedos ou palitos: pares que dão 10 e dobros.", "Usa fatos conhecidos sem contar tudo de novo."],
        ["EF01MA08", "Um problema da vida da turma (juntar, acrescentar, separar ou retirar), resolvido com material ou desenho.", "Resolve com estratégia própria e explica."],
        ["EF01CI02", "Mímica: o professor diz uma ação (cheirar, segurar, ouvir) e a criança mostra a parte do corpo.", "Relaciona a parte do corpo à função."],
        ["EF01LP07", "Troca de um som: mudar a primeira letra de uma palavra conhecida e ler a nova (bala, mala, sala).", "Identifica o som novo e a letra que o representa."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 2 · O lixo e o rio", atividades: [
      A("Coleta simbólica no pátio da escola (com luvas): separar o que foi recolhido por material e comparar os sacos.", [
        ["EF01CI01", "Comparar materiais e discutir o descarte correto.", "Separa os resíduos por material."],
        ["EF01MA15", "Comparar massas e capacidades: qual saco é mais pesado? qual garrafa cabe mais?", "Usa termos de comparação e verifica na balança."],
        ["EF01MA01", "Contar os objetos de cada tipo e registrar.", "Conta e registra a quantidade de cada grupo."]], {dia: "Seg"}),
      A("Continuação (2º dia) de “Coleta simbólica no pátio da escola (com luvas)”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF01CI01", "2º dia: Comparar materiais e discutir o descarte correto.", "Separa os resíduos por material."],
        ["EF01MA15", "2º dia: Comparar massas e capacidades: qual saco é mais pesado? qual garrafa cabe mais?", "Usa termos de comparação e verifica na balança."],
        ["EF01MA01", "2º dia: Contar os objetos de cada tipo e registrar.", "Conta e registra a quantidade de cada grupo."]], {dia: "Ter", tipo: "continuacao"}),
      A("Análise de campanhas: a turma vê cartazes e vídeos de campanhas para crianças (ambientais, de vacinação, de trânsito) e anúncios; o que a imagem mostra, o que o texto diz, a quem se dirige?", [
        ["EF12LP16", "Identificar a forma de anúncios e campanhas para o público infantil.", "Diz a quem a campanha se dirige e o que ela pede."],
        ["EF12LP15", "Reconhecer a composição do slogan: frase curta, rima, repetição.", "Aponta a rima ou a repetição do slogan."],
        ["EF01CO04", "A mesma mensagem circula em cartaz, áudio e vídeo.", "Diz onde a campanha apareceu."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Análise de campanhas”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP16", "2º dia: Identificar a forma de anúncios e campanhas para o público infantil.", "Diz a quem a campanha se dirige e o que ela pede."],
        ["EF12LP15", "2º dia: Reconhecer a composição do slogan: frase curta, rima, repetição.", "Aponta a rima ou a repetição do slogan."],
        ["EF01CO04", "2º dia: A mesma mensagem circula em cartaz, áudio e vídeo.", "Diz onde a campanha apareceu."]], {dia: "Qui", tipo: "continuacao"}),
      A("Brincar de slogan: criar frases curtas e rimadas sobre o rio, segmentar as palavras em sílabas e montar com letras móveis.", [
        ["EF12LP15", "Usar a forma do slogan.", "Cria uma frase curta com rima."],
        ["EF01LP06", "Segmentar as palavras do slogan em sílabas.", "Separa as palavras em sílabas com palmas."],
        ["EF01LP08", "Relacionar sílabas e letras ao montar.", "Escolhe as letras pelo som."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI02", "Lembrar o que o morador contou sobre como era o rio.", "Relaciona o relato com o lugar de hoje."],
        ["EF01GE09", "Marcar no mapa da sala ou da escola onde aconteceu uma atividade da semana.", "Localiza no mapa com referências."],
        ["EF01ER01", "Lembrar uma situação da semana em que a turma acolheu um jeito diferente de alguém.", "Acolhe as diferenças com respeito."],
        ["EF15AR20", "Improvisar em grupo uma cena curta “o rio pede ajuda”.", "Contribui com uma ação na cena."],
        ["EF12LP01", "Ler em dupla o cartaz ou a lista da semana, apontando as palavras.", "Lê as palavras do cartaz com precisão."],
        ["EF01MA07", "Mostrar o mesmo número de dois jeitos (25 = 10 + 10 + 5 = 20 + 5).", "Decompõe de mais de uma forma."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 3 · Fazer a campanha", atividades: [
      A("Planejamento da campanha: para quem? onde vai circular? o que vamos pedir? A turma escolhe o slogan, as regras de cuidado e os meios (cartaz, áudio, vídeo).", [
        ["EF12LP13", "Planejar slogans e a peça de campanha para o público infantil.", "Participa das decisões sobre público e meio."],
        ["EF01LP21", "Escrever, com o professor, a lista de regras de cuidado com o rio e a escola.", "Dita uma regra clara."],
        ["EF01CO04", "Escolher os meios pelos quais a mensagem vai circular.", "Explica por que escolheu aquele meio."]], {dia: "Seg"}),
      A("Escrita dos cartazes: o professor escreve com a turma o texto; cada grupo copia o slogan no cartaz e ilustra.", [
        ["EF12LP12", "Escrever, com o professor, slogan e texto de campanha.", "Contribui com o texto."],
        ["EF12LP03", "Copiar o slogan mantendo a forma.", "Volta ao modelo quando tem dúvida."],
        ["EF01LP12", "Manter espaços entre as palavras.", "Deixa espaço entre as palavras."],
        ["EF12LP06", "Escrever um aviso para as famílias sobre o dia da apresentação.", "Indica o que, quando e onde."]], {dia: "Ter"}),
      A("Gravação da campanha em áudio e vídeo com o celular da escola; antes, a turma combina as regras de autorização de imagem e de divulgação.", [
        ["EF15AR26", "Explorar fotografia, gravação de áudio e vídeo na criação.", "Escolhe um enquadramento ou um som para a gravação."],
        ["EF01CO07", "Uso seguro: só aparece quem tem autorização; não divulgar nome completo nem endereço.", "Explica por que é preciso autorização."],
        ["EF12LP13", "Produzir a peça de campanha em meio digital.", "Fala o slogan com clareza na gravação."]], {dia: "Qua"}),
      A("Fotolegendas e agenda da campanha: legendas para as fotos do mural e agenda de onde e quando a campanha será apresentada.", [
        ["EF12LP11", "Escrever fotolegendas com o professor.", "Propõe uma legenda."],
        ["EF01LP17", "Produzir com o professor a agenda da campanha.", "Diz em que dia acontece cada ação."]], {dia: "Qui"}),
      A("Tabela do que foi recolhido na coleta simbólica: contar cada tipo de resíduo, registrar e comparar qual apareceu mais.", [
        ["EF01MA01", "Contar e registrar quantidades em tabela.", "Conta e registra cada total."],
        ["EF01MA15", "Comparar o que pesa mais e o que ocupa mais espaço.", "Usa os termos de comparação."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01CI01", "Lembrar onde cada material deve ser descartado.", "Associa material e descarte."],
        ["EF01MA07", "Decompor o total da tabela de resíduos: 34 é 10 + 10 + 10 + 4.", "Compõe e decompõe (crítica)."],
        ["EF01HI02", "Lembrar uma pessoa da família ou da comunidade que ensinou algo à turma neste ano e o que ensinou.", "Liga a história da turma à da comunidade."],
        ["EF01GE09", "Desenhar um mapa simples do pátio com três referências e trocar com o colega.", "Elabora e lê um mapa simples."],
        ["EF01ER01", "Roda “parecidos e diferentes”: uma coisa em comum e uma diferente entre dois colegas, com respeito.", "Acolhe semelhanças e diferenças."],
        ["EF01LP05", "Três palavras do tema da semana escritas sem modelo e depois comparadas com a escrita do professor.", "Registra os sons da palavra e percebe o que faltou."]], {dia: "Sex", tipo: "retomada"})
    ] },
    { titulo: "Semana 4 · Apresentar a campanha", atividades: [
      A("Dança das águas: a turma cria movimentos de água, chuva e peixes, explorando partes do corpo e o todo, e monta a coreografia coletiva.", [
        ["EF15AR11", "Criar e improvisar movimentos dançados de modo coletivo.", "Propõe um movimento e o repete com o grupo."],
        ["EF15AR09", "Relacionar partes do corpo com o todo no movimento.", "Movimenta só os braços, depois o corpo todo, com intenção."]], {dia: "Seg"}),
      A("Roda cantada do rio: a turma recria uma roda cantada conhecida com versos novos sobre o rio.", [
        ["EF12EF11", "Experimentar e recriar rodas cantadas, respeitando as diferenças.", "Participa da roda e ajuda a criar um verso."],
        ["EF15AR11", "Integrar movimentos criados à roda.", "Encaixa o movimento no ritmo."]], {dia: "Ter"}),
      A("Apresentação da campanha às outras turmas e às famílias: cartazes, áudio, vídeo, dança e roda.", [
        ["EF12LP12", "Divulgar a campanha produzida.", "Apresenta o slogan e explica o pedido."],
        ["EF01ERERMESQ02", "Usar a escrita com função social: informar a comunidade sobre o rio.", "Explica uma informação do texto ao público."],
        ["EF01ER04", "Defender o cuidado com todas as formas de vida do rio.", "Fala da vida no rio com respeito."]], {dia: "Qua"}),
      A("Continuação (2º dia) de “Apresentação da campanha às outras turmas e às famílias”: retomar o que ficou pela metade, concluir a produção, apresentar à turma e registrar o que aprenderam.", [
        ["EF12LP12", "2º dia: Divulgar a campanha produzida.", "Apresenta o slogan e explica o pedido."],
        ["EF01ERERMESQ02", "2º dia: Usar a escrita com função social: informar a comunidade sobre o rio.", "Explica uma informação do texto ao público."],
        ["EF01ER04", "2º dia: Defender o cuidado com todas as formas de vida do rio.", "Fala da vida no rio com respeito."]], {dia: "Qui", tipo: "continuacao"}),
      A("Depois da apresentação: quantas pessoas assistiram? Qual meio da campanha chegou a mais gente (cartaz, áudio, vídeo)? Conversa sobre o rio e a chuva do mês e registro final no diário do tempo.", [
        ["EF01MA01", "Contar o público e comparar números.", "Conta e diz qual número é maior."],
        ["EF01GE05", "Fechar o diário do tempo de novembro e comparar com outubro.", "Compara os dois meses."],
        ["EF01CI01", "Retomar na conversa o descarte correto pedido pela campanha.", "Explica o pedido da campanha."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01HI02", "Contar à família o que o morador ensinou sobre o rio.", "Reconta o relato."],
        ["EF01LP10", "Bingo de letras: o professor diz o nome da letra.", "Reconhece a letra pelo nome."],
        ["EF01MA11", "“Onde está?”: a criança descreve onde está um objeto em relação a si e o colega encontra.", "Descreve posições com precisão."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."],
        ["EF01MA04", "Estimar quantos objetos há num pote e depois contar para conferir.", "Conta e compara com a estimativa."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];

  /* ============================================================ DEZEMBRO */
  if (P.dez) P.dez.sequencia = [
    { titulo: "Semana 1 · Revisão e avaliação do 4º bimestre e do ano", tipo: "avaliacao", atividades: [
      A("Portfólio: a criança compara a sondagem, o desenho e a escrita do nome de fevereiro com os de agora e diz o que mudou.", [
        ["EF01HI01", "Identificar o próprio crescimento por meio de registros e lembranças.", "Diz o que aprendeu e o que mudou desde fevereiro."],
        ["EF01LP03", "Comparar a própria escrita antiga com a atual e com a convencional.", "Aponta as diferenças entre as escritas."],
        ["EF01ER05", "Acolher lembranças do ano.", "Partilha uma lembrança boa do ano."]], {dia: "Seg"}),
      A("Fita métrica de parede: medir a altura de cada criança e comparar com a medida de fevereiro (só com a própria medida, sem comparar colegas).", [
        ["EF01MA15", "Comparar comprimentos com os termos adequados.", "Diz que está mais alto e quanto, se possível."],
        ["EF01MA01", "Números como medida, não como quantidade de objetos.", "Explica que a altura é uma medida."],
        ["EF01HI01", "O crescimento registrado ao longo do ano.", "Relaciona a altura nova ao próprio crescimento."]], {dia: "Ter"}),
      A("Sondagem final individual: escrita, leitura de palavras, segmentação, sons e letras, nomes das letras; contagem e cálculo; posições.", [
        ["EF01LP06", "Sondar a segmentação em sílabas.", "Atualizar o andamento."],
        ["EF01LP08", "Sondar a relação entre sons e letras.", "Atualizar o andamento."],
        ["EF01LP10", "Sondar o nome das letras e a ordem alfabética.", "Atualizar o andamento."],
        ["EF01LP05", "Observar se a criança escreve representando os sons da fala.", "Registrar a hipótese de escrita (acompanhamento de EF01LP02)."]], {dia: "Qua"}),
      A("Escrevivência final “O nosso ano no 1º ano”: com o professor como escriba, a turma conta o que viveu, aprendeu e quer levar para o 2º ano.", [
        ["EF01ERERMESQ04", "Produzir registro de escrevivência coletiva sobre a turma, a escola e o município.", "Contribui com uma frase."],
        ["EF01LP25", "Produção com o professor como escriba.", "Organiza a ideia em frase completa."],
        ["EF01LP01", "Acompanhar a escrita na direção correta.", "Aponta onde continua o texto."]], {dia: "Qui"}),
      A("Circuito de retomada do ano em estações (sem nota, em grupos pequenos): palavras e rimas, números e medidas, materiais e o rio, tempo e memórias, corpo e arte. A criança tenta primeiro sozinha, com pistas, e recebe retorno na hora; o professor anota.", [
        ["EF12LP15", "Estação das palavras: reconhecer um slogan entre outros textos e dizer por quê.", "Aponta frase curta, rima ou repetição."],
        ["EF01LP07", "Caça ao som: achar no cartaz da semana palavras com um som combinado (/f/, /v/, /m/) e circular a letra.", "Relaciona o som à letra."],
        ["EF01MA07", "Estação dos números: montar números até 50 com dezenas e unidades.", "Compõe e decompõe (crítica, acompanhamento: atualizar o andamento)."],
        ["EF01MA08", "Estação dos números: problemas de juntar e retirar.", "Resolve e explica."],
        ["EF01MA11", "Estação dos números: seguir e dar comandos de posição.", "Usa direita, esquerda, frente e atrás (crítica: atualizar o andamento)."],
        ["EF01MA05", "Comparar dois números do dia (a data, quantos vieram, quantos faltaram): qual é maior? Conferir na reta numérica.", "Compara números de dois algarismos e justifica."],
        ["EF01CI02", "Apontar e nomear as partes do corpo usadas numa atividade da semana e dizer para que servem.", "Nomeia partes do corpo e suas funções."],
        ["EF01GE09", "Usar o mapa da sala ou da escola para achar um objeto escondido.", "Usa o mapa e os referenciais."],
        ["EF12EF11", "Estação do corpo e da arte: dançar a roda cantada do rio.", "Lembra e participa."],
        ["EF15AR11", "Estação do corpo e da arte: repetir um movimento da dança das águas.", "Lembra e cria uma variação."],
        ["EF01ER01", "“Eu, você, nós”: cada criança diz algo que faz sozinha, algo que faz com um colega e algo que a turma faz junta.", "Reconhece o eu, o outro e o nós."],
        ["EF01MA06", "Jogo de dados: somar os dois dados o mais rápido possível, sem contar os pontinhos um a um.", "Reconhece e soma quantidades pequenas de memória."],
        ["EF12LP01", "Leitura relâmpago de cinco palavras frequentes da turma (nomes, dias, palavras do tema) em fichas.", "Lê globalmente as conhecidas e decodifica as novas."],
        ["EF01LP02", "Escrita espontânea de uma lista curta (3 palavras) do tema da semana, sem modelo.", "Registrar a hipótese de escrita e comparar com a última sondagem (acompanhamento)."],
        ["EF01MA04", "Contar uma coleção da sala e registrar com algarismo.", "Conta sem pular e registra o total."],
        ["EF01HI02", "Mostrar um objeto ou foto (com autorização) e contar de quem era e o que ele conta da família.", "Relaciona objetos à história da família."]], {dia: "Sex", tipo: "avaliacao"})
    ] },
    { titulo: "Semana 2 · Festa de leitura", atividades: [
      A("Livro da turma: reunir parlendas, cantigas e histórias aprendidas com as famílias no ano, com o nome de quem ensinou; gravar algumas em áudio.", [
        ["EF01LP18", "Registrar, com o professor, cantigas e parlendas.", "Dita uma parlenda ou cantiga."],
        ["EF01ERERMESQ03", "A tradição oral das famílias como fonte de saber.", "Diz quem ensinou o texto."],
        ["EF01CO04", "O livro e o áudio guardam e transmitem o que a turma aprendeu.", "Explica para que serve guardar o livro e o áudio."],
        ["EF12LP01", "Ler globalmente os títulos dos textos do livro.", "Encontra um texto pelo título."]], {dia: "Seg"}),
      A("Ensaio do sarau: recitar poemas e cantigas, marcar com cores as rimas e repetições e inventar um novo verso.", [
        ["EF12LP19", "Reconhecer rimas, sonoridades e jogos de palavras e relacioná-los a sensações.", "Diz que sensação o poema traz."],
        ["EF12LP07", "Identificar e reproduzir rimas, aliterações e ritmo.", "Marca as rimas e repete o ritmo."],
        ["EF01LP19", "Recitar com entonação.", "Recita com expressão."],
        ["EF01LP09", "Comparar sons finais e iniciais das palavras que rimam.", "Encontra palavras que terminam igual."],
        ["EF12LP05", "Produzir, com o professor, um novo verso ou estrofe.", "Propõe um verso rimado."]], {dia: "Ter"}),
      A("Contador de histórias ou teatro de bonecos da comunidade (ou vídeo); depois, recontagem da história com o professor como escriba e sonorização.", [
        ["EF15AR18", "Apreciar teatro e histórias dramatizadas.", "Comenta um personagem ou uma cena."],
        ["EF01LP25", "Recontar a história com o professor como escriba.", "Reconta com começo, meio e fim."],
        ["EF15AR17", "Sonorizar a recontagem com vozes, corpo e objetos.", "Entra com o som na hora certa."]], {dia: "Qua"}),
      A("Presentes com material reaproveitado (porta-lápis de lata, marcador de livro de papelão) e o diário do tempo do ano: dezembro, verão, calor e chuvas fortes.", [
        ["EF01CI01", "Escolher materiais reaproveitáveis e dizer por quê.", "Justifica a escolha do material."],
        ["EF01GE05", "Comparar o tempo de dezembro com o de outros meses do diário.", "Diz que dezembro é mais quente ou chuvoso que outro mês."],
        ["EF01LP10", "Escrever o nome de quem vai receber o presente, nomeando as letras.", "Nomeia as letras ao escrever."]], {dia: "Qui"}),
      A("Festa de leitura com as famílias: sarau, roda cantada, entrega do livro da turma e dos presentes; festa sem caráter religioso obrigatório.", [
        ["EF12EF11", "Experimentar e recriar rodas cantadas com as famílias, respeitando as diferenças.", "Participa da roda e convida quem está de fora."],
        ["EF01LP19", "Recitar para o público.", "Recita com entonação para as famílias."],
        ["EF01ER05", "Partilhar memórias e sentimentos do ano.", "Diz o que mais gostou do ano."]], {dia: "Sex"}),
      A("Retomada da semana (sexta, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, desenhando, mostrando, fazendo) e só depois o professor confirma e explica. Os desafios retomam o que foi trabalhado em semanas ou meses anteriores.", [
        ["EF01MA04", "Estimar quantos objetos há num pote e depois contar para conferir.", "Conta e compara com a estimativa."],
        ["EF01HI02", "Contar ao colega algo da história da família ligado ao tema da semana.", "Relaciona a própria história à da família e da comunidade."]], {dia: "Sex", tipo: "retomada"})
    ] }
  ];
})();

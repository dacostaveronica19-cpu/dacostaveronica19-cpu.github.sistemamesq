/* Atividades das propostas mensais do 3º ano, com o MAPA atividade × habilidade e a SEMANA ORGANIZADA.
   Mesmas regras do 1º e do 2º ano: uma atividade trabalha várias habilidades; para cada uma, COMO a atividade a contempla e
   O QUE O PROFESSOR OBSERVA. Todas as disciplinas em todas as semanas (nova ou retomada); 1 atividade principal por dia
   (Seg a Sex); a retomada da semana é o 2º momento da sexta (tipo "retomada"); última semana do bimestre = revisão e
   avaliação (tipo "avaliacao"); dia de continuação = tipo "continuacao".
   SUGESTÃO DO APP, não é texto oficial. Só ligações legítimas. Validar com a equipe pedagógica.
   Formato: A("texto", [["CÓDIGO", "como", "o que observar"], ...], { dia, tipo }) */
(function () {
  const A = (t, hab, o) => Object.assign({ t, hab }, o || {});
  const P = window.PROPOSTAS_3ANO || {};
  const RET = "Retomada da semana (sexta, 2º momento, 20 a 30 minutos, sem nota): desafios curtos de várias áreas, misturados. Cada criança tenta lembrar primeiro (falando, escrevendo, desenhando, mostrando) e só depois o professor confirma e explica.";

  /* ============================================================ FEVEREIRO */
  if (P.fev) P.fev.sequencia = [
    { titulo: "Semana 1 · Reencontro e sondagens", atividades: [
      A("Reencontro no pátio com uma brincadeira popular de outra região do Brasil e uma brincadeira que a turma já conhece; na sala, os combinados do 3º ano.", [
        ["EF35EF01", "Vivenciar uma brincadeira popular de outra região e uma conhecida, dizendo de onde vêm (com o professor de Ed. Física).", "Participa e diz de onde vem a brincadeira."],
        ["EF35EF02", "Combinar antes como todos participam com segurança.", "Propõe um combinado de segurança ou de inclusão."],
        ["EF03HI10MESQ", "Os combinados da turma: a escola como lugar onde se aprende a conviver e a decidir junto.", "Explica por que a turma precisa de combinados."]], { dia: "Seg" }),
      A("Sondagem de leitura e escrita: ler uma lista de palavras e um texto curto; escrever, sem modelo, palavras com sílabas de vários formatos (pato, porta, prato, peixe, água) e palavras frequentes que não dá para adivinhar (hoje, casa, homem).", [
        ["EF03LP02", "Ditado de palavras CV, CVC, CCV, VV e CVV, conferindo a vogal de cada sílaba.", "Registrar em quais formatos de sílaba a criança omite ou troca letras."],
        ["EF35LP13", "Ditado de palavras frequentes com grafia irregular e h inicial.", "Anotar quais já escreve de memória."],
        ["EF35LP03", "Leitura individual de um texto curto e pergunta: do que ele trata?", "Diz a ideia central ou só repete detalhes?"]], { dia: "Ter" }),
      A("Números das nossas vidas: ano de nascimento, ano de hoje, quantos dias de aula no ano. Ler, escrever por extenso, comparar e decompor com material dourado ou fichas.", [
        ["EF03MA01", "Ler, escrever e comparar números de quatro algarismos (anos) e escrevê-los por extenso.", "Lê e escreve corretamente? Compara pelo valor das ordens?"],
        ["EF03MA02", "Decompor os números em milhares, centenas, dezenas e unidades com material.", "Decompõe de mais de um jeito?"]], { dia: "Qua" }),
      A("Começa o diário do céu: cada criança registra, no caderno de observação, o que viu no céu de manhã e (com a família) à noite, com data, desenho e uma frase.", [
        ["EF03CI08", "Observar e registrar se o Sol, a Lua ou estrelas estão visíveis em cada período do dia.", "Registra com data e período (manhã, tarde, noite)."],
        ["EF03LP13", "O diário como gênero: data, o que aconteceu, o que senti ou pensei.", "Usa data e escreve em primeira pessoa."]], { dia: "Qui" }),
      A("Roda: quem somos e o que celebramos. Cada criança, se quiser, conta uma festa ou celebração da família (aniversário, festa religiosa ou não, festa da rua) e a turma compara costumes.", [
        ["EF03GE01MESQ", "Começar o diálogo entre as culturas das famílias: o que cada uma celebra e como.", "Escuta e conta, respeitando as diferenças."],
        ["EF03GE01", "Comparar aspectos culturais (comidas, músicas, festas) dos grupos da turma.", "Aponta uma semelhança e uma diferença."],
        ["EF03ER03", "Reconhecer e respeitar celebrações de diferentes tradições religiosas que aparecerem, e também as famílias sem religião.", "Fala das celebrações com respeito."]], { dia: "Sex" })
    ] },
    { titulo: "Semana 2 · Cartas que contam histórias", atividades: [
      A("Leitura de cartas pessoais em livros de literatura infantil: quem escreve, para quem, o que sente. Ligar com setas cada 'ele', 'ela', 'seu' ao nome que substitui.", [
        ["EF03LP12", "Ler com autonomia cartas pessoais, percebendo sentimentos e opiniões de quem escreve.", "Diz quem escreveu, para quem e o que sentia."],
        ["EF35LP06", "Identificar a quem se referem os pronomes da carta.", "Liga corretamente o pronome ao nome."],
        ["EF35LP03", "Dizer em uma frase do que trata a carta.", "Resume a ideia central."]], { dia: "Seg" }),
      A("Carta da turma às famílias: perguntar de onde vieram, quando chegaram a Mesquita (ou ao bairro) e o que trouxeram (comida, música, palavra, brincadeira). Dúvidas de escrita no dicionário.", [
        ["EF03LP13", "Planejar e escrever a carta com data, saudação, corpo, despedida e assinatura.", "Inclui as partes da carta e as perguntas."],
        ["EF35LP12", "Consultar o dicionário quando houver dúvida de grafia.", "Usa a ordem alfabética para achar a palavra."],
        ["EF03HI04MESQ", "Perguntar o que as famílias trouxeram de outros lugares que hoje faz parte da cultura local.", "Formula uma pergunta sobre costumes trazidos."]], { dia: "Ter" }),
      A("Reta numérica no chão do pátio: marcar anos de nascimento das crianças e de familiares e 'andar' de 10 em 10 anos.", [
        ["EF03MA04", "Localizar anos na reta e ordenar; andar para a direita (somar) e para a esquerda (subtrair).", "Localiza e diz quantos anos andou."],
        ["EF03MA10", "Sequência de 10 em 10 anos a partir de um ano qualquer; descobrir os que faltam.", "Descreve a regra e completa a sequência."],
        ["EF03MA01", "Comparar anos: quem nasceu antes? Quantos anos de diferença?", "Compara pelo valor das ordens."]], { dia: "Qua" }),
      A("Retratos e autorretratos: observar retratos de artistas brasileiros (impressos ou projetados) e fazer o autorretrato explorando linha, cor e forma (com o professor de Arte).", [
        ["EF15AR01", "Apreciar retratos tradicionais e contemporâneos.", "Comenta o que vê e o que sente."],
        ["EF15AR02", "Explorar linha, cor e forma no autorretrato.", "Faz escolhas de cor e traço e explica."]], { dia: "Qui" }),
      A("Bichos do pátio: observar formigas, pássaros, minhocas ou outros animais da escola com lupa e preencher a ficha (o que come, como se move, onde vive); depois, jogo de frases verdadeiras ou falsas sobre os animais.", [
        ["EF03CI04", "Registrar o modo de vida dos animais observados.", "Preenche a ficha com observação, não com palpite."],
        ["EF03CO01", "Julgar frases como 'a formiga não carrega comida' como verdadeiras ou falsas.", "Usa a negação corretamente e justifica."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Escrever três palavras com sílabas de formatos diferentes.", "Confere a vogal de cada sílaba."],
        ["EF03MA02", "Decompor um número de quatro algarismos.", "Decompõe sem material?"],
        ["EF03CI08", "O que o diário do céu mostrou nesta semana?", "Lembra e mostra o registro."],
        ["EF03HI10MESQ", "Qual combinado da turma mais ajudou nesta semana?", "Lembra e justifica."],
        ["EF03GE01", "Uma festa ou costume de um colega que você não conhecia.", "Lembra com respeito."],
        ["EF03ER03", "Por que as pessoas celebram?", "Dá um exemplo."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Histórias das nossas famílias", atividades: [
      A("Chegam as respostas: leitura das cartas das famílias e mapa das origens (estados, cidades, bairros), com os grupos que ajudaram a formar a cidade.", [
        ["EF03HI01", "Identificar grupos que formaram a cidade e as migrações (vida rural e urbana) a partir das respostas.", "Relaciona uma família a um movimento de migração."],
        ["EF03HI01MESQ", "Conhecer a história da cidade e de seu povo pelos relatos e materiais da escola.", "Conta um fato da história da cidade ou do bairro."],
        ["EF03HI04MESQ", "Reconhecer o que os grupos migrantes trouxeram para a cultura local.", "Dá um exemplo de influência (comida, música, palavra)."]], { dia: "Seg" }),
      A("Escrevivência: cada criança escreve (ou dita ao professor) a história de vida ou de trabalho de um familiar ou vizinho, com título e desenho, para o livro da turma.", [
        ["EF03ERERMESQ02", "Narrar a história de vida de alguém da família ou da vizinhança, valorizando a oralidade como fonte de saber.", "Respeita a fala de quem contou e registra com cuidado."],
        ["EF03HI03MESQ", "O trabalho dessa pessoa ontem e hoje.", "Diz como era o trabalho e o que mudou."],
        ["EF03LP02", "Revisar a grafia das palavras com sílabas complexas na história.", "Corrige pelo menos duas palavras na revisão."]], { dia: "Ter" }),
      A("Tabela das famílias: organizar as informações das cartas por critérios (de onde vieram, década de chegada, o que trouxeram) e escrever somas diferentes que dão o mesmo total.", [
        ["EF03COMESQ01", "Classificar as informações das memórias das famílias com critérios lógicos.", "Propõe um critério e reorganiza quando o critério muda."],
        ["EF03MA11", "Escrever adições diferentes com o mesmo total de famílias (5 + 7 = 10 + 2).", "Entende o igual como equivalência."],
        ["EF03MA01", "Comparar os anos de chegada.", "Ordena corretamente."]], { dia: "Qua" }),
      A("Roda com familiares convidados: histórias de chegada, palavras e jeitos de falar de cada lugar; as crianças fazem perguntas preparadas.", [
        ["EF03GE01MESQ", "Debate intercultural entre as famílias, com as histórias de vida.", "Faz uma pergunta e escuta a resposta."],
        ["EF35LP11", "Ouvir jeitos de falar de lugares diferentes, sem 'certo' e 'errado'.", "Identifica uma palavra ou jeito de falar diferente, com respeito."],
        ["EF35LP10", "Perceber a entrevista como gênero oral: pergunta, resposta, agradecimento.", "Segue a vez de falar."]], { dia: "Qui" }),
      A("Brincadeiras que vieram com as famílias: as crianças ensinam e recriam brincadeiras contadas pelos familiares e escrevem como se brinca (com o professor de Ed. Física).", [
        ["EF35EF03", "Descrever, falando e escrevendo, uma brincadeira popular e de onde vem.", "Explica regras e origem."],
        ["EF35EF04", "Recriar a brincadeira para o espaço da escola.", "Propõe adaptação."],
        ["EF03HI06MESQ", "Como era o lazer da comunidade no tempo dos mais velhos.", "Compara com o lazer de hoje."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP12", "Ler uma carta curta nova e dizer quem escreve e para quem.", "Lê com autonomia."],
        ["EF03MA04", "Onde fica este ano na reta?", "Localiza."],
        ["EF03CI04", "Um animal do pátio: o que come e como se move.", "Lembra a observação."],
        ["EF03GE01", "Um costume trazido por uma família.", "Lembra."],
        ["EF03ER03", "Uma celebração que um colega contou.", "Lembra com respeito."],
        ["EF35LP13", "Palavras que não dá para adivinhar: hoje, homem, casa.", "Escreve de memória."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ MARÇO */
  if (P.mar) P.mar.sequencia = [
    { titulo: "Semana 1 · O que a cidade guarda", atividades: [
      A("Passeio de observação no entorno da escola (com autorização das famílias): anotar e fotografar marcos, praças, prédios públicos e serviços.", [
        ["EF03HI05", "Identificar marcos históricos do lugar e perguntar o que significam.", "Aponta um marco e levanta hipótese sobre o que lembra."],
        ["EF03HI09", "Mapear os espaços públicos encontrados e suas funções.", "Nomeia o espaço e diz para que serve."],
        ["EF03HI07MESQ", "Perceber a rua e o quarteirão como espaços de vivência.", "Descreve o que acontece na rua da escola."]], { dia: "Seg" }),
      A("De quem são esses nomes? Listar nomes de ruas, praças e escolas do passeio e pesquisar com o professor quem foram as pessoas homenageadas, em materiais da escola e sites confiáveis.", [
        ["EF03HI06", "Discutir por que esses nomes foram escolhidos e quem é lembrado.", "Levanta um motivo para a escolha do nome."],
        ["EF03ERERMESQ01", "Investigar se há personalidades negras e indígenas lembradas e o que isso mostra sobre a memória da cidade.", "Percebe quem está e quem não está nas homenagens."],
        ["EF35LP17", "Buscar e selecionar, com o professor, a informação que responde à pergunta.", "Encontra a informação no texto."],
        ["EF03CO07", "Ver como o professor busca: palavras-chave, mais de um resultado, escolher a fonte confiável.", "Sugere palavras para a busca."]], { dia: "Ter" }),
      A("Croqui e maquete do trajeto do passeio: desenhar o caminho com setas, mudanças de direção e pontos de referência; montar a maquete com sucata.", [
        ["EF03MA12", "Representar a movimentação com croqui e maquete, com pontos de referência.", "Indica mudanças de direção e referências."],
        ["EF15AR04", "Modelagem e construção com sucata na maquete (com o professor de Arte).", "Experimenta materiais e resolve problemas de montagem."],
        ["EF15AR05", "Criação coletiva da maquete, dividindo tarefas.", "Colabora com o grupo."]], { dia: "Qua" }),
      A("Lugares de encontro e lugares sagrados da cidade: ver imagens de espaços religiosos de diferentes tradições (igrejas, templos, terreiros, centros, lugares sagrados na natureza) e conversar sobre o que acontece em cada um.", [
        ["EF03ER01", "Identificar e respeitar espaços e territórios religiosos de diferentes tradições.", "Fala de cada espaço com respeito."],
        ["EF03ER02", "Relacionar cada espaço às celebrações que acontecem nele.", "Dá um exemplo de celebração e lugar."],
        ["EF03HI02MESQ", "Esses espaços também guardam memórias e costumes da comunidade.", "Explica como um lugar guarda memória."]], { dia: "Qui" }),
      A("Biblioteca: cada criança escolhe um livro (de preferência sobre cidades, lugares ou memórias), registra na ficha de leitura e conta por que escolheu.", [
        ["EF35LP02", "Selecionar livro para leitura individual e justificar a escolha.", "Justifica a escolha com um motivo."],
        ["EF35LP03", "Depois da leitura, dizer do que o livro trata.", "Resume a ideia central."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras do passeio com sílabas complexas (praça, prédio, escola).", "Escreve sem omitir letras."],
        ["EF03MA02", "Decompor o número de uma casa ou de um prédio público.", "Decompõe."],
        ["EF03CI08", "O que o diário do céu mostrou nas últimas semanas?", "Compara registros."],
        ["EF03GE01MESQ", "Uma história de chegada contada na roda das famílias.", "Lembra."],
        ["EF03HI01", "Que grupos formaram a cidade?", "Cita dois."],
        ["EF35EF01", "Mostrar a brincadeira de outra região aprendida em fevereiro.", "Lembra e ensina."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Antes e agora: a paisagem muda", atividades: [
      A("Fotos antigas e atuais de um mesmo lugar da cidade (da escola, da SEMED ou das famílias): o que mudou pela natureza e o que mudou pelas pessoas?", [
        ["EF03HI09MESQ", "Compreender como a ação humana modificou a paisagem.", "Aponta duas mudanças feitas pelas pessoas."],
        ["EF03GE04", "Explicar processos naturais e históricos que mudam as paisagens e comparar com outro lugar.", "Diferencia mudança natural de mudança humana."],
        ["EF03HI02", "Usar fotos como fontes para registrar acontecimentos da cidade.", "Diz o que a foto mostra e de quando é."]], { dia: "Seg" }),
      A("Linha do tempo da cidade na reta numérica: colocar os anos das fotos e de fatos que as famílias contaram, de 10 em 10 anos.", [
        ["EF03MA04", "Ordenar anos na reta numérica e calcular distâncias entre eles.", "Localiza e calcula quantos anos se passaram."],
        ["EF03MA10", "Completar a sequência de décadas.", "Descreve a regra."],
        ["EF03HI02", "Registrar acontecimentos da cidade em ordem.", "Ordena os fatos."]], { dia: "Ter" }),
      A("Feiras, vendas e serviços de antigamente: entrevista (presencial ou gravada) com um comerciante ou morador antigo sobre como se comprava e vendia no bairro.", [
        ["EF03HI08MESQ", "Analisar como surgiram o comércio e os serviços no bairro.", "Compara uma forma de comprar de antes e de hoje."],
        ["EF35LP10", "Reconhecer a entrevista como gênero oral e suas partes.", "Faz pergunta adequada."],
        ["EF35LP11", "Valorizar o jeito de falar do entrevistado.", "Respeita a variedade linguística."]], { dia: "Qua" }),
      A("A cidade dentro do estado e do país: localizar Mesquita no mapa do estado do Rio e o Brasil no globo; comparar globo, mapa e foto da Terra vista do espaço.", [
        ["EF03HI05MESQ", "Situar a cidade como parte de um estado e de um país.", "Explica 'Mesquita fica no estado do Rio, que fica no Brasil'."],
        ["EF03CI07", "Comparar representações da Terra (globo, mapa, fotografia).", "Diz o que aparece em todas e o que muda."],
        ["EF03CO05", "A foto da Terra no computador é feita de pontinhos de cor (pixels).", "Percebe os pixels ao ampliar a imagem."]], { dia: "Qui" }),
      A("Desenho da cidade em dois tempos: antes e agora, com o professor de Arte, explorando linhas e cores; exposição no corredor.", [
        ["EF15AR02", "Explorar linha, forma e cor para mostrar mudanças.", "Usa elementos visuais com intenção."],
        ["EF15AR06", "Conversar sobre os desenhos dos colegas.", "Fala da própria criação e escuta."]], { dia: "Sex" }),
      A(RET, [
        ["EF03HI05", "Um marco do bairro e o que ele lembra.", "Lembra."],
        ["EF03MA12", "Desenhar de memória o trajeto da sala ao portão.", "Usa referências."],
        ["EF03CI04", "Um animal do pátio e como vive.", "Lembra."],
        ["EF03ER01", "Um espaço religioso estudado e o que acontece nele.", "Fala com respeito."],
        ["EF03GE01", "Um costume trazido por uma família.", "Lembra."],
        ["EF03LP13", "As partes de uma carta.", "Lembra a ordem."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Telejornal da cidade", atividades: [
      A("Assistir a trechos de telejornal para crianças: como começa, quem fala, como se fala; comparar com a conversa do recreio e com uma entrevista.", [
        ["EF35LP10", "Identificar gêneros orais (noticiário, entrevista, conversa) e suas características.", "Aponta uma diferença entre noticiário e conversa."],
        ["EF03LP22", "Observar a organização da fala no telejornal para planejar o da turma.", "Diz o que um telejornal precisa ter."],
        ["EF03HI11MESQ", "Conversar sobre como as notícias chegavam antes (rádio, jornal impresso) e hoje (celular).", "Compara uma forma antiga e uma atual."]], { dia: "Seg" }),
      A("Escrever as notícias da cidade para o telejornal (marcos, nomes de ruas, a paisagem que mudou), em grupos, com revisão da grafia.", [
        ["EF03LP22", "Planejar e escrever o texto das notícias para ser falado.", "O texto responde o quê, onde e quando."],
        ["EF35LP13", "Revisar palavras frequentes de grafia irregular.", "Corrige na revisão."],
        ["EF35LP12", "Usar o dicionário nas dúvidas.", "Consulta sozinho."]], { dia: "Ter" }),
      A("Quem apresenta primeiro? Sorteio da ordem das notícias com papeizinhos: listar todos os resultados possíveis e as chances; somas equivalentes para dividir o tempo de cada grupo.", [
        ["EF03MA25", "Listar os resultados possíveis do sorteio e dizer quais têm mais ou menos chance.", "Lista todos os resultados."],
        ["EF03MA11", "Escrever somas diferentes que dão o mesmo tempo total.", "Usa o igual como equivalência."],
        ["EF03MA02", "Decompor o tempo total em minutos por grupo.", "Decompõe."]], { dia: "Qua" }),
      A("Gravação do telejornal com celular ou tablet da escola: quem filma, quem fala, quem cuida do som; combinar o que pode e o que não pode aparecer.", [
        ["EF03LP22", "Apresentar oralmente as notícias com a organização do gênero.", "Fala com clareza e no tempo combinado."],
        ["EF03CO06", "Identificar dispositivos de entrada (câmera, microfone) e de saída (tela, caixa de som).", "Classifica os dispositivos usados."],
        ["EF03CO09", "Combinar que não se mostra endereço nem rosto de quem não autorizou.", "Explica um cuidado antes de compartilhar."],
        ["EF15AR26", "Explorar a gravação em vídeo como recurso de criação.", "Participa da gravação."]], { dia: "Qui" }),
      A("Mapa da diversidade: com o professor, localizar no mapa digital espaços culturais e associações comunitárias da cidade, incluindo pontos de cultura negra e indígena indicados pela escola.", [
        ["EF03COMESQ02", "Usar busca e mapa digital para localizar e marcar pontos de cultura, com postura ética.", "Diz por que não marcamos casas nem dados pessoais."],
        ["EF03ERERMESQ01", "Reconhecer marcos territoriais e memórias coletivas negras e indígenas na cidade.", "Explica a importância de um ponto marcado."],
        ["EF03HI12MESQ", "Comparar o que há no bairro com o que há na Baixada e no estado.", "Faz uma comparação entre escalas."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP12", "Ler uma carta curta e dizer o sentimento de quem escreveu.", "Lê com autonomia."],
        ["EF03MA04", "Quantos anos entre duas fotos da cidade?", "Calcula na reta."],
        ["EF03CI07", "Globo, mapa ou foto: qual mostra a Terra redonda?", "Lembra."],
        ["EF03ER02", "Um espaço religioso e uma celebração que acontece nele.", "Lembra com respeito."],
        ["EF03GE04", "Uma mudança da paisagem causada pelas pessoas.", "Lembra."],
        ["EF03HI06", "Quem é homenageado no nome de uma rua do bairro?", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Museu da turma e mostra 'Marcas da memória'", atividades: [
      A("Museu da turma: objetos, fotos e histórias trazidos de casa ou da escola, com etiqueta de 'o que é, de quando é, que memória guarda'.", [
        ["EF03HI02MESQ", "Identificar costumes e objetos que preservam a memória.", "Explica a memória que o objeto guarda."],
        ["EF15AR07", "Conhecer o que é um museu e quem trabalha nele (curador, artesão, artista).", "Diz uma função de quem trabalha em museu."],
        ["EF35LP13", "Escrever as etiquetas com grafia correta.", "Revisa as palavras de uso frequente."]], { dia: "Seg" }),
      A("Matemática do museu: quantos visitantes cabem por vez, sequência de horários de visita de 15 em 15 minutos e números das etiquetas.", [
        ["EF03MA10", "Completar sequências de 15 em 15 e descobrir a regra.", "Descobre a regra e o próximo termo."],
        ["EF03MA01", "Numerar e comparar as peças do museu.", "Lê e ordena."],
        ["EF03MA25", "Sorteio do grupo que recebe os visitantes: todas as possibilidades.", "Lista as possibilidades."]], { dia: "Ter" }),
      A("A escola e a internet: como a turma conversa com as famílias hoje (bilhete, aplicativo, telefone) e como era antes; cuidados com o que se compartilha.", [
        ["EF03HI11MESQ", "Perceber os reflexos da cultura digital na comunicação.", "Dá um exemplo de mudança."],
        ["EF03HI10MESQ", "A escola como lugar que produz e compartilha conhecimento com a comunidade.", "Diz o que a escola compartilha com as famílias."],
        ["EF03CO09", "O que não compartilhar em mensagens e redes.", "Cita uma informação pessoal a proteger."]], { dia: "Qua" }),
      A("Brincadeiras de rua de antigamente, adaptadas ao pátio ou à praça, com novas regras para que todos participem (com o professor de Ed. Física).", [
        ["EF35EF02.RJ", "Criar e experimentar novas regras para incluir todos.", "Propõe uma regra que inclui."],
        ["EF35EF04", "Adaptar a brincadeira aos espaços disponíveis.", "Adapta ao espaço."],
        ["EF03HI06MESQ", "Comparar o lazer de antes e de hoje.", "Faz a comparação."]], { dia: "Qui" }),
      A("Mostra 'Marcas da memória' para outra turma: museu, maquete, mapa da diversidade e o telejornal; cada grupo explica uma parte.", [
        ["EF03HI05", "Explicar os marcos da cidade estudados.", "Explica um marco e seu significado."],
        ["EF03GE01MESQ", "Apresentar as histórias das famílias com respeito.", "Apresenta com cuidado."],
        ["EF15AR06", "Dialogar com os visitantes sobre as produções.", "Responde perguntas."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Ditado relâmpago de palavras do mês.", "Escreve sem omitir letras."],
        ["EF03MA02", "Decompor o número de uma peça do museu.", "Decompõe."],
        ["EF03CI08", "O diário do céu: quando a Lua apareceu?", "Lembra."],
        ["EF03ER01", "Respeito aos espaços religiosos.", "Explica."],
        ["EF03GE04", "A paisagem antes e agora.", "Lembra."],
        ["EF35LP03", "Ideia central de uma notícia do telejornal.", "Resume."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ ABRIL */
  if (P.abr) P.abr.sequencia = [
    { titulo: "Semana 1 · Luz e sombra", atividades: [
      A("Experimentos com a luz: prever e testar o que acontece com a lanterna em copo de vidro, água, espelho, papel-alumínio, papelão e na mão; classificar e registrar.", [
        ["EF03CI02", "Experimentar e relatar a passagem da luz por objetos transparentes, a reflexão em espelhos e a sombra em objetos opacos.", "Prevê antes, testa e relata o que viu."],
        ["EF03CO01", "Julgar frases: 'a luz não passa pelo papelão' (verdadeira ou falsa?).", "Justifica com o experimento."]], { dia: "Seg" }),
      A("Poemas da luz, da sombra e da Lua: leitura com certa autonomia, rimas, sons e imagens poéticas ('a lua é um queijo').", [
        ["EF35LP27", "Ler textos em versos explorando rimas, sons e sentido figurado.", "Explica uma imagem poética."],
        ["EF35LP06", "Identificar a quem se refere o 'ela' ou 'seu' no poema.", "Liga o pronome ao nome."],
        ["EF03LP02", "Achar no poema palavras com sílabas complexas e separar as sílabas.", "Separa e confere a vogal."]], { dia: "Ter" }),
      A("Balança de igualdades: com fichas e tampinhas, escrever várias adições e subtrações que dão o mesmo resultado (as horas de sol de dois dias, por exemplo).", [
        ["EF03MA11", "Escrever sentenças diferentes que resultam na mesma soma ou diferença.", "Escreve pelo menos três sentenças equivalentes."],
        ["EF03MA02", "Usar a decomposição para criar as sentenças.", "Decompõe para compor."]], { dia: "Qua" }),
      A("Teatro de sombras: criar personagens de papel e contar uma história curta com lanterna, com o professor de Arte.", [
        ["EF15AR18", "Apreciar o teatro de sombras como forma de teatro.", "Assiste e comenta."],
        ["EF15AR21", "Faz de conta: dar voz e movimento aos personagens de sombra.", "Cria falas e movimentos."],
        ["EF03CI02", "Usar o que aprendeu sobre opacos e sombra.", "Explica por que a sombra aparece."]], { dia: "Qui" }),
      A("Festas e celebrações do ano: conhecer, com respeito, celebrações de diferentes tradições religiosas que acontecem nesta época e o que significam para quem celebra (com textos ou vídeos de fontes confiáveis).", [
        ["EF03ER04", "Entender as celebrações como parte das manifestações religiosas de diferentes culturas.", "Diz o que uma celebração significa para quem celebra."],
        ["EF03ER03", "Respeitar as práticas celebrativas de diferentes tradições.", "Fala com respeito."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP13", "Escrever no diário o que aprendeu sobre a luz.", "Usa data e primeira pessoa."],
        ["EF03MA12", "Um trajeto com duas mudanças de direção.", "Desenha com referências."],
        ["EF03HI09", "Um espaço público e sua função.", "Lembra."],
        ["EF03GE04", "Uma mudança natural na paisagem.", "Lembra."],
        ["EF03ERERMESQ01", "Um ponto do mapa da diversidade.", "Lembra e explica."],
        ["EF03CI08", "Quando a Lua aparece no céu?", "Compara registros."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · A água que usamos", atividades: [
      A("Diário da água: registrar em casa, por um dia, todos os usos da água (beber, cozinhar, limpar, tomar banho, regar) e conversar na roda sobre desperdício e poluição.", [
        ["EF03GE09", "Investigar os usos da água no cotidiano e discutir os problemas ambientais causados por esses usos.", "Lista usos e um problema causado."],
        ["EF03LP13", "Registrar no diário, com data e horários.", "Registra em ordem."]], { dia: "Seg" }),
      A("De onde vem a água e a energia? Pesquisa com o professor em material da ANA e textos confiáveis sobre a água na agricultura e nas usinas; o que fazer para não faltar água potável.", [
        ["EF03GE10", "Identificar cuidados com a água na agricultura e na geração de energia.", "Cita um cuidado."],
        ["EF35LP17", "Buscar e selecionar a informação com o professor.", "Sublinha a informação que responde."],
        ["EF35LP03", "Dizer a ideia central do texto lido.", "Resume em uma frase."]], { dia: "Ter" }),
      A("Quanta água? Comparar quantidades de copos usados em atividades da escola, escrever números, decompor e fazer sentenças equivalentes.", [
        ["EF03MA01", "Ler, escrever e comparar quantidades (até milhares de copos no mês).", "Compara pelo valor das ordens."],
        ["EF03MA11", "Sentenças equivalentes com as quantidades de água.", "Usa o igual como equivalência."],
        ["EF03MA04", "Localizar as quantidades na reta numérica.", "Localiza."]], { dia: "Qua" }),
      A("Onde os animais do pátio encontram água? Observar e registrar, e montar um bebedouro simples para passarinhos (com cuidado para não acumular água parada).", [
        ["EF03CI04", "Relacionar o modo de vida dos animais à água e à alimentação.", "Relaciona animal e necessidade."],
        ["EF03GE09", "Usos da água também pelos outros seres vivos.", "Percebe que a água é de todos."]], { dia: "Qui" }),
      A("Danças e cantigas das águas: conhecer uma dança popular brasileira ligada aos rios ou ao mar, com contexto de onde e por quem é dançada, e criar movimentos (com os professores de Arte e Ed. Física).", [
        ["EF35EF09", "Experimentar e recriar uma dança popular respeitando seu sentido na cultura de origem.", "Experimenta com respeito."],
        ["EF15AR08", "Apreciar a dança em seu contexto.", "Comenta o que viu."],
        ["EF15AR10", "Experimentar deslocamentos e ritmos lento, moderado e rápido.", "Varia o ritmo."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras da água com sílabas complexas (chuva, planta, prato, água).", "Escreve corretamente."],
        ["EF03MA02", "Decompor 1.250 litros.", "Decompõe."],
        ["EF03CI02", "O que a luz atravessa?", "Lembra."],
        ["EF03HI09MESQ", "Uma mudança na paisagem feita pelas pessoas.", "Lembra."],
        ["EF03ER04", "Por que as pessoas celebram?", "Lembra."],
        ["EF35LP27", "Ler de novo um poema da semana passada.", "Lê com ritmo."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · O céu e a Terra", atividades: [
      A("Fechamento do diário do céu: em que períodos o Sol, a Lua e as estrelas apareceram? A Lua só aparece à noite? Montar o quadro da turma.", [
        ["EF03CI08", "Analisar os registros e concluir sobre os períodos de visibilidade dos astros.", "Conclui a partir dos registros."],
        ["EF03CO01", "Julgar: 'A Lua não aparece de dia' é verdadeira ou falsa?", "Justifica com o diário."],
        ["EF03LP13", "Reler o próprio diário.", "Lê com autonomia."]], { dia: "Seg" }),
      A("Telejornal do planeta: notícia curta e campanha sobre o cuidado com a água, para outra turma.", [
        ["EF03LP22", "Planejar e produzir notícias e campanha para telejornal infantil.", "Organiza o texto para falar."],
        ["EF03GE10", "Explicar um cuidado com a água.", "Explica."],
        ["EF35LP10", "Usar a fala própria do noticiário.", "Ajusta o jeito de falar."]], { dia: "Ter" }),
      A("Chance de chuva? Sorteios com bolinhas de cores e a conversa: 'é certo, possível ou impossível chover amanhã?'.", [
        ["EF03MA25", "Listar resultados possíveis e estimar chances em eventos do cotidiano.", "Usa 'mais chance', 'menos chance', 'impossível'."],
        ["EF03MA10", "Sequência das datas do diário de 3 em 3 dias.", "Completa a sequência."]], { dia: "Qua" }),
      A("A Terra vista de longe: comparar globo, mapa e fotografia, procurar onde fica o Brasil e o estado do Rio e onde há água e terra.", [
        ["EF03CI07", "Identificar formato, água e terra em diferentes representações.", "Aponta formato e água."],
        ["EF03HI05MESQ", "Situar a cidade no estado e no país.", "Explica o encaixe das escalas."]], { dia: "Qui" }),
      A("Cantigas e sons da natureza: explorar sons da chuva, do vento e dos bichos com o corpo e objetos (com o professor de Arte).", [
        ["EF15AR15", "Explorar fontes sonoras do corpo, da natureza e de objetos.", "Produz sons variados."],
        ["EF15AR14", "Perceber intensidade e ritmo (chuva fraca, forte).", "Varia a intensidade."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP12", "Ler uma carta de um personagem sobre o céu.", "Lê e diz o sentimento."],
        ["EF03MA11", "Duas somas que dão 12.", "Escreve."],
        ["EF03CI04", "Um animal e onde encontra água.", "Lembra."],
        ["EF03HI01", "Um grupo que formou a cidade.", "Lembra."],
        ["EF03GE09", "Um uso da água e um cuidado.", "Lembra."],
        ["EF03ER02", "Um espaço religioso e o que acontece lá.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 1º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita (a mesma de fevereiro, com outras palavras e outro texto): ler uma lista e um texto curto; escrever palavras com sílabas de vários formatos e uma frase.", [
        ["EF03LP02", "Escrita de palavras com sílabas de vários formatos.", "Comparar com fevereiro e marcar o andamento."],
        ["EF35LP13", "Palavras frequentes de grafia irregular.", "Comparar com fevereiro."],
        ["EF35LP03", "Dizer a ideia central do texto lido.", "Comparar com fevereiro."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática em estações: números até milhares, decompor, reta numérica, igualdades e o sorteio.", [
        ["EF03MA01", "Estação dos números: ler, escrever e comparar.", "Lê e compara."],
        ["EF03MA02", "Estação da decomposição.", "Decompõe de dois jeitos."],
        ["EF03MA04", "Estação da reta numérica.", "Localiza e anda."],
        ["EF03MA11", "Estação da balança de igualdades.", "Escreve sentenças equivalentes."],
        ["EF03MA25", "Estação do sorteio.", "Lista possibilidades e chances."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: luz e sombra, animais, o céu, a água, os marcos da cidade, os espaços sagrados e os trajetos.", [
        ["EF03CI02", "Classificar objetos pela passagem da luz.", "Classifica e explica."],
        ["EF03CI04", "Ficha de um animal.", "Descreve o modo de vida."],
        ["EF03HI05", "Explicar um marco da cidade.", "Explica o significado."],
        ["EF03GE09", "Usos da água e um problema ambiental.", "Relaciona uso e problema."],
        ["EF03ER01", "Espaços religiosos e respeito.", "Fala com respeito."],
        ["EF03MA12", "Croqui de um trajeto.", "Usa referências."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: cada criança folheia as cartas, o livro das famílias, o diário do céu e o caderno de observação, escolhe o trabalho de que mais se orgulha e diz o que aprendeu e o que quer aprender.", [
        ["EF03LP13", "Reler cartas e diário.", "Reconhece o próprio avanço."],
        ["EF03HI01", "Rever as histórias das famílias e os grupos da cidade.", "Conta o que aprendeu."],
        ["EF15AR06", "Dialogar sobre as próprias criações.", "Explica escolhas."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: o telejornal do planeta e a mostra das famílias vão para outra turma; a turma conta o que aprendeu.", [
        ["EF03LP22", "Apresentar o telejornal.", "Fala com clareza."],
        ["EF03GE01MESQ", "Contar as histórias das famílias com respeito.", "Apresenta com cuidado."],
        ["EF03CI08", "Explicar a conclusão do diário do céu.", "Explica com os registros."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ MAIO */
  if (P.mai) P.mai.sequencia = [
    { titulo: "Semana 1 · Sons e instrumentos", atividades: [
      A("Instrumentos de sucata: elástico em caixa, garrafas com água, latas e tampas. Prever, tocar e descobrir o que deixa o som mais forte, mais fraco, mais grave ou mais agudo.", [
        ["EF03CI01", "Produzir sons pela vibração e identificar o que muda o som (tamanho, material, força, quantidade de água).", "Relaciona a mudança no som a uma variável."],
        ["EF15AR15", "Explorar fontes sonoras de objetos do cotidiano (com o professor de Arte).", "Experimenta sons diferentes com o mesmo objeto."]], { dia: "Seg" }),
      A("Regras da escrita: c ou qu? g ou gu? A turma separa palavras em colunas, descobre a regra antes do professor e conta as sílabas de cada palavra.", [
        ["EF03LP01", "Ler e escrever palavras com c/qu e g/gu, descobrindo a regra pela vogal seguinte.", "Explica a regra com as próprias palavras."],
        ["EF03LP05", "Contar as sílabas e classificar em monossílabas, dissílabas, trissílabas e polissílabas.", "Classifica corretamente."],
        ["EF03CO01", "Testar a regra como frase lógica: 'antes de e e i sempre se usa qu para o som de k' é verdadeira?", "Procura exemplos e contraexemplos."]], { dia: "Ter" }),
      A("Fatos básicos: jogo de dominó de somas e da 'tabela de fatos que eu já sei'; cálculo mental de somas e diferenças com dezenas exatas.", [
        ["EF03MA03", "Construir e usar fatos básicos da adição para calcular de cabeça.", "Responde de memória ou ainda conta nos dedos?"],
        ["EF03MA05", "Usar procedimentos de cálculo mental (decompor, arredondar) em adições e subtrações.", "Explica a estratégia usada."],
        ["EF03MA11", "Escrever somas diferentes com o mesmo resultado.", "Usa o igual como equivalência."]], { dia: "Qua" }),
      A("Paisagem sonora e paisagem local: em silêncio no pátio, ouvir e anotar sons da natureza e sons feitos pelas pessoas; desenhar a paisagem vista da escola com legenda.", [
        ["EF03GE02MESQ", "Observar e descrever a paisagem local, reconhecendo as manifestações da natureza.", "Distingue elementos naturais e construídos."],
        ["EF03HI20MESQ", "Perceber como a ação humana modificou a paisagem (e os sons) do lugar.", "Aponta uma mudança feita pelas pessoas."],
        ["EF15AR14", "Perceber intensidade, timbre e ritmo dos sons ouvidos.", "Descreve um som pelo timbre ou intensidade."]], { dia: "Qui" }),
      A("Sarau de poemas sonorizados: cada dupla ensaia e declama um poema, com os instrumentos de sucata marcando o ritmo.", [
        ["EF35LP28", "Declamar poemas com entonação, postura e interpretação.", "Faz pausas e dá ênfase às palavras importantes."],
        ["EF35LP27", "Explorar rimas, sons e jogos de palavras do poema.", "Aponta rimas e sons repetidos."],
        ["EF15AR17", "Sonorizar o poema com vozes e instrumentos.", "Cria sons coerentes com o poema."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas do sarau (prato, flor, trem).", "Escreve sem omitir letras."],
        ["EF03MA02", "Decompor 2.408 de dois jeitos.", "Decompõe."],
        ["EF03CI04", "Um animal do pátio: o que come e como se move.", "Lembra."],
        ["EF03HI05", "Um marco da cidade e o que lembra.", "Lembra."],
        ["EF03ER01", "Um espaço religioso e o respeito a ele.", "Fala com respeito."],
        ["EF35LP03", "Ideia central de um poema lido.", "Resume."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · O solo da escola", atividades: [
      A("Três amostras de solo (pátio, canteiro, terreno próximo): observar com lupa cor, textura, cheiro e tamanho das partículas e testar a permeabilidade com garrafa PET; tabela de observações.", [
        ["EF03CI09", "Comparar amostras de solo por cor, textura, cheiro, partículas e permeabilidade.", "Registra e compara com dados, não com palpite."],
        ["EF03CO04", "Cada anotação da tabela é um dado; a conclusão ('o solo do canteiro segura mais água') é a informação.", "Diferencia dado de informação."]], { dia: "Seg" }),
      A("Para que serve o solo? Pesquisa com o professor (cartilha da Embrapa e outros textos confiáveis) sobre plantar, extrair materiais e construir, e o que há no município.", [
        ["EF03CI10", "Identificar usos do solo e sua importância para a agricultura e a vida.", "Cita dois usos e por que o solo importa."],
        ["EF03GE05MESQ", "Investigar o uso dos recursos naturais locais (solo, água, vegetação).", "Dá um exemplo de recurso do município e seu uso."],
        ["EF35LP17", "Buscar e selecionar informações em textos com o professor.", "Sublinha a informação pedida."]], { dia: "Ter" }),
      A("Canteiro em fileiras: plantar mudas ou sementes em fileiras e colunas (ou em caixas de ovos) e escrever a multiplicação; combinar a rega como algoritmo.", [
        ["EF03MA07", "Resolver problemas de multiplicação com disposição retangular (3 fileiras de 5 mudas).", "Escreve como soma e como multiplicação."],
        ["EF03MA10", "Sequência dos dias de rega de 3 em 3.", "Completa e descreve a regra."],
        ["EF03CO02", "Algoritmo da rega com repetição condicional: 'enquanto a terra estiver seca, regue um pouco e espere'.", "Explica quando a repetição para."]], { dia: "Qua" }),
      A("Palavras com lh, nh e ch (minhoca, folha, chuva, molhado): caça-palavras, ditado relâmpago e dúvidas no dicionário.", [
        ["EF03LP03", "Ler e escrever palavras com os dígrafos lh, nh e ch.", "Escreve sem trocar os dígrafos."],
        ["EF03LP02", "Separar as sílabas e conferir a vogal de cada uma.", "Separa corretamente."],
        ["EF35LP12", "Usar o dicionário nas dúvidas de grafia.", "Acha a palavra pela ordem alfabética."]], { dia: "Qui" }),
      A("Jogos de taco e de invasão adaptados (com o professor de Ed. Física): elementos comuns e uma estratégia da equipe; depois, conversa: jogo ou esporte?", [
        ["EF35EF05", "Experimentar esportes de campo e taco e de invasão, criando estratégias em equipe.", "Participa da estratégia combinada."],
        ["EF35EF06", "Diferenciar jogo e esporte.", "Aponta uma diferença."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "c ou qu? Completar quatro palavras.", "Aplica a regra."],
        ["EF03MA03", "Fatos relâmpago de adição.", "Responde de memória."],
        ["EF03CI01", "Como deixar o som mais agudo na garrafa?", "Lembra."],
        ["EF03HI20MESQ", "Um som que existe por causa das pessoas.", "Lembra."],
        ["EF03GE02MESQ", "Um elemento natural da paisagem da escola.", "Lembra."],
        ["EF03ER02", "Uma celebração e o lugar onde acontece.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Animais que vivem com a gente", atividades: [
      A("Cuidar bem de um animal: roda sobre os animais de casa e da rua, cartaz da turma (alimento, água, vacina, abrigo, carinho) e jogo de verdadeiro ou falso.", [
        ["EF03CIMESQ01", "Identificar os cuidados com os animais domésticos.", "Cita três cuidados."],
        ["EF03CO01", "Julgar frases como 'cachorro não precisa de vacina' como falsas e corrigir.", "Corrige a frase falsa."],
        ["EF03HI10", "Diferenciar a casa, a rua e as áreas de conservação: onde cada animal vive e quem cuida.", "Diferencia espaço doméstico, público e de conservação."]], { dia: "Seg" }),
      A("Anúncios de produtos para animais: que cores, imagens e palavras tentam convencer? O anúncio fala a verdade?", [
        ["EF03LP19", "Identificar e discutir recursos de persuasão em anúncios.", "Aponta dois recursos e o efeito."],
        ["EF35LP03", "Dizer a ideia central do anúncio.", "Resume o que o anúncio quer."],
        ["EF35LP06", "Identificar a quem se referem os pronomes do anúncio.", "Liga pronome e nome."]], { dia: "Ter" }),
      A("Problemas do abrigo de animais: ração, vasilhas e passeios (juntar, retirar, comparar, completar e multiplicar), com registro da estratégia.", [
        ["EF03MA06", "Resolver e elaborar problemas de adição e subtração com vários significados.", "Escolhe a operação e explica."],
        ["EF03MA05", "Calcular de cabeça ou por escrito, por decomposição.", "Usa estratégia eficiente."],
        ["EF03MA07", "Problemas de multiplicação (4 cães, 3 passeios cada).", "Escreve a multiplicação."]], { dia: "Qua" }),
      A("Lugares sagrados na natureza: matas, rios, montanhas e árvores importantes para diferentes tradições, e o cuidado com o meio ambiente como cuidado com a vida (tópico do currículo de Ensino Religioso).", [
        ["EF03ER01", "Identificar e respeitar espaços e territórios sagrados, inclusive na natureza.", "Fala com respeito de cada tradição."],
        ["EF03ER02", "Perceber que nesses lugares acontecem práticas celebrativas.", "Relaciona lugar e prática."],
        ["EF03GE05MESQ", "Relacionar o cuidado com rios e matas aos recursos naturais do município.", "Diz um cuidado."]], { dia: "Qui" }),
      A("Carta a um colega de outra turma contando o que a turma aprendeu sobre sons, solo e animais, e pedindo uma resposta.", [
        ["EF03LP13", "Escrever carta pessoal com as partes do gênero e opiniões.", "Inclui as partes e uma opinião."],
        ["EF35LP13", "Revisar palavras frequentes de grafia irregular.", "Corrige na revisão."],
        ["EF03LP01", "Revisar c/qu, g/gu, r/rr e s/ss na carta.", "Corrige ao menos uma palavra."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP03", "Três palavras com lh, nh, ch.", "Escreve."],
        ["EF03MA02", "Decompor o número de mudas do canteiro.", "Decompõe."],
        ["EF03CI09", "Qual solo deixou a água passar mais rápido?", "Lembra."],
        ["EF03CI04", "Como se locomove e o que come um animal estudado.", "Lembra."],
        ["EF03HI05", "Um marco da cidade.", "Lembra."],
        ["EF03GE02MESQ", "A paisagem vista da escola.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Rádio da turma e partitura de sons", atividades: [
      A("Rádio da turma: programa de áudio sobre sons, solos e animais, com notícias, entrevista e uma campanha de cuidado com os animais; gravar com o celular da escola.", [
        ["EF03LP22", "Planejar e produzir em grupo notícias e campanha para serem repassadas em áudio.", "O texto é organizado para ser falado."],
        ["EF35LP10", "Usar as características do noticiário e da entrevista.", "Ajusta o jeito de falar ao gênero."],
        ["EF03CO06", "Microfone é entrada; caixa de som é saída.", "Identifica entrada e saída."]], { dia: "Seg" }),
      A("Bingo de fatos e problemas: quem completa a cartela? Antes, prever as chances de cada número sair.", [
        ["EF03MA03", "Usar fatos básicos de adição e multiplicação no bingo.", "Responde de memória."],
        ["EF03MA06", "Resolver problemas curtos sorteados.", "Resolve e explica."],
        ["EF03MA25", "Prever chances no sorteio do bingo.", "Diz 'mais chance', 'menos chance'."]], { dia: "Ter" }),
      A("A casa, a rua e a praça: quem cuida de cada espaço? Desenho dos espaços de vivência da turma e conversa sobre os costumes da comunidade e a cidade dentro do estado.", [
        ["EF03HI18MESQ", "Identificar aspectos culturais da comunidade e os espaços de vivência.", "Descreve um espaço e um costume."],
        ["EF03HI17MESQ", "Conhecer a cidade como parte do estado e do país.", "Explica o encaixe das escalas."],
        ["EF03HI10", "Distinguir espaço doméstico e espaço público.", "Dá exemplos."]], { dia: "Qua" }),
      A("Partitura criativa: registrar com desenhos e símbolos a música de sucata da turma e tocar seguindo a partitura; ouvir gêneros musicais diferentes e conversar sobre para que serve cada música.", [
        ["EF15AR16", "Registrar sons com notação não convencional.", "Cria símbolos e segue a partitura."],
        ["EF15AR13", "Apreciar gêneros musicais e suas funções.", "Diz onde e para que se ouve cada música."]], { dia: "Qui" }),
      A("O solo e a água do município: no mapa ou imagem aérea (fornecidos pela escola), encontrar áreas verdes, áreas construídas e rios, e conversar sobre o que muda quando o solo é coberto.", [
        ["EF03GE05MESQ", "Investigar o uso do solo e da água no município.", "Aponta um uso no mapa."],
        ["EF03GE02MESQ", "Descrever a paisagem do município.", "Descreve elementos naturais."],
        ["EF03CI10", "Relacionar o solo à vida e à agricultura.", "Explica a importância."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "r ou rr? s ou ss?", "Aplica a regra."],
        ["EF03MA07", "Quantas mudas em 4 fileiras de 3?", "Multiplica."],
        ["EF03CIMESQ01", "Três cuidados com animais.", "Lembra."],
        ["EF03HI20MESQ", "Uma mudança da paisagem feita pelas pessoas.", "Lembra."],
        ["EF03ER01", "Um lugar sagrado na natureza.", "Lembra com respeito."],
        ["EF35LP28", "Declamar de novo o poema do sarau.", "Lembra e declama."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ JUNHO */
  if (P.jun) P.jun.sequencia = [
    { titulo: "Semana 1 · Do campo à merenda", atividades: [
      A("De onde vem a merenda? Conversa com a equipe da cozinha e leitura de rótulos: o que é plantado, o que é extraído e quem trabalha em cada lugar.", [
        ["EF03GE05", "Identificar alimentos e produtos cultivados ou extraídos e comparar o trabalho em lugares diferentes.", "Classifica em cultivado ou extraído e cita quem trabalha."],
        ["EF03HI15MESQ", "Relacionar as pessoas e o trabalho ao longo do tempo (como se plantava e se cozinhava antes).", "Compara um trabalho de antes e de hoje."]], { dia: "Seg" }),
      A("O caminho do alimento em etapas: plantar, colher, transportar, vender, cozinhar; cada grupo resolve uma etapa e depois a turma junta tudo; problemas com as quantidades de cada etapa.", [
        ["EF03CO03", "Decompor o problema em partes, resolver cada parte e combinar as soluções.", "Explica como as partes se juntam."],
        ["EF03MA06", "Resolver problemas de várias etapas (sacos, caixas, pratos).", "Organiza as etapas do cálculo."],
        ["EF03MA05", "Usar cálculo mental e escrito.", "Escolhe estratégia."]], { dia: "Ter" }),
      A("Leitura da cartilha 'Hortaliças para crianças' (Embrapa): ler sozinho trechos, encontrar a informação e dizer a ideia central de cada parte.", [
        ["EF35LP17", "Buscar e selecionar informações sobre plantas e alimentos.", "Encontra a informação."],
        ["EF35LP03", "Identificar a ideia central de cada parte.", "Resume."],
        ["EF35LP06", "Perceber os sinônimos e pronomes que evitam repetir 'a planta'.", "Identifica a substituição."]], { dia: "Qua" }),
      A("Como as pessoas transformam a natureza: comparar o jeito de fazer farinha, tijolo ou roupa antigamente e hoje (com imagens e relatos) e conversar sobre o surgimento das vendas e dos serviços.", [
        ["EF03GE03MESQ", "Identificar técnicas e motivos pelos quais a sociedade transforma a natureza, no passado e no presente.", "Compara uma técnica antiga e uma atual."],
        ["EF03HI19MESQ", "Analisar o surgimento do comércio e dos serviços.", "Explica por que surgiram as vendas."]], { dia: "Qui" }),
      A("Festas do mês e vestimentas: conhecer, com imagens e explicações das próprias tradições, roupas e símbolos usados em celebrações religiosas de diferentes tradições, e as roupas das festas populares.", [
        ["EF03ER05", "Reconhecer vestimentas, acessórios e símbolos de diferentes tradições religiosas.", "Nomeia com respeito."],
        ["EF03ER06", "Entender as vestimentas como parte da identidade religiosa.", "Explica por que merecem respeito."],
        ["EF03ER03", "Respeitar as práticas celebrativas.", "Fala com respeito."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Palavras da merenda com c/qu, g/gu.", "Escreve."],
        ["EF03MA03", "Fatos de multiplicação por 2 e por 5.", "Responde de memória."],
        ["EF03CI10", "Um uso do solo.", "Lembra."],
        ["EF03HI10", "Casa, rua ou área de conservação?", "Classifica."],
        ["EF03GE02MESQ", "Um elemento natural do município.", "Lembra."],
        ["EF03MA01", "Comparar 1.205 e 1.250.", "Compara."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Comunidades e povos tradicionais", atividades: [
      A("Modos de vida de uma comunidade quilombola e de um povo indígena nomeado (textos e vídeos de fontes públicas), comparados com os da turma; há comunidades tradicionais no nosso município? (pesquisa com a escola).", [
        ["EF03GE03", "Reconhecer modos de vida de povos e comunidades tradicionais em diferentes lugares.", "Descreve um modo de vida sem estereótipos."],
        ["EF03ERERMESQ01", "Reconhecer a história e a cultura de populações negras e indígenas e investigar a presença de comunidades tradicionais no município.", "Diz o que aprendeu sobre a comunidade estudada."],
        ["EF03HI07", "Comparar semelhanças e diferenças entre comunidades.", "Aponta uma semelhança e uma diferença."]], { dia: "Seg" }),
      A("Brincadeiras de matriz indígena e africana (com o professor de Ed. Física), dizendo o povo ou a região de origem; a turma descreve as regras para o livro de brincadeiras.", [
        ["EF35EF01", "Experimentar brincadeiras de matriz indígena e africana valorizando o patrimônio cultural.", "Diz a origem e participa."],
        ["EF35EF03", "Descrever a brincadeira e sua importância cultural.", "Descreve regras e origem."],
        ["EF15AR24", "Caracterizar brincadeiras de diferentes matrizes culturais.", "Compara duas brincadeiras."]], { dia: "Ter" }),
      A("Roças e plantações em fileiras: problemas de multiplicação por 2, 3, 4, 5 e 10 e sequências de colheita.", [
        ["EF03MA07", "Problemas de multiplicação com disposição retangular e parcelas iguais.", "Registra de dois jeitos."],
        ["EF03MA03", "Fatos básicos da multiplicação.", "Responde de memória."],
        ["EF03MA10", "Sequências de 4 em 4 e de 5 em 5.", "Descreve a regra."]], { dia: "Qua" }),
      A("Troca de cartas com outra turma da escola: contar como vive a nossa família e perguntar como vive a deles.", [
        ["EF03LP13", "Planejar e escrever carta com sentimentos e opiniões.", "Inclui as partes do gênero."],
        ["EF03LP12", "Ler a carta recebida e responder.", "Compreende e responde."],
        ["EF35LP06", "Usar e identificar pronomes para não repetir nomes.", "Usa pronomes."]], { dia: "Qui" }),
      A("Ortografia: r ou rr? s ou ss? A turma descobre a regra, escreve palavras das cartas e conta as sílabas.", [
        ["EF03LP01", "Ler e escrever palavras com r/rr e s/ss.", "Aplica a regra."],
        ["EF03LP05", "Classificar palavras pelo número de sílabas.", "Classifica."],
        ["EF35LP13", "Palavras frequentes de grafia irregular.", "Escreve de memória."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas das cartas.", "Escreve."],
        ["EF03MA06", "Problema de duas etapas.", "Resolve."],
        ["EF03CI09", "O que comparamos nas amostras de solo?", "Lembra."],
        ["EF03HI15MESQ", "Um trabalho de antes e de hoje.", "Lembra."],
        ["EF03ER05", "Uma vestimenta e a tradição a que pertence.", "Lembra com respeito."],
        ["EF03GE05", "Cultivado ou extraído?", "Classifica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Patrimônio da cidade", atividades: [
      A("O que é patrimônio? Prédios, festas, comidas, saberes e modos de fazer; a turma lista patrimônios da cidade e da região (com materiais da escola) e discute por que são valorizados.", [
        ["EF03HI04", "Identificar patrimônios históricos e culturais e discutir as razões para que sejam considerados patrimônio.", "Explica por que algo é patrimônio."],
        ["EF03HI14MESQ", "Identificar espaços e costumes que preservam a memória.", "Dá um exemplo."],
        ["EF03HI05", "Identificar marcos históricos do lugar (prédios, monumentos, nomes de ruas) e o que eles lembram.", "Explica o significado de um marco."],
        ["EF15AR25", "Conhecer e valorizar o patrimônio material e imaterial, de matrizes indígenas, africanas e europeias.", "Diferencia material e imaterial."]], { dia: "Seg" }),
      A("Quem trouxe o quê? Comidas, músicas e palavras que os grupos migrantes trouxeram para a cultura local, a partir das cartas de fevereiro e de novas entrevistas.", [
        ["EF03HI16MESQ", "Reconhecer as influências dos grupos imigrantes na cultura local.", "Dá dois exemplos."],
        ["EF03HI13MESQ", "Conhecer a história da cidade e de seu povo.", "Conta um fato."],
        ["EF35LP11", "Respeitar os jeitos de falar trazidos pelas famílias.", "Respeita a variedade."]], { dia: "Ter" }),
      A("Matemática da festa: problemas de quantidades de comidas e enfeites, somas equivalentes e sorteios da quermesse (chances).", [
        ["EF03MA06", "Resolver problemas de adição e subtração.", "Resolve com estratégia."],
        ["EF03MA11", "Somas equivalentes.", "Usa o igual corretamente."],
        ["EF03MA25", "Listar resultados possíveis e chances no sorteio.", "Lista todos."]], { dia: "Qua" }),
      A("Telejornal do patrimônio: notícias sobre um patrimônio da cidade ou da região e entrevista com alguém da comunidade.", [
        ["EF03LP22", "Planejar e produzir telejornal com notícias.", "Organiza o texto oral."],
        ["EF35LP10", "Usar as características da entrevista e do noticiário.", "Segue o gênero."],
        ["EF03LP12", "Ler com autonomia uma carta de leitor sobre o tema, como exemplo de opinião.", "Lê e diz a opinião."]], { dia: "Qui" }),
      A("Danças das festas: experimentar e comparar uma dança popular das festas do mês e uma dança de matriz africana (com contexto e respeito), com os professores de Ed. Física e Arte.", [
        ["EF35EF09", "Experimentar danças populares e de matriz africana respeitando seus sentidos.", "Participa com respeito."],
        ["EF35EF10", "Comparar ritmo, espaço e gestos das danças.", "Aponta uma diferença."],
        ["EF15AR11", "Criar e improvisar movimentos dançados em grupo.", "Contribui com um movimento."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Completar palavras com r/rr e s/ss.", "Aplica a regra."],
        ["EF03MA07", "Multiplicação da roça: 5 fileiras de 4.", "Multiplica."],
        ["EF03CIMESQ01", "Um cuidado com os animais.", "Lembra."],
        ["EF03GE03", "Algo que aprendemos sobre a comunidade estudada.", "Lembra com respeito."],
        ["EF03ER06", "Por que respeitar a vestimenta religiosa de alguém?", "Explica."],
        ["EF03HI07", "Uma semelhança entre comunidades.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Comunidades da cidade", atividades: [
      A("Comunidades da nossa cidade: comparar dois bairros pelo que as crianças conhecem (moradia, comércio, festas, trabalho) e localizar a cidade no estado e no país.", [
        ["EF03HI07", "Identificar semelhanças e diferenças entre comunidades e o papel dos grupos que as formam.", "Faz a comparação com exemplos."],
        ["EF03HI17MESQ", "Situar a cidade no estado e no país.", "Explica."],
        ["EF03HI18MESQ", "Aspectos culturais e espaços de vivência da comunidade.", "Descreve um costume e um lugar."]], { dia: "Seg" }),
      A("Poemas e cordéis trazidos por famílias e da biblioteca: ler, escolher um, ensaiar e declamar.", [
        ["EF35LP28", "Declamar com entonação e interpretação.", "Declama com expressão."],
        ["EF35LP02", "Escolher o texto na biblioteca e justificar.", "Justifica a escolha."],
        ["EF03LP02", "Separar sílabas de palavras do cordel.", "Separa corretamente."]], { dia: "Ter" }),
      A("O solo e a plantação: retomar o canteiro de maio, medir o crescimento e conversar sobre o que a planta precisa do solo.", [
        ["EF03CI10", "Relacionar o solo à agricultura e à vida.", "Explica o papel do solo."],
        ["EF03CI09", "Comparar o solo do canteiro com o do pátio.", "Compara."],
        ["EF03GE05", "Ligar o canteiro aos produtos cultivados.", "Relaciona."]], { dia: "Qua" }),
      A("Tabela de produtos da feira: quantas caixas, quantos itens em cada caixa (multiplicação) e quantos sobram depois da venda.", [
        ["EF03MA07", "Multiplicação por 2, 3, 4, 5 e 10.", "Registra."],
        ["EF03MA06", "Problemas de adição e subtração.", "Resolve."],
        ["EF03MA03", "Fatos básicos.", "Responde de memória."]], { dia: "Qui" }),
      A("Técnicas que transformam a natureza no município: o que se produz, constrói e planta aqui, e como era antes (relatos e imagens da escola).", [
        ["EF03GE03MESQ", "Identificar como a coletividade transforma a natureza com trabalho e tecnologia.", "Dá um exemplo do município."],
        ["EF03HI19MESQ", "Comércio e serviços de hoje e de antes.", "Compara."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP03", "Palavras com lh, nh, ch.", "Escreve."],
        ["EF03MA02", "Decompor o total de produtos.", "Decompõe."],
        ["EF03CI04", "Como vive um animal estudado.", "Lembra."],
        ["EF03ER05", "Uma vestimenta religiosa estudada.", "Lembra com respeito."],
        ["EF03HI04", "Um patrimônio da cidade.", "Lembra."],
        ["EF03GE03", "Um modo de vida tradicional estudado.", "Lembra."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ JULHO */
  if (P.jul) P.jul.sequencia = [
    { titulo: "Semana 1 · Formas e mapas", atividades: [
      A("Caixas e sólidos: separar embalagens por forma, nomear (cubo, bloco retangular, pirâmide, cone, cilindro, esfera), desmontar e observar as planificações; construir prédios para a maquete do bairro (com o professor de Arte).", [
        ["EF03MA13", "Associar figuras espaciais a objetos e nomeá-las.", "Nomeia corretamente."],
        ["EF03MA14", "Relacionar prismas, pirâmides, cilindros e cones às planificações.", "Associa sólido e planificação."],
        ["EF15AR04", "Construção e modelagem com embalagens.", "Experimenta e resolve problemas de montagem."]], { dia: "Seg" }),
      A("Leitura de texto informativo sobre problemas ambientais no mundo (lixo, desmatamento, poluição) e o que se pode fazer; conversa sobre como as notícias circulam na internet.", [
        ["EF35LP17", "Buscar e selecionar informações em textos com o professor.", "Encontra a informação."],
        ["EF35LP03", "Dizer a ideia central.", "Resume."],
        ["EF03GE04MESQ", "Identificar impactos ambientais causados por atividades humanas.", "Cita um impacto e uma causa."],
        ["EF03HI22MESQ", "Perceber como a cultura digital muda a circulação das notícias.", "Dá um exemplo."]], { dia: "Ter" }),
      A("Legenda do mapa do bairro: criar símbolos para escola, praça, posto de saúde, ponto de ônibus, espaços culturais e lugares com problemas ambientais; versão no mapa digital com o professor.", [
        ["EF03GE07", "Reconhecer e elaborar legendas com símbolos.", "Cria símbolos claros e usa a legenda."],
        ["EF03COMESQ02", "Marcar no mapa digital só espaços públicos e culturais, com postura ética.", "Não marca casas nem dados pessoais."],
        ["EF03GE06MESQ", "Refletir sobre problemas causados pelo desequilíbrio ambiental no município.", "Explica um problema e uma causa."],
        ["EF03HI21MESQ", "A escola no mapa: lugar de conhecimento, cultura e cidadania.", "Explica o papel da escola no bairro."]], { dia: "Qua" }),
      A("Áreas verdes e solo coberto: no mapa, onde há árvores e onde o solo foi coberto por cimento? E os lugares sagrados na natureza: por que cuidar deles também é cuidar da vida?", [
        ["EF03CI10", "Relacionar o solo à vida e à agricultura.", "Explica por que o solo coberto preocupa."],
        ["EF03ER01", "Respeitar os territórios sagrados, inclusive os da natureza, e o cuidado com o ambiente.", "Fala com respeito."],
        ["EF03HI23MESQ", "Comparar o bairro com a região: há mais ou menos áreas verdes?", "Faz a comparação."]], { dia: "Qui" }),
      A("Ginástica das formas: em grupos, formar com o corpo triângulos, quadrados e retângulos e criar uma pequena coreografia; depois, classificar as figuras pelos lados no geoplano (com o professor de Ed. Física).", [
        ["EF35EF07", "Combinar elementos da ginástica em coreografia com tema.", "Participa da coreografia."],
        ["EF35EF08", "Planejar estratégias com segurança.", "Respeita limites e segurança."],
        ["EF03MA15", "Classificar e comparar figuras planas pelos lados e vértices.", "Classifica corretamente."],
        ["EF03CO08", "Desenhar as figuras em programa de desenho, se houver computador.", "Usa a ferramenta para se expressar."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "c/qu, g/gu, r/rr, s/ss: uma palavra de cada.", "Escreve."],
        ["EF03MA03", "Fatos relâmpago de multiplicação.", "Responde de memória."],
        ["EF03CI09", "Diferença entre dois solos.", "Lembra."],
        ["EF03HI05", "Um marco da cidade.", "Lembra."],
        ["EF03LP02", "Palavras com sílabas complexas.", "Escreve."],
        ["EF03MA07", "3 fileiras de 6 cadeiras.", "Multiplica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Revisão e avaliação do 2º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita (a mesma de abril, com outras palavras): palavras com c/qu, g/gu, r/rr, s/ss, lh, nh, ch e sílabas complexas; texto curto para dizer a ideia central.", [
        ["EF03LP01", "Escrita de palavras com regras contextuais.", "Comparar com maio e marcar o andamento."],
        ["EF03LP02", "Escrita de palavras com sílabas de vários formatos.", "Comparar com abril."],
        ["EF35LP13", "Palavras frequentes irregulares.", "Comparar com abril."],
        ["EF35LP03", "Ideia central de um texto curto.", "Comparar com abril."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática: fatos básicos, problemas de várias etapas, multiplicação com disposição retangular, decomposição e números até milhares.", [
        ["EF03MA03", "Estação dos fatos.", "Responde de memória; comparar com maio."],
        ["EF03MA06", "Estação do problema.", "Resolve e explica."],
        ["EF03MA07", "Estação da multiplicação.", "Registra de dois jeitos."],
        ["EF03MA02", "Estação da decomposição.", "Decompõe."],
        ["EF03MA01", "Estação dos números.", "Lê, escreve e compara."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: sons, solos, animais, sólidos, legenda do mapa, patrimônio e comunidades.", [
        ["EF03CI01", "Produzir e explicar um som.", "Explica a vibração."],
        ["EF03CI04", "Descrever o modo de vida de um animal.", "Descreve."],
        ["EF03GE07", "Ler e criar legenda.", "Usa símbolos."],
        ["EF03HI05", "Explicar um marco ou patrimônio.", "Explica o significado."],
        ["EF03MA13", "Nomear sólidos.", "Nomeia."],
        ["EF03ER01", "Respeito aos espaços sagrados.", "Fala com respeito."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: cartas, rádio, partitura, canteiro e mapa; cada criança escolhe um trabalho e diz o que aprendeu e o que quer melhorar.", [
        ["EF03LP13", "Reler as cartas do bimestre.", "Reconhece avanços."],
        ["EF03GE05", "Rever o caminho do alimento.", "Explica."],
        ["EF15AR06", "Dialogar sobre as produções.", "Explica escolhas."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: mostra 'Do campo à cidade' para outra turma, com o rádio da turma, o canteiro e o mapa com legenda.", [
        ["EF03LP22", "Apresentar o programa da turma.", "Fala com clareza."],
        ["EF03GE03", "Contar o que aprendeu sobre comunidades tradicionais, com respeito.", "Apresenta sem estereótipos."],
        ["EF03HI04", "Explicar um patrimônio da cidade.", "Explica."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ AGOSTO */
  if (P.ago) P.ago.sequencia = [
    { titulo: "Semana 1 · Como crescemos", atividades: [
      A("Medidor de crescimento: em dupla, medir a altura com fita métrica presa na parede e registrar numa tabela (nome, data, altura em cm); conversar sobre quanto mede um bebê ao nascer e como os animais mudam desde que nascem (filhote de cachorro, girino e sapo, pintinho e galinha).", [
        ["EF03CI05", "Descrever as mudanças desde o nascimento em animais terrestres e aquáticos e no ser humano.", "Descreve uma mudança e em que ordem acontece."],
        ["EF03MA19", "Medir comprimentos em centímetros e metros com fita e régua.", "Posiciona o instrumento no zero e lê a medida."],
        ["EF03CO05", "Perceber que cada coluna da tabela guarda um formato de dado (palavra, número com unidade, data).", "Diz o formato de cada coluna."]], { dia: "Seg" }),
      A("Leitura de instruções: 'Como montar o medidor de crescimento' e 'Como medir a altura de um colega'. A turma lista o material, segue os passos, observa os verbos no imperativo e a pontuação de cada passo.", [
        ["EF03LP11", "Ler e compreender textos instrucionais com autonomia.", "Segue os passos na ordem."],
        ["EF03LP16", "Identificar a formatação das instruções (lista de material, passos numerados, verbos no imperativo).", "Aponta as partes do texto."],
        ["EF03LP07", "Usar ponto final, de interrogação, de exclamação, dois-pontos e travessão.", "Explica para que serve cada sinal no texto."],
        ["EF03LP02", "Escrever palavras do texto com sílabas complexas (instrumento, trena, centímetro).", "Escreve sem omitir letras."]], { dia: "Ter" }),
      A("Palmo, pé ou metro? Medir a mesa e a sala com palmos e pés de várias crianças, comparar os resultados e descobrir por que se usa uma unidade padrão; escolher o instrumento certo para cada medida.", [
        ["EF03MA17", "Perceber que o resultado depende da unidade usada.", "Explica por que os palmos deram números diferentes."],
        ["EF03MA18", "Escolher a unidade e o instrumento mais adequados (régua, fita, trena, relógio, copo medidor).", "Justifica a escolha."],
        ["EF03MA19", "Estimar antes de medir e comparar a estimativa com a medida.", "Estima com valores razoáveis."]], { dia: "Qua" }),
      A("Como a nossa cidade nasceu e cresceu: a partir de imagens e textos da escola e da página da cidade no IBGE Cidades, conhecer os grupos que formaram a cidade, as mudanças do campo para a cidade e o trabalho das pessoas em cada época.", [
        ["EF03HI01", "Identificar os grupos populacionais que formaram a cidade e os acontecimentos que marcaram sua formação.", "Cita um grupo e um acontecimento."],
        ["EF03HI24MESQ", "Conhecer a história da cidade e os hábitos culturais do seu povo.", "Conta um fato da história da cidade."],
        ["EF03HI26MESQ", "Relacionar as pessoas e o trabalho em diferentes épocas.", "Compara um trabalho de antes e de hoje."]], { dia: "Qui" }),
      A("Lutas e brigas não são a mesma coisa (com o professor de Ed. Física): jogos de oposição com regras e segurança, ginga e movimentos da capoeira (matriz africana, patrimônio cultural do Brasil) e conversa sobre o respeito ao colega.", [
        ["EF35EF13", "Experimentar lutas do contexto comunitário e de matriz africana e indígena.", "Participa respeitando as regras."],
        ["EF35EF15", "Diferenciar luta e briga.", "Explica a diferença com um exemplo."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "c/qu, g/gu, r/rr, s/ss: completar palavras.", "Aplica a regra."],
        ["EF03MA03", "Fatos de multiplicação por 2, 5 e 10.", "Responde de memória."],
        ["EF03CI09", "O que comparamos nas amostras de solo?", "Lembra."],
        ["EF03HI04", "Um patrimônio da cidade.", "Lembra."],
        ["EF03GE07", "Um símbolo da legenda do mapa do bairro.", "Lembra e explica."],
        ["EF03ER05", "Uma vestimenta religiosa e o respeito a ela.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Escutar e enxergar bem", atividades: [
      A("Barulho e luz na sala: medir o barulho em momentos diferentes (sinal combinado de 1 a 5 ou aplicativo de decibéis no celular da escola), testar a luz para ler perto e longe da janela e montar o cartaz 'Cuidados com os ouvidos e com os olhos'.", [
        ["EF03CI03", "Discutir hábitos de cuidado com a audição e a visão, considerando o som e a luz do ambiente.", "Cita dois cuidados e quando usar."],
        ["EF03CIMESQ03", "Combinar hábitos para manter a saúde auditiva e visual.", "Propõe um combinado para a turma."],
        ["EF35LP17", "Buscar informações sobre os cuidados em texto lido com o professor.", "Sublinha a informação pedida."]], { dia: "Seg" }),
      A("Telefone de copo e régua que vibra: produzir sons e descobrir o que muda quando o fio fica frouxo ou esticado; ler o relato de outra turma que fez a mesma experiência e comparar os resultados.", [
        ["EF03CIMESQ02", "Produzir diferentes sons a partir da vibração.", "Relaciona o som à vibração."],
        ["EF03LP24", "Ler e compreender relatos de observação e pesquisa.", "Diz o que foi testado e o resultado."]], { dia: "Ter" }),
      A("Copos, garrafas e balança: estimar e medir quanto cabe (litro, meio litro, mililitro) e quanto pesa (quilo, grama) com material da cozinha e da sala.", [
        ["EF03MA20", "Estimar e medir capacidade e massa com unidades padronizadas.", "Estima e confere."],
        ["EF03MA18", "Escolher o instrumento certo para capacidade e massa.", "Escolhe e justifica."]], { dia: "Qua" }),
      A("Escrevivência: ouvir um familiar ou vizinho contar sua história de vida (onde nasceu, como era a infância, o trabalho, os lugares do bairro que guarda na memória) e escrever essa história no caderno com as palavras da turma. Antes, combinar o que pode ser contado e mostrado.", [
        ["EF03ERERMESQ02", "Narrar histórias de vida de familiares ou vizinhos negros e indígenas pela escrevivência, valorizando a palavra falada.", "Registra a história com respeito e com as palavras de quem contou."],
        ["EF03HI25MESQ", "Identificar lugares e costumes que guardam a memória.", "Cita um lugar ou costume lembrado na história."],
        ["EF03HI30MESQ", "Reconhecer os espaços de vivência da pessoa entrevistada (casa, rua, escola, bairro).", "Nomeia os espaços."],
        ["EF03CO09", "Combinar que fotos e dados da pessoa entrevistada não vão para a internet sem permissão.", "Explica por quê."]], { dia: "Qui" }),
      A("Personagens com voz e corpo (com o professor de Arte): a partir de pessoas reais da escrevivência, criar personagens com jeitos de andar e de falar, sem caricatura; a turma escreve adjetivos que descrevem cada personagem.", [
        ["EF15AR22", "Criar personagem teatral com movimento e voz, discutindo estereótipos.", "Cria sem ridicularizar."],
        ["EF15AR19", "Perceber elementos teatrais no cotidiano (entonação, gestos).", "Aponta um gesto do cotidiano."],
        ["EF03LP09", "Identificar e usar adjetivos que dão características aos substantivos.", "Usa adjetivos adequados."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas das instruções.", "Escreve."],
        ["EF03MA02", "Decompor a altura em centímetros: 128 = 100 + 20 + 8.", "Decompõe."],
        ["EF03CI04", "Como se locomove e o que come um animal estudado.", "Lembra."],
        ["EF03HI05", "Um marco da cidade e o que lembra.", "Lembra."],
        ["EF03ER01", "Um lugar sagrado e o respeito a ele.", "Lembra com respeito."],
        ["EF03GE05", "Um produto cultivado e um extraído.", "Classifica."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Pesquisar, medir e contar", atividades: [
      A("Gráfico das medidas da turma: transformar a tabela de alturas em gráfico de colunas (por faixas, sem nomes) e em tabela de dupla entrada (altura e mês); responder perguntas e ordenar valores na reta numérica.", [
        ["EF03MA26", "Resolver problemas com dados de tabelas de dupla entrada e gráficos de colunas.", "Responde com base nos dados."],
        ["EF03MA04", "Localizar e ordenar números na reta numérica.", "Ordena corretamente."],
        ["EF03CO05", "Escolher o formato certo para cada dado da tabela.", "Explica o formato."]], { dia: "Seg" }),
      A("Relato da pesquisa: em grupos, escrever 'O que descobrimos sobre como crescemos', com pergunta, o que fizemos, resultados (tabela ou gráfico) e conclusão.", [
        ["EF03LP25", "Planejar e produzir texto com resultados de pesquisa, incluindo tabela ou gráfico.", "O texto tem as partes e a tabela."],
        ["EF03LP24", "Ler os relatos dos outros grupos.", "Compara resultados."],
        ["EF35LP07", "Revisar ortografia, pontuação e concordância.", "Corrige na revisão."]], { dia: "Ter" }),
      A("Leitura em voz alta com ensaio: cada criança escolhe um trecho de conto ou crônica da biblioteca, lê em silêncio, ensaia em dupla e lê para a turma; depois, perguntas sobre o que não está escrito.", [
        ["EF35LP01", "Ler silenciosamente e depois em voz alta com fluência.", "Lê com ritmo e sem silabar; comparar com julho."],
        ["EF35LP04", "Inferir informações implícitas.", "Responde a pergunta cuja resposta não está escrita."],
        ["EF35LP21", "Ler textos literários com autonomia.", "Conta o que leu."]], { dia: "Qua" }),
      A("O que a comunidade pensa? Um fato do bairro (uma obra, uma festa, uma enchente, a chegada de um serviço) contado por pessoas diferentes; a turma compara os pontos de vista e dá sua opinião com argumentos.", [
        ["EF03HI03", "Identificar e comparar pontos de vista sobre fatos do lugar, com destaque para as culturas africanas, indígenas e de migrantes.", "Diz dois pontos de vista diferentes."],
        ["EF35LP15", "Opinar e defender ponto de vista com argumentos.", "Dá uma razão para a opinião."],
        ["EF03HI33MESQ", "Compreender a escola como espaço de conhecimento e cidadania (a escola discute o bairro).", "Explica o papel da escola."]], { dia: "Qui" }),
      A("Celebrações de diferentes tradições: orações, festas e peregrinações que as famílias conhecem, contadas por quem pratica (ou por textos de fontes públicas); a turma conversa sobre por que elas são importantes para as pessoas.", [
        ["EF03ER03", "Identificar e respeitar práticas celebrativas de diferentes tradições.", "Fala com respeito."],
        ["EF03ER04", "Reconhecer as celebrações como parte das manifestações religiosas das culturas.", "Explica o sentido de uma celebração."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Palavras do relato com c/qu, g/gu.", "Aplica a regra."],
        ["EF03MA07", "Multiplicação: 4 grupos de 5 crianças medindo.", "Multiplica."],
        ["EF03CI05", "Uma mudança desde o nascimento num animal.", "Lembra."],
        ["EF03MA06", "Problema: uma criança media 124 cm e cresceu 5 cm. E se tivesse crescido 12 cm?", "Resolve e explica."],
        ["EF03GE07", "Uma legenda com símbolos.", "Lembra."],
        ["EF35LP03", "Ideia central do trecho lido.", "Resume."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Mostra dos sentidos e do crescimento", atividades: [
      A("Mostra de pesquisas: cada grupo apresenta o relato com cartaz, gráfico ou demonstração (medidor, telefone de copo, cartaz de cuidados); a plateia anota e faz perguntas.", [
        ["EF35LP20", "Expor pesquisa com apoio de imagens, tabelas e demonstração.", "Fala com clareza e usa o cartaz."],
        ["EF35LP18", "Escutar com atenção e fazer perguntas pertinentes.", "Faz uma pergunta ligada ao tema."],
        ["EF03CI03", "Explicar um cuidado com a audição ou a visão.", "Explica."]], { dia: "Seg" }),
      A("Qual face é maior? Comparar áreas de faces de caixas e de figuras por sobreposição e contando quadradinhos na malha; desenhar a planta da sala com a área de cada parte.", [
        ["EF03MA21", "Comparar áreas visualmente ou por sobreposição.", "Compara e explica como fez."],
        ["EF03MA19", "Medir os lados com régua.", "Mede corretamente."],
        ["EF03MA15", "Nomear as figuras das faces.", "Nomeia."]], { dia: "Ter" }),
      A("Bairros diferentes: cada criança mostra o seu bairro (desenho, fala, objetos), a turma compara costumes, festas e lugares, e marca no mapa com legenda os espaços culturais que conhece.", [
        ["EF03GE07MESQ", "Comparar as diferenças entre os bairros do município.", "Aponta uma diferença sem desvalorizar nenhum bairro."],
        ["EF03HI29MESQ", "Identificar aspectos culturais da comunidade em diferentes momentos.", "Cita um costume."],
        ["EF03GE07", "Usar e criar legenda no mapa.", "Usa os símbolos."]], { dia: "Qua" }),
      A("Conto inventado: em duplas, criar uma história de um personagem que cresce e muda (um filhote, uma criança, uma árvore), com detalhes, sequência e diálogos marcados com travessão; revisar no fim.", [
        ["EF35LP25", "Criar narrativa ficcional com detalhes e sequência de eventos.", "A história tem começo, conflito e fim."],
        ["EF03LP07", "Usar dois-pontos e travessão nos diálogos.", "Pontua os diálogos."],
        ["EF35LP07", "Revisar ortografia e pontuação.", "Corrige."]], { dia: "Qui" }),
      A("Teatro de improviso e lutas com estratégia: com o professor de Arte, improvisar cenas curtas com os personagens criados; com o professor de Ed. Física, combinar estratégias nas lutas respeitando o colega.", [
        ["EF15AR20", "Improvisar em grupo cenas teatrais.", "Colabora na cena."],
        ["EF35EF14", "Planejar estratégias nas lutas respeitando o oponente e a segurança.", "Usa estratégia e respeita regras."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Ditado de palavras com sílabas complexas.", "Escreve."],
        ["EF03MA03", "Fatos de adição e multiplicação.", "Responde de memória."],
        ["EF03MA01", "Comparar 1.035 e 1.305.", "Compara."],
        ["EF35LP13", "Ditado de palavras frequentes irregulares (hoje, homem, também).", "Escreve de memória."],
        ["EF03HI24MESQ", "Um fato da história da cidade.", "Lembra."],
        ["EF03ER03", "Uma celebração e o respeito a ela.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ SETEMBRO */
  if (P.set) P.set.sequencia = [
    { titulo: "Semana 1 · Campo e cidade, ontem e hoje", atividades: [
      A("Como se vivia e como se vive: relatos das famílias e imagens antigas da cidade (da escola) comparados com hoje: moradia, trabalho, transporte, brincadeiras; e o que cada atividade da cidade e do campo muda no ambiente.", [
        ["EF03HI08", "Comparar modos de vida na cidade e no campo, no presente e no passado.", "Faz uma comparação com exemplo."],
        ["EF03HI32MESQ", "Compreender como a ação humana modificou a paisagem.", "Aponta uma mudança."],
        ["EF03GE11", "Comparar impactos das atividades urbanas e rurais no ambiente e os riscos de ferramentas e máquinas.", "Cita um impacto da cidade e um do campo."]], { dia: "Seg" }),
      A("Narrativa com cenário: ler um conto que se passa no campo ou na cidade, achar cenário, personagem central, conflito e resolução, e observar os diálogos e os verbos que os anunciam (disse, perguntou, gritou).", [
        ["EF35LP29", "Identificar cenário, personagem, conflito e resolução.", "Preenche o esquema da narrativa."],
        ["EF35LP22", "Perceber os diálogos e os verbos de enunciação.", "Explica o que o verbo mostra."],
        ["EF35LP14", "Identificar os pronomes que retomam os personagens.", "Liga pronome e personagem."]], { dia: "Ter" }),
      A("Números da feira: quantidades até milhares (caixas, sacos, quilos), comparar, compor e decompor e localizar na reta numérica de barbante; somas equivalentes para o mesmo total.", [
        ["EF03MA01", "Ler, escrever e comparar números até a ordem do milhar.", "Lê e compara corretamente."],
        ["EF03MA02", "Compor e decompor números.", "Decompõe de dois jeitos."],
        ["EF03MA04", "Localizar números na reta numérica.", "Localiza com aproximação razoável."],
        ["EF03MA11", "Escrever sentenças equivalentes de adição e subtração.", "Usa o igual como equivalência."]], { dia: "Qua" }),
      A("O que se planta e o que se produz aqui: a partir do que as famílias, a feira e a escola mostrarem, conhecer produtos da agricultura familiar do município, comparar com outros lugares e conversar sobre o comércio de antes e de hoje.", [
        ["EF03GE09MESQ", "Conhecer produtos da agricultura familiar do município e comparar com outros locais.", "Cita um produto e onde é produzido."],
        ["EF03GE05", "Classificar produtos em cultivados e extraídos.", "Classifica."],
        ["EF03HI31MESQ", "Analisar o surgimento do comércio e dos serviços.", "Compara a venda de antes e de hoje."]], { dia: "Qui" }),
      A("Danças populares (com os professores de Ed. Física e Arte): aprender os passos de uma dança popular do Brasil e de uma de matriz africana ou indígena, com contexto; conversar sobre situações de preconceito na dança e como superá-las.", [
        ["EF35EF11", "Formular estratégias para executar os passos das danças.", "Ensaia e ajuda o colega."],
        ["EF35EF12", "Identificar preconceitos nas danças e discutir como superá-los.", "Propõe uma atitude de respeito."],
        ["EF15AR12", "Discutir com respeito as experiências em dança.", "Fala da experiência sem desvalorizar o colega."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "c/qu, g/gu, r/rr, s/ss.", "Aplica a regra."],
        ["EF03MA03", "Fatos relâmpago.", "Responde de memória."],
        ["EF03CI05", "Como muda um animal desde o nascimento.", "Lembra."],
        ["EF03HI03", "Dois pontos de vista sobre um fato do bairro.", "Lembra."],
        ["EF03ER04", "Por que uma celebração é importante para quem pratica.", "Explica com respeito."],
        ["EF35LP01", "Reler o trecho ensaiado em agosto.", "Lê com fluência."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Quem formou a cidade", atividades: [
      A("Marcas de muitas origens: comidas, palavras, músicas, festas, nomes de ruas e lugares deixados por grupos africanos, indígenas, europeus e migrantes de outros estados. A turma organiza o que coletou nas entrevistas e na escrevivência numa tabela (grupo, o que deixou, onde se vê hoje).", [
        ["EF03GE02", "Identificar marcas culturais e econômicas de grupos de diferentes origens nos lugares de vivência.", "Cita uma marca e o grupo."],
        ["EF03HI27MESQ", "Reconhecer as influências dos grupos imigrantes na cultura local.", "Dá um exemplo."],
        ["EF03COMESQ01", "Decompor e classificar as informações sobre a diversidade étnico-racial da cidade vindas dos registros de memória.", "Coloca cada informação na coluna certa."],
        ["EF03ERERMESQ01", "Reconhecer marcos e memórias das populações negras e indígenas na cidade.", "Cita um marco ou memória com respeito."]], { dia: "Seg" }),
      A("Palavras que nascem de palavras: descobrir prefixos e sufixos (feliz, infeliz, felicidade; plantar, plantação, replantar), formar palavras novas e conferir no dicionário; revisar regras de ortografia nas palavras formadas.", [
        ["EF03LP10", "Reconhecer prefixos e sufixos para compreender e formar palavras.", "Forma uma palavra nova e explica o sentido."],
        ["EF35LP12", "Usar o dicionário nas dúvidas.", "Encontra a palavra."],
        ["EF03LP01", "Escrever corretamente as palavras derivadas (s/ss, r/rr).", "Escreve sem erros de regra."]], { dia: "Ter" }),
      A("Padrões e figuras iguais: observar padrões de azulejos portugueses, tecidos africanos e grafismos indígenas (com o nome do povo ou da origem), encontrar figuras congruentes por sobreposição e criar um padrão na malha quadriculada.", [
        ["EF03MA16", "Reconhecer figuras congruentes por sobreposição e na malha.", "Encontra figuras iguais."],
        ["EF03MA15", "Classificar as figuras do padrão pelos lados e vértices.", "Classifica."],
        ["EF15AR03", "Reconhecer a influência de diferentes matrizes estéticas e culturais nas artes visuais locais.", "Diz de onde vem o padrão, sem estereótipo."]], { dia: "Qua" }),
      A("Mesquita no mapa: com o professor, buscar a cidade num mapa digital e em sites públicos (IBGE), achar o estado e o país, comparar com os municípios vizinhos da Baixada e conversar sobre a cultura da região.", [
        ["EF03HI28MESQ", "Conhecer a cidade como parte de um estado e de um país.", "Explica o encaixe."],
        ["EF03HI34MESQ", "Comparar aspectos culturais da cidade com os da região.", "Aponta uma semelhança e uma diferença."],
        ["EF03CO07", "Usar navegador e ferramenta de busca com o professor para pesquisar.", "Diz que palavras usou para buscar."],
        ["EF03HI05", "Localizar marcos históricos da cidade no mapa.", "Aponta um marco e o que lembra."]], { dia: "Qui" }),
      A("Diário de campo: ler trechos de diários e cartas sobre a vida no campo ou na cidade, e cada criança escreve uma página de diário contando um dia da semana com sentimentos e opiniões.", [
        ["EF03LP12", "Ler e compreender diários e cartas com autonomia.", "Diz o que o autor sentiu."],
        ["EF03LP13", "Produzir diário com sentimentos e opiniões.", "Inclui data, relato e opinião."],
        ["EF35LP03", "Identificar a ideia central do trecho lido.", "Resume."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas do diário.", "Escreve."],
        ["EF03MA02", "Decompor um número da feira.", "Decompõe."],
        ["EF03MA07", "3 caixas com 10 frutas.", "Multiplica."],
        ["EF03CI03", "Um cuidado com os olhos e os ouvidos.", "Lembra."],
        ["EF03HI08", "Uma diferença entre o campo de antes e de hoje.", "Lembra."],
        ["EF03ER01", "Respeito aos espaços sagrados.", "Fala com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Trabalho, produtos e opiniões", atividades: [
      A("Visita a uma indústria local, se a escola puder organizar, ou conversa com um trabalhador da indústria ou da construção: o que se produz, as máquinas, os cuidados de segurança e o que a produção muda no ambiente.", [
        ["EF03GE08MESQ", "Conhecer uma indústria local (visita ou relato).", "Conta o que é produzido e como."],
        ["EF03GE11", "Reconhecer riscos do uso de máquinas e impactos no ambiente.", "Cita um risco e um cuidado."],
        ["EF03HI26MESQ", "Relacionar as pessoas e o trabalho.", "Descreve o trabalho de alguém."],
        ["EF03CI03", "Discutir a proteção dos ouvidos e dos olhos de quem trabalha com máquinas barulhentas ou luz forte (protetor auricular, óculos).", "Explica para que serve cada proteção."]], { dia: "Seg" }),
      A("Rótulos e propagandas de produtos: que cores, imagens e palavras querem convencer? Depois, um telejornal curto da turma com notícia sobre a produção da cidade e um comentário com opinião.", [
        ["EF03LP19", "Discutir os recursos de persuasão.", "Aponta um recurso e o efeito."],
        ["EF03LP22", "Produzir telejornal em grupo.", "Organiza o texto para ser falado."],
        ["EF35LP15", "Defender opinião com argumento.", "Dá uma razão."]], { dia: "Ter" }),
      A("Tabela da produção e jogo de chances: problemas com tabela de dupla entrada (produtos por dia da feira) e gráfico de colunas; prever o resultado de sorteios e listar todas as possibilidades.", [
        ["EF03MA26", "Resolver problemas com tabela de dupla entrada e gráfico.", "Responde com os dados."],
        ["EF03MA25", "Listar resultados possíveis e estimar chances.", "Lista todos e diz qual tem mais chance."],
        ["EF03MA11", "Escrever sentenças equivalentes com os totais da tabela (30 + 15 = 50 − 5).", "Usa o igual como equivalência."]], { dia: "Qua" }),
      A("Poemas do campo e da cidade: ler poemas e cordéis, observar rimas e imagens, ensaiar e declamar; revisar a grafia das palavras de uso frequente.", [
        ["EF35LP27", "Ler textos em versos explorando rimas e sons.", "Aponta rimas e imagens."],
        ["EF35LP28", "Declamar com entonação e interpretação.", "Declama com expressão."],
        ["EF35LP13", "Memorizar a grafia de palavras frequentes irregulares.", "Escreve de memória."]], { dia: "Qui" }),
      A("Espaços religiosos no campo e na cidade: capelas, templos, terreiros, centros e lugares na natureza; onde se celebra e como cada comunidade cuida desses lugares.", [
        ["EF03ER01", "Identificar e respeitar espaços religiosos de diferentes tradições.", "Fala com respeito."],
        ["EF03ER02", "Caracterizar esses espaços como locais de celebração.", "Relaciona lugar e prática."],
        ["EF03ER04", "Reconhecer as celebrações como parte das culturas.", "Dá um exemplo."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Palavras com prefixo e sufixo: s ou ss?", "Aplica a regra."],
        ["EF03MA03", "Fatos de multiplicação.", "Responde de memória."],
        ["EF03MA01", "Ordenar números da feira.", "Ordena."],
        ["EF03CI04", "Como vive um animal estudado.", "Lembra."],
        ["EF03GE07", "Legenda do mapa.", "Usa símbolos."],
        ["EF35LP01", "Ler um poema em voz alta.", "Lê com fluência."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Revisão e avaliação do 3º bimestre", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita: leitura em voz alta de um texto curto (fluência, comparar com agosto), ditado de palavras com regras contextuais e sílabas complexas, e um texto curto para dizer a ideia central.", [
        ["EF35LP01", "Leitura em voz alta com fluência.", "Comparar com agosto e marcar o andamento."],
        ["EF03LP01", "Palavras com regras contextuais.", "Comparar com julho."],
        ["EF03LP02", "Palavras com sílabas de vários formatos.", "Comparar com julho."],
        ["EF35LP03", "Ideia central.", "Comparar com julho."],
        ["EF35LP13", "Palavras frequentes irregulares.", "Comparar com julho."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática: medir com instrumento adequado, ler tabela e gráfico, números na reta, decomposição e fatos básicos.", [
        ["EF03MA19", "Estação da medida.", "Mede e diz a unidade."],
        ["EF03MA26", "Estação do gráfico.", "Responde com os dados."],
        ["EF03MA02", "Estação da decomposição.", "Decompõe."],
        ["EF03MA03", "Estação dos fatos.", "Responde de memória; comparar com julho."],
        ["EF03MA06", "Estação do problema.", "Resolve e explica."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: crescimento dos animais, cuidados com olhos e ouvidos, campo e cidade, marcas de diferentes origens, mapa com legenda e espaços religiosos.", [
        ["EF03CI05", "Descrever mudanças desde o nascimento.", "Descreve."],
        ["EF03CI03", "Cuidados com a audição e a visão.", "Cita dois."],
        ["EF03HI08", "Campo e cidade, antes e hoje.", "Compara."],
        ["EF03GE02", "Marcas de diferentes origens.", "Dá um exemplo."],
        ["EF03GE07", "Legenda do mapa.", "Lê e cria."],
        ["EF03ER01", "Respeito aos espaços religiosos.", "Fala com respeito."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio e autoavaliação: relato de pesquisa, escrevivência, diário, padrões e tabela das origens; cada criança escolhe um trabalho, diz o que aprendeu e o que quer melhorar.", [
        ["EF03LP25", "Reler o relato de pesquisa.", "Reconhece avanços."],
        ["EF03ERERMESQ02", "Rever a escrevivência com respeito.", "Explica o que aprendeu com a história."],
        ["EF15AR06", "Dialogar sobre as produções.", "Explica escolhas."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Encerramento do bimestre: mostra 'Cidade e campo' para outra turma, com o medidor de crescimento, a tabela das origens, os padrões e a leitura de poemas.", [
        ["EF35LP20", "Apresentar uma pesquisa.", "Fala com clareza."],
        ["EF03HI27MESQ", "Contar uma influência de outro grupo na cultura da cidade.", "Apresenta com respeito."],
        ["EF35LP28", "Declamar um poema.", "Declama."]], { dia: "Sex", tipo: "avaliacao" })
    ] }
  ];

  /* ============================================================ OUTUBRO */
  if (P.out) P.out.sequencia = [
    { titulo: "Semana 1 · O dia, a noite e o relógio", atividades: [
      A("Globo e lanterna: com a sala escura, girar o globo diante da lanterna e descobrir por que há dia e noite; comparar o globo (três dimensões) com o mapa-múndi (duas dimensões) e achar o Brasil nos dois.", [
        ["EF03CIMESQ04", "Compreender que a Terra gira em torno do próprio eixo e que isso causa o dia e a noite.", "Explica o dia e a noite com o globo."],
        ["EF03GE06", "Identificar e interpretar representações em duas e três dimensões.", "Diz uma diferença entre globo e mapa."],
        ["EF03MA22", "Registrar a hora em que o sol nasce e se põe (pelo calendário ou pelo celular da escola).", "Lê e registra horários."]], { dia: "Seg" }),
      A("Regras do jogo do mercado: ler instruções de jogos e escrever as regras do mercado da turma com lista de material, passos numerados, verbos no imperativo e desenhos.", [
        ["EF03LP14", "Planejar e produzir texto instrucional com passos, verbos no imperativo e imagens.", "O texto tem material, passos e verbos no imperativo."],
        ["EF03LP16", "Reproduzir a formatação das instruções.", "Organiza em lista numerada."],
        ["EF03LP11", "Ler instruções de outros jogos com autonomia.", "Segue as instruções."],
        ["EF35LP07", "Revisar ortografia, pontuação e concordância das regras.", "Corrige na revisão."]], { dia: "Ter" }),
      A("Relógios de papel: ler horas no relógio de ponteiros e no digital, marcar o início e o fim de cada parte da aula e calcular quanto tempo durou; sequências de 15 em 15 minutos.", [
        ["EF03MA23", "Ler horas em relógio analógico e digital e relacionar hora e minuto.", "Lê corretamente."],
        ["EF03MA22", "Registrar início, término e duração de uma atividade.", "Calcula a duração."],
        ["EF03MA10", "Completar sequências de horários de 15 em 15 minutos.", "Descreve a regra."]], { dia: "Qua" }),
      A("Como nos comunicamos: carta, telefone fixo, recado de voz, mensagem no celular; ouvir gravações de pessoas de lugares e idades diferentes e comparar os jeitos de falar.", [
        ["EF03HI40MESQ", "Perceber os reflexos da cultura digital na convivência e na comunicação.", "Compara um jeito de antes e de hoje."],
        ["EF35LP10", "Identificar gêneros orais (recado, entrevista, conversa telefônica) e suas características.", "Diz como cada um começa e termina."],
        ["EF35LP11", "Identificar variedades linguísticas sem preconceito.", "Respeita os jeitos de falar."]], { dia: "Qui" }),
      A("Jogos com novas regras para todos jogarem (com o professor de Ed. Física): a turma muda uma regra de um esporte para incluir colegas com diferentes condições e testa.", [
        ["EF35EF03.RJ", "Criar e experimentar novas regras de esportes para a inclusão e a participação de todos.", "Propõe uma regra inclusiva."],
        ["EF35EF05", "Experimentar esportes de campo e taco, rede ou invasão.", "Participa."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Palavras com c/qu, g/gu, r/rr, s/ss.", "Aplica a regra."],
        ["EF03MA03", "Fatos de multiplicação.", "Responde de memória."],
        ["EF03MA07", "4 caixas com 5 relógios.", "Multiplica."],
        ["EF03HI05", "Um marco da cidade.", "Lembra."],
        ["EF03GE02", "Uma marca de um grupo de outra origem.", "Lembra."],
        ["EF03ER02", "Um espaço religioso e o que se celebra nele.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Dinheiro e trocas", atividades: [
      A("Cédulas e moedas do real: separar, comparar valores, trocar uma cédula por moedas e outras cédulas de mesmo valor e resolver compras com troco, de cabeça e no papel.", [
        ["EF03MA24", "Resolver problemas de compra, venda e troca com comparação e equivalência de valores.", "Dá troco e explica."],
        ["EF03MA05", "Calcular de cabeça ou por escrito.", "Usa estratégia eficiente."],
        ["EF03CO02", "Escrever o algoritmo do troco: 'some o preço até chegar ao valor pago'.", "Segue e explica os passos."]], { dia: "Seg" }),
      A("Anúncios do mercado: criar anúncio para um produto da turma com slogan, imagem, cores e jogo de palavras; separar no anúncio os substantivos (nomes das coisas) e os verbos (ações).", [
        ["EF03LP21", "Produzir anúncio observando os recursos de persuasão.", "Usa slogan, imagem e escolha de palavras."],
        ["EF03LP08", "Identificar substantivos e verbos e sua função na frase.", "Classifica corretamente."],
        ["EF03LP02", "Escrever o slogan sem omitir letras.", "Revisa a escrita."]], { dia: "Ter" }),
      A("Do escambo ao dinheiro: como as pessoas trocavam antes da moeda, as feiras e mercados (inclusive as feiras e trocas de povos africanos e indígenas, com contexto), o comércio do quarteirão e os serviços de hoje.", [
        ["EF03HI38MESQ", "Analisar historicamente o surgimento do comércio e dos serviços.", "Explica por que surgiu o dinheiro."],
        ["EF03HI37MESQ", "Mapear o comércio e os serviços dos espaços de vivência (rua, quarteirão).", "Cita dois serviços perto da escola."],
        ["EF03ERERMESQ01", "Reconhecer contribuições das populações negras e indígenas no comércio e nas feiras.", "Dá um exemplo com respeito."]], { dia: "Qua" }),
      A("Repartir em partes iguais: dividir balas de brinquedo, fichas e moedas entre 2, 3, 4, 5 e 10 crianças, com e sem sobra, e dar nome às partes (metade, terça, quarta, quinta, décima).", [
        ["EF03MA08", "Resolver problemas de divisão com resto zero e com resto.", "Registra a divisão e diz a sobra."],
        ["EF03MA09", "Associar o quociente à metade, terça, quarta, quinta e décima partes.", "Nomeia a parte."]], { dia: "Qui" }),
      A("Projeto do mercado em Arte: cartazes, embalagens decoradas e um pregão cantado (como os vendedores de feira), juntando artes visuais, música e cena.", [
        ["EF15AR23", "Relacionar diferentes linguagens artísticas num projeto temático.", "Contribui em mais de uma linguagem."],
        ["EF15AR17", "Criar pregões com ritmo e rima.", "Cria um pregão."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas dos anúncios.", "Escreve."],
        ["EF03MA02", "Decompor um preço: 125 = 100 + 20 + 5.", "Decompõe."],
        ["EF03CIMESQ04", "Por que existe dia e noite?", "Explica."],
        ["EF03HI40MESQ", "Um jeito de se comunicar de antes e um de hoje.", "Lembra."],
        ["EF03GE06", "Globo ou mapa: qual é tridimensional?", "Responde."],
        ["EF03ER04", "Uma celebração estudada.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Estradas, produtos e acentos", atividades: [
      A("Por onde os produtos chegam: ruas, avenidas, estradas de terra, linha de trem; no mapa da cidade, diferenciar vias urbanas e rurais e conversar sobre o que muda para quem mora em cada lugar.", [
        ["EF03GE10MESQ", "Reconhecer as vias urbanas e rurais da cidade e refletir sobre as diferenças.", "Diferencia e cita uma consequência."],
        ["EF03GE06", "Ler o mapa e uma maquete da rua da escola.", "Localiza pontos."],
        ["EF03HI36MESQ", "Situar a cidade no estado e no país e reconhecer aspectos culturais da comunidade.", "Explica o encaixe."]], { dia: "Seg" }),
      A("Acentos dos produtos: café, maracujá, picolé, pá, pé, avô, avó, você; descobrir a sílaba mais forte, classificar em oxítona, paroxítona e proparoxítona e encontrar a regra dos acentos.", [
        ["EF03LP04", "Usar acento em monossílabos tônicos e oxítonas terminados em a, e, o.", "Acentua corretamente."],
        ["EF03LP06", "Identificar a sílaba tônica e classificar as palavras.", "Classifica."],
        ["EF03LP01", "Revisar regras de c/qu, g/gu nas palavras da lista.", "Aplica a regra."]], { dia: "Ter" }),
      A("Mercado da turma, 1º dia: comprar e vender com dinheiro de brinquedo, registrar as vendas numa tabela e conferir o caixa; a maquininha de papel mostra o que entra (preço digitado) e o que sai (comprovante).", [
        ["EF03MA24", "Comprar, vender e trocar com valores.", "Faz troco correto."],
        ["EF03MA06", "Resolver problemas de adição e subtração do caixa.", "Confere o caixa."],
        ["EF03CO06", "Reconhecer entrada e saída de informações na maquininha e no computador.", "Identifica entrada e saída."]], { dia: "Qua" }),
      A("Leitura de narrativa sobre trocas e dinheiro (conto ou fábula da biblioteca): enredo, tempo, espaço, personagens e narrador; descobrir o sentido de palavras desconhecidas pelo contexto.", [
        ["EF35LP26", "Ler narrativas observando enredo, tempo, espaço, personagens e narrador.", "Preenche o esquema."],
        ["EF35LP05", "Inferir o sentido de palavras pelo contexto.", "Explica uma palavra nova."],
        ["EF35LP21", "Ler textos literários com autonomia.", "Conta o que leu."],
        ["EF35LP25", "Criar um final diferente para a narrativa, com detalhes e sequência de eventos.", "O novo final combina com o enredo."]], { dia: "Qui" }),
      A("Partilha e celebração: em várias tradições religiosas há momentos de partilhar alimentos e de ajudar quem precisa; a turma conhece exemplos, contados com respeito, e conversa sobre o sentido da partilha.", [
        ["EF03ER03", "Identificar e respeitar práticas celebrativas de diferentes tradições.", "Fala com respeito."],
        ["EF03ER04", "Reconhecer as celebrações como parte das culturas.", "Explica um exemplo."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP01", "Ler em voz alta as regras do mercado.", "Lê com fluência."],
        ["EF03MA03", "Fatos de adição com preços redondos.", "Responde de memória."],
        ["EF03MA08", "Repartir 17 fichas entre 5.", "Divide e diz a sobra."],
        ["EF03CI05", "Uma mudança desde o nascimento.", "Lembra."],
        ["EF03GE07", "Criar um símbolo de legenda para o mercado no mapa.", "Cria e explica."],
        ["EF35LP13", "Palavras frequentes irregulares.", "Escreve."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Pesquisa e receita", atividades: [
      A("Pesquisa da turma: que produto vender no próximo mercado? Coletar as respostas de até 50 pessoas (turma e outra turma), organizar em lista, tabela e gráfico de colunas e comparar as respostas mais e menos frequentes.", [
        ["EF03MA28", "Realizar pesquisa com até 50 respostas e organizar em tabela e gráfico.", "Organiza os dados corretamente."],
        ["EF03MA27", "Ler e comparar dados usando maior e menor frequência.", "Usa os termos."],
        ["EF03CO04", "Diferenciar os dados (cada resposta) da informação (a conclusão).", "Diferencia."]], { dia: "Seg" }),
      A("Relatório da pesquisa: escrever em grupo com título, pergunta, como foi feita, tabela, gráfico e resumo dos resultados, e apresentar para a turma.", [
        ["EF03LP26", "Reproduzir a formatação de relatório (itens, tabela, gráfico, resumo).", "O relatório tem as partes."],
        ["EF03LP24", "Ler os relatórios dos outros grupos.", "Compara."],
        ["EF35LP20", "Apresentar o relatório com o gráfico.", "Fala com clareza."]], { dia: "Ter" }),
      A("Receita em vídeo: assistir a um programa de culinária infantil, ler a receita escolhida e gravar (ou apresentar ao vivo) a receita da turma; medir os ingredientes e dividir em porções.", [
        ["EF03LP15", "Assistir a programa de culinária e produzir receita em áudio ou vídeo.", "Apresenta ingredientes e modo de fazer."],
        ["EF03MA09", "Dividir em metade, terça e quarta parte.", "Divide e nomeia."],
        ["EF03MA22", "Marcar o início e o fim do preparo e calcular a duração.", "Calcula a duração."]], { dia: "Qua" }),
      A("Mercado da turma, 2º dia: com a pesquisa, os produtos mais pedidos; vender, dar troco e, no fim, repartir o 'lucro' de brinquedo entre os grupos em partes iguais.", [
        ["EF03MA08", "Dividir o total entre os grupos.", "Registra a divisão."],
        ["EF03MA24", "Comparar valores e dar troco.", "Faz troco correto."],
        ["EF03CO09", "Combinar que senha e dados de pagamento não se contam a ninguém.", "Explica por quê."],
        ["EF03HI37MESQ", "Comparar o mercado da turma com o comércio do bairro.", "Aponta uma semelhança."]], { dia: "Qui" }),
      A("Dança das feiras (com os professores de Arte e Ed. Física): explorar movimentos de partes do corpo e do corpo inteiro numa dança popular, ligando o gesto de vender, carregar e trocar a passos dançados.", [
        ["EF15AR09", "Relacionar as partes do corpo e o todo no movimento dançado.", "Movimenta partes do corpo com intenção."],
        ["EF35EF09", "Experimentar danças populares do Brasil.", "Participa com respeito."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP04", "Acentuar cinco palavras do mercado.", "Acentua."],
        ["EF03MA02", "Decompor o total de vendas.", "Decompõe."],
        ["EF03MA07", "3 pacotes de 10 balas.", "Multiplica."],
        ["EF03CI04", "Um animal estudado: o que come e como se locomove.", "Lembra."],
        ["EF03GE10MESQ", "Uma diferença entre via urbana e rural.", "Lembra."],
        ["EF03ER03", "A partilha em uma tradição.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ NOVEMBRO */
  if (P.nov) P.nov.sequencia = [
    { titulo: "Semana 1 · O lixo da nossa sala", atividades: [
      A("Pesquisa do lixo: durante a semana, a turma separa o lixo seco da sala (papel, plástico, metal) em caixas, conta ou pesa todo dia, registra em tabela de dupla entrada (tipo e dia) e no fim faz o gráfico.", [
        ["EF03GE08", "Relacionar o lixo da escola ao consumo e pensar em reduzir, reusar e reciclar.", "Propõe uma redução."],
        ["EF03MA28", "Pesquisar e organizar dados em tabela de dupla entrada e gráfico.", "Registra todos os dias."],
        ["EF03MA27", "Ler e comparar com maior e menor frequência.", "Diz qual tipo mais aparece."]], { dia: "Seg" }),
      A("Notícias sobre lixo: ler notícias de jornais e revistas infantis, achar manchete, lide e corpo da notícia e dizer a ideia central; buscar mais informações com o professor.", [
        ["EF35LP16", "Identificar manchete, lide e corpo da notícia.", "Aponta cada parte."],
        ["EF35LP17", "Buscar e selecionar informações com o professor.", "Encontra a informação."],
        ["EF35LP03", "Identificar a ideia central.", "Resume."]], { dia: "Ter" }),
      A("Quanto lixo? Comparar os números da semana até milhares (folhas usadas na escola por mês), compor e decompor, localizar na reta numérica e escrever sentenças equivalentes.", [
        ["EF03MA01", "Ler, escrever e comparar números até milhares.", "Compara corretamente."],
        ["EF03MA02", "Compor e decompor os totais (1.250 = 1.000 + 200 + 50).", "Decompõe de dois jeitos."],
        ["EF03MA04", "Localizar números na reta numérica.", "Localiza."],
        ["EF03MA11", "Escrever somas e diferenças equivalentes.", "Usa o igual corretamente."]], { dia: "Qua" }),
      A("Para onde vai o lixo? O caminho do lixo da escola, a coleta seletiva e suas cores, e o que o lixo jogado em rios, valas e terrenos muda na paisagem do bairro (imagens e relatos trazidos pela escola).", [
        ["EF03GE11MESQ", "Conhecer a coleta seletiva e pensar no consumo consciente.", "Explica a separação por cores."],
        ["EF03HI39MESQ", "Compreender como a ação humana modifica a paisagem.", "Aponta uma mudança causada pelo lixo."],
        ["EF03GE06", "Ler imagens e maquete do bairro.", "Localiza os pontos."]], { dia: "Qui" }),
      A("Oficina de brinquedos (com o professor de Ed. Física): recriar brincadeiras populares do Brasil e de matriz indígena e africana com materiais reaproveitados (pé de lata, bilboquê, peteca) e adaptá-las ao pátio.", [
        ["EF35EF04", "Recriar e experimentar brincadeiras populares adequando-as aos espaços.", "Recria e brinca."],
        ["EF35EF02.RJ", "Criar regras para que todos participem.", "Propõe uma regra inclusiva."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Palavras da notícia com c/qu, r/rr.", "Aplica a regra."],
        ["EF03MA03", "Fatos relâmpago.", "Responde de memória."],
        ["EF03MA06", "Problema com as vendas do mercado.", "Resolve."],
        ["EF03CIMESQ04", "Dia e noite.", "Explica."],
        ["EF03HI38MESQ", "O comércio de antes e de hoje.", "Lembra."],
        ["EF03ER01", "Respeito aos espaços religiosos.", "Fala com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 2 · Cartas com opinião", atividades: [
      A("Cartas do leitor: ler cartas de leitores de revistas e jornais infantis, dizer o que cada uma elogia ou critica e sublinhar os adjetivos que mostram a opinião.", [
        ["EF03LP18", "Ler e compreender cartas do leitor e notícias.", "Diz a opinião do autor."],
        ["EF03LP23", "Analisar o uso de adjetivos nas cartas.", "Explica o efeito do adjetivo."],
        ["EF35LP06", "Perceber os pronomes e sinônimos que retomam o assunto.", "Liga o pronome ao nome."]], { dia: "Seg" }),
      A("Problemas com o lixo e a merenda: divisões em partes iguais (sacos por turma, caixas por grupo), problemas de multiplicação e de adição e subtração, com registro da estratégia.", [
        ["EF03MA08", "Resolver problemas de divisão com e sem resto.", "Registra e explica."],
        ["EF03MA07", "Resolver problemas de multiplicação.", "Registra de dois jeitos."],
        ["EF03MA05", "Usar cálculo mental e escrito.", "Escolhe estratégia."]], { dia: "Ter" }),
      A("Nossa carta: cada dupla escreve uma carta do leitor para o jornal ou mural da escola sobre o lixo, com opinião, crítica e proposta, em parágrafos, usando palavras de ligação (porque, mas, então) e pronomes para não repetir.", [
        ["EF03LP20", "Produzir carta do leitor com opiniões e críticas.", "A carta tem opinião e proposta."],
        ["EF35LP09", "Organizar o texto em parágrafos.", "Separa as ideias em parágrafos."],
        ["EF35LP08", "Usar pronomes e palavras de ligação.", "Usa articuladores."],
        ["EF35LP07", "Revisar ortografia e pontuação.", "Corrige."]], { dia: "Qua" }),
      A("Quem trouxe o quê para a cidade: alimentos, palavras e costumes de imigrantes e migrantes que fazem parte da cultura local (retomando as entrevistas), e o que cada tradição ensina sobre aproveitar e não desperdiçar.", [
        ["EF03HI35MESQ", "Reconhecer as influências de grupos imigrantes na cultura local.", "Dá dois exemplos."],
        ["EF03COMESQ01", "Classificar as informações coletadas numa tabela.", "Classifica."],
        ["EF03GE08", "Ligar os costumes ao consumo consciente.", "Cita um costume de reaproveitamento."]], { dia: "Qui" }),
      A("Esculturas e animação com o que seria lixo (com o professor de Arte): criar personagens com materiais limpos reaproveitados e, se houver celular, uma animação quadro a quadro curta para a campanha.", [
        ["EF15AR05", "Criar em artes visuais de modo individual e coletivo.", "Cria e explica a escolha."],
        ["EF15AR26", "Explorar recursos digitais na criação artística.", "Participa da animação."],
        ["EF03CO08", "Usar ferramenta digital para se expressar.", "Usa a ferramenta com ajuda."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas da carta.", "Escreve."],
        ["EF03MA02", "Decompor o número de folhas.", "Decompõe."],
        ["EF03CI05", "Mudanças desde o nascimento.", "Lembra."],
        ["EF03GE11MESQ", "As cores da coleta seletiva.", "Lembra."],
        ["EF03HI39MESQ", "Uma mudança da paisagem pelo lixo.", "Lembra."],
        ["EF03ER03", "Uma celebração e o respeito a ela.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 3 · Bichos, rios e poemas", atividades: [
      A("Animais afetados pelo lixo nos rios e no mar: com imagens, organizar grupos por características externas (penas, pelos, escamas, bico, garras, patas, antenas) e conversar sobre como o lixo os prejudica.", [
        ["EF03CI06", "Comparar animais e organizar grupos por características externas.", "Explica o critério do grupo."],
        ["EF03CO01", "Julgar frases como 'todo animal com penas voa' e corrigir as falsas.", "Dá um contraexemplo."],
        ["EF03GE08", "Relacionar o lixo aos problemas no ambiente.", "Explica um problema."]], { dia: "Seg" }),
      A("Poemas da natureza: ler e ouvir poemas, observar rimas, aliterações, divisão em versos e estrofes, refrões e comparações; escolher um verso preferido e explicar o que ele faz sentir.", [
        ["EF35LP23", "Apreciar poemas observando rimas, aliterações e divisão em versos.", "Aponta uma aliteração."],
        ["EF35LP31", "Identificar efeitos de recursos rítmicos e sonoros e de metáforas.", "Explica uma comparação ou metáfora."],
        ["EF35LP28", "Declamar o poema preferido.", "Declama com expressão."]], { dia: "Ter" }),
      A("Formas das embalagens: classificar figuras planas das faces, achar faces congruentes por sobreposição e comparar áreas; prever chances num sorteio de embalagens.", [
        ["EF03MA15", "Classificar figuras planas pelos lados e vértices.", "Classifica."],
        ["EF03MA16", "Reconhecer figuras congruentes.", "Encontra as iguais."],
        ["EF03MA25", "Listar resultados possíveis e chances.", "Lista e compara chances."]], { dia: "Qua" }),
      A("Fábula com diálogos: ler uma fábula, encontrar as falas em discurso direto (com travessão) e reescrever uma parte em discurso indireto; observar os verbos que anunciam as falas e os pronomes que retomam os personagens.", [
        ["EF35LP30", "Diferenciar discurso direto e indireto.", "Reescreve uma fala corretamente."],
        ["EF35LP22", "Observar os verbos de enunciação.", "Explica o efeito do verbo."],
        ["EF35LP14", "Identificar pronomes que retomam personagens.", "Liga pronome e personagem."],
        ["EF35LP29", "Identificar conflito e resolução.", "Aponta o conflito."]], { dia: "Qui" }),
      A("Cuidar da natureza em diferentes tradições: rios, matas e animais têm sentido especial para muitas tradições religiosas; a turma conhece exemplos contados com respeito e relaciona ao cuidado com o ambiente.", [
        ["EF03ER01", "Respeitar territórios sagrados, inclusive na natureza.", "Fala com respeito."],
        ["EF03ER02", "Relacionar esses lugares às práticas celebrativas.", "Dá um exemplo."]], { dia: "Sex" }),
      A(RET, [
        ["EF35LP01", "Ler um poema em voz alta.", "Lê com fluência."],
        ["EF03MA03", "Fatos de multiplicação por 3 e 4.", "Responde de memória."],
        ["EF03MA09", "Metade e quarta parte de 20.", "Responde."],
        ["EF03HI05", "Um marco da cidade e o que lembra.", "Lembra."],
        ["EF03GE07", "Legenda do mapa do lixo.", "Usa símbolos."],
        ["EF03LP04", "Acentuar palavras oxítonas.", "Acentua."]], { dia: "Sex", tipo: "retomada" })
    ] },
    { titulo: "Semana 4 · Campanha da turma", atividades: [
      A("Palestra e campanha: ouvir uma exposição de alguém da escola ou da comunidade sobre reciclagem (ou vídeo de fonte pública), anotar as ideias principais e dividir a campanha em partes para cada grupo (cartaz, anúncio, carta, animação).", [
        ["EF35LP19", "Recuperar as ideias principais de uma exposição.", "Anota três ideias."],
        ["EF35LP18", "Escutar e fazer perguntas pertinentes.", "Faz uma pergunta."],
        ["EF03CO03", "Decompor a campanha em partes e juntar as soluções.", "Explica a parte do grupo e como se junta ao todo."]], { dia: "Seg" }),
      A("Gráfico final do lixo: comparar a primeira e a última semana, ler o gráfico com maior e menor frequência e escrever a conclusão para a campanha.", [
        ["EF03MA27", "Ler e comparar dados do gráfico.", "Compara as semanas."],
        ["EF03MA26", "Resolver problemas com os dados da tabela.", "Responde com os dados."],
        ["EF03MA06", "Calcular quanto diminuiu.", "Faz a subtração."]], { dia: "Ter" }),
      A("Escrita da campanha: textos curtos e cartazes com slogan, orientações e palavras com acento e grafia revisados; leitura em voz alta para as outras turmas.", [
        ["EF35LP07", "Revisar o texto da campanha.", "Corrige."],
        ["EF35LP13", "Grafia de palavras frequentes.", "Escreve de memória."],
        ["EF03LP01", "Regras contextuais na revisão.", "Aplica a regra."],
        ["EF35LP01", "Ler em voz alta para outra turma.", "Lê com fluência."]], { dia: "Qua" }),
      A("Paisagem antes e depois: comparar imagens antigas e atuais de um rio ou terreno da cidade (fornecidas pela escola), pensar no que mudou e propor cuidados; a cidade no estado e o que é parecido em outros municípios da região.", [
        ["EF03HI39MESQ", "Compreender a modificação da paisagem pela ação humana.", "Compara as imagens."],
        ["EF03HI36MESQ", "Relacionar a cidade ao estado e aos aspectos culturais da comunidade.", "Explica."],
        ["EF03GE11MESQ", "Propor um hábito de consumo consciente.", "Propõe."]], { dia: "Qui" }),
      A("Movimento e voz na campanha (com os professores de Arte e Ed. Física): pequena cena e coreografia sobre cuidar do ambiente, apresentada no pátio.", [
        ["EF15AR20", "Improvisar e criar cenas em grupo.", "Colabora."],
        ["EF35EF07", "Combinar elementos da ginástica numa coreografia com tema.", "Participa."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP02", "Palavras com sílabas complexas dos cartazes.", "Escreve."],
        ["EF03MA02", "Decompor o total de lixo.", "Decompõe."],
        ["EF03CI06", "Classificar três animais por características externas.", "Classifica."],
        ["EF03GE08", "Uma proposta da campanha.", "Lembra."],
        ["EF03ERERMESQ02", "O que aprendemos com a história de vida que ouvimos.", "Lembra com respeito."],
        ["EF03ER02", "Um lugar sagrado na natureza.", "Lembra com respeito."]], { dia: "Sex", tipo: "retomada" })
    ] }
  ];

  /* ============================================================ DEZEMBRO */
  if (P.dez) P.dez.sequencia = [
    { titulo: "Semana 1 · Revisão e avaliação do 4º bimestre e do ano", tipo: "avaliacao", atividades: [
      A("Sondagem de leitura e escrita do ano: leitura em voz alta (fluência, comparar com setembro), ditado com regras contextuais, acentos e sílabas complexas, e um texto curto para dizer a ideia central.", [
        ["EF35LP01", "Leitura em voz alta com fluência.", "Comparar com agosto e setembro."],
        ["EF03LP01", "Regras contextuais.", "Comparar com setembro."],
        ["EF03LP02", "Sílabas de vários formatos.", "Comparar com setembro."],
        ["EF35LP03", "Ideia central.", "Comparar com setembro."],
        ["EF35LP13", "Palavras frequentes irregulares.", "Comparar com setembro."]], { dia: "Seg", tipo: "avaliacao" }),
      A("Circuito de Matemática do ano: números até milhares, decomposição, fatos básicos, problemas, divisão, horas, dinheiro e gráfico.", [
        ["EF03MA01", "Estação dos números.", "Lê e compara."],
        ["EF03MA02", "Estação da decomposição.", "Decompõe."],
        ["EF03MA03", "Estação dos fatos.", "Responde de memória; comparar com setembro."],
        ["EF03MA06", "Estação do problema.", "Resolve e explica."],
        ["EF03MA07", "Estação da multiplicação.", "Registra."],
        ["EF03MA24", "Estação do troco.", "Dá troco."]], { dia: "Ter", tipo: "avaliacao" }),
      A("Circuito das outras áreas: dia e noite, animais em grupos, coleta seletiva, comércio de antes e de hoje, mapa com legenda e respeito às tradições.", [
        ["EF03CIMESQ04", "Explicar o dia e a noite.", "Explica com o globo."],
        ["EF03CI06", "Classificar animais.", "Explica o critério."],
        ["EF03CI04", "Modo de vida de um animal.", "Descreve."],
        ["EF03HI05", "Marcos da cidade.", "Explica um."],
        ["EF03GE07", "Legenda do mapa.", "Lê e cria."],
        ["EF03ER01", "Respeito aos espaços religiosos.", "Fala com respeito."]], { dia: "Qua", tipo: "avaliacao" }),
      A("Portfólio do ano e autoavaliação: cada criança escolhe três trabalhos do ano (um de cada bimestre), diz o que aprendeu e o que quer levar para o 4º ano.", [
        ["EF03LP25", "Reler um relatório de pesquisa.", "Reconhece avanços."],
        ["EF03ERERMESQ02", "Rever a escrevivência com respeito.", "Explica o que aprendeu."],
        ["EF15AR06", "Dialogar sobre as produções do ano.", "Explica escolhas."]], { dia: "Qui", tipo: "avaliacao" }),
      A("Retomada das brincadeiras e jogos do ano (com o professor de Ed. Física): a turma escolhe as preferidas e explica as regras e a origem.", [
        ["EF35EF01", "Brincadeiras do ano, com a origem.", "Explica e participa."],
        ["EF35EF03", "Descrever a brincadeira e sua importância cultural.", "Descreve."],
        ["EF03GE02", "Marcas de diferentes origens nas brincadeiras.", "Dá um exemplo."]], { dia: "Sex", tipo: "avaliacao" })
    ] },
    { titulo: "Semana 2 · Teatro, poesia e mostra", atividades: [
      A("Leitura dramática: ler um texto teatral curto, observar as falas dos personagens e as rubricas (indicações de cena) e distribuir os papéis, com funções para todos (fala, luz, som, cenário).", [
        ["EF35LP24", "Identificar as funções do texto dramático, as falas e as rubricas.", "Diferencia fala e rubrica."],
        ["EF15AR18", "Apreciar teatro e histórias dramatizadas.", "Comenta a cena."],
        ["EF35LP01", "Ler a fala com fluência e entonação.", "Lê com expressão."]], { dia: "Seg" }),
      A("Carta para a próxima turma: com data, saudação, corpo, despedida e assinatura, contar o que aprendeu no 3º ano e dar um conselho; ler as cartas recebidas da turma anterior, se houver.", [
        ["EF03LP17", "Reproduzir a formatação de cartas (data, saudação, corpo, despedida, assinatura).", "A carta tem todas as partes."],
        ["EF03LP12", "Ler e compreender cartas com autonomia.", "Diz o que a carta conta."],
        ["EF35LP13", "Revisar palavras frequentes.", "Corrige."]], { dia: "Ter" }),
      A("Jogos de Matemática do ano: bingo de fatos, dominó de divisão, relógio maluco e mercado relâmpago, em estações escolhidas pelas crianças.", [
        ["EF03MA03", "Fatos de adição e multiplicação.", "Responde de memória."],
        ["EF03MA09", "Metade, terça, quarta, quinta e décima partes.", "Associa."],
        ["EF03MA23", "Ler horas no relógio.", "Lê corretamente."]], { dia: "Qua" }),
      A("Linha do tempo do ano e marcos da cidade: a turma organiza os projetos do ano em ordem, liga cada um a um lugar ou marco da cidade estudado e conversa sobre o giro da Terra que marca os dias e o ano.", [
        ["EF03HI05", "Retomar os marcos históricos da cidade e seus significados.", "Explica um marco."],
        ["EF03HI36MESQ", "Relacionar a cidade ao estado e ao país e aos costumes da comunidade em diferentes momentos.", "Explica."],
        ["EF03CIMESQ04", "Relacionar o movimento da Terra ao dia e à contagem do tempo.", "Explica."],
        ["EF03GE06", "Ler o mapa e o globo na linha do tempo.", "Localiza."]], { dia: "Qui" }),
      A("Mostra da turma: teatro com movimento e voz, poemas declamados, os relatórios e a campanha; uma conversa sobre as celebrações de fim de ano das famílias, com respeito a todas as tradições e a quem não celebra.", [
        ["EF15AR09", "Movimentos do corpo na cena e na dança.", "Movimenta com intenção."],
        ["EF35EF09", "Dança popular na mostra.", "Participa."],
        ["EF35LP28", "Declamar poemas.", "Declama."],
        ["EF03ER03", "Respeitar as celebrações de diferentes tradições.", "Fala com respeito."],
        ["EF03ER04", "Reconhecer as celebrações como parte das culturas.", "Explica um exemplo."]], { dia: "Sex" }),
      A(RET, [
        ["EF03LP01", "Palavras da carta com regras contextuais.", "Aplica a regra."],
        ["EF03MA02", "Decompor 2.026.", "Decompõe."],
        ["EF03CI06", "Grupos de animais.", "Classifica."],
        ["EF03GE11MESQ", "Coleta seletiva.", "Lembra."],
        ["EF03ERERMESQ01", "Um marco ou memória das populações negras e indígenas na cidade.", "Lembra com respeito."],
        ["EF03CO09", "Por que pedir autorização antes de publicar fotos da mostra?", "Explica."]], { dia: "Sex", tipo: "retomada" })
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
    const m = (window.MAPA_ANO_3ANO || []).find(x => x.id === k); if (m) m.pronto = true;
  });
})();

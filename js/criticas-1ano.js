/* Habilidades CRÍTICAS do 1º ano: precisam estar consolidadas para que outras avancem (pré-requisitos).
   SUGESTÃO DO APP (inferência da equipe a partir de pesquisa), NÃO é texto oficial: o currículo de Mesquita
   e a BNCC não ligam os códigos entre si. O que é oficial aqui: o texto das habilidades e a ordem dos bimestres
   (Deliberação CME 41/2022). Ver relatório habilidades-criticas-1ano.md. Validar com a equipe pedagógica.
   Critério: poucas e bem justificadas. Só entra quem tem (1) apoio forte na pesquisa e (2) habilidades
   do próprio 1º ano que dependem dela.
   Formato: código: { porque, depende: [códigos], sustenta: [códigos], depois: "texto (2º ano)", nota: "observação", fontes: [chaves] } */
window.CRITICAS_1ANO = {
  EF01LP10: {
    porque: "Conhecer as letras (forma e nome) dá à criança as “peças” para representar o que ouve. Sem esse repertório, não há como relacionar sons e letras.",
    depende: ["EF01LP04"],
    sustenta: ["EF01LP07", "EF01LP08", "EF01LP11", "EF01LP02"],
    fontes: ["bncc93", "ehri", "soares"]
  },
  EF01LP06: {
    porque: "Perceber que a palavra falada tem partes (sílabas) é o primeiro passo da consciência fonológica. A criança usa isso para comparar sons e para chegar à escrita alfabética.",
    depende: [],
    sustenta: ["EF01LP09", "EF01LP08", "EF01LP02"],
    fontes: ["soares", "maluf", "ehri"]
  },
  EF01LP08: {
    porque: "É o coração do princípio alfabético: entender que as partes do som têm representação escrita. Ler palavras novas e escrever de forma alfabética dependem dela.",
    depende: ["EF01LP05", "EF01LP06", "EF01LP07", "EF01LP10"],
    sustenta: ["EF01LP02", "EF12LP01"],
    fontes: ["bncc93", "ehri", "maluf"]
  },
  EF01LP02: {
    porque: "Escrever de forma alfabética é a meta da alfabetização no 1º ano. Enquanto não se consolida, a criança segue produzindo textos com o professor como escriba, como o próprio currículo prevê.",
    depende: ["EF01LP08", "EF01LP06", "EF01LP10"],
    sustenta: [],
    depois: "2º ano: escrita com autonomia e ortografia (a BNCC concentra a alfabetização no 1º e no 2º ano).",
    nota: "No currículo de Mesquita ela aparece só no 1º bimestre. A pesquisa indica que ela se consolida ao longo do ano: vale acompanhá-la até o 4º bimestre.",
    fontes: ["bncc93", "ehri", "soares"]
  },
  EF01MA04: {
    porque: "Contar um a um e entender que o último número dito diz “quantos são” (cardinalidade) é a base para comparar números, juntar, retirar, compor e decompor.",
    depende: ["EF01MA01", "EF01MA02"],
    sustenta: ["EF01MA05", "EF01MA06", "EF01MA07", "EF01MA08", "EF01MA22"],
    fontes: ["clements"]
  },
  EF01MA07: {
    porque: "Ver que 12 é 10 + 2, ou 6 + 6, é o começo do sistema de numeração decimal e das estratégias de cálculo. Sem isso, a criança fica presa a contar de um em um.",
    depende: ["EF01MA04", "EF01MA06"],
    sustenta: ["EF01MA05", "EF01MA08"],
    depois: "2º ano: valor posicional e cálculo com dezenas.",
    fontes: ["clements"]
  },
  EF01MA11: {
    porque: "Primeiro a criança se localiza tendo o próprio corpo como referência; só depois usa pontos de referência externos, mapas e roteiros. O texto oficial de EF01MA12 e EF01GE09 já mostra essa progressão.",
    depende: [],
    sustenta: ["EF01MA12", "EF01GE09", "EF01MA02MESQ"],
    nota: "No currículo, EF01GE09 (mapas, 1º bimestre) vem antes desta habilidade (2º bimestre). Sugestão: trabalhar a localização pelo corpo já no 1º bimestre, junto com Geografia.",
    fontes: ["clements", "bnccTexto"]
  }
};

/* Fontes consultadas (mostradas de forma discreta no app e no relatório). */
window.FONTES_CRITICAS = {
  bncc93: "BRASIL. MEC. Base Nacional Comum Curricular (2017), Língua Portuguesa, p. 93: capacidades da alfabetização (conhecer o alfabeto, compreender a natureza alfabética da escrita, dominar as relações grafema-fonema, decodificar).",
  bnccTexto: "BRASIL. MEC. BNCC, textos oficiais de EF01MA11, EF01MA12 e EF01GE09 (do corpo como referência ao ponto de referência explícito).",
  ehri: "EHRI, L. C. Phases of development in learning to read and spell words. American Educator (AFT), 2023.",
  soares: "SOARES, M. Alfaletrar: toda criança pode aprender a ler e a escrever. São Paulo: Contexto, 2020.",
  maluf: "DI AGUSTINI, S. F. A.; MALUF, M. R. Efeitos da fônica sobre a leitura e escrita de crianças com dificuldades na compreensão do princípio alfabético. Psicologia: Teoria e Pesquisa, v. 42, 2026.",
  clements: "CLEMENTS, D. H.; SARAMA, J. Learning and teaching early math: the learning trajectories approach. Routledge, 2009.",
  heritage: "HERITAGE, M. Learning progressions: supporting instruction and formative assessment. CCSSO, 2008.",
  gagne: "GAGNÉ, R. M. Learning hierarchies. Educational Psychologist, v. 6, n. 1, 1968."
};

/* Habilidades ESSENCIAIS do 1º ano ("dez no básico", v0.14): recebem retomadas mais frequentes (no máximo a cada
   4 a 6 semanas e em todas as semanas de revisão). As demais continuam todas nas atividades e são retomadas, em geral,
   uma vez. NÃO é rótulo para a tela do professor (pedido da Verônica: foco sutil, sem esconder nenhuma habilidade).
   Critério (decisão do app, com base em pesquisa; ver relatório §6c e ORIENTACOES §12):
   1) as 7 habilidades críticas; 2) base da alfabetização e do numeramento (Duncan et al., 2007; Melby-Lervåg et al., 2012);
   3) uma habilidade por área do regente que sustenta outras no currículo (Simonsmeier et al., 2022; Sweller et al., 2019).
   Arte e Educação Física ficam com os professores especialistas, que definem a própria progressão. */
window.ESSENCIAIS_1ANO = {
  criticas: ["EF01LP02", "EF01LP06", "EF01LP08", "EF01LP10", "EF01MA04", "EF01MA07", "EF01MA11"],
  base: ["EF01LP05", "EF01LP07", "EF12LP01", "EF01MA05", "EF01MA06", "EF01MA08"],
  area: { CI: ["EF01CI02"], HI: ["EF01HI02"], GE: ["EF01GE09"], ER: ["EF01ER01"] }
};

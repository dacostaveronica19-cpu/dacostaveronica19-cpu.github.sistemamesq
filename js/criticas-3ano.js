/* Habilidades CRÍTICAS do 3º ano: precisam estar consolidadas para que outras avancem (pré-requisitos).
   SUGESTÃO DO APP (inferência da equipe a partir de pesquisa), NÃO é texto oficial: o currículo de Mesquita
   e a BNCC não ligam os códigos entre si. O que é oficial: o texto das habilidades e a ordem dos bimestres
   (Deliberação CME 41/2022). Ver relatorio-3ano.md. Validar com a equipe pedagógica.
   Critério (o mesmo do 1º e do 2º ano): poucas e bem justificadas. Só entra quem tem (1) apoio forte na pesquisa e
   (2) habilidades do próprio 3º ano que dependem dela. "depende" cita habilidades do 2º ano (progressão).
   Formato: código: { porque, depende: [códigos], sustenta: [códigos], depois, nota, fontes: [chaves] } */
window.CRITICAS_3ANO = {
  EF03LP02: {
    porque: "Ler e escrever com segurança palavras com sílabas de todos os tipos (pra-to, por-ta, pei-xe) fecha a alfabetização. Quem ainda tropeça nas sílabas com mais de uma consoante lê devagar, gasta a atenção decifrando e entende menos o texto.",
    depende: ["EF02LP04", "EF12LP01"],
    sustenta: ["EF03LP03", "EF03LP05", "EF35LP01", "EF35LP07"],
    nota: "Vale fazer em fevereiro uma sondagem rápida de leitura e escrita de palavras: no 3º ano ainda há crianças terminando a alfabetização.",
    fontes: ["seymour03", "ehri14"]
  },
  EF03LP01: {
    porque: "As regras contextuais (c/qu, g/gu, r/rr, s/ss, m antes de p e b, o e e no fim das palavras) são a parte da ortografia que dá para aprender por regra, e não só por memória. Dominá-las reduz muito os erros e libera a atenção para o conteúdo do texto.",
    depende: ["EF02LP03", "EF02LP04"],
    sustenta: ["EF35LP07", "EF35LP13", "EF35LP12", "EF03LP04"],
    depois: "4º ano: regularidades morfológicas (ez/eza, oso/osa) e mais regras de acentuação.",
    nota: "No currículo de Mesquita ela começa no 2º bimestre; no 1º o app prepara o terreno com EF03LP02.",
    fontes: ["ehri14", "castles18"]
  },
  EF35LP01: {
    porque: "Fluência (ler com precisão, ritmo e entonação) é a ponte entre decifrar e compreender. A velocidade e a precisão da leitura em voz alta estão entre os melhores indicadores da compreensão nesta idade.",
    depende: ["EF12LP01", "EF02LP26"],
    sustenta: ["EF35LP03", "EF35LP04", "EF35LP21", "EF35LP26", "EF03LP11", "EF03LP24"],
    depois: "4º e 5º ano: leitura autônoma de textos mais longos e de estudo.",
    nota: "No currículo ela aparece no 3º e no 4º bimestre. Antes disso, a leitura em voz alta diária dos textos do mês já prepara a fluência.",
    fontes: ["fuchs01", "castles18"]
  },
  EF03MA02: {
    porque: "Compor e decompor números de até quatro ordens (2.345 = 2.000 + 300 + 40 + 5) é o valor posicional em ação. É o que permite comparar números grandes, calcular por partes e entender o 'vai um' e o 'empresta'.",
    depende: ["EF02MA01", "EF02MA04"],
    sustenta: ["EF03MA01", "EF03MA04", "EF03MA05", "EF03MA06"],
    depois: "4º ano: números de até cinco ordens e algoritmos da adição e subtração com reagrupamento.",
    fontes: ["moeller11", "geary11"]
  },
  EF03MA03: {
    porque: "Saber de memória os fatos básicos da adição e começar os da multiplicação libera a atenção para entender o problema. A recuperação rápida de fatos no começo do Fundamental está ligada ao crescimento em Matemática nos anos seguintes.",
    depende: ["EF02MA05"],
    sustenta: ["EF03MA05", "EF03MA06", "EF03MA07", "EF03MA08", "EF03MA09"],
    nota: "No currículo ela aparece no 2º e no 4º bimestre; o app a retoma em pequenas doses (5 minutos) ao longo do ano.",
    fontes: ["geary11"]
  }
};

/* Fontes novas do 3º ano (somam-se às do 1º e 2º ano em FONTES_CRITICAS). Revisadas por pares, DOI conferido em 09/12/2026. */
Object.assign(window.FONTES_CRITICAS = window.FONTES_CRITICAS || {}, {
  fuchs01: "FUCHS, L. S.; FUCHS, D.; HOSP, M. K.; JENKINS, J. R. Oral reading fluency as an indicator of reading competence: a theoretical, empirical, and historical analysis. Scientific Studies of Reading, v. 5, n. 3, p. 239-256, 2001. doi:10.1207/S1532799XSSR0503_3 (a fluência de leitura em voz alta se relaciona fortemente com a compreensão nos anos iniciais)."
});

/* Habilidades ESSENCIAIS do 3º ano ("dez no básico"): recebem retomadas mais frequentes (no máximo a cada 4 a 6 semanas
   e em todas as semanas de revisão). As demais continuam todas nas atividades e são retomadas, em geral, uma vez.
   NÃO aparece na tela do professor (foco sutil). Mesmo critério do 1º e do 2º ano:
   1) as 5 críticas; 2) base da leitura, da escrita e do numeramento; 3) uma habilidade por área do regente que sustenta outras. */
window.ESSENCIAIS_3ANO = {
  criticas: ["EF03LP02", "EF03LP01", "EF35LP01", "EF03MA02", "EF03MA03"],
  base: ["EF35LP03", "EF35LP07", "EF35LP13", "EF03MA01", "EF03MA06", "EF03MA07"],
  area: { CI: ["EF03CI04"], HI: ["EF03HI05"], GE: ["EF03GE07"], ER: ["EF03ER01"] }
};

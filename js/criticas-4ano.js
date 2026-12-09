/* Habilidades CRÍTICAS do 4º ano: precisam estar consolidadas para que outras avancem (pré-requisitos).
   SUGESTÃO DO APP (inferência da equipe a partir de pesquisa), NÃO é texto oficial: o currículo de Mesquita
   e a BNCC não ligam os códigos entre si. O que é oficial: o texto das habilidades e a ordem dos bimestres
   (Deliberação CME 41/2022). Ver relatorio-4ano.md. Validar com a equipe pedagógica.
   Critério (o mesmo do 1º ao 3º ano): poucas e bem justificadas. Só entra quem tem (1) apoio forte na pesquisa e
   (2) habilidades do próprio 4º ano que dependem dela. "depende" cita habilidades do 3º ano (progressão).
   Formato: código: { porque, depende: [códigos], sustenta: [códigos], depois, nota, fontes: [chaves] } */
window.CRITICAS_4ANO = {
  EF35LP01: {
    porque: "No 4º ano a leitura passa a ser o caminho para estudar todas as disciplinas. Quem ainda lê devagar e com tropeços gasta a atenção decifrando e entende menos; a fluência em voz alta é um dos melhores indicadores da compreensão nesta idade.",
    depende: ["EF35LP01", "EF03LP02"],
    sustenta: ["EF35LP03", "EF35LP04", "EF35LP21", "EF35LP26", "EF04LP10", "EF04LP23"],
    depois: "5º ano: leitura autônoma de textos longos e de estudo, com mais gêneros.",
    nota: "No currículo do 4º ano ela aparece do 2º ao 4º bimestre. Em fevereiro, uma escuta rápida de leitura em voz alta mostra quem precisa de leitura repetida desde o começo.",
    fontes: ["fuchs01", "castles18"]
  },
  EF35LP04: {
    porque: "Inferir o que o texto não diz com todas as letras é o que separa ler palavras de compreender. A capacidade de fazer inferências explica parte da compreensão mesmo entre crianças que já leem bem as palavras.",
    depende: ["EF35LP04", "EF35LP03"],
    sustenta: ["EF35LP05", "EF35LP06", "EF35LP29", "EF35LP22", "EF04LP10"],
    nota: "Trabalhar inferência em voz alta (o professor mostra como pensa: 'o texto não diz, mas eu percebo porque...') em textos de todas as áreas.",
    fontes: ["cain04", "castles18"]
  },
  EF04LP01: {
    porque: "As regras de correspondência diretas e contextuais são a base do resto da ortografia do 4º ano (acentuação, sufixos, concordância na escrita). Quem as domina escreve com menos erros e consegue revisar o próprio texto.",
    depende: ["EF03LP01", "EF03LP02"],
    sustenta: ["EF04LP02", "EF04LP04", "EF04LP08", "EF35LP07"],
    depois: "5º ano: regularidades morfológicas e acentuação mais ampla.",
    fontes: ["ehri14", "castles18"]
  },
  EF04MA02: {
    porque: "Compor e decompor números até as dezenas de milhar é o valor posicional em ação: é o que dá sentido aos algoritmos, à estimativa e, no fim do ano, aos décimos e centésimos.",
    depende: ["EF03MA02", "EF03MA01"],
    sustenta: ["EF04MA01", "EF04MA03", "EF04MA05", "EF04MA07", "EF04MA10"],
    depois: "5º ano: números até centenas de milhar e números decimais.",
    nota: "No currículo ela está no 1º bimestre; o app a retoma ao longo do ano porque os algoritmos e os decimais dependem dela.",
    fontes: ["moeller11", "geary11"]
  },
  EF04MA06: {
    porque: "Entender a multiplicação (parcelas iguais, arrumação retangular, proporção) e ter os fatos de memória libera a atenção para os problemas. A divisão, os múltiplos e a contagem do 4º ano se apoiam nela.",
    depende: ["EF03MA03", "EF03MA07"],
    sustenta: ["EF04MA07", "EF04MA08", "EF04MA11", "EF04MA04", "EF04MA21"],
    fontes: ["geary11"]
  },
  EF04MA09: {
    porque: "Frações unitárias são a porta de entrada dos números racionais. O conhecimento de frações no começo do Fundamental prevê o desempenho em Matemática anos depois, mesmo considerando outros fatores.",
    depende: ["EF03MA09"],
    sustenta: ["EF04MA10"],
    depois: "5º ano: frações equivalentes, comparação e decimais.",
    nota: "Ela só aparece no 4º bimestre do currículo; como é a base do 5º ano, o app a retoma em dezembro e na revisão do ano.",
    fontes: ["siegler12", "geary11"]
  }
};

/* Fontes novas do 4º ano (somam-se às dos outros anos em FONTES_CRITICAS). Revisadas por pares, DOI conferido em 09/12/2026. */
Object.assign(window.FONTES_CRITICAS = window.FONTES_CRITICAS || {}, {
  cain04: "CAIN, K.; OAKHILL, J.; BRYANT, P. Children's reading comprehension ability: concurrent prediction by working memory, verbal ability, and component skills. Journal of Educational Psychology, v. 96, n. 1, p. 31-42, 2004. doi:10.1037/0022-0663.96.1.31 (a habilidade de fazer inferências explica parte da compreensão além da leitura de palavras).",
  siegler12: "SIEGLER, R. S. et al. Early predictors of high school mathematics achievement. Psychological Science, v. 23, n. 7, p. 691-697, 2012. doi:10.1177/0956797612440101 (o conhecimento de frações e de divisão no fim dos anos iniciais prevê o desempenho em Matemática no ensino médio)."
});

/* Habilidades ESSENCIAIS do 4º ano ("dez no básico"): recebem retomadas mais frequentes (no máximo a cada 4 a 6 semanas
   e em todas as semanas de revisão). As demais continuam todas nas atividades e são retomadas, em geral, uma vez.
   NÃO aparece na tela do professor (foco sutil). Mesmo critério dos outros anos:
   1) as críticas; 2) base da leitura, da escrita e do numeramento; 3) uma habilidade por área do regente que sustenta outras. */
window.ESSENCIAIS_4ANO = {
  criticas: ["EF35LP01", "EF35LP04", "EF04LP01", "EF04MA02", "EF04MA06", "EF04MA09"],
  base: ["EF35LP03", "EF35LP07", "EF35LP13", "EF04LP05", "EF04MA01", "EF04MA03", "EF04MA07"],
  area: { CI: ["EF04CI04"], HI: ["EF04HI01"], GE: ["EF04GE09"], ER: ["EF04ER02"] }
};

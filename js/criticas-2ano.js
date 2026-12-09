/* Habilidades CRÍTICAS do 2º ano: precisam estar consolidadas para que outras avancem (pré-requisitos).
   SUGESTÃO DO APP (inferência da equipe a partir de pesquisa), NÃO é texto oficial: o currículo de Mesquita
   e a BNCC não ligam os códigos entre si. O que é oficial: o texto das habilidades e a ordem dos bimestres
   (Deliberação CME 41/2022). Ver relatorio-2ano.md. Validar com a equipe pedagógica.
   Critério (o mesmo do 1º ano): poucas e bem justificadas. Só entra quem tem (1) apoio forte na pesquisa e
   (2) habilidades do próprio 2º ano que dependem dela. "depende" pode citar habilidades do 1º ano (progressão).
   Formato: código: { porque, depende: [códigos], sustenta: [códigos], depois, nota, fontes: [chaves] } */
window.CRITICAS_2ANO = {
  EF12LP01: {
    porque: "Ler palavras novas decodificando com precisão é o que permite à criança ler sozinha. Cada palavra decodificada com atenção às letras vai sendo guardada na memória e passa a ser reconhecida de uma vez; é isso que libera a atenção para entender o texto.",
    depende: ["EF01LP08", "EF01LP02"],
    sustenta: ["EF02LP12", "EF02LP26", "EF12LP17", "EF12LP04", "EF02LP03"],
    depois: "3º ano: fluência de leitura (ler com ritmo e precisão) e compreensão de textos mais longos.",
    nota: "Continua a alfabetização do 1º ano (EF01LP08 e EF01LP02 são a base). Vale fazer a sondagem de leitura de palavras logo em fevereiro.",
    fontes: ["ehri14", "castles18", "seymour03"]
  },
  EF02LP03: {
    porque: "As correspondências regulares (f/v, t/d, p/b; c/qu; o e e no fim das palavras) são as regras mais estáveis da ortografia. Dominá-las é o primeiro passo para escrever sem trocar letras e para ler palavras novas com segurança.",
    depende: ["EF01LP07", "EF01LP08"],
    sustenta: ["EF02LP01", "EF02LP05", "EF02LP04"],
    fontes: ["ehri14", "castles18"]
  },
  EF02LP04: {
    porque: "No 1º ano a criança costuma ler e escrever bem as sílabas simples (consoante + vogal). Sílabas com mais consoantes (CVC como 'por', CCV como 'pra') são uma dificuldade conhecida do começo da leitura; sem elas, a criança 'pula' letras e a leitura trava.",
    depende: ["EF01LP08", "EF01LP09"],
    sustenta: ["EF02LP01", "EF02LP08", "EF12LP01"],
    nota: "No currículo de Mesquita ela aparece no 1º, 3º e 4º bimestres; o app a mantém nas retomadas também no 2º.",
    fontes: ["seymour03", "ehri14"]
  },
  EF02MA01: {
    porque: "Entender que o valor do algarismo depende da posição (no 34 o 3 vale 30) é a base do sistema de numeração decimal. Sem isso, a criança compara números pela aparência e não consegue calcular com dezenas.",
    depende: ["EF01MA07", "EF01MA05"],
    sustenta: ["EF02MA04", "EF02MA06", "EF02MA09", "EF02MA02"],
    depois: "3º ano: números até a unidade de milhar e cálculo com reagrupamento.",
    fontes: ["moeller11", "clements"]
  },
  EF02MA04: {
    porque: "Compor e decompor números (35 = 30 + 5 = 20 + 15) é o que permite calcular por partes, em vez de contar de um em um, e é o que dá sentido ao 'vai um' e ao 'empresta' mais tarde.",
    depende: ["EF02MA01", "EF01MA07"],
    sustenta: ["EF02MA06", "EF02MA05", "EF02MA08"],
    nota: "No currículo ela aparece só no 1º bimestre; o próprio documento volta a pedir composição e decomposição no 3º e 4º bimestres (junto de EF02MA08).",
    fontes: ["moeller11", "geary11"]
  },
  EF02MA05: {
    porque: "Saber os fatos básicos da adição e da subtração de memória (e não só contando nos dedos) libera a atenção para resolver problemas. Recuperar fatos da memória no começo do Fundamental está ligado ao crescimento em Matemática nos anos seguintes.",
    depende: ["EF01MA06", "EF02MA04"],
    sustenta: ["EF02MA06", "EF02MA07", "EF02MA08"],
    fontes: ["geary11", "clements"]
  }
};

/* Fontes novas do 2º ano (somam-se às do 1º ano em FONTES_CRITICAS). Todas revisadas por pares, com DOI conferido em 04/12/2026. */
Object.assign(window.FONTES_CRITICAS = window.FONTES_CRITICAS || {}, {
  ehri14: "EHRI, L. C. Orthographic mapping in the acquisition of sight word reading, spelling memory, and vocabulary learning. Scientific Studies of Reading, v. 18, n. 1, p. 5-21, 2014. doi:10.1080/10888438.2013.819356",
  castles18: "CASTLES, A.; RASTLE, K.; NATION, K. Ending the reading wars: reading acquisition from novice to expert. Psychological Science in the Public Interest, v. 19, n. 1, p. 5-51, 2018. doi:10.1177/1529100618772271",
  seymour03: "SEYMOUR, P. H. K.; ARO, M.; ERSKINE, J. M. Foundation literacy acquisition in European orthographies. British Journal of Psychology, v. 94, n. 2, p. 143-174, 2003. doi:10.1348/000712603321661859 (o português está entre as ortografias com aquisição inicial mais lenta; a complexidade das sílabas pesa sobretudo na decodificação).",
  moeller11: "MOELLER, K.; PIXNER, S.; ZUBER, J.; KAUFMANN, L.; NUERK, H.-C. Early place-value understanding as a precursor for later arithmetic performance: a longitudinal study on numerical development. Research in Developmental Disabilities, v. 32, n. 5, p. 1837-1851, 2011. doi:10.1016/j.ridd.2011.03.012 (o valor posicional no 1º ano previu o desempenho em adição no 3º).",
  geary11: "GEARY, D. C. Cognitive predictors of achievement growth in mathematics: a 5-year longitudinal study. Developmental Psychology, v. 47, n. 6, p. 1539-1552, 2011. doi:10.1037/a0025510 (conhecimento do sistema numérico e recuperação de fatos de adição no 1º ano previram o crescimento em Matemática)."
});

/* Habilidades ESSENCIAIS do 2º ano ("dez no básico"): recebem retomadas mais frequentes (no máximo a cada 4 a 6 semanas
   e em todas as semanas de revisão). As demais continuam todas nas atividades e são retomadas, em geral, uma vez.
   NÃO aparece na tela do professor (foco sutil). Mesmo critério do 1º ano (relatório §4):
   1) as 6 críticas; 2) base da alfabetização e do numeramento; 3) uma habilidade por área do regente que sustenta outras. */
window.ESSENCIAIS_2ANO = {
  criticas: ["EF12LP01", "EF02LP03", "EF02LP04", "EF02MA01", "EF02MA04", "EF02MA05"],
  base: ["EF02LP01", "EF02LP08", "EF02LP26", "EF02MA06", "EF02MA07", "EF02MA12"],
  area: { CI: ["EF02CI04"], HI: ["EF02HI06"], GE: ["EF02GE10"], ER: ["EF02ER01"] }
};

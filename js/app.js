/* Sistema Mesquita – Planejamento. Funciona offline; os dados ficam só no aparelho (localStorage).
   Navegação por endereço (#/...), para o botão Voltar do celular funcionar:
   #/                     escolha do segmento (primeira tela)
   #/seg/iniciais         escolha do ano
   #/seg/iniciais/1       habilidades do 1º ano
   #/planejar  #/planos  #/sobre */
(function () {
  "use strict";
  const VERSAO_APP = "0.36";

  /* ---------- Segmentos e anos ---------- */
  // Para incluir um ano novo: carregar o arquivo de dados dele e preencher "dados" abaixo.
  const ETAPAS = [
    { id: "infantil", sigla: "EI", nome: "Educação Infantil", desc: "Creche e pré-escola", anos: [] },
    { id: "iniciais", sigla: "AI", nome: "Anos Iniciais", desc: "1º ao 5º ano",
      anos: [["1", "1º ano"], ["2", "2º ano"], ["3", "3º ano"], ["4", "4º ano"], ["5", "5º ano"]] },
    { id: "finais", sigla: "AF", nome: "Anos Finais", desc: "6º ao 9º ano",
      anos: [["6", "6º ano"], ["7", "7º ano"], ["8", "8º ano"], ["9", "9º ano"]] },
    { id: "eja", sigla: "EJA", nome: "EJA", desc: "Jovens e adultos", anos: [] }
  ];
  const PROGRAMAS = [
    { id: "avanca", nome: "Avança Mesquita", desc: "Classe de aceleração · 3º ao 5º ano", anos: [] },
    { id: "resgate", nome: "Resgate", desc: "", anos: [] },
    { id: "pretecnico", nome: "Pré-técnico", desc: "", anos: [] },
    { id: "prevestibular", nome: "Pré-vestibular", desc: "", anos: [] }
  ];
  const SEGS = {};
  [...ETAPAS, ...PROGRAMAS].forEach(s => SEGS[s.id] = s);

  /* Cada ano traz os próprios arquivos (dados, ERER/Computação, explicações, pontes, críticas, propostas, rotina e materiais).
     Para incluir um ano novo: criar os arquivos js/*-Nano.js, carregá-los em fonte/index-modelo.html e acrescentar aqui. */
  const anoDados = n => window["HABILIDADES_" + n + "ANO"] && { habs: window["HABILIDADES_" + n + "ANO"],
    integ: window[n === 1 ? "HABILIDADES_INTEGRADAS" : "HABILIDADES_INTEGRADAS_" + n + "ANO"] || [], crit: window["CRITICAS_" + n + "ANO"] || {},
    mapa: window["MAPA_ANO_" + n + "ANO"] || [], prop: window["PROPOSTAS_" + n + "ANO"] || {}, semana: window["SEMANA_" + n + "ANO"] || {},
    pontes: window["PONTES_" + n + "ANO"] || {}, expl: window["EXPLICACOES_" + n + "ANO"] || {}, topicos: window["TOPICOS_OFICIAIS_" + n + "ANO"] || {},
    mat: window["MATERIAIS_" + n + "ANO"] || [] };
  const DADOS = {};
  [1, 2, 3, 4, 5].forEach(n => { const d = anoDados(n); if (d) DADOS["iniciais/" + n] = d; });
  const temDados = (seg, ano) => !!DADOS[seg + "/" + ano];
  const segDisponivel = s => s.anos.some(([a]) => temDados(s.id, a));
  const nomeAno = (seg, ano) => { const s = SEGS[seg]; const a = s && s.anos.find(x => x[0] === ano); return a ? a[1] : ""; };

  /* Códigos como EF12LP01, EF15AR01 e EF12EF01 valem para mais de um ano, com bimestres diferentes:
     TODAS[id] procura primeiro no ano em uso (ctxAtual) e depois nos outros anos. */
  const IDX = {}, BASE = {};
  Object.entries(DADOS).forEach(([k, d]) => { IDX[k] = {}; [...d.habs, ...d.integ].forEach(h => { IDX[k][h.id] = h; if (!BASE[h.id]) BASE[h.id] = h; }); });
  const TODAS = new Proxy(BASE, { get: (b, id) => { const c = IDX[ctxAtual()]; return (c && c[id]) || b[id]; } });
  const dadoCtx = () => DADOS[ctxAtual()] || DADOS[Object.keys(DADOS)[0]];

  const COMP = { LP: "Língua Portuguesa", MA: "Matemática", CI: "Ciências", HI: "História", GE: "Geografia",
    AR: "Arte", EF: "Educação Física", ER: "Ensino Religioso", CO: "Computação", ERER: "ERER" };
  const COMP_CURTO = { LP: "Português", MA: "Matemática", CI: "Ciências", HI: "História", GE: "Geografia",
    AR: "Arte", EF: "Ed. Física", ER: "Ens. Religioso" };
  const CHAVE = "sm-planejamento-v1";

  const vazioPlano = () => ({ id: null, seg: "", ano: "", turmaId: null, proposta: null, atividades: [], escola: "", turma: "", professor: "", periodo: "", bimestre: "", tema: "",
    objetivos: "", metodologia: "", recursos: "", avaliacao: "", observacoes: "", habilidades: [], criado: null, alterado: null });
  const filtroVazio = () => ({ bim: "todos", origem: "todas", q: "" });

  let st = carregar();
  function carregar() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
    if (!s || !s.plano) s = { plano: vazioPlano(), planos: [], perfil: { escola: "", professor: "" } };
    s.filtros = s.filtros || {};
    s.andamento = s.andamento || {};
    s.turmas = s.turmas || []; s.turmaAtiva = s.turmaAtiva || {};
    // v0.6 guardava o andamento por ano ("iniciais/1"); agora é por turma
    Object.keys(s.andamento).filter(k => k.includes("/")).forEach(k => {
      const [seg, ano] = k.split("/"); const t = { id: "t" + Date.now() + Math.floor(Math.random() * 1000), nome: "Minha turma", seg, ano };
      s.turmas.push(t); s.andamento[t.id] = s.andamento[k]; delete s.andamento[k]; s.turmaAtiva[k] = t.id;
      [s.plano, ...s.planos].forEach(p => { if (p.seg === seg && p.ano === ano && !p.turmaId) p.turmaId = t.id; });
    });
    try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch (e) {}
    delete s.filtro;
    // v0.18: atividades já marcadas (realizada / em desenvolvimento) levam as habilidades "não iniciadas" da turma para "em desenvolvimento"
    s.planos.forEach(p => { if (!p.turmaId || !s.turmas.some(t => t.id === p.turmaId)) return; const reg = s.andamento[p.turmaId] = s.andamento[p.turmaId] || {};
      (p.atividades || []).forEach(a => { if (a.sit !== "ok" && a.sit !== "dev") return; (a.habs || []).forEach(id => { if ((p.habilidades || []).includes(id) && !(reg[id] && reg[id].s)) reg[id] = { s: 1, d: a.sitD || "", obs: (reg[id] || {}).obs || "" }; }); }); });
    try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch (e) {}
    // planos da versão 0.1 eram todos do 1º ano
    [s.plano, ...s.planos].forEach(p => { if (!p.seg && p.habilidades && p.habilidades.length) { p.seg = "iniciais"; p.ano = "1"; } });
    return s;
  }
  function salvar() {
    idxSujo = true;
    autoGuardar();
    try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {}
    atualizarContador();
  }

  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sem = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  function aviso(msg) {
    const a = $("#aviso"); a.textContent = msg; a.classList.add("show");
    clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove("show"), 2200);
  }
  function atualizarContador() {
    const c = $("#contador"); const n = st.plano.habilidades.length;
    c.textContent = n; c.hidden = n === 0;
  }
  const temSel = id => st.plano.habilidades.includes(id);
  let rotaAtual = { seg: "", ano: "" };
  function alternar(id) {
    const p = st.plano, l = p.habilidades;
    const i = l.indexOf(id);
    if (i >= 0) { l.splice(i, 1); aviso(id + " saiu do plano"); }
    else {
      if (!l.length && rotaAtual.seg) {
        p.seg = rotaAtual.seg; p.ano = rotaAtual.ano;
        const t = turmaPorId(turmaDoAno(p.seg + "/" + p.ano)); if (t && !p.turmaId) { p.turmaId = t.id; p.turma = t.nome; }
      }
      l.push(id); aviso(id + " foi para o plano · veja em Meus planos");
    }
    salvar();
  }

  /* ---------- Habilidades críticas e andamento (sugestão do app) ----------
     Andamento: um registro por ano neste aparelho (suposição: o professor acompanha uma turma por ano).
     st.andamento["iniciais/1"]["EF01LP08"] = { s: 1 | 2, d: "2026-12-04", obs: "" }  (sem registro = não iniciada) */
  const ESTADOS = [["Não iniciada", "s0"], ["Em desenvolvimento", "s1"], ["Desenvolvida", "s2"]];
  /* Situação de cada atividade de um plano (v0.15): a.sit = "ok" | "dev" | "nao" (sem valor = ainda não marcada). */
  const SIT = { ok: ["Realizada", "✓"], dev: ["Em desenvolvimento", "…"], nao: ["Não desenvolvida", "✕"] };
  const SIT_PLANO = { ok: "Cumprido", dev: "Em andamento", parte: "Cumprido em parte", nao: "Não cumprido", sem: "Ainda não marcado" };
  function cumprimento(p) {
    const at = p.atividades || [], n = { ok: 0, dev: 0, nao: 0, sem: 0 };
    at.forEach(a => n[SIT[a.sit] ? a.sit : "sem"]++);
    const marc = n.ok + n.dev + n.nao;
    let s = "sem";
    if (at.length && n.ok === at.length) s = "ok";
    else if (at.length && !n.sem && !n.dev) s = n.ok ? "parte" : "nao";
    else if (marc) s = "dev";
    return { n, s, total: at.length, marc };
  }
  const chipPlano = p => { const c = cumprimento(p); return c.total ? `<span class="sit-plano sp-${c.s}">${SIT_PLANO[c.s]}</span>` : ""; };
  const barraCump = c => !c.total ? "" : `<div class="cump"><div class="cump-barra" aria-hidden="true">${["ok", "dev", "nao"].map(k => c.n[k] ? `<span class="cb-${k}" style="width:${100 * c.n[k] / c.total}%"></span>` : "").join("")}</div>
    <div class="cump-tx">${["ok", "dev", "nao"].filter(k => c.n[k]).map(k => `<span class="sit-tx st-${k}">${SIT[k][1]} ${c.n[k]} ${SIT[k][0].toLowerCase()}${c.n[k] > 1 ? (k === "dev" ? "" : "s") : ""}</span>`).join("")}${c.n.sem ? `<span class="sit-tx st-sem">${c.n.sem} sem marcar</span>` : ""}</div></div>`;
  const FONTES = window.FONTES_CRITICAS || {};
  const ctxAtual = () => rotaAtual.seg ? rotaAtual.seg + "/" + rotaAtual.ano
    : st.plano.seg ? st.plano.seg + "/" + st.plano.ano : Object.keys(DADOS)[0];
  const critDe = () => (DADOS[ctxAtual()] || {}).crit || {};
  const ehCritica = id => !!critDe()[id];
  // habilidades críticas que sustentam uma habilidade (mapa reverso de "sustenta")
  const apoiosDe = id => Object.keys(critDe()).filter(c => critDe()[c].sustenta.includes(id));
  /* Turmas: cada uma com segmento/ano, andamento e planos próprios. */
  const turmaPorId = id => st.turmas.find(t => t.id === id);
  const turmasDoAno = ctx => st.turmas.filter(t => t.seg + "/" + t.ano === ctx);
  function turmaDoAno(ctx) {
    const ts = turmasDoAno(ctx); let id = st.turmaAtiva[ctx];
    if (!ts.some(t => t.id === id)) id = ts.length ? ts[0].id : null;
    return id;
  }
  function turmaId() {
    if (location.hash.startsWith("#/planejar") && st.plano.turmaId && turmaPorId(st.plano.turmaId)) return st.plano.turmaId;
    return turmaDoAno(ctxAtual());
  }
  function criarTurma(nome, seg, ano) {
    const t = { id: "t" + Date.now(), nome: nome || "Minha turma", seg, ano };
    st.turmas.push(t); st.turmaAtiva[seg + "/" + ano] = t.id; salvar(); return t;
  }
  function garantirTurma() {
    let t = turmaId(); if (t) return t;
    const [seg, ano] = ctxAtual().split("/");
    t = criarTurma("Minha turma", seg, ano).id;
    setTimeout(() => aviso("Criamos “Minha turma”. Mude o nome em Minhas turmas."), 2300);
    return t;
  }
  const nomeTurma = id => (turmaPorId(id) || {}).nome || "";
  /* Seletor de turma (v0.19): botões visíveis, sem lista escondida. Usado nas habilidades, nas propostas e no plano. */
  function chipsTurma(ctx, atual, alvo) {
    const ts = turmasDoAno(ctx);
    return `<div class="turma-chips" role="group" aria-label="Turma"><span class="tc-rot">Turma</span>${ts.map(t => `<button class="tc ${t.id === atual ? "on" : ""}" data-tchip="${t.id}" data-alvo="${alvo}" aria-pressed="${t.id === atual}">${esc(t.nome)}</button>`).join("")}<button class="tc tc-nova" data-tchip="__nova" data-ctx="${ctx}">+ ${ts.length ? "Nova" : "Criar turma"}</button></div>`;
  }
  const barraTurma = (seg, ano) => chipsTurma(seg + "/" + ano, turmaDoAno(seg + "/" + ano), "ctx:" + seg + "/" + ano);
  let turmaNovaPre = "";
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-tchip]"); if (!b) return;
    e.stopPropagation();
    const v = b.dataset.tchip;
    if (v === "__nova") { turmaNovaPre = b.dataset.ctx; return ir("#/turmas"); }
    const alvo = b.dataset.alvo;
    if (alvo === "plano") return trocarTurmaPlano(v);
    const ctx = alvo.slice(4); st.turmaAtiva[ctx] = v; salvar(); aviso("Turma " + nomeTurma(v)); const y = window.scrollY; rotear(); window.scrollTo(0, y);
  }, true);
  const regAnd = id => { const t = turmaId(); return ((t && st.andamento[t]) || {})[id] || { s: 0 }; };
  const estado = id => regAnd(id).s || 0;
  function marcar(id, v) {
    const c = garantirTurma(); const a = st.andamento[c] = st.andamento[c] || {};
    const ant = a[id] || {};
    if (!+v && !ant.obs) delete a[id];
    else a[id] = { s: +v, d: new Date().toISOString().slice(0, 10), obs: ant.obs || "" };
    salvar();
  }
  const dtCurta = d => d ? d.slice(8, 10) + "/" + d.slice(5, 7) : "";
  const bolinha = id => { const e = estado(id); return `<span class="dot ${ESTADOS[e][1]}" title="${ESTADOS[e][0]}" aria-label="${ESTADOS[e][0]}"></span>`; };
  const linhaDep = id => { const x = TODAS[id]; if (!x) return "";
    return `<div class="dep">${bolinha(id)}<span><b>${id}</b>${ehCritica(id) ? ` <span class="tag CRIT">Crítica</span>` : ""} ${esc(x.texto.length > 110 ? x.texto.slice(0, 107) + "…" : x.texto)}</span></div>`; };
  const ESPEC = { AR: "Arte", EF: "Ed. Física" };
  const DIA_LONGO = { Seg: "Segunda", Ter: "Terça", Qua: "Quarta", Qui: "Quinta", Sex: "Sexta" };
  const blocoRotina = () => { const r = dadoCtx().semana.rotina; if (!r) return "";
    return `<p class="peq">${esc(r.suposicao)}</p>${r.integral ? `<p class="peq">${esc(r.integral)}</p>` : ""}<div class="dep-tit">Todo dia</div><ul class="prop-ul">${r.todoDia.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="dep-tit">Na semana</div><ul class="prop-ul">${r.semana.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <p class="peq">Cada atividade traz um dia sugerido; mude à vontade, mantendo as disciplinas distribuídas.</p><span class="selo-fonte sugestao">Sugestão do app</span>`; };
  const blocoRevisao = () => { const r = dadoCtx().semana.principios; if (!r) return "";
    return `<p class="peq">Só artigos científicos revisados por pares. Em cada item: <b>o que a pesquisa encontrou</b> e <b>o que o app fez com isso</b> (decisão da equipe do app).</p>` +
      r.map(x => `<div class="conexao"><b>${esc(x.titulo)}</b><p><b>Pesquisa:</b> ${esc(x.achado)}</p><p><b>No app:</b> ${esc(x.noApp)}</p>${listaFontes(x.fontes)}</div>`).join(""); };
  const listaFontes = ks => ks.length ? `<details class="fontes"><summary>Fontes consultadas</summary><ol>${ks.map(k => `<li>${esc(FONTES[k] || k)}</li>`).join("")}</ol></details>` : "";

  function blocoCritico(h) {
    const c = critDe()[h.id];
    if (c) {
      return `<div class="exp-bloco crit"><b>Habilidade crítica</b><p>${esc(c.porque)}</p>
        ${c.depende.length ? `<div class="dep-tit">Depende de</div>${c.depende.map(linhaDep).join("")}` : ""}
        ${c.sustenta.length ? `<div class="dep-tit">Sustenta</div>${c.sustenta.map(linhaDep).join("")}` : ""}
        ${c.depois ? `<div class="dep-tit">E depois</div><p class="peq">${esc(c.depois)}</p>` : ""}
        ${c.nota ? `<p class="crit-nota">${esc(c.nota)}</p>` : ""}
        <div class="selo-fonte sugestao">Sugestão do app · inferência a partir de pesquisa, validar com a equipe pedagógica</div>
        ${listaFontes(c.fontes)}</div>`;
    }
    const ap = apoiosDe(h.id);
    if (!ap.length) return "";
    return `<div class="exp-bloco crit"><b>Depende de habilidade crítica</b>${ap.map(linhaDep).join("")}
      <div class="selo-fonte sugestao">Sugestão do app · validar com a equipe pedagógica</div></div>`;
  }

  const andAbertos = new Set();
  function painelAndamento(h) {
    const r = regAnd(h.id), e = r.s || 0;
    return `<div class="andam-painel" role="group" aria-label="Andamento de ${h.id}">
      <div class="and-tit">Como está esta habilidade${turmaId() ? " na turma " + esc(nomeTurma(turmaId())) : " com a turma"}?</div>
      <div class="seg-ctl and-ctl">${ESTADOS.map(([t, cls], i) => `<button class="${cls} ${e === i ? "on" : ""}" data-ands="${h.id}" data-v="${i}"><span class="dot ${cls}"></span>${t}</button>`).join("")}</div>
      <label class="and-obs">Observação (opcional)<input data-obs="${h.id}" value="${esc(r.obs || "")}" placeholder="Ex.: 5 crianças ainda precisam de apoio"></label>
      ${r.d ? `<div class="and-data">Marcado em ${r.d.split("-").reverse().join("/")}</div>` : ""}</div>`;
  }

  /* ---------- Pontes ERER + Computação (sugestões do app) ---------- */
  function pontes(h) {
    if (h.comp === "CO" || h.comp === "ERER") return null;
    const t = dadoCtx().pontes[h.id];   // tabela revisada à mão, por ano (js/pontes-Nano.js)
    // ligação citada pelo próprio currículo integrado (campo "liga" da habilidade ERER/Computação): oficial
    const ofi = dadoCtx().integ.filter(x => (x.liga || []).includes(h.id)).map(x => x.id);
    if (!t && !ofi.length) return null;
    const [co, erer0, ideia] = t || [[], [], ""];
    const erer = [...new Set([...ofi, ...erer0])];
    if (!co.length && !erer.length) return { co, erer, ofi, ideias: [], vazia: true };
    return { co, erer, ofi, ideias: ideia ? [ideia] : [] };
  }

  /* ---------- Cartão de habilidade (com botão Expandir) ---------- */
  // explicações por ano; códigos comuns a dois anos (EF12, EF15) usam a do outro ano quando o ano em uso não tem
  const EXPL = new Proxy({}, { get: (_, id) => dadoCtx().expl[id] || Object.values(DADOS).map(d => d.expl[id]).find(Boolean) });
  const TOPICOS = new Proxy({}, { get: (_, id) => dadoCtx().topicos[id] });
  const expandidos = new Set();

  function painelExpandido(h, opts) {
    const tipo = h.comp === "CO" || h.comp === "ERER";
    const bloco = (t, v) => v ? `<div class="exp-bloco"><b>${t}</b><p>${esc(v)}</p></div>` : "";
    let txt = "";
    if (tipo) {
      txt = bloco("O que significa", h.explicacao) + bloco("Exemplos de atividade", h.exemplos) +
        (h.liga ? bloco("Ligação com a BNCC citada pelo documento", h.liga.map(i => i + (TODAS[i] ? " (" + TODAS[i].texto + ")" : "")).join(" · ")) : "") +
        `<div class="selo-fonte oficial">Texto oficial · Currículo integrado de Computação e ERER de Mesquita</div>`;
    } else if (EXPL[h.id]) {
      txt = bloco("O que significa", EXPL[h.id][0]) + bloco("Na sala de aula (exemplo)", EXPL[h.id][1]) +
        `<div class="selo-fonte sugestao">Sugestão do app · não é texto oficial, validar com a equipe pedagógica</div>`;
    } else {
      txt = `<div class="selo-fonte sugestao">Explicação ainda não disponível para esta habilidade.</div>`;
    }
    if (TOPICOS[h.id]) txt += bloco("Tópicos do currículo de Mesquita", TOPICOS[h.id]) +
      `<div class="selo-fonte oficial">Texto oficial · Tópicos do currículo de Ensino Religioso de Mesquita</div>`;
    txt += blocoCritico(h);
    const bim = h.bim ? (h.bim.length ? h.bim.map(b => b + "º").join(", ") + " bimestre" : "Todos os bimestres (sem divisão no documento)") : "";
    const ficha = tipo ? [["Eixo", h.eixo], ["Objeto de conhecimento", h.objeto], ["Fonte", "curriculoComputacaoERER.pdf"]]
      : [[h.comp === "LP" ? "Campo de atuação" : "Unidade temática", h.unidade], ["Prática de linguagem", h.pratica], ["Objeto de conhecimento", h.objeto], ["Bimestre", bim], ["Fonte", h.fonte]];
    txt += `<dl class="ficha">${ficha.filter(f => f[1]).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;
    const p = !opts.semPontes && pontes(h);
    if (p && p.vazia) {
      txt += `<div class="exp-bloco"><b>Integrar com ERER e Computação</b><p class="sem-ponte">Sem ponte direta com Computação ou ERER nesta habilidade.</p>
        <div class="selo-fonte sugestao">Revisão do app · validar com a equipe pedagógica</div></div>`;
    } else if (p) {
      const linha = (id, cls) => {
        const x = TODAS[id]; if (!x) return "";
        return `<div class="ponte ${cls}"><button class="mini ${temSel(id) ? "on" : ""}" data-add="${id}"><span>${temSel(id) ? "✓ " : "+ "}${id}</span></button><span class="d">${esc(x.texto)}${p.ofi.includes(id) ? `<span class="selo-fonte oficial">Ligação citada no Currículo integrado de Computação e ERER</span>` : ""}</span></div>`;
      };
      txt += `<div class="exp-bloco"><b>Integrar com ERER e Computação</b>
        ${p.erer.map(id => linha(id, "erer")).join("")}${p.co.map(id => linha(id, "co")).join("")}
        ${p.ideias.map(i => `<div class="ideia"><b>Ideia:</b> ${esc(i)}</div>`).join("")}
        <div class="selo-fonte sugestao">Ligações revisadas pelo app, uma a uma · sugestão, validar com a equipe pedagógica</div></div>`;
    }
    return `<div class="expandido">${txt}</div>`;
  }

  function cardHab(h, opts = {}) {
    const tipo = h.comp === "CO" ? "CO" : h.comp === "ERER" ? "ERER" : "";
    const tag = tipo ? `<span class="tag ${tipo}">${tipo === "CO" ? "Computação" : "ERER"}</span>`
      : h.origem !== "BNCC" ? `<span class="tag MESQ">${h.origem === "RJ" ? "RJ" : "Mesquita"}</span>` : "";
    const bim = h.bim ? (h.bim.length && h.bim.length < 4 ? h.bim.map(b => b + "º").join(", ") + " bim." : "todo o ano") : "";
    const meta = tipo ? esc(h.eixo) : [COMP[h.comp], bim].filter(Boolean).map(esc).join(" · ");
    const on = temSel(h.id), aberto = expandidos.has(h.id), e = estado(h.id), r = regAnd(h.id), andOn = andAbertos.has(h.id);
    const crit = ehCritica(h.id) ? `<span class="tag CRIT" title="Habilidade crítica: base para outras (sugestão do app)">Crítica</span>` : "";
    return `<article class="card ${tipo ? "t-" + tipo : ""} ${on ? "sel" : ""} e${e}" data-id="${h.id}" data-o="${opts.semPontes ? "s" : ""}">
      <div class="card-top"><div class="tx"><div class="cab"><span class="cod">${h.id}</span>${crit}${tag}</div>
        <div class="txt">${esc(h.texto)}</div><div class="meta">${meta}</div>${h.obs ? `<div class="meta">⚠ ${esc(h.obs)}</div>` : ""}</div>
        <button class="add ${on ? "on" : ""}" data-add="${h.id}" aria-label="${on ? "Tirar do planejamento" : "Levar ao planejamento"} ${h.id}" title="${on ? "Tirar do planejamento" : "Levar ao planejamento"}">${on ? "✓" : "+"}</button></div>
      <div class="card-pe"><button class="expandir ${aberto ? "on" : ""}" data-exp="${h.id}" aria-expanded="${aberto}">${aberto ? "Recolher" : "Expandir"}</button>
      <button class="andam ${ESTADOS[e][1]} ${andOn ? "on" : ""}" data-and="${h.id}" aria-expanded="${andOn}" title="Marcar o andamento com a turma"><span class="dot ${ESTADOS[e][1]}"></span>${ESTADOS[e][0]}${r.d && e ? `<small>${dtCurta(r.d)}</small>` : ""}</button></div>
      ${linhaAtiv(h.id)}
      ${andOn ? painelAndamento(h) : ""}
      ${aberto ? painelExpandido(h, opts) : ""}</article>`;
  }
  /* Atividades marcadas nos planos, por turma, para cada habilidade (v0.18). */
  let idxAtiv = null, idxChave = "";
  function indiceAtiv() {
    const ch = st.planos.length + ":" + (st.planos[0] || {}).alterado + ":" + JSON.stringify(st.planos.map(p => (p.atividades || []).map(a => a.sit || "").join(""))).length + st.planos.map(p => p.turmaId).join();
    if (idxAtiv && idxChave === ch && !idxSujo) return idxAtiv;
    idxAtiv = {}; idxChave = ch; idxSujo = false;
    st.planos.forEach(p => { if (!p.turmaId || !turmaPorId(p.turmaId)) return;
      (p.atividades || []).forEach(a => { if (!SIT[a.sit]) return; (a.habs || []).forEach(id => { if (!(p.habilidades || []).includes(id)) return;
        const t = (idxAtiv[id] = idxAtiv[id] || {})[p.turmaId] = idxAtiv[id][p.turmaId] || { ok: 0, dev: 0, nao: 0 }; t[a.sit]++; }); }); });
    return idxAtiv;
  }
  let idxSujo = true;
  function linhaAtiv(id) {
    const r = indiceAtiv()[id]; if (!r) return "";
    const atual = turmaId(), ord = Object.keys(r).sort((a, b) => (b === atual) - (a === atual));
    const tx = c => ["ok", "dev", "nao"].filter(k => c[k]).map(k => `<span class="st-${k} sit-tx">${SIT[k][1]} ${c[k]} ${SIT[k][0].toLowerCase()}${c[k] > 1 && k !== "dev" ? "s" : ""}</span>`).join(" ");
    return `<div class="hab-ativ"><span class="ha-rot">Nas atividades dos planos</span>${ord.map(t => `<span class="ha-t${t === atual ? " atual" : ""}"><b>${esc(nomeTurma(t))}</b> ${tx(r[t])}</span>`).join("")}</div>`;
  }
  function redesenharCards(id) {
    document.querySelectorAll(`.card[data-id="${id}"]`).forEach(card => {
      const t = document.createElement("div");
      t.innerHTML = cardHab(TODAS[id], { semPontes: card.dataset.o === "s" });
      card.replaceWith(t.firstElementChild);
    });
    document.querySelectorAll(`.dep .dot`).length && atualizarBolinhas();
  }
  function atualizarBolinhas() { // bolinhas de status nas listas "depende de / sustenta"
    document.querySelectorAll(".dep").forEach(d => { const id = d.querySelector("b")?.textContent; const dot = d.querySelector(".dot");
      if (id && dot) { const e = estado(id); dot.className = "dot " + ESTADOS[e][1]; dot.title = ESTADOS[e][0]; } });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-exp]");
    if (b) { const id = b.dataset.exp; if (expandidos.has(id)) expandidos.delete(id); else expandidos.add(id); return redesenharCards(id); }
    const a = e.target.closest("[data-and]");
    if (a) { const id = a.dataset.and; if (andAbertos.has(id)) andAbertos.delete(id); else andAbertos.add(id); return redesenharCards(id); }
    const s = e.target.closest("[data-ands]");
    if (s) {
      const id = s.dataset.ands; marcar(id, s.dataset.v); andAbertos.delete(id);
      aviso(id + ": " + ESTADOS[+s.dataset.v][0].toLowerCase());
      if (location.hash.startsWith("#/planejar")) { const y = window.scrollY; telas.planejar(); window.scrollTo(0, y); }
      else redesenharCards(id);
    }
  });
  document.addEventListener("change", e => {
    const o = e.target.closest("[data-obs]"); if (!o) return;
    const id = o.dataset.obs, c = garantirTurma(); const a = st.andamento[c] = st.andamento[c] || {};
    const v = o.value.trim();
    if (a[id]) a[id].obs = v; else if (v) a[id] = { s: 0, d: new Date().toISOString().slice(0, 10), obs: v };
    if (a[id] && !a[id].s && !a[id].obs) delete a[id];
    salvar(); aviso("Observação salva");
  });

  function cliqueAdd(e, redesenhar) {
    const a = e.target.closest("[data-add]");
    if (!a) return false;
    e.preventDefault();
    alternar(a.dataset.add);
    const y = window.scrollY;
    const abertos = [...document.querySelectorAll("details[open]")].map(d => d.closest("[data-id]")?.dataset.id).filter(Boolean);
    redesenhar();
    abertos.forEach(id => { const d = document.querySelector(`[data-id="${id}"] details`); if (d) d.open = true; });
    window.scrollTo(0, y);
    return true;
  }

  /* ---------- Telas ---------- */
  const telas = {};

  telas.segmentos = function () {
    const cartao = s => {
      const ok = segDisponivel(s);
      return `<button class="seg ${ok ? "" : "breve"}${st.ultimoCtx && st.ultimoCtx.split("/")[0] === s.id ? " atual" : ""}" data-seg="${s.id}">
        <span class="sigla">${s.sigla}</span>${ok ? "" : `<span class="selo">Em breve</span>`}
        <b>${esc(s.nome)}</b><small>${esc(s.desc)}</small></button>`;
    };
    const linha = s => {
      const ok = segDisponivel(s);
      return `<button class="item ${ok ? "" : "breve"}" data-seg="${s.id}"><span class="tx"><b>${esc(s.nome)}</b>${s.desc ? `<small>${esc(s.desc)}</small>` : ""}</span>
        ${ok ? `<span class="seta">›</span>` : `<span class="selo">Em breve</span>`}</button>`;
    };
    $("#tela").innerHTML = `
      <h1>O que você vai planejar?</h1>
      <p class="sub">Escolha o segmento.</p>
      <div class="grade">${ETAPAS.map(cartao).join("")}</div>
      <h2>Programas da rede</h2>
      <div class="lista">${PROGRAMAS.map(linha).join("")}</div>
      ${st.turmas.length ? "" : `<a class="item-solto" href="#/turmas">Tem mais de uma turma? <b>Cadastre suas turmas</b> para acompanhar cada uma.</a>`}`;
    $("#tela").onclick = e => {
      const b = e.target.closest("[data-seg]"); if (!b) return;
      const s = SEGS[b.dataset.seg];
      if (segDisponivel(s)) location.hash = "#/seg/" + s.id;
      else aviso(s.nome + ": em breve no app");
    };
  };

  telas.segmento = function (segId) {
    const s = SEGS[segId];
    if (!s) return ir("#/segmentos");
    $("#tela").innerHTML = `
      <h1>${esc(s.nome)}</h1>
      <p class="sub">Escolha o ano.</p>
      <div class="lista">${s.anos.map(([a, nome]) => {
        const d = DADOS[s.id + "/" + a];
        return d ? `<a class="item" href="#/seg/${s.id}/${a}"><span class="tx"><b>${nome}</b><small>${d.habs.length} habilidades + ERER e Computação</small></span><span class="seta">›</span></a>`
          : `<div class="item breve"><span class="tx"><b>${nome}</b></span><span class="selo">Em breve</span></div>`;
      }).join("")}</div>`;
    $("#tela").onclick = null;
  };

  /* ---------- Habilidades: 1) todas as disciplinas numa grade, 2) lista da disciplina ---------- */
  const DISC = [["LP", "Língua Portuguesa"], ["MA", "Matemática"], ["CI", "Ciências"], ["HI", "História"],
    ["GE", "Geografia"], ["AR", "Arte"], ["EF", "Educação Física"], ["ER", "Ensino Religioso"]];
  const buscaTxt = h => sem([h.id, h.texto, h.objeto, h.unidade, h.pratica, h.eixo].filter(Boolean).join(" "));
  let buscaGeral = "";

  telas.disciplinas = function (segId, ano) {
    const d = DADOS[segId + "/" + ano];
    if (!d) return ir("#/seg/" + segId);
    const base = "#/seg/" + segId + "/" + ano + "/";
    const n = c => d.habs.filter(h => h.comp === c).length;
    const and = st.andamento[turmaDoAno(segId + "/" + ano)] || {};
    const nProp = (d.mapa || []).filter(m => m.pronto).length;
    const nDes = c => d.habs.filter(h => h.comp === c && (and[h.id] || {}).s === 2).length;
    const nCrit = Object.keys(d.crit || {}).length;
    const critDes = Object.keys(d.crit || {}).filter(id => (and[id] || {}).s === 2).length;
    st.ultimoCtx = segId + "/" + ano;
    const bimAtual = () => { const m = new Date().getMonth(); return m <= 3 ? 1 : m <= 6 ? 2 : m <= 8 ? 3 : 4; };
    const b = st.anoBim = st.anoBim || bimAtual();
    const noBim = (h, x) => !h.bim || !h.bim.length || h.bim.includes(x);
    const nB = (c, x) => d.habs.filter(h => h.comp === c && noBim(h, x)).length;
    const tId = turmaDoAno(segId + "/" + ano), pAberto = st.plano.habilidades.length && st.plano.seg === segId && st.plano.ano === ano;
    $("#tela").innerHTML = `
      ${voltarPlano && st.plano.habilidades.length ? `<a class="voltar-plano" href="#/planejar">‹ Voltar ao plano${st.plano.tema ? ": " + esc(st.plano.tema) : ""}</a>` : ""}
      <a class="seg-atual" href="#/segmentos"><span><small>Segmento</small><b>${esc(SEGS[segId].nome)} · ${esc(nomeAno(segId, ano))}</b></span><span class="trocar-b">Mudar</span></a>
      <h1>Habilidades</h1>
      ${barraTurma(segId, ano)}
      <div class="dois-cam">
        ${nProp ? `<a class="btn bloco" href="${base}propostas">Usar o planejamento sugerido${tId ? " com a " + esc(nomeTurma(tId)) : ""}</a>` : ""}
        <button class="btn sec bloco" id="montar">Montar meu planejamento</button>
      </div>
      ${pAberto ? `<a class="item-solto" href="#/planejar">Seu plano aberto: <b>${esc(st.plano.tema || "sem tema")}</b> · ${st.plano.habilidades.length} habilidade(s) ›</a>` : ""}
      <h2>Todas as disciplinas por bimestre</h2>
      <div class="seg-ctl" role="group" aria-label="Bimestre">${[1, 2, 3, 4].map(x => `<button class="${b === x ? "on" : ""}" data-anobim="${x}">${x}º bim.</button>`).join("")}</div>
      <input class="busca busca-solta" type="search" placeholder="Buscar em todas as disciplinas" value="${esc(buscaGeral)}" aria-label="Buscar habilidade" style="margin-top:10px">
      <div id="corpo"></div>`;
    const corpo = () => {
      const q = sem(buscaGeral);
      if (q) {
        const r = [...d.habs, ...d.integ].filter(h => buscaTxt(h).includes(q));
        $("#corpo").innerHTML = `<div class="total">${r.length} habilidade(s) encontrada(s) em todas as disciplinas</div>` +
          (r.length ? r.map(h => cardHab(h)).join("") : `<div class="vazio">Nada encontrado para “${esc(buscaGeral)}”.</div>`);
        return;
      }
      const grupos = DISC.filter(([c]) => nB(c, b)).map(([c, nome]) => [c, nome, d.habs.filter(h => h.comp === c && noBim(h, b))]);
      const integB = d.integ.filter(h => noBim(h, b));
      $("#corpo").innerHTML = `
        <div class="grade-disc">${DISC.filter(([c]) => n(c)).map(([c, nome]) => `
          <a class="disc" href="#hb-${c}" data-pula="${c}"><span class="disc-sigla">${c}</span><b>${nome}</b><small>${nB(c, b)} no ${b}º bim. · ${n(c)} no ano${nDes(c) ? `<span class="ok-tx">${nDes(c)} ${nDes(c) > 1 ? "desenvolvidas" : "desenvolvida"}</span>` : ""}</small></a>`).join("")}</div>
        <div class="atalhos-hab">${nCrit ? `<a href="${base}CRIT">◆ Críticas (${critDes} de ${nCrit} desenvolvidas)</a>` : ""}<a href="${base}INTEG">+ ERER e Computação (${d.integ.length})</a></div>
        <p class="peq">Toque em <b>+</b> para levar a habilidade ao seu plano. Habilidades sem divisão por bimestre no currículo aparecem em todos.</p>
        ${grupos.map(([c, nome, hs]) => `<h3 class="hb-tit" id="hb-${c}"><span>${esc(nome)} · ${b}º bimestre (${hs.length})</span><a href="${base}${c}">ver só esta ›</a></h3>${hs.map(h => cardHab(h)).join("")}`).join("")}
        ${integB.length ? `<h3 class="hb-tit" id="hb-INTEG"><span>ERER e Computação (${integB.length})</span><a href="${base}INTEG">ver só esta ›</a></h3>${integB.map(h => cardHab(h)).join("")}` : ""}`;
    };
    $("#tela").onclick = e => {
      const bb = e.target.closest("[data-anobim]"); if (bb) { st.anoBim = +bb.dataset.anobim; salvar(); const y = window.scrollY; telas.disciplinas(segId, ano); window.scrollTo(0, y); return; }
      const pj = e.target.closest("[data-pula]"); if (pj) { e.preventDefault(); const al = document.getElementById("hb-" + pj.dataset.pula); if (al) al.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (e.target.id === "montar") { const al = document.querySelector(".hb-tit"); if (al) al.scrollIntoView({ behavior: "smooth", block: "start" }); aviso("Toque em + nas habilidades que quer trabalhar"); return; }
      cliqueAdd(e, corpo);
    };
    $(".busca").oninput = e => { buscaGeral = e.target.value; corpo(); };
    corpo();
    if (destaqueHab) { const id = destaqueHab; destaqueHab = ""; setTimeout(() => { const c = document.querySelector(`#corpo .card[data-id="${id}"]`); if (c) { c.scrollIntoView({ block: "start" }); c.classList.add("pisca-hab"); setTimeout(() => c.classList.remove("pisca-hab"), 2000); } }, 30); }
  };

  telas.habilidades = function (segId, ano, disc) {
    const d = DADOS[segId + "/" + ano];
    const nomeDisc = disc === "INTEG" ? "ERER e Computação" : disc === "CRIT" ? "Habilidades críticas" : (DISC.find(x => x[0] === disc) || [])[1];
    if (!d || !nomeDisc) return ir("#/seg/" + segId + "/" + ano);
    const chave = segId + "/" + ano + "/" + disc;
    const f = st.filtros[chave] = Object.assign({ bim: "todos", origem: "todas", q: "", crit: "todas" }, st.filtros[chave]);
    const integ = disc === "INTEG", soCrit = disc === "CRIT";
    const todas = integ ? d.integ : soCrit ? d.habs.filter(h => d.crit[h.id]) : d.habs.filter(h => h.comp === disc);
    const temCrit = !soCrit && todas.some(h => d.crit && d.crit[h.id]);
    const temBim = todas.some(h => h.bim && h.bim.length);
    const temOrigem = !integ && !soCrit && todas.some(h => h.origem !== "BNCC") && todas.some(h => h.origem === "BNCC");
    const seg = (grupo, itens) => `<div class="seg-ctl" role="group">${itens.map(([v, r]) =>
      `<button class="${f[grupo] === v ? "on" : ""}" data-f="${grupo}" data-v="${v}">${r}</button>`).join("")}</div>`;

    $("#tela").innerHTML = `
      <a class="voltar-link" href="#/seg/${segId}/${ano}">‹ Todas as disciplinas</a>
      <h1>${esc(nomeDisc)}</h1>
      ${barraTurma(segId, ano)}
      <p class="sub"><b>Expandir</b> explica · <b>+</b> leva ao plano · o botão de andamento marca como está com a turma.</p>
      ${soCrit ? `<div class="nota sup"><b>O que são:</b> habilidades que precisam estar consolidadas para que outras avancem. São poucas de propósito: só entram as que têm apoio forte na pesquisa e habilidades do próprio ${esc(nomeAno(segId, ano))} que dependem delas. Em Ciências, História, Geografia, Arte, Ed. Física e Ens. Religioso não marcamos nenhuma: ali as habilidades do ${esc(nomeAno(segId, ano))} ampliam repertório, sem uma cadeia forte de pré-requisitos.<br><span class="selo-fonte sugestao">Sugestão do app · validar com a equipe pedagógica</span></div>` : ""}
      <div class="filtros2">
        <input class="busca busca-solta" type="search" placeholder="Buscar nesta disciplina" value="${esc(f.q)}" aria-label="Buscar nesta disciplina">
        ${temBim ? `<div class="f-linha"><span class="rot">Bimestre</span>${seg("bim", [["todos", "Todos"], ["1", "1º"], ["2", "2º"], ["3", "3º"], ["4", "4º"]])}</div>` : ""}
        ${temOrigem ? `<div class="f-linha"><span class="rot">Origem</span>${seg("origem", [["todas", "Todas"], ["BNCC", "BNCC"], ["MESQ", "Mesquita / RJ"]])}</div>` : ""}
        ${temCrit ? `<div class="f-linha"><span class="rot">Mostrar</span>${seg("crit", [["todas", "Todas"], ["crit", "Críticas"]])}</div>` : ""}
      </div>
      <div class="total" id="total"></div>
      <div id="lista"></div>`;

    const redesenhar = () => telas.habilidades(segId, ano, disc);
    $("#tela").onclick = e => {
      const b = e.target.closest("[data-f]");
      if (b) { f[b.dataset.f] = b.dataset.v; salvar(); return redesenhar(); }
      cliqueAdd(e, lista);
    };
    $(".busca").oninput = e => { f.q = e.target.value; salvar(); lista(); };
    lista();

    function lista() {
      const q = sem(f.q);
      const r = todas.filter(h =>
        (f.bim === "todos" || !h.bim || !h.bim.length || h.bim.includes(+f.bim)) &&
        (f.origem === "todas" || (f.origem === "BNCC" ? h.origem === "BNCC" : h.origem !== "BNCC")) &&
        (!temCrit || f.crit !== "crit" || d.crit[h.id]) &&
        (!q || buscaTxt(h).includes(q)));
      $("#total").textContent = r.length + " de " + todas.length + " habilidades";
      const grupo = (c, t) => { const g = r.filter(h => h.comp === c); return g.length ? `<h2>${t}</h2>` + g.map(h => cardHab(h)).join("") : ""; };
      $("#lista").innerHTML = !r.length
        ? `<div class="vazio">Nenhuma habilidade com esses filtros.<br><button class="btn sec peq" id="limpar">Limpar filtros</button></div>`
        : integ ? grupo("ERER", "Relações Étnico-Raciais e Tecnologias") + grupo("CO", "Computação") +
          `<div class="nota">Base legal: Leis 10.639/2003 e 11.645/2008 (ERER); Complemento à BNCC – Computação (Parecer CNE/CEB 2/2022).</div>`
        : r.map(h => cardHab(h)).join("");
      const l = $("#limpar"); if (l) l.onclick = () => { st.filtros[chave] = { bim: "todos", origem: "todas", q: "", crit: "todas" }; salvar(); redesenhar(); };
    }
  };

  let abrirHabsPlano = false;
  document.addEventListener("toggle", e => {
    if (e.target.id === "habs-plano") abrirHabsPlano = e.target.open;
    if (e.target.dataset && e.target.dataset.ad !== undefined) { const i = +e.target.dataset.ad; if (e.target.open) ativAbertas.add(i); else ativAbertas.delete(i); }
  }, true);
  telas.planejar = function () {
    const p = st.plano;
    const sel = p.habilidades.map(id => TODAS[id]).filter(Boolean);
    const linkHabs = p.seg && temDados(p.seg, p.ano) ? `#/seg/${p.seg}/${p.ano}` : "#/segmentos";
    const ctx = [SEGS[p.seg]?.nome, nomeAno(p.seg, p.ano)].filter(Boolean).join(" · ");

    if (!sel.length) return ir("#/planos");

    const temErer = sel.some(h => h.comp === "ERER"), temCo = sel.some(h => h.comp === "CO");
    const sugest = {};
    sel.forEach(h => { const pp = pontes(h); if (pp) [...pp.erer, ...pp.co].forEach(id => { if (!temSel(id)) sugest[id] = (sugest[id] || 0) + 1; }); });
    const sugIds = Object.keys(sugest).filter(id => TODAS[id]).sort((a, b) => sugest[b] - sugest[a]);
    const ideias = [...new Set(sel.flatMap(h => (pontes(h) || { ideias: [] }).ideias))];
    // habilidades críticas que sustentam as do plano e ainda não estão marcadas como desenvolvidas
    const pend = {};
    sel.forEach(h => apoiosDe(h.id).forEach(c => { if (estado(c) !== 2 && c !== h.id) (pend[c] = pend[c] || []).push(h.id); }));
    const pendIds = Object.keys(pend);
    const alertaCrit = pendIds.length ? `<div class="alerta-crit"><b>Vale conferir antes</b>
      <p>Algumas habilidades deste plano se apoiam em habilidades críticas que ainda não estão marcadas como desenvolvidas com a turma.</p>
      ${pendIds.map(c => `<div class="pend">${bolinha(c)}<span><b>${c}</b> · ${ESTADOS[estado(c)][0].toLowerCase()}<br><small>sustenta ${pend[c].join(", ")} deste plano</small></span>
        ${temSel(c) ? `<span class="peq-ok">no plano ✓</span>` : `<button class="mini" data-add="${c}"><span>+ ${c}</span></button>`}</div>`).join("")}
      <p class="peq">Uma ideia é retomá-las junto, com atividades curtas. Se a turma já domina, é só marcar como <b>Desenvolvida</b> no cartão da habilidade.</p>
      <span class="selo-fonte sugestao">Sugestão do app</span></div>` : "";
    const campo = (k, rot, tipo = "input", cls = "", ph = "") => tipo === "textarea"
      ? `<label class="${cls}">${rot}<textarea data-k="${k}" placeholder="${ph}">${esc(p[k])}</textarea></label>`
      : `<label class="${cls}">${rot}<input data-k="${k}" value="${esc(p[k])}" placeholder="${ph}"></label>`;

    const ctxP = p.seg && p.ano ? p.seg + "/" + p.ano : "";
    $("#tela").innerHTML = `
      <h1>${esc(p.tema || "Novo plano")}</h1>
      <p class="sub">${ctx ? esc(ctx) + " · " : ""}salvo automaticamente</p>
      ${ctxP ? chipsTurma(ctxP, p.turmaId, "plano") : ""}
      ${p.proposta ? `<p class="peq">Feito a partir da <a href="#/seg/${p.seg}/${p.ano}/propostas/${p.proposta}" style="color:var(--roxo);text-decoration:underline">proposta do mês</a> · <span class="selo-fonte sugestao">Sugestão do app</span></p>` : ""}

      <h2 class="sec-tit"><span>Atividades (${(p.atividades || []).length})</span><button class="link" id="nova-ativ" style="color:var(--roxo);padding:0;text-decoration:none;font-weight:500">+ Nova</button></h2>
      ${blocoAtividades(p, sel)}

      <h2>Mais do plano</h2>
      <details class="prop-sec" id="habs-plano"${abrirHabsPlano ? " open" : ""}><summary>Habilidades do plano (${sel.length})</summary><div class="prop-in lista-sel">
        <a class="btn sec peq" href="${linkHabs}" style="margin-bottom:8px">+ Adicionar habilidades</a>
        ${alertaCrit}${sel.map(h => cardHab(h, { semPontes: true })).join("")}</div></details>
      <details class="prop-sec"><summary>ERER e Computação ${temErer && temCo ? "✓" : ""}</summary><div class="prop-in">
        <div class="status"><span class="pill ${temErer ? "ok" : "falta"}">${temErer ? "✓ Tem ERER" : "Falta ERER"}</span><span class="pill ${temCo ? "ok" : "falta"}">${temCo ? "✓ Tem Computação" : "Falta Computação"}</span></div>
        ${sugIds.length ? `<div class="dep-tit">Sugestões para este plano</div>${sugIds.map(id => cardHab(TODAS[id], { semPontes: true })).join("")}` : ""}
        ${ideias.length ? `<div class="dep-tit">Ideias de atividade integradora</div>${ideias.map(i => `<div class="ideia">${esc(i)}</div>`).join("")}
          <button class="btn sec peq" id="usar-ideias" style="margin-top:10px">Copiar para a metodologia</button>` : ""}</div></details>
      <details class="prop-sec"><summary>Dados do plano (escola, período, objetivos…)</summary><div class="prop-in"><section class="form">
        ${campo("tema", "Tema / projeto", "input", "full", "Ex.: Meu nome, minha história")}
        <label>Bimestre<select data-k="bimestre">${["", "1º bimestre", "2º bimestre", "3º bimestre", "4º bimestre"].map(o => `<option ${p.bimestre === o ? "selected" : ""}>${o}</option>`).join("")}</select></label>
        ${campo("periodo", "Período / datas", "input", "", "Ex.: 03/03 a 14/03")}
        ${campo("professor", "Professor(a)")}
        ${campo("escola", "Unidade escolar", "input", "full")}
        ${campo("objetivos", "Objetivos de aprendizagem", "textarea", "full")}
        ${campo("metodologia", "Metodologia / sequência de atividades", "textarea", "full")}
        ${campo("recursos", "Recursos (plugados e desplugados)", "textarea", "full")}
        ${campo("avaliacao", "Avaliação", "textarea", "full")}
        ${campo("observacoes", "Observações / adaptações (inclusão)", "textarea", "full")}
      </section></div></details>

      <div class="acoes">
        <button class="btn" id="imprimir">Imprimir / PDF</button>
        <button class="btn sec" id="word">Baixar Word</button>
      </div>
      <button class="link" id="novo" style="color:var(--roxo)">Começar outro plano</button>`;

    $("#tela").oninput = e => {
      if (e.target.dataset.at !== undefined) { const a = p.atividades[+e.target.dataset.at], pf = prefAt(a.t); a.t = (pf ? pf + ": " : "") + e.target.value; salvar(); return; }
      if (e.target.dataset.tm) { p.turmaId = e.target.value || null; p.turma = nomeTurma(p.turmaId); salvar(); return telas.planejar(); }
      const k = e.target.dataset.k; if (!k) return;
      p[k] = e.target.value;
      if (k === "escola" || k === "professor") st.perfil[k] = e.target.value;
      salvar();
    };
    $("#tela").onclick = e => {
      if (cliqueAdd(e, telas.planejar)) return;
      if (cliqueAula(e)) return;
      const sb = e.target.closest("[data-sit]");
      if (sb) { const y = window.scrollY; marcarSit(p, +sb.dataset.sit, sb.dataset.v); telas.planejar(); window.scrollTo(0, y); return; }
      const ah = e.target.closest("[data-ah]"), arm = e.target.closest("[data-arm]");
      if (ah || arm || e.target.id === "nova-ativ") {
        const y = window.scrollY;
        if (ah) { const a = p.atividades[+ah.dataset.ah], k = ah.dataset.id; const i = a.habs.indexOf(k); if (i >= 0) a.habs.splice(i, 1); else a.habs.push(k); }
        if (arm && window.confirm("Tirar esta atividade do plano?")) p.atividades.splice(+arm.dataset.arm, 1);
        if (e.target.id === "nova-ativ") { p.atividades.push({ t: "", habs: [] }); }
        salvar(); telas.planejar(); window.scrollTo(0, y);
        if (e.target.id === "nova-ativ") { const t = document.querySelectorAll("[data-at]"); const u = t[t.length - 1]; if (u) { u.scrollIntoView({ block: "center" }); u.focus(); } }
        return;
      }
      const id = e.target.id;
      if (id === "usar-ideias") { p.metodologia = (p.metodologia ? p.metodologia + "\n" : "") + ideias.map(i => "• " + i).join("\n"); salvar(); telas.planejar(); aviso("Ideias copiadas para a metodologia"); }
      if (id === "imprimir") { montarDoc(p); window.print(); }
      if (id === "word") baixarWord(p);
      if (id === "novo" && window.confirm("Começar outro plano? Este continua guardado em Meus planos.")) { novoPlano(); ir("#/habilidades"); }
    };
  };

  /* Atividades do plano: cada atividade pode trabalhar várias habilidades do plano. */
  const ativAbertas = new Set();
  const prefAt = t => { const m = /^(Semana \d+[^:]{0,40}): /.exec(t || ""); return m ? m[1] : ""; };
  function blocoAtividades(p, sel) {
    const at = p.atividades = p.atividades || [];
    const ids = sel.map(h => h.id);
    const cob = new Set(at.flatMap(a => a.habs.filter(id => ids.includes(id))));
    const sem = ids.filter(id => !cob.has(id));
    const resumo = !at.length ? `<p class="peq">Toque em <b>+ Nova</b> para escrever uma atividade. Uma atividade pode trabalhar várias habilidades.</p>`
      : sem.length ? `<p class="falta-tx">Habilidades do plano ainda sem atividade: ${sem.join(", ")}</p>` : "";
    const c = cumprimento(p);
    const cump = at.length ? `<div class="resumo-cump"><div class="rc-cab"><b>${p.turmaId ? "Turma " + esc(nomeTurma(p.turmaId)) : "Andamento"}</b>${chipPlano(p)}</div>${barraCump(c)}
      <span class="peq">Depois da aula, marque cada atividade. As habilidades dela passam a “em desenvolvimento” nesta turma.</span></div>` : "";
    return resumo + cump + at.map((a, i) => {
      const lig = a.habs.filter(id => ids.includes(id));
      return `<div class="ativ ativ-ed${a.sit ? " sit-" + a.sit : ""}"><div class="ativ-cab"><span class="ativ-n">A${i + 1}</span>
        <div class="at-col">${prefAt(a.t) ? `<span class="at-pref">${esc(prefAt(a.t))}</span>` : ""}<textarea data-at="${i}" rows="2" placeholder="Descreva a atividade">${esc(prefAt(a.t) ? a.t.slice(prefAt(a.t).length + 2) : a.t)}</textarea></div></div>
        <div class="sit-ctl" role="group" aria-label="Situação da atividade A${i + 1}">${Object.entries(SIT).map(([k, [t, ic]]) => `<button class="st-${k} ${a.sit === k ? "on" : ""}" data-sit="${i}" data-v="${k}" aria-pressed="${a.sit === k}"><span aria-hidden="true">${ic}</span> ${t}</button>`).join("")}</div>
        <details class="hab-at"${ativAbertas.has(i) ? " open" : ""} data-ad="${i}"><summary>Habilidades desta atividade (${lig.length})${lig.length ? ": " + lig.slice(0, 4).join(", ") + (lig.length > 4 ? "…" : "") : ""}</summary>
          ${lig.map(id => `<div class="ah"><div class="ah-cab"><a class="cod-chip c-${TODAS[id].comp} cod-link" href="#/hab/${id}" title="Ver a explicação no painel de habilidades">${id} ›</a></div>${a.como && a.como[id] ? `<p><b>Como:</b> ${esc(a.como[id])}</p>` : `<p class="peq">${esc(TODAS[id].texto)}</p>`}${a.obs && a.obs[id] ? `<p class="ah-obs"><b>Observe:</b> ${esc(a.obs[id])}</p>` : ""}</div>`).join("")}
          <div class="ativ-tit">Ligar ou desligar habilidades do plano</div>
          <div class="cods">${ids.map(id => `<button class="cod-tog ${a.habs.includes(id) ? "on" : ""}" data-ah="${i}" data-id="${id}" aria-pressed="${a.habs.includes(id)}">${a.habs.includes(id) ? "✓ " : ""}${id}</button>`).join("")}</div>
          <button class="link perigo" data-arm="${i}" style="padding:6px 0">Tirar esta atividade</button></details>
        ${detAula("plano:" + i)}</div>`;
    }).join("");
  }

  function marcarSit(p, i, v) {
    const a = p.atividades[i]; if (!a) return;
    if (a.sit === v) { delete a.sit; delete a.sitD; } else { a.sit = v; a.sitD = new Date().toISOString().slice(0, 10); }
    // a situação vale também para a cópia salva em Meus planos (mesma atividade)
    const salvo = p.id && st.planos.find(x => x.id === p.id);
    if (salvo && salvo.atividades && salvo.atividades[i] && salvo.atividades[i].t === a.t) { salvo.atividades[i].sit = a.sit; salvo.atividades[i].sitD = a.sitD; if (!a.sit) { delete salvo.atividades[i].sit; delete salvo.atividades[i].sitD; } }
    let mud = 0, ligou = "";
    if ((a.sit === "ok" || a.sit === "dev") && (!p.turmaId || !turmaPorId(p.turmaId)) && p.seg) {
      // plano sem turma: liga à turma ativa do ano (ou cria uma) para o andamento aparecer nas habilidades e no painel
      const ctx = p.seg + "/" + p.ano; let tid = turmaDoAno(ctx); if (!tid) tid = criarTurma("Minha turma", p.seg, p.ano).id;
      p.turmaId = tid; p.turma = nomeTurma(tid); if (salvo) { salvo.turmaId = tid; salvo.turma = p.turma; } ligou = nomeTurma(tid);
    }
    if ((a.sit === "ok" || a.sit === "dev") && p.turmaId && turmaPorId(p.turmaId)) {
      const reg = st.andamento[p.turmaId] = st.andamento[p.turmaId] || {};
      a.habs.filter(id => p.habilidades.includes(id) && !(reg[id] && reg[id].s)).forEach(id => { reg[id] = { s: 1, d: a.sitD, obs: (reg[id] || {}).obs || "" }; mud++; });
    }
    salvar();
    aviso(a.sit ? (ligou ? "Plano ligado à turma " + ligou + ". " : "") + "A" + (i + 1) + ": " + SIT[a.sit][0].toLowerCase() + (mud ? " · " + mud + " habilidade" + (mud > 1 ? "s" : "") + " em desenvolvimento" : "") : "A" + (i + 1) + ": sem marcação");
  }
  function novoPlano() {
    const { seg, ano } = st.plano;
    const turmaId = st.plano.turmaId;
    st.plano = vazioPlano(); Object.assign(st.plano, { seg, ano, turmaId, turma: nomeTurma(turmaId), escola: st.perfil.escola, professor: st.perfil.professor }); salvar();
  }
  // v0.19: o plano aberto é salvo sozinho em Meus planos (sem botão "Salvar")
  function autoGuardar() {
    const p = st.plano; if (!p || !p.habilidades || !p.habilidades.length) return;
    const agora = new Date().toISOString();
    if (!p.id) { p.id = "p" + Date.now(); p.criado = agora; }
    p.alterado = agora;
    const i = st.planos.findIndex(x => x.id === p.id), copia = JSON.parse(JSON.stringify(p));
    if (i >= 0) st.planos[i] = copia; else st.planos.unshift(copia);
  }
  const grupoDe = p => p.grupo || (p.proposta ? p.seg + "/" + p.ano + "/" + p.proposta : p.id);
  function trocarTurmaPlano(tid) {
    const p = st.plano; if (p.turmaId === tid) return;
    if (!p.turmaId || !turmaPorId(p.turmaId)) { p.turmaId = tid; p.turma = nomeTurma(tid); salvar(); telas.planejar(); return aviso("Plano da turma " + nomeTurma(tid)); }
    salvar();
    const g = grupoDe(p), outro = st.planos.filter(x => x.turmaId === tid && grupoDe(x) === g).sort((a, b) => (b.alterado || "").localeCompare(a.alterado || ""))[0];
    if (outro) { st.plano = JSON.parse(JSON.stringify(outro)); salvar(); telas.planejar(); window.scrollTo(0, 0); return aviso("Turma " + nomeTurma(tid)); }
    const c = JSON.parse(JSON.stringify(p)); c.id = null; c.grupo = g; c.turmaId = tid; c.turma = nomeTurma(tid);
    (c.atividades || []).forEach(a => { delete a.sit; delete a.sitD; });
    st.plano = c; salvar(); telas.planejar(); window.scrollTo(0, 0);
    aviso("Plano criado para a turma " + nomeTurma(tid) + ", sem marcações");
  }
  function guardar() {
    const p = st.plano; const agora = new Date().toISOString();
    if (!p.id) { p.id = "p" + Date.now(); p.criado = agora; }
    p.alterado = agora;
    const i = st.planos.findIndex(x => x.id === p.id);
    const copia = JSON.parse(JSON.stringify(p));
    if (i >= 0) st.planos[i] = copia; else st.planos.unshift(copia);
    salvar(); aviso("Salvo em Meus planos");
  }

  /* v0.22: Meus planos organizado por turma > bimestre > planos (mês). Bimestre atual aberto; os outros recolhidos. */
  const MES_ORD = ["fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const bimAgora = () => { const m = new Date().getMonth(); return m <= 3 ? 1 : m <= 6 ? 2 : m <= 8 ? 3 : 4; };
  function bimDe(p) {
    const m = /(\d)º/.exec(p.bimestre || ""); if (m) return +m[1];
    const d = DADOS[p.seg + "/" + p.ano], mm = d && p.proposta && d.mapa.find(x => x.id === p.proposta); return mm ? mm.bim : 0;
  }
  const ordPlano = p => (p.proposta ? MES_ORD.indexOf(p.proposta) : 50);
  const bimAbertos = new Set();
  const itemPlano = (p, p0) => `<div class="plano-item${p.id === p0.id ? " aberto" : ""}" data-p="${p.id}">
        <button class="pi-abrir" data-acao="abrir"><h3>${esc(p.tema || "Sem tema")}</h3>
        <div class="meta">${esc([nomeAno(p.seg, p.ano), p.periodo].filter(Boolean).join(" · "))} · ${(new Date(p.alterado || Date.now())).toLocaleDateString("pt-BR")}</div>
        ${(p.atividades || []).length ? `<div class="pi-cump">${chipPlano(p)}${barraCump(cumprimento(p))}</div>` : ""}</button>
        <details class="pi-mais"><summary>Mais opções</summary><div class="acoes-p"><button class="btn sec peq" data-acao="imprimir">Imprimir</button><button class="btn sec peq" data-acao="duplicar">Duplicar</button><button class="link perigo" data-acao="apagar">Apagar</button></div></details></div>`;
  function gruposPlanos(lista, p0) {
    const turmasL = [...st.turmas.filter(t => lista.some(p => p.turmaId === t.id)).map(t => [t.id, t.nome]), ...(lista.some(p => !p.turmaId || !turmaPorId(p.turmaId)) ? [["", "Sem turma"]] : [])];
    const agora = bimAgora();
    return turmasL.map(([tid, nome]) => {
      const pls = lista.filter(p => tid ? p.turmaId === tid : !p.turmaId || !turmaPorId(p.turmaId));
      const bims = [1, 2, 3, 4, 0].filter(b => pls.some(p => bimDe(p) === b));
      return `${turmasL.length > 1 || !tid ? `<h2 class="pl-turma">${esc(nome)}</h2>` : ""}${bims.map(b => {
        const pb = pls.filter(p => bimDe(p) === b).sort((x, y) => ordPlano(x) - ordPlano(y) || (y.alterado || "").localeCompare(x.alterado || ""));
        const tot = pb.reduce((a, p) => a + (p.atividades || []).length, 0), ok = pb.reduce((a, p) => a + cumprimento(p).n.ok, 0);
        const chave = tid + ":" + b, aberto = bimAbertos.has(chave) || (!bimAbertos.size && (b === agora || bims.length === 1)) || pb.some(p => p.id === p0.id);
        return `<details class="pl-bim${b === agora ? " atual" : ""}" data-bimk="${chave}"${aberto ? " open" : ""}><summary><span><span class="pl-l"><b>${b ? b + "º bimestre" : "Sem bimestre"}</b>${b === agora ? `<span class="pl-agora">agora</span>` : ""}</span><small>${pb.length} plano${pb.length > 1 ? "s" : ""}${tot ? " · " + Math.round(100 * ok / tot) + "% realizado" : ""}</small></span></summary>
          ${tot ? `<div class="cump-barra pl-barra" aria-hidden="true"><span class="cb-ok" style="width:${100 * ok / tot}%"></span></div>` : ""}
          ${pb.map(p => itemPlano(p, p0)).join("")}</details>`; }).join("")}`; }).join("");
  }
  telas.planos = function () {
    const dt = s => s ? new Date(s).toLocaleDateString("pt-BR") : "";
    const ft = st.filtroPlanos || "";
    const lista = st.planos.filter(p => !ft || p.turmaId === ft);
    const p0 = st.plano;
    $("#tela").innerHTML = `
      <h1>Meus planos</h1>
      <p class="sub">Toque em um plano para abrir, marcar as atividades e imprimir. Ficam só neste aparelho.</p>
      ${p0.habilidades.length ? `<a class="continuar" href="#/planejar"><span class="tx"><b>Continuar: ${esc(p0.tema || "plano aberto")}</b><small>${esc([nomeTurma(p0.turmaId), nomeAno(p0.seg, p0.ano)].filter(Boolean).join(" · "))} · ${p0.habilidades.length} habilidade(s)</small></span><span class="seta">›</span></a>` : ""}
      ${st.turmas.length > 1 ? `<div class="turma-chips" role="group" aria-label="Mostrar"><span class="tc-rot">Mostrar</span><button class="tc ${!ft ? "on" : ""}" data-fp="">Todas</button>${st.turmas.map(t => `<button class="tc ${ft === t.id ? "on" : ""}" data-fp="${t.id}">${esc(t.nome)}</button>`).join("")}</div>` : ""}
      ${lista.length ? gruposPlanos(lista, p0) : `<div class="vazio">${ft ? "Nenhum plano desta turma ainda." : "Nenhum plano ainda."}<br><a class="btn" href="#/habilidades">Começar a planejar</a></div>`}
      <details class="prop-sec" style="margin-top:18px"><summary>Cópia de segurança e limpeza</summary><div class="prop-in">
        <p class="peq">O arquivo leva as turmas, os planos e o andamento das habilidades.</p>
        <div class="acoes-p" style="display:flex;gap:8px;flex-wrap:wrap">
          ${st.planos.length || Object.keys(st.andamento).length ? `<button class="btn sec peq" id="exportar">Exportar arquivo</button>` : ""}
          <label class="btn sec peq">Importar arquivo<input type="file" id="importar" accept=".json,application/json" hidden></label></div>
        ${blocoLimpar()}</div></details>`;
    $("#tela").onclick = e => {
      const b = e.target.closest("[data-acao]");
      if (b) {
        const id = b.closest("[data-p]").dataset.p; const p = st.planos.find(x => x.id === id);
        if (b.dataset.acao === "abrir") { st.plano = JSON.parse(JSON.stringify(p)); salvar(); ir("#/planejar"); }
        if (b.dataset.acao === "duplicar") { const c = JSON.parse(JSON.stringify(p)); c.id = null; c.tema = (c.tema || "") + " (cópia)"; st.plano = c; salvar(); ir("#/planejar"); aviso("Cópia aberta. Salve quando terminar."); }
        if (b.dataset.acao === "imprimir") { montarDoc(p); window.print(); }
        if (b.dataset.acao === "apagar" && window.confirm("Apagar este plano?")) { st.planos = st.planos.filter(x => x.id !== id); salvar(); telas.planos(); }
      }
      const sm = e.target.closest("details.pl-bim > summary"); if (sm) { const k = sm.parentElement.dataset.bimk; setTimeout(() => { if (sm.parentElement.open) bimAbertos.add(k); else bimAbertos.delete(k); if (!bimAbertos.size) bimAbertos.add("_"); }, 0); return; }
      const fpb = e.target.closest("[data-fp]"); if (fpb) { st.filtroPlanos = fpb.dataset.fp; salvar(); return telas.planos(); }
      if (e.target.id === "lp-apagar") return limparPlanejamento();
      if (e.target.id === "exportar" || e.target.id === "lp-exportar") baixar("planos-sistema-mesquita.json", JSON.stringify({ versao: 3, planos: st.planos, andamento: st.andamento, turmas: st.turmas }, null, 1), "application/json");
    };
    $("#tela").onchange = e => {
      if (e.target.name === "lp-esc") limparEsc = e.target.value;
      if (e.target.name === "lp-esc" || e.target.id === "lp-ok") { const ok = $("#lp-ok"), b = $("#lp-apagar"); if (ok && b) b.disabled = !ok.checked; }
    };
    $("#importar").onchange = async e => {
      try {
        const d = JSON.parse(await e.target.files[0].text());
        let n = 0; (d.planos || []).forEach(p => { if (!st.planos.some(x => x.id === p.id)) { st.planos.push(p); n++; } });
        (d.turmas || []).forEach(t => { if (!turmaPorId(t.id)) st.turmas.push(t); });
        Object.entries(d.andamento || {}).forEach(([c, regs]) => { st.andamento[c] = Object.assign(st.andamento[c] || {}, regs); });
        salvar(); telas.planos(); aviso(n + " plano(s) importado(s)");
      } catch (err) { aviso("Arquivo inválido"); }
    };
  };

  /* ---------- Painel geral (v0.17): andamento por turma e comparação entre turmas ----------
     Cada plano pertence a uma turma; a situação de cada atividade fica no plano (a.sit).
     Para comparar turmas, as atividades de planos feitos a partir da mesma proposta são casadas pelo texto da atividade
     (e, se o texto foi editado, pela posição). */
  let painelProp = "", painelDif = false, painelAberto = false;
  telas.inicio = function () {
    const ts = st.turmas;
    const planosDe = id => st.planos.filter(p => p.turmaId === id);
    const somaAt = id => { const n = { ok: 0, dev: 0, nao: 0, sem: 0 }; let total = 0;
      planosDe(id).forEach(p => { const c = cumprimento(p); Object.keys(n).forEach(k => n[k] += c.n[k]); total += c.total; });
      return { n, total, marc: n.ok + n.dev + n.nao }; };
    const habT = t => { const d = DADOS[t.seg + "/" + t.ano]; if (!d) return null; const a = st.andamento[t.id] || {};
      const tot = d.habs.length + d.integ.length, v = Object.values(a); return { tot, s1: v.filter(r => r.s === 1).length, s2: v.filter(r => r.s === 2).length }; };
    const barraHab = h => `<div class="cump"><div class="cump-barra" aria-hidden="true">${h.s2 ? `<span class="cb-ok" style="width:${100 * h.s2 / h.tot}%"></span>` : ""}${h.s1 ? `<span class="cb-dev" style="width:${100 * h.s1 / h.tot}%"></span>` : ""}</div>
      <div class="cump-tx"><span class="sit-tx st-ok">${h.s2} desenvolvida${h.s2 === 1 ? "" : "s"}</span><span class="sit-tx st-dev">${h.s1} em desenvolvimento</span><span class="sit-tx st-sem">de ${h.tot}</span></div></div>`;
    const MES_ID = ["fev", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    const propMes = t => { const d = DADOS[t.seg + "/" + t.ano]; return d && (d.mapa || []).find(m => m.id === MES_ID[new Date().getMonth()] && m.pronto); };
    const proximas = t => { const pl = planosDe(t.id).filter(p => (p.atividades || []).length).sort((a, b) => (b.alterado || "").localeCompare(a.alterado || ""))[0];
      if (!pl) return ""; const pend = pl.atividades.map((a, i) => [a, i]).filter(([a]) => !a.sit).slice(0, 2);
      return `<div class="pt-rot">Próximas atividades</div>${pend.length ? pend.map(([a]) => `<button class="prox" data-abrir="${pl.id}">${esc(a.t.length > 110 ? a.t.slice(0, 107) + "…" : a.t)}</button>`).join("") : `<p class="peq">Todas as atividades deste plano estão marcadas.</p>`}`; };
    const cardT = t => { const c = somaAt(t.id), h = habT(t), np = planosDe(t.id).length;
      return `<div class="painel-t"><div class="pt-cab"><b>${esc(t.nome)}</b><small>${esc(nomeAno(t.seg, t.ano))} · ${np} plano${np === 1 ? "" : "s"}</small>${c.total ? `<span class="pt-pct">${Math.round(100 * c.n.ok / c.total)}% realizado</span>` : ""}</div>
        <div class="pt-rot">Atividades</div>${c.total ? barraCump(c) : `<p class="peq">Ainda sem plano. Comece pela proposta do mês.</p>`}
        ${h ? `<div class="pt-rot">Habilidades</div>${barraHab(h)}` : ""}
        ${(() => { const b = bimAgora(), pb = planosDe(t.id).filter(p => bimDe(p) === b); const tt = pb.reduce((a, p) => a + (p.atividades || []).length, 0), ok = pb.reduce((a, p) => a + cumprimento(p).n.ok, 0);
          return `<div class="pt-rot">${b}º bimestre (agora)</div><p class="peq" style="margin:0">${pb.length ? pb.length + " plano" + (pb.length > 1 ? "s" : "") + (tt ? " · " + Math.round(100 * ok / tt) + "% das atividades realizadas" : "") : "Nenhum plano neste bimestre ainda."}</p>`; })()}
        ${proximas(t)}
        <div class="pt-acoes">${propMes(t) ? `<button class="link" data-pt-prop="${t.id}" data-mes="${propMes(t).id}">Proposta de ${esc(propMes(t).mes)}</button>` : ""}${h ? `<button class="link" data-pt-habs="${t.id}">Habilidades</button>` : ""}${np ? `<button class="link" data-pt-planos="${t.id}">Planos</button>` : ""}</div></div>`; };

    // comparação por proposta
    const usadas = {};
    st.planos.filter(p => p.proposta && p.turmaId && turmaPorId(p.turmaId)).forEach(p => {
      const k = p.seg + "/" + p.ano + "/" + p.proposta; (usadas[k] = usadas[k] || {})[p.turmaId] = (usadas[k][p.turmaId] && usadas[k][p.turmaId].alterado > p.alterado) ? usadas[k][p.turmaId] : p; });
    const chaves = Object.keys(usadas);
    if (!chaves.includes(painelProp)) painelProp = chaves.sort((a, b) => Object.keys(usadas[b]).length - Object.keys(usadas[a]).length)[0] || "";
    let comp = "";
    if (painelProp) {
      const [sg, an, pid] = painelProp.split("/"), d = DADOS[sg + "/" + an], pr = d && d.prop[pid], mm = d && d.mapa.find(m => m.id === pid);
      const tIds = ts.filter(t => usadas[painelProp][t.id]).map(t => t.id);
      const fora = ts.filter(t => t.seg === sg && t.ano === an && !usadas[painelProp][t.id]);
      let n = 0, nDif = 0;
      const linhas = pr ? pr.sequencia.map(s => { const itens = s.atividades.map((a, ai) => {
          n++; const tx = textoAtivProp(s, a);
          const sits = tIds.map(tid => { const pl = usadas[painelProp][tid]; const ats = pl.atividades || [];
            const at = ats.find(x => x.t === tx) || ats[n - 1]; return { tid, pl, sit: at && SIT[at.sit] ? at.sit : "" }; });
          const dif = new Set(sits.map(x => x.sit)).size > 1; if (dif) nDif++;
          if (painelDif && !dif) return "";
          return `<div class="cmp-l"><div class="cmp-t"><span class="ativ-n">A${n}</span>${a.dia ? `<span class="dia-chip">${esc(DIA_LONGO[a.dia] || a.dia)}</span> ` : ""}${esc(a.t.length > 120 ? a.t.slice(0, 117) + "…" : a.t)}</div>
            <div class="cmp-ts">${sits.map(x => `<button class="cmp-c st-${x.sit || "sem"}" data-abrir="${x.pl.id}" title="Abrir o plano desta turma"><b>${esc(nomeTurma(x.tid))}</b> ${x.sit ? SIT[x.sit][1] + " " + SIT[x.sit][0] : "sem marcar"}</button>`).join("")}</div></div>`; }).join("");
        return itens ? `<div class="cmp-sem">${esc(s.titulo.split(" · ")[0])}</div>${itens}` : ""; }).join("") : "";
      comp = `<details class="prop-sec" style="margin-top:14px"${painelAberto ? " open" : ""} id="cmp-sec"><summary>Comparar turmas, atividade a atividade</summary><div class="prop-in">
        <label class="turma-barra"><span>Proposta</span><select id="painel-prop">${chaves.map(k => { const [a1, a2, a3] = k.split("/"), m2 = (DADOS[a1 + "/" + a2].mapa || []).find(m => m.id === a3);
          return `<option value="${k}" ${k === painelProp ? "selected" : ""}>${esc((m2 ? m2.mes + ": " + m2.tema : a3) + " · " + Object.keys(usadas[k]).length + " turma(s)")}</option>`; }).join("")}</select></label>
        <div class="seg-ctl painel-filtro"><button class="${painelDif ? "" : "on"}" data-dif="0">Todas as atividades</button><button class="${painelDif ? "on" : ""}" data-dif="1">Só onde as turmas diferem${nDif ? " (" + nDif + ")" : ""}</button></div>
        ${fora.length ? `<p class="peq">Sem plano desta proposta: ${fora.map(t => esc(t.nome)).join(", ")}. Para acompanhar, abra a proposta${mm ? " de " + esc(mm.mes) : ""} com essa turma e toque em “Usar esta proposta”.</p>` : ""}
        ${linhas || `<div class="vazio">${painelDif ? "As turmas estão iguais em todas as atividades desta proposta." : "Nada para mostrar."}</div>`}
        <p class="peq">Toque no nome da turma para abrir o plano dela e marcar.</p></div></details>`;
    }

    const p0 = st.plano;
    const cont = p0.habilidades.length ? `<a class="continuar" href="#/planejar"><span class="tx"><b>Continuar planejamento</b>
          <small>${esc([nomeAno(p0.seg, p0.ano), p0.turmaId ? nomeTurma(p0.turmaId) : "", p0.tema].filter(Boolean).join(" · "))} · ${p0.habilidades.length} habilidade(s)</small></span><span class="seta">›</span></a>` : "";
    const semTurma = st.planos.filter(p => !p.turmaId || !turmaPorId(p.turmaId)).length;
    $("#tela").innerHTML = ts.length ? `<h1>Minhas turmas</h1>
      ${ts.map(cardT).join("")}
      <a class="item-solto" href="#/turmas"><b>+ Nova turma</b> · mudar nomes</a>
      ${semTurma ? `<p class="crit-nota">${semTurma} plano${semTurma > 1 ? "s estão" : " está"} sem turma, por isso não ${semTurma > 1 ? "aparecem" : "aparece"} aqui. Abra em <a href="#/planos" style="color:var(--roxo);text-decoration:underline">Meus planos</a> e escolha a turma em “Dados do plano”.</p>` : ""}`
      : `<h1>Bem-vinda e bem-vindo!</h1>
      <p class="sub">Aqui fica o painel das suas turmas: o que você já trabalhou com cada uma e o que vem a seguir.</p>
      ${cont}
      <div class="nota"><b>Comece cadastrando suas turmas</b> (ex.: 101, 102). Depois, use uma proposta mensal ou monte um plano para cada turma.<br><a class="btn" href="#/turmas" style="margin-top:10px">Cadastrar turmas</a></div>
      <a class="item-solto" href="#/segmentos">Só quer explorar? <b>Escolha o segmento e veja as habilidades</b></a>`;

    if (ts.length > 1 && comp) $("#tela").insertAdjacentHTML("beforeend", comp);
    $("#tela").onclick = e => {
      const b = e.target.closest("[data-abrir]"); if (b) { const pl = st.planos.find(x => x.id === b.dataset.abrir); if (pl) { st.plano = JSON.parse(JSON.stringify(pl)); salvar(); ir("#/planejar"); } return; }
      const pp = e.target.closest("[data-pt-planos]"); if (pp) { st.filtroPlanos = pp.dataset.ptPlanos; salvar(); return ir("#/planos"); }
      const ph = e.target.closest("[data-pt-habs]"); if (ph) { const t = turmaPorId(ph.dataset.ptHabs); st.turmaAtiva[t.seg + "/" + t.ano] = t.id; salvar(); return ir("#/seg/" + t.seg + "/" + t.ano); }
      const df = e.target.closest("[data-dif]"); if (df) { painelDif = df.dataset.dif === "1"; painelAberto = true; const y = window.scrollY; telas.inicio(); window.scrollTo(0, y); }
      const ap = e.target.closest("[data-pt-prop]"); if (ap) { const t = turmaPorId(ap.dataset.ptProp); st.turmaAtiva[t.seg + "/" + t.ano] = t.id; salvar(); return ir("#/seg/" + t.seg + "/" + t.ano + "/propostas/" + ap.dataset.mes); }
    };
    const sp = $("#painel-prop"); if (sp) sp.onchange = e => { painelProp = e.target.value; painelAberto = true; const y = window.scrollY; telas.inicio(); window.scrollTo(0, y); };
  };

  /* Apagar planejamentos (v0.15): escolhe o alcance, mostra o que sai, oferece exportar antes e pede confirmação. */
  let limparEsc = "";
  function opcoesLimpar() {
    const op = [];
    st.turmas.forEach(t => { const n = st.planos.filter(p => p.turmaId === t.id).length; if (n) op.push({ v: "turma:" + t.id, t: `Só os planos da turma ${t.nome}`, d: `${n} plano(s). As outras turmas, os outros planos e o andamento das habilidades ficam.` }); });
    op.push({ v: "planos", t: "Todos os planos", d: `${st.planos.length} plano(s) salvo(s) e o que estiver aberto em Planejar. As turmas e o andamento das habilidades ficam.` });
    op.push({ v: "tudo", t: "Tudo deste aparelho", d: `Planos, ${st.turmas.length} turma(s), andamento das habilidades e nome da escola/professor. O app volta ao começo.` });
    return op;
  }
  function blocoLimpar() {
    const temAlgo = st.planos.length || st.turmas.length || Object.keys(st.andamento).length || st.plano.habilidades.length;
    if (!temAlgo) return "";
    const op = opcoesLimpar();
    if (!op.some(o => o.v === limparEsc)) limparEsc = (st.filtroPlanos && op.some(o => o.v === "turma:" + st.filtroPlanos)) ? "turma:" + st.filtroPlanos : op[0].v; // começa pelo alcance menor
    return `<details class="limpar" style="margin-top:12px"><summary>Apagar planejamentos…</summary><div class="limpar-in">
        <p class="aviso-forte"><b>Atenção:</b> o que for apagado sai deste aparelho e <b>não pode ser recuperado</b>, a não ser por um arquivo exportado antes.</p>
        <fieldset><legend>O que apagar</legend>${op.map(o => `<label class="lp-op"><input type="radio" name="lp-esc" value="${esc(o.v)}" ${o.v === limparEsc ? "checked" : ""}><span><b>${esc(o.t)}</b><small>${esc(o.d)}</small></span></label>`).join("")}</fieldset>
        <button class="btn sec peq" id="lp-exportar">Exportar uma cópia antes</button>
        <label class="lp-conf"><input type="checkbox" id="lp-ok"> Entendo que isso não pode ser desfeito.</label>
        <button class="btn perigo-btn" id="lp-apagar" disabled>Apagar</button></div></details>`;
  }
  function limparPlanejamento() {
    const o = opcoesLimpar().find(x => x.v === limparEsc); if (!o || !$("#lp-ok") || !$("#lp-ok").checked) return;
    if (!window.confirm("Apagar agora?\n\n" + o.t + ": " + o.d + "\n\nIsso não pode ser desfeito.")) return;
    const perfil = st.perfil;
    if (o.v === "tudo") {
      Object.assign(st, { plano: vazioPlano(), planos: [], turmas: [], turmaAtiva: {}, andamento: {}, filtroPlanos: "", perfil: { escola: "", professor: "" } });
    } else if (o.v === "planos") {
      st.planos = []; st.plano = vazioPlano(); Object.assign(st.plano, { escola: perfil.escola, professor: perfil.professor });
    } else {
      const tid = o.v.slice(6);
      st.planos = st.planos.filter(p => p.turmaId !== tid);
      if (st.plano.turmaId === tid) { st.plano = vazioPlano(); Object.assign(st.plano, { escola: perfil.escola, professor: perfil.professor }); }
    }
    limparEsc = ""; salvar(); telas.planos(); aviso("Apagado: " + o.t.toLowerCase());
  }

  /* ---------- Minhas turmas ---------- */
  telas.turmas = function () {
    const opcoesAno = ETAPAS.filter(s => s.anos.length).map(s => `<optgroup label="${esc(s.nome)}">${s.anos.map(([a, n]) =>
      `<option value="${s.id}/${a}" ${turmaNovaPre === s.id + "/" + a ? "selected" : ""}>${n}${temDados(s.id, a) ? "" : " (em breve)"}</option>`).join("")}</optgroup>`).join("");
    const des = t => Object.values(st.andamento[t.id] || {}).filter(r => r.s === 2).length;
    const npl = t => st.planos.filter(p => p.turmaId === t.id).length;
    $("#tela").innerHTML = `
      <h1>Gerenciar turmas</h1>
      <p class="sub">Toque no nome para mudar. Cada turma tem o seu andamento e os seus planos.</p>
      ${st.turmas.length ? st.turmas.map(t => `<div class="plano-item" data-t="${t.id}">
        <label class="tnome"><span class="sr">Nome da turma</span><input data-tnome="${t.id}" value="${esc(t.nome)}" aria-label="Nome da turma"></label>
        <div class="meta">${esc([SEGS[t.seg]?.nome, nomeAno(t.seg, t.ano)].join(" · "))} · ${des(t)} habilidade(s) desenvolvida(s) · ${npl(t)} plano(s)</div>
        <div class="acoes-p">${temDados(t.seg, t.ano) ? `<button class="btn peq" data-tacao="abrir">Abrir</button>` : `<span class="selo" style="position:static">Habilidades em breve</span>`}
        <button class="link perigo" data-tacao="apagar">Apagar</button></div></div>`).join("") : `<div class="vazio">Nenhuma turma cadastrada ainda.</div>`}
      <h2>Nova turma</h2>
      <section class="form">
        <label>Nome<input id="nt-nome" placeholder="Ex.: 2º ano A · manhã"></label>
        <label>Ano<select id="nt-ano">${opcoesAno}</select></label>
        <button class="btn" id="nt-criar">Criar turma</button>
      </section>
      <p class="sub" style="margin-top:12px">O nome aparece só para você. Dica: inclua o turno, se tiver turmas iguais em turnos diferentes.</p>`;
    turmaNovaPre = "";
    $("#tela").onclick = e => {
      if (e.target.id === "nt-criar") {
        const [seg, ano] = $("#nt-ano").value.split("/"); const nome = $("#nt-nome").value.trim() || nomeAno(seg, ano) + " " + String.fromCharCode(65 + turmasDoAno(seg + "/" + ano).length);
        const t = criarTurma(nome, seg, ano); aviso("Turma criada: " + t.nome);
        return ir("#/inicio");
      }
      const b = e.target.closest("[data-tacao]"); if (!b) return;
      const t = turmaPorId(b.closest("[data-t]").dataset.t);
      if (b.dataset.tacao === "abrir") { st.turmaAtiva[t.seg + "/" + t.ano] = t.id; salvar(); ir("#/seg/" + t.seg + "/" + t.ano); }
      if (b.dataset.tacao === "apagar" && window.confirm("Apagar a turma " + t.nome + "? O andamento dela será apagado; os planos continuam em Meus planos, sem turma.")) {
        st.turmas = st.turmas.filter(x => x.id !== t.id); delete st.andamento[t.id];
        [st.plano, ...st.planos].forEach(p => { if (p.turmaId === t.id) p.turmaId = null; });
        salvar(); telas.turmas();
      }
    };
    $("#tela").onchange = e => {
      const id = e.target.dataset.tnome; if (!id) return;
      const t = turmaPorId(id); t.nome = e.target.value.trim() || t.nome;
      [st.plano, ...st.planos].forEach(p => { if (p.turmaId === id) p.turma = t.nome; });
      salvar(); aviso("Nome salvo");
    };
  };

  /* ---------- Propostas mensais (sugestão do app) ---------- */
  telas.propostas = function (segId, ano, pid) {
    const d = DADOS[segId + "/" + ano];
    if (!d || !(d.mapa || []).length) return ir("#/seg/" + segId + "/" + ano);
    const base = "#/seg/" + segId + "/" + ano + "/propostas";
    if (!pid) {
      const bims = [1, 2, 3, 4];
      $("#tela").innerHTML = `
        <a class="voltar-link" href="#/seg/${segId}/${ano}">‹ ${esc(nomeAno(segId, ano))}</a>
        <h1>Propostas mensais</h1>
        ${barraTurma(segId, ano)}
        <p class="sub">Planejamentos prontos para cada mês, com o máximo de integração entre as disciplinas, sem ligações forçadas. Use como está ou edite: fica salvo na turma.</p>
        ${bims.map(b => `<h2>${b}º bimestre</h2><div class="lista">${d.mapa.filter(m => m.bim === b).map(m => {
          const p = d.prop[m.id];
          return m.pronto && p ? `<a class="item" href="${base}/${m.id}"><span class="tx"><b>${m.mes} · ${esc(m.tema)}</b><small>${p.habilidades.length} habilidades · ${DISC.filter(([c]) => p.habilidades.some(id => TODAS[id] && TODAS[id].comp === c)).length} de ${DISC.length} disciplinas + ERER e Computação · ${p.semanas} semanas</small></span><span class="seta">›</span></a>`
            : `<div class="item breve"><span class="tx"><b>${m.mes} · ${esc(m.tema)}</b><small>Tema previsto</small></span><span class="selo">Em breve</span></div>`;
        }).join("")}</div>`).join("")}
        <div class="nota sup">Toda semana tem as 8 disciplinas (atividade nova ou retomada), cada atividade tem um dia sugerido, as sextas têm retomada e a última semana de cada bimestre é de revisão e avaliação, com base em pesquisas de ciência cognitiva (veja em cada mês).</div>
        <div class="nota sup">Suposição: 1º bimestre de fevereiro a abril, 2º de maio a julho, 3º em agosto e setembro, 4º de outubro a dezembro. Ajuste ao calendário da rede.<br><span class="selo-fonte sugestao">Sugestão do app · validar com a equipe pedagógica</span></div>`;
      $("#tela").onclick = null;
      return;
    }
    const m = d.mapa.find(x => x.id === pid), p = d.prop[pid];
    if (!m || !p) return ir(base);
    const lista = arr => `<ul class="prop-ul">${arr.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const chipsCod = ids => `<div class="cods">${ids.map(id => `<span class="cod-chip ${TODAS[id] ? "c-" + TODAS[id].comp : ""}">${id}</span>`).join("")}</div>`;
    const porComp = {};
    const ordem = [...DISC.map(x => x[0]), "ERER", "CO"];
    [...p.habilidades].sort((x, y) => ordem.indexOf((TODAS[x] || {}).comp) - ordem.indexOf((TODAS[y] || {}).comp))
      .forEach(id => { const h = TODAS[id]; if (h) (porComp[h.comp] = porComp[h.comp] || []).push(id); });
    const pend = p.criticas.filter(c => estado(c) !== 2);
    // mapa atividade × habilidade
    const ativs = []; p.sequencia.forEach(sq => sq.atividades.forEach(a => ativs.push(a)));
    const ondeHab = {}; ativs.forEach((a, i) => a.hab.forEach(([id]) => (ondeHab[id] = ondeHab[id] || []).push(i + 1)));
    const semAtiv = p.habilidades.filter(id => !ondeHab[id]);
    const nLig = ativs.reduce((n, a) => n + a.hab.length, 0);
    // disciplinas presentes no mês (regra: todas as disciplinas em todos os meses)
    const discFalta = DISC.filter(([c]) => !porComp[c]).map(([c, nome]) => {
      const temNoBim = d.habs.some(h => h.comp === c && (!h.bim || !h.bim.length || h.bim.includes(m.bim)));
      return nome + (temNoBim ? "" : ` (sem habilidade no ${m.bim}º bimestre no currículo)`);
    });
    const integOk = porComp.ERER && porComp.CO;
    // v0.13: todas as disciplinas em todas as semanas (N = atividade nova; R = retomada/revisão)
    const discSemana = s => { const c = {}; s.atividades.forEach(a => a.hab.forEach(([id]) => { const h = TODAS[id]; if (!h) return;
      const ret = a.tipo === "retomada" || a.tipo === "avaliacao"; if (!ret) c[h.comp] = "N"; else if (!c[h.comp]) c[h.comp] = "R"; })); return c; };
    const ESPEC_K = ["AR", "EF"];
    const semanasOk = p.sequencia.every(s => { const c = discSemana(s); return DISC.every(([k]) => c[k] || ESPEC_K.includes(k)); });
    const nRet = ativs.filter(a => a.tipo === "retomada").length;
    const faixaSemana = s => { const c = discSemana(s); return `<div class="faixa-sem" aria-label="Disciplinas nesta semana">${DISC.map(([k]) =>
      `<span class="fs ${c[k] === "N" ? "fs-n" : c[k] === "R" ? "fs-r" : ESPEC_K.includes(k) ? "fs-e" : "fs-0"}" title="${esc(COMP[k])}${c[k] === "R" ? ": em retomada" : c[k] ? "" : ESPEC_K.includes(k) ? ": aula com o professor especialista" : ": ausente"}">${esc(COMP_CURTO[k] || COMP[k])}${c[k] === "R" ? " ↺" : !c[k] && ESPEC_K.includes(k) ? " (esp.)" : ""}</span>`).join("")}</div>`; };
    const retOutros = Object.keys(ondeHab).filter(id => !p.habilidades.includes(id));
    const compDe = id => TODAS[id] ? (COMP_CURTO[TODAS[id].comp] || COMP[TODAS[id].comp]) : "";
    let nA = 0;
    const TIPO_ATIV = { retomada: "Retomada da semana · 2º momento da sexta", avaliacao: "Revisão e avaliação", continuacao: "Continuação" };
    const cardAtiv = (a, si, ai) => { nA++; return `<div class="ativ${a.tipo ? " ativ-" + a.tipo : ""}" id="ativ-${nA}"><div class="ativ-cab"><span class="ativ-n">A${nA}</span><p>${a.dia || a.tipo ? `<span class="ativ-meta">${a.dia ? `<span class="dia-chip">${DIA_LONGO[a.dia] || a.dia}</span>` : ""}${a.tipo ? `<span class="tipo-chip">${TIPO_ATIV[a.tipo]}</span>` : ""}${!a.tipo && a.hab.some(([id]) => TODAS[id] && ESPEC[TODAS[id].comp]) ? `<span class="tipo-chip">Com o especialista de ${[...new Set(a.hab.map(([id]) => TODAS[id] && ESPEC[TODAS[id].comp]).filter(Boolean))].join(" e ")}</span>` : ""}</span>` : ""}${esc(a.t)}</p></div>
      <div class="ativ-tit">Trabalha ${a.hab.length} habilidade${a.hab.length > 1 ? "s" : ""}${new Set(a.hab.map(([id]) => TODAS[id] && TODAS[id].comp)).size > 1 ? ` de ${new Set(a.hab.map(([id]) => TODAS[id] && TODAS[id].comp)).size} áreas` : ""}</div>
      ${a.hab.map(([id, como, obs]) => `<div class="ah"><div class="ah-cab"><span class="cod-chip c-${TODAS[id] ? TODAS[id].comp : ""}">${id}</span>${ehCritica(id) ? `<span class="tag CRIT">Crítica</span>` : ""}<span class="ah-comp">${esc(compDe(id))}</span></div>
        <p><b>Como:</b> ${esc(como)}</p><p class="ah-obs"><b>Observe:</b> ${esc(obs)}</p></div>`).join("")}
      ${detAula("prop:" + pid + ":" + si + ":" + ai)}</div>`; };
    const sec = (tit, corpo, aberto) => `<details class="prop-sec"${aberto ? " open" : ""}><summary>${tit}</summary><div class="prop-in">${corpo}</div></details>`;
    $("#tela").innerHTML = `
      <a class="voltar-link" href="${base}">‹ Todas as propostas</a>
      <div class="prop-eyebrow">${m.mes} · ${m.bim}º bimestre · ${p.semanas} semanas</div>
      <h1>${esc(m.tema)}</h1>
      ${barraTurma(segId, ano)}
      <div class="prop-pergunta"><small>Pergunta do mês</small>${esc(p.pergunta)}</div>
      <div class="comps">${Object.keys(porComp).map(c => `<span class="comp-chip c-${c}">${esc(COMP_CURTO[c] || COMP[c])} ${porComp[c].length}</span>`).join("")}</div>
      <div class="resumo-mapa"><b>${p.semanas} semanas · ${ativs.length} atividades · ${p.habilidades.length} habilidades</b>
        ${semanasOk && !semAtiv.length && !discFalta.length ? `<span class="ok-tx">✓ Todas as disciplinas em todas as semanas e todas as habilidades com atividade.</span>` : `<span class="falta-tx">${[discFalta.length ? "Disciplinas sem habilidade: " + esc(discFalta.join(", ")) : "", !semanasOk ? "Há semana sem alguma disciplina." : "", semAtiv.length ? "Sem atividade: " + semAtiv.join(", ") : ""].filter(Boolean).join(" ")}</span>`}
        <details class="fontes"><summary>Como esta proposta foi montada</summary>
          ${nRet ? `<p>${nRet} retomada${nRet > 1 ? "s" : ""} programada${nRet > 1 ? "s" : ""} (revisão espaçada), ${retOutros.length} habilidade${retOutros.length === 1 ? "" : "s"} de meses anteriores revista${retOutros.length === 1 ? "" : "s"}. Cada atividade trabalha, em média, ${(nLig / ativs.length).toFixed(1).replace(".", ",")} habilidades${integOk ? ", com ERER e Computação no mês" : ""}.</p>` : ""}
          <p>As habilidades não precisam ser trabalhadas uma a uma. Uma atividade bem planejada mobiliza várias ao mesmo tempo, de disciplinas diferentes, desde que o professor saiba o que cada uma pede e o que observar em cada criança. Aqui, cada ligação diz <b>como</b> a atividade contempla a habilidade e <b>o que observar</b>.</p>
          <p>Base: integração curricular por habilidades (Drake e Burns, 2004), mapeamento curricular (Jacobs, 1997), sequências didáticas (Zabala, 1998) e planejamento reverso (Wiggins e McTighe, 2005).</p></details></div>
      <button class="btn bloco usar-prop" data-usar="${pid}">${turmaId() ? "Usar com a turma " + esc(nomeTurma(turmaId())) : "Usar esta proposta"}</button>
      <span class="selo-fonte sugestao">Sugestão do app · não é texto oficial, validar com a equipe pedagógica</span>
      ${sec("Por que este tema", `<p>${esc(p.justificativa)}</p>`, true)}
      ${sec("Como as disciplinas se conectam", p.conexoes.map(c => `<div class="conexao"><b>${esc(c.titulo)}</b><p>${esc(c.texto)}</p>${chipsCod(c.ids)}</div>`).join("") +
        (p.fora ? `<p class="peq"><b>Sem forçar:</b> ${esc(p.fora)}</p>` : ""), true)}
      ${sec("Habilidades críticas em foco", `${p.criticas.map(linhaDep).join("")}
        <p class="peq">${pend.length ? `Na turma ${esc(nomeTurma(turmaId()) || "atual")}, ${pend.length} ainda não ${pend.length > 1 ? "estão marcadas" : "está marcada"} como desenvolvida${pend.length > 1 ? "s" : ""}: a proposta prevê observar e registrar o andamento.` : "Todas marcadas como desenvolvidas nesta turma."}</p>`, true)}
      ${sec("Como a semana se distribui", blocoRotina())}
      ${sec("Revisão e avaliação: o que diz a ciência cognitiva", blocoRevisao())}
      ${sec(`Atividades, semana a semana (${ativs.length})`, `<p class="peq"><b>Cada dia tem uma atividade principal</b> (segunda a sexta); na sexta, a <b>retomada da semana</b> é um 2º momento curto. Projetos maiores ganham um dia de <b>continuação</b>. Em cada atividade: o dia sugerido, as habilidades que ela trabalha, <b>como</b> e <b>o que observar</b>. No topo de cada semana, as 8 disciplinas: <span class="fs fs-n">roxo</span> = atividade nova; <span class="fs fs-r">↺</span> = em retomada (revisão); <span class="fs fs-e">(esp.)</span> = aula com o professor especialista.</p>` +
        p.sequencia.map((s, si) => `<div class="semana${s.tipo ? " semana-" + s.tipo : ""}"><div class="semana-tit">${esc(s.titulo)}</div>${faixaSemana(s)}${s.atividades.map((a, ai) => cardAtiv(a, si, ai)).join("")}</div>`).join(""), true)}
      ${sec(`Mapa: cada habilidade em quais atividades (${p.habilidades.length})`, `<p class="peq">Toque no número para ir à atividade.</p>` +
        Object.entries(porComp).map(([c, ids]) => `<div class="dep-tit">${esc(COMP[c])}</div>${ids.map(id => `<div class="mapa-l">${linhaDep(id)}<div class="mapa-a">${(ondeHab[id] || []).map(n => `<a href="#" data-ir="${n}" class="ativ-chip">A${n}</a>`).join("") || `<span class="falta-tx">sem atividade</span>`}</div></div>`).join("")}`).join("") +
        (retOutros.length ? `<div class="dep-tit">Retomadas de meses anteriores (revisão)</div>${retOutros.map(id => `<div class="mapa-l">${linhaDep(id)}<div class="mapa-a">${ondeHab[id].map(n => `<a href="#" data-ir="${n}" class="ativ-chip">A${n}</a>`).join("")}</div></div>`).join("")}` : ""))}
      ${sec("ERER e Computação", `<p>${esc(p.integracao)}</p><div class="dep-tit">Cuidados</div>${lista(p.cuidados)}`)}
      ${sec("Objetivos", lista(p.objetivos))}
      ${sec("Metodologias", lista(p.metodologias))}
      ${sec("Recursos", lista(p.recursos))}
      ${sec("Avaliação", lista(p.avaliacao))}
      ${sec("Inclusão", lista(p.inclusao))}
      ${p.nota ? `<p class="crit-nota">${esc(p.nota)}</p>` : ""}
      ${listaFontes(p.fontes)}
      <button class="btn bloco" data-usar="${pid}" style="margin-top:18px">${turmaId() ? "Usar com a turma " + esc(nomeTurma(turmaId())) : "Usar esta proposta"}</button>`;
    $("#tela").onclick = e => {
      if (cliqueAula(e)) return;
      const b = e.target.closest("[data-usar]"); if (b) return usarProposta(segId, ano, b.dataset.usar);
      const g = e.target.closest("[data-ir]");
      if (g) { e.preventDefault(); const sq = document.getElementById("ativ-" + g.dataset.ir)?.closest("details.prop-sec"); if (sq) sq.open = true;
        const alvo = document.getElementById("ativ-" + g.dataset.ir); if (alvo) { alvo.scrollIntoView({ behavior: "smooth", block: "center" }); alvo.classList.add("pisca"); setTimeout(() => alvo.classList.remove("pisca"), 1400); } }
    };
  };

  /* v0.23: as propostas foram redistribuídas (todo dia tem atividade). Os planos já salvos a partir de uma proposta
     são refeitos com os novos dias, levando as marcações (Realizada etc.) pelo texto da atividade; atividades
     escritas ou editadas pelo professor continuam no plano, no fim. */
  function migrarPlanosDias() {
    let n = 0;
    [st.plano, ...st.planos].forEach(p => {
      if (!p || !p.proposta || p.dias2 || !(p.atividades || []).length) return;
      const d = DADOS[p.seg + "/" + p.ano], pr = d && d.prop[p.proposta]; if (!pr) return;
      const corpo = t => (t || "").replace(/^Semana \d+[^:]{0,40}: /, "");
      const velhas = p.atividades.map(a => ({ a, b: corpo(a.t), usada: false }));
      const novas = pr.sequencia.flatMap(s => s.atividades.map(a => ({ t: textoAtivProp(s, a), habs: a.hab.map(x => x[0]),
        como: Object.fromEntries(a.hab.map(x => [x[0], x[1]])), obs: Object.fromEntries(a.hab.map(x => [x[0], x[2]])), dia: a.dia || "", tipo: a.tipo || "", sem: s.titulo.split(" · ")[0] })));
      novas.forEach(na => { const b = corpo(na.t); const v = velhas.find(x => !x.usada && (x.b === b || (x.b.length > 20 && b.includes(x.b))));
        if (v) { v.usada = true; if (v.a.sit) { na.sit = v.a.sit; na.sitD = v.a.sitD; } } });
      velhas.filter(v => !v.usada && !novas.some(na => corpo(na.t).includes(v.b))).forEach(v => novas.push(v.a));
      p.atividades = novas; p.dias2 = true; n++;
    });
    if (n) { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} }
  }
  const textoAtivProp = (s, a) => s.titulo.split(" · ")[0] + (a.dia ? " · " + (DIA_LONGO[a.dia] || a.dia) : "") + (a.tipo === "retomada" ? " · Retomada" : a.tipo === "avaliacao" ? " · Revisão e avaliação" : "") + ": " + a.t;
  function usarProposta(seg, ano, pid) {
    const d = DADOS[seg + "/" + ano], m = d.mapa.find(x => x.id === pid), p = d.prop[pid];
    if (st.plano.habilidades.length && !st.plano.id && !window.confirm("Você tem um planejamento em andamento que ainda não foi salvo. Substituir pela proposta?")) return;
    const t = turmaDoAno(seg + "/" + ano);
    const bl = arr => arr.map(x => "• " + x).join("\n");
    const plano = Object.assign(vazioPlano(), {
      seg, ano, turmaId: t, turma: nomeTurma(t), proposta: pid, escola: st.perfil.escola, professor: st.perfil.professor,
      tema: m.mes + ": " + m.tema, bimestre: m.bim + "º bimestre", periodo: m.mes + " (" + p.semanas + " semanas)",
      objetivos: "Pergunta do mês: " + p.pergunta + "\n" + bl(p.objetivos),
      metodologia: "COMO AS DISCIPLINAS SE CONECTAM\n" + p.conexoes.map(c => "• " + c.titulo + ": " + c.texto).join("\n") +
        "\n\n(As atividades, com as habilidades que cada uma trabalha, estão na seção Atividades.)" +
        "\n\nMETODOLOGIAS\n" + bl(p.metodologias) + "\n\nERER E COMPUTAÇÃO\n" + p.integracao,
      recursos: bl(p.recursos), avaliacao: bl(p.avaliacao),
      observacoes: "Inclusão:\n" + bl(p.inclusao) + "\n\nCuidados:\n" + bl(p.cuidados) + (p.nota ? "\n\n" + p.nota : "") +
        "\n\nProposta do Currículo Digital · sugestão do app, validar com a equipe pedagógica.",
      habilidades: [...p.habilidades],
      atividades: p.sequencia.flatMap(s => s.atividades.map(a => ({
        t: textoAtivProp(s, a), habs: a.hab.map(x => x[0]),
        como: Object.fromEntries(a.hab.map(x => [x[0], x[1]])), obs: Object.fromEntries(a.hab.map(x => [x[0], x[2]])),
        dia: a.dia || "", tipo: a.tipo || "", sem: s.titulo.split(" · ")[0] }))), dias2: true
    });
    st.plano = plano; guardar();
    ir("#/planejar"); setTimeout(() => aviso("Proposta salva em Meus planos" + (t ? " (turma " + nomeTurma(t) + ")" : "") + ". Edite à vontade."), 50);
  }

  telas.sobre = function () {
    const linhaAno = (k, rot, integ) => { const d = DADOS[k]; if (!d) return ""; const n = c => d.habs.filter(h => h.comp === c).length;
      return `<div class="nota"><b>${rot}:</b> Deliberação CME nº 41/2022 (proposta curricular de Mesquita adequada à BNCC), com a divisão por bimestres do município.
      Português ${n("LP")}, Matemática ${n("MA")}, Ciências ${n("CI")}, História ${n("HI")}, Geografia ${n("GE")}, Arte ${n("AR")}, Ed. Física ${n("EF")}, Ens. Religioso ${n("ER")}.
      ERER e Computação: ${integ}.</div>`; };
    $("#tela").innerHTML = `
      <h1>Sobre o app</h1>
      <p class="sub">Versão de teste ${VERSAO_APP} · disponível: Anos Iniciais, 1º ao 4º ano (4º ano em construção: propostas prontas de fevereiro a setembro).</p>
      <h2>Fontes</h2>
      ${linhaAno("iniciais/1", "1º ano", "EF01CO01 a 07 e EF01ERERMESQ01 a 04")}
      ${linhaAno("iniciais/2", "2º ano", "EF02CO01 a 06 e EF02ERERMESQ01 a 03")}
      ${linhaAno("iniciais/3", "3º ano", "EF03CO01 a 09, EF03COMESQ01 e 02 e EF03ERERMESQ01 e 02")}
      ${linhaAno("iniciais/4", "4º ano", "EF04CO01 a 08, EF04COMESQ01 e 02 e EF04ERERMESQ01 e 02")}
      <div class="nota">ERER e Computação vêm do Currículo integrado de Computação e ERER de Mesquita. Códigos com "MESQ" ou ".RJ" são do município/estado.</div>
      <h2>Sugestões do app</h2>
      <div class="nota sup">As ligações de cada habilidade com ERER e Computação e as ideias de atividade foram criadas para este protótipo. Não são texto oficial e devem ser validadas pela equipe pedagógica.</div>
      <div class="nota sup"><b>Habilidades críticas:</b> as que precisam estar consolidadas para que outras avancem. A escolha e as ligações “depende de / sustenta” são inferência da equipe do app a partir de pesquisa sobre progressões de aprendizagem, alfabetização e numeramento (as fontes aparecem em cada habilidade). O currículo oficial não liga os códigos entre si.</div>
      <div class="nota sup"><b>Andamento:</b> Não iniciada, Em desenvolvimento ou Desenvolvida, com data e observação opcional. Fica neste aparelho, separado por turma (Minhas turmas).</div>
      <div class="nota sup"><b>Propostas mensais:</b> planejamentos prontos de fevereiro a dezembro, com habilidades de várias disciplinas, conexões explicadas, sequência de atividades, metodologias, avaliação e inclusão. Escritas pelo app a partir do currículo de Mesquita e de pesquisa sobre planejamento interdisciplinar (fontes em cada proposta).</div>
      <div class="nota sup">Arte, Educação Física e Ensino Religioso não têm divisão por bimestre no documento; aparecem em todos os bimestres.</div>
      <h2>Privacidade</h2>
      <div class="nota">O app não envia dados para nenhum servidor. Os planejamentos ficam apenas neste aparelho.</div>
      <h2>Instalar no celular</h2>
      <div class="nota"><b>Android (Chrome):</b> menu ⋮ → "Instalar app".<br><b>iPhone (Safari):</b> Compartilhar → "Adicionar à Tela de Início".</div>`;
    $("#tela").onclick = null;
  };

  /* ---------- Planejamento da aula (v0.16) ----------
     Cada atividade das propostas (ou de um plano feito a partir delas) abre um planejamento detalhado da aula,
     montado a partir dos dados da proposta: habilidades com "Como" e "Observe", recursos e inclusão do mês,
     e materiais gratuitos de fontes oficiais ou públicas com link conferido (js/materiais-1ano.js). Sugestão do app. */
  const matDe = (seg, ano) => (DADOS[(seg || "iniciais") + "/" + (ano || "1")] || dadoCtx()).mat;
  const detAula = k => `<details class="aula" data-aula="${k}"><summary>Planejamento da aula</summary><div class="aula-in"></div></details>`;
  function aulaPorChave(k) {
    const pt = k.split(":");
    if (pt[0] === "prop") {
      const d = DADOS[ctxAtual()] || DADOS["iniciais/1"], pr = d.prop[pt[1]], s = pr && pr.sequencia[+pt[2]], a = s && s.atividades[+pt[3]];
      if (!a) return null;
      return { t: a.t, hab: a.hab, dia: a.dia, tipo: a.tipo, sem: s.titulo.split(" · ")[0], mes: pt[1], seg: rotaAtual.seg || "iniciais", ano: rotaAtual.ano || "1" };
    }
    const p = st.plano, a = (p.atividades || [])[+pt[1]]; if (!a) return null;
    let t = a.t || "", dia = a.dia, tipo = a.tipo, sem = a.sem;
    const m = !a.sem && /^(Semana \d+)(?: · (Segunda|Terça|Quarta|Quinta|Sexta))?(?: · (Retomada|Revisão e avaliação))?: ([\s\S]*)$/.exec(t);
    if (m) { sem = m[1]; dia = Object.keys(DIA_LONGO).find(x => DIA_LONGO[x] === m[2]) || ""; tipo = m[3] === "Retomada" ? "retomada" : m[3] ? "avaliacao" : ""; t = m[4]; }
    else if (a.sem) t = t.replace(/^Semana \d+[^:]*: /, "");
    return { t, hab: a.habs.filter(id => TODAS[id]).map(id => [id, (a.como || {})[id] || "", (a.obs || {})[id] || ""]), dia, tipo, sem, mes: p.proposta, seg: p.seg, ano: p.ano, plano: p, i: +pt[1] };
  }
  const materiaisDe = (ids, x) => matDe(x && x.seg, x && x.ano).map(m => ({ m, n: m.habs.filter(h => ids.includes(h)).length })).filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map(x => x.m);
  const DUR = { "": "cerca de 50 a 60 minutos", continuacao: "cerca de 50 minutos", retomada: "20 a 30 minutos (2º momento da sexta)", avaliacao: "40 a 50 minutos, em pequenos grupos" };
  function htmlAula(x, imp) {
    const d = DADOS[(x.seg || "iniciais") + "/" + (x.ano || "1")] || {}, pr = (d.prop || {})[x.mes], mm = (d.mapa || []).find(y => y.id === x.mes);
    const ids = x.hab.map(h => h[0]), tipo = x.tipo || "";
    const espec = [...new Set(ids.map(id => ESPEC[TODAS[id].comp]).filter(Boolean))];
    const comoL = x.hab.filter(h => h[1]).map(([id, como]) => `<li><b>${esc(COMP_CURTO[TODAS[id].comp] || COMP[TODAS[id].comp])}</b> (${id}): ${esc(como)}</li>`).join("");
    const passos = tipo === "continuacao" ? [
        ["Retomar onde parou (5 a 10 min)", "Mostre o que a turma produziu no dia anterior e pergunte: o que falta fazer?"],
        ["Concluir (30 a 40 min)", esc(x.t) + (comoL ? `<ul>${comoL}</ul>` : "")],
        ["Apresentar e registrar (10 min)", "Cada grupo ou criança mostra o resultado; registre no mural ou no caderno."]]
      : tipo === "retomada" ? [
        ["Lembrar antes de ver (5 min)", "Sem mostrar o material, pergunte o que a turma lembra do que já foi trabalhado. Deixe várias crianças responderem antes de confirmar (prática de recuperação)."],
        ["Atividade curta", esc(x.t) + (comoL ? `<ul>${comoL}</ul>` : "")],
        ["Devolutiva na hora", "Confirme o que lembraram e mostre o modelo para quem ainda não lembrou. Anote quem precisa de mais uma retomada."]]
      : tipo === "avaliacao" ? [
        ["Organização", "Grupos pequenos ou rodízio de cantos. Você acompanha um grupo por vez; os outros fazem tarefas que já conhecem."],
        ["Atividade", esc(x.t) + (comoL ? `<ul>${comoL}</ul>` : "")],
        ["Registro do professor", "Para cada criança observada, anote o que ela já faz (lista “O que observar”). Sem nota e sem prova escrita longa."],
        ["Devolutiva", "Diga a cada criança uma coisa que ela já faz bem e qual é o próximo passo."]]
      : [
        ["Abertura (5 a 10 min)", `Conte o que vão fazer${pr ? ` e retome a pergunta do mês: “${esc(pr.pergunta)}”` : ""}. Pergunte o que as crianças já sabem.`],
        ["Atividade (30 a 40 min)", esc(x.t) + (comoL ? `<ul>${comoL}</ul>` : "")],
        ["Registro (5 a 10 min)", "Cada criança registra do seu jeito: desenho, escrita espontânea, letras móveis, colagem ou fala que você anota."],
        ["Fechamento (5 min)", "Roda rápida: “O que aprendemos hoje?”. Peça a duas ou três crianças que expliquem com as próprias palavras."]];
    const obs = x.hab.filter(h => h[2]);
    const mats = materiaisDe(ids, x);
    const matHtml = mats.length ? mats.map(m => `<div class="mat"><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.titulo)}</a>
        <div class="mat-meta">${esc(m.fonte)} · ${esc(m.tipo)} · ${m.para === "turma" ? "para usar com a turma" : "para o professor planejar"} · gratuito</div>
        <p>${esc(m.uso)}</p>${m.cuidado ? `<p class="mat-cuid"><b>Atenção:</b> ${esc(m.cuidado)}</p>` : ""}${imp ? `<div class="mat-url">${esc(m.url)}</div>` : ""}</div>`).join("") +
        `<p class="peq">Links abertos e conferidos pela equipe do app em ${dtCurta(mats[0].conferido)}/${mats[0].conferido.slice(0, 4)}. Só fontes gratuitas, oficiais ou públicas.</p>`
      : `<p class="peq">Ainda não há material oficial conferido para as habilidades desta aula. Use os recursos do mês.</p>`;
    const H = imp ? "h2" : "h4";
    return `${imp ? "" : `<p class="aula-sub">${[x.sem, x.dia ? DIA_LONGO[x.dia] || x.dia : "", tipo === "retomada" ? "Retomada (revisão)" : tipo === "avaliacao" ? "Revisão e avaliação" : ""].filter(Boolean).map(esc).join(" · ")}${x.sem ? " · " : ""}duração sugerida: ${DUR[tipo] || DUR[""]}</p>`}
      ${espec.length ? `<p class="aula-esp">Envolve ${espec.join(" e ")}, que a turma tem com professor especialista: combine com ele(a) ou faça só a parte de sala.</p>` : ""}
      <${H}>Objetivo da aula</${H}>${obs.length ? `<p>Ao final, espera-se que as crianças:</p><ul>${obs.map(([, , o]) => `<li>${esc(o)}</li>`).join("")}</ul>` : `<p>${esc(x.t)}</p>`}
      <${H}>Habilidades trabalhadas (${ids.length})</${H}>${imp ? `<table><tr><th>Código</th><th>Habilidade</th><th>Como esta aula trabalha</th></tr>${x.hab.map(([id, como]) => `<tr><td><b>${id}</b><br>${esc(COMP_CURTO[TODAS[id].comp] || COMP[TODAS[id].comp])}</td><td>${esc(TODAS[id].texto)}</td><td>${esc(como)}</td></tr>`).join("")}</table>`
        : x.hab.map(([id]) => `<div class="aula-hab"><a class="cod-chip c-${TODAS[id].comp} cod-link" href="#/hab/${id}">${id} ›</a> ${esc(TODAS[id].texto)}</div>`).join("")}
      <${H}>Passo a passo</${H}><ol class="aula-passos">${passos.map(([t, c]) => `<li><b>${t}.</b> ${c}</li>`).join("")}</ol>
      ${pr ? `<${H}>Materiais da sala</${H}><p class="peq">Do mês de ${esc(mm ? mm.mes : "")}; escolha o que esta aula usa.</p><ul>${pr.recursos.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
      <${H}>Materiais gratuitos na internet</${H}>${matHtml}
      <${H}>Adaptações</${H}><ul>${(pr ? pr.inclusao : []).map(r => `<li>${esc(r)}</li>`).join("")}
        <li>Quem ainda não escreve: registro por desenho, letras móveis ou com você como escriba.</li>
        <li>Quem já avançou: um passo a mais (uma palavra nova, explicar para um colega, criar o desafio do outro).</li></ul>
      <${H}>Avaliação: o que observar</${H}>${obs.length ? `<ul class="aula-check">${obs.map(([id, , o]) => `<li><span class="cx" aria-hidden="true"></span>${esc(o)} <small>(${id})</small></li>`).join("")}</ul>` : ""}
      <p class="peq">Depois da aula, marque a situação da atividade e o andamento das habilidades da turma no app.</p>`;
  }
  function htmlAulaDoc(x) {
    const d = DADOS[(x.seg || "iniciais") + "/" + (x.ano || "1")] || {}, mm = (d.mapa || []).find(y => y.id === x.mes);
    const p = x.plano || {};
    return `<div class="doc">
      <div class="dcab"><div class="bloco"><b>Prefeitura de Mesquita</b><br><small>Secretaria Municipal de Educação</small></div>
      <div><h1>Planejamento da aula · ${esc(nomeAno(x.seg || "iniciais", x.ano || "1"))}</h1><div>${mm ? esc(mm.mes + ": " + mm.tema) : esc(p.tema || "")}</div></div></div>
      <table><tr><th>Unidade escolar</th><td>${esc(p.escola || st.perfil.escola)}</td><th>Turma</th><td>${esc(nomeTurma(p.turmaId) || p.turma || nomeTurma(turmaId()))}</td></tr>
      <tr><th>Professor(a)</th><td>${esc(p.professor || st.perfil.professor)}</td><th>Data</th><td></td></tr>
      <tr><th>Semana / dia</th><td>${esc([x.sem, x.dia ? DIA_LONGO[x.dia] || x.dia : ""].filter(Boolean).join(" · "))}</td><th>Duração sugerida</th><td>${DUR[x.tipo || ""] || DUR[""]}</td></tr></table>
      <h2>Atividade</h2><p>${esc(x.t)}</p>
      ${htmlAula(x, true)}
      <h2>Situação da aula</h2><p>☐ Realizada &nbsp; ☐ Em desenvolvimento &nbsp; ☐ Não desenvolvida &nbsp;&nbsp; Observações: ____________________________________________</p>
      <div class="rodape">Sugestão do app (não é texto oficial; validar com a equipe pedagógica). Gerado no Currículo Digital de Mesquita (versão de teste) · Habilidades: BNCC, Deliberação CME 41/2022 e Currículo integrado de Computação e ERER de Mesquita.</div></div>`;
  }
  function cliqueAula(e) {
    const imp = e.target.closest("[data-imp-aula]");
    if (imp) { const x = aulaPorChave(imp.dataset.impAula); if (x) { let dd = $("#impressao"); if (!dd) { dd = document.createElement("div"); dd.id = "impressao"; document.body.appendChild(dd); } dd.innerHTML = htmlAulaDoc(x); window.print(); } return true; }
    const sm = e.target.closest("details.aula > summary");
    if (sm) { const det = sm.parentElement, box = det.querySelector(".aula-in");
      if (!box.dataset.ok) { const x = aulaPorChave(det.dataset.aula); box.innerHTML = x ? htmlAula(x) + `<button class="btn sec peq" data-imp-aula="${det.dataset.aula}">Imprimir esta aula</button><span class="selo-fonte sugestao">Sugestão do app · validar com a equipe pedagógica</span>` : "<p class='peq'>Aula não encontrada.</p>"; box.dataset.ok = "1"; }
      return true; }
    return false;
  }

  /* ---------- Documento (impressão e Word) ---------- */
  function htmlDoc(p) {
    const sel = p.habilidades.map(id => TODAS[id]).filter(Boolean);
    const linhas = lista => lista.map(h => `<tr><td><b>${h.id}</b></td><td>${esc(COMP[h.comp])}</td><td>${esc(h.texto)}</td></tr>`).join("");
    const comps = sel.filter(h => h.comp !== "CO" && h.comp !== "ERER");
    const integ = sel.filter(h => h.comp === "CO" || h.comp === "ERER");
    const bloco = (t, v) => v ? `<h2>${t}</h2><div>${esc(v).replace(/\n/g, "<br>")}</div>` : "";
    const ctx = [SEGS[p.seg]?.nome, nomeAno(p.seg, p.ano)].filter(Boolean).join(" · ");
    return `<div class="doc">
      <div class="dcab"><div class="bloco"><b>Prefeitura de Mesquita</b><br><small>Secretaria Municipal de Educação</small></div>
      <div><h1>Planejamento${ctx ? " · " + esc(ctx) : ""}</h1><div>${esc(p.tema)}</div></div></div>
      <table><tr><th>Unidade escolar</th><td>${esc(p.escola)}</td><th>Turma</th><td>${esc(nomeTurma(p.turmaId) || p.turma)}</td></tr>
      <tr><th>Professor(a)</th><td>${esc(p.professor)}</td><th>Bimestre / período</th><td>${esc(p.bimestre)} ${esc(p.periodo)}</td></tr></table>
      <h2>Habilidades dos componentes curriculares</h2>
      ${comps.length ? `<table><tr><th>Código</th><th>Componente</th><th>Habilidade</th></tr>${linhas(comps)}</table>` : "<div>—</div>"}
      <h2>Habilidades integradoras: ERER e Computação</h2>
      ${integ.length ? `<table><tr><th>Código</th><th>Área</th><th>Habilidade</th></tr>${linhas(integ)}</table>` : "<div>—</div>"}
      ${(p.atividades || []).length ? `<h2>Atividades e habilidades trabalhadas</h2>${cumprimento(p).marc ? `<p><b>Cumprimento:</b> ${SIT_PLANO[cumprimento(p).s]}</p>` : ""}<table><tr><th>Nº</th><th>Atividade</th><th>Habilidades</th>${cumprimento(p).marc ? "<th>Situação</th>" : ""}</tr>${p.atividades.map((a, i) =>
        `<tr><td>A${i + 1}</td><td>${esc(a.t)}</td><td>${a.habs.filter(id => p.habilidades.includes(id)).map(id => `<b>${id}</b>${a.como && a.como[id] ? ": " + esc(a.como[id]) : ""}`).join("<br>")}</td>${cumprimento(p).marc ? `<td>${a.sit ? SIT[a.sit][0] + (a.sitD ? " (" + dtCurta(a.sitD) + ")" : "") : "—"}</td>` : ""}</tr>`).join("")}</table>` : ""}
      ${bloco("Objetivos de aprendizagem", p.objetivos)}${bloco("Metodologia / sequência de atividades", p.metodologia)}
      ${bloco("Recursos", p.recursos)}${bloco("Avaliação", p.avaliacao)}${bloco("Observações / adaptações", p.observacoes)}
      ${p.proposta ? `<div class="rodape">Baseado na proposta mensal do Currículo Digital: sugestão do app, validar com a equipe pedagógica.</div>` : ""}
      <div class="rodape">Gerado no Currículo Digital de Mesquita (versão de teste) · Habilidades: BNCC, Deliberação CME 41/2022 e Currículo integrado de Computação e ERER de Mesquita.</div></div>`;
  }
  function montarDoc(p) {
    let d = $("#impressao");
    if (!d) { d = document.createElement("div"); d.id = "impressao"; document.body.appendChild(d); }
    d.innerHTML = htmlDoc(p);
  }
  function baixarWord(p) {
    const css = `body{font-family:Calibri,Arial,sans-serif;font-size:11pt}table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px;vertical-align:top}th{background:#efeaf7;color:#3E276A;text-align:left}h1,h2{color:#3E276A}.bloco{background:#3E276A;color:#fff;padding:6px}`;
    const html = `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${htmlDoc(p)}</body></html>`;
    const nome = "planejamento-" + sem(p.tema || nomeAno(p.seg, p.ano) || "plano").replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".doc";
    baixar(nome, "﻿" + html, "application/msword");
  }
  function baixar(nome, conteudo, tipo) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    a.download = nome; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- Rotas ---------- */
  function ir(h) { if (location.hash === h) rotear(); else location.hash = h; }
  let voltarPlano = false, destaqueHab = "";
  function rotear() {
    const partes = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    let aba = "inicio", pai = null, contexto = "Planejamento escolar";
    rotaAtual = { seg: "", ano: "" };
    if (!(partes[0] === "seg" && partes[2] && !partes[3]) && partes[0] !== "hab") voltarPlano = false;
    if (partes[0] === "seg" && SEGS[partes[1]]) {
      const s = SEGS[partes[1]];
      if (partes[2]) {
        rotaAtual = { seg: s.id, ano: partes[2] };
        contexto = s.nome + " · " + nomeAno(s.id, partes[2]);
        if (partes[3] === "propostas") {
          pai = partes[4] ? "#/seg/" + s.id + "/" + partes[2] + "/propostas" : "#/seg/" + s.id + "/" + partes[2];
          telas.propostas(s.id, partes[2], partes[4]);
        } else if (partes[3]) { pai = "#/seg/" + s.id + "/" + partes[2]; telas.habilidades(s.id, partes[2], partes[3]); }
        else { pai = "#/seg/" + s.id; telas.disciplinas(s.id, partes[2]); }
        aba = "habilidades";
      } else { pai = "#/segmentos"; contexto = s.nome; telas.segmento(s.id); aba = "segmentos"; }
    } else if (partes[0] === "hab" && TODAS[partes[1]]) {
      // abre a habilidade explicada no painel de Habilidades e permite voltar ao plano com um toque
      const id = partes[1], h = TODAS[id], ctx = st.plano.seg && DADOS[st.plano.seg + "/" + st.plano.ano] ? st.plano.seg + "/" + st.plano.ano : Object.keys(DADOS).find(k => [...DADOS[k].habs, ...DADOS[k].integ].includes(h));
      voltarPlano = location.hash !== "#/planejar"; voltarPlano = true;
      st.anoBim = h.bim && h.bim.length ? (h.bim.includes(st.anoBim) ? st.anoBim : h.bim[0]) : (st.anoBim || 1);
      buscaGeral = ""; expandidos.add(id); destaqueHab = id; salvar();
      const [sg, an] = ctx.split("/"); return location.replace("#/seg/" + sg + "/" + an);
    } else if (partes[0] === "habilidades") {
      // aba Habilidades: vai direto ao último segmento/ano usado (ou ao da turma); sem nenhum, escolhe o segmento
      const tc = st.turmas.find(t => temDados(t.seg, t.ano));
      const ctx = (st.ultimoCtx && DADOS[st.ultimoCtx]) ? st.ultimoCtx : tc ? tc.seg + "/" + tc.ano : Object.keys(DADOS).length === 1 ? Object.keys(DADOS)[0] : "";
      if (ctx) { const [sg, an] = ctx.split("/"); return location.replace("#/seg/" + sg + "/" + an); }
      aba = "segmentos"; contexto = "Segmentos"; telas.segmentos();
    } else if (["planejar", "planos", "sobre", "turmas", "segmentos"].includes(partes[0])) {
      aba = partes[0];
      contexto = { planejar: "Plano", planos: "Meus planos", sobre: "Sobre o app", turmas: "Gerenciar turmas", segmentos: "Segmentos" }[aba];
      telas[aba]();
      if (aba === "planejar") { pai = "#/planos"; aba = "planos"; }
      if (aba === "turmas") { pai = "#/inicio"; aba = "inicio"; }
      if (aba === "sobre") pai = "#/";
    } else if (partes[0] === "inicio" || st.turmas.length) { contexto = "Início"; telas.inicio(); }
    else { aba = "segmentos"; contexto = "Segmentos"; telas.segmentos(); }
    $("#voltar").hidden = !pai;
    $("#voltar").onclick = () => ir(pai);
    $("#contexto").textContent = contexto;
    document.querySelectorAll(".abas a").forEach(a => a.classList.toggle("ativa", a.dataset.aba === aba));
    window.scrollTo(0, 0);
  }
  migrarPlanosDias();
  window.addEventListener("hashchange", rotear);
  atualizarContador();
  rotear();
  /* Voltar ao topo: aparece depois de rolar um pouco */
  const botaoTopo = $("#topo-btn");
  window.addEventListener("scroll", () => { botaoTopo.hidden = window.scrollY < 400; }, { passive: true });
  botaoTopo.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  /* Atualização automática: o app procura versão nova ao abrir e ao voltar para ele; quando chega, recarrega sozinho (os planos ficam salvos no aparelho) */
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    const tinhaControle = !!navigator.serviceWorker.controller;
    let recarregou = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!tinhaControle || recarregou) return;
      recarregou = true; location.reload();
    });
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
      document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); });
    }).catch(() => {});
  }
})();

"use strict";

/* ------------------------------------------------------------------ *
 * Modelo em branco: mesma estrutura da planilha, sem os valores da    *
 * empresa. Os valores reais vêm de valores-padrao.js (fora do git)    *
 * ou de um arquivo importado.                                         *
 * ------------------------------------------------------------------ */
const MODELO_EM_BRANCO = {
  versao: 1,
  operacao: { cavalos: 0, carretasPorCavalo: 0, entregasPorCavaloDia: 0, diasMes: 22, kmViagem: 0 },
  horasMes: 220,
  bdi: 0,
  arredondarEncargos: true,
  equipe: [
    { nome: "Motorista", porCavalo: true, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 },
    { nome: "Operador multifuncional", porCavalo: false, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 },
    { nome: "Assistente operacional", porCavalo: false, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 },
    { nome: "Auxiliar operacional", porCavalo: false, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 },
    { nome: "Auxiliar administrativo", porCavalo: false, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 },
    { nome: "Mecânico / borracheiro", porCavalo: false, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 },
    { nome: "Gestor", porCavalo: false, qtd: 0, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 }
  ],
  encargos: {
    A: [
      { cod: "A.1", nome: "INSS", pct: 0.20 },
      { cod: "A.2", nome: "FGTS", pct: 0.08 },
      { cod: "A.3", nome: "SESI / SESC", pct: 0.015 },
      { cod: "A.4", nome: "SENAI / SENAC", pct: 0.01 },
      { cod: "A.5", nome: "INCRA", pct: 0.002 },
      { cod: "A.6", nome: "Salário-educação", pct: 0.025 },
      { cod: "A.7", nome: "Seguro acidente / RAT", pct: 0.03 },
      { cod: "A.8", nome: "SEBRAE", pct: 0 },
      { cod: "A.9", nome: "SECONCI", pct: 0 }
    ],
    B: [
      { cod: "B.1", nome: "Férias + 1/3", pct: 0.1111 },
      { cod: "B.2", nome: "13º salário", pct: 0.0833 },
      { cod: "B.3", nome: "Auxílio-enfermidade", pct: 0.0079 },
      { cod: "B.4", nome: "Feriados / dias não trabalhados (não se aplica a mensalistas)", pct: 0 },
      { cod: "B.5", nome: "Licença-paternidade", pct: 0.0002 },
      { cod: "B.6", nome: "Repouso semanal remunerado (não se aplica a mensalistas)", pct: 0 },
      { cod: "B.7", nome: "Aviso prévio trabalhado", pct: 0.0066 },
      { cod: "B.8", nome: "Acidente de trabalho", pct: 0.0004 },
      { cod: "B.9", nome: "Faltas justificadas", pct: 0.0317 }
    ],
    C: [
      { cod: "C.1", nome: "Provisão para rescisão sem justa causa", pct: 0.0383 },
      { cod: "C.2", nome: "Aviso prévio indenizado", pct: 0.0595 },
      { cod: "C.3", nome: "Indenização adicional", pct: 0 }
    ]
  },
  custosMensais: [
    { nome: "Internet", valor: 0, rateio: 1 },
    { nome: "Locação do pátio", valor: 0, rateio: 1 },
    { nome: "Energia", valor: 0, rateio: 1 },
    { nome: "Segurança", valor: 0, rateio: 1 }
  ],
  custosPorViagem: [
    { nome: "Seguro do veículo", valor: 0 },
    { nome: "IPVA", valor: 0 },
    { nome: "Depreciação + remuneração do capital (cavalo + carreta)", valor: 0 },
    { nome: "Rastreamento / telemetria", valor: 0 }
  ],
  variavel: { consumoKmL: 0, precoDiesel: 0, manutencaoPorKm: 0 },
  preco: { lucro: 0, impostos: 0, fretePraticado: 0 },
  terminal: {
    qtdTransporte: 0,
    adicionalTransporte: 0,
    receitas: [
      { nome: "Diária de armazenagem de container", preco: 0, periodos: 0, qtd: 0 },
      { nome: "Locação de container (por mês ou fração)", preco: 0, periodos: 1, qtd: 0 },
      { nome: "Transbordo de carga batida (por container)", preco: 0, periodos: 1, qtd: 0 },
      { nome: "Transbordo de carga paletizada (por container)", preco: 0, periodos: 1, qtd: 0 },
      { nome: "Handling in/out (por movimento)", preco: 0, periodos: 1, qtd: 0 }
    ],
    empilhadeira: 0,
    horasEmpilhadeira: 0,
    consumoEmpilhadeiraLh: 0,
    aluguelContainerUnit: 0,
    outrosCustos: [],
    impostos: 0
  },
  proposta: PROPOSTA_INICIAL()
};

// Proposta comercial: dados de quem emite, cliente, itens e condições.
function PROPOSTA_INICIAL() {
  return {
    numero: "",
    data: "",
    validadeDias: 15,
    emissor: { nome: "Norte Terminais", documento: "", endereco: "", telefone: "", email: "", responsavel: "" },
    cliente: { nome: "", documento: "", contato: "", telefone: "", email: "" },
    apresentacao: "Apresentamos nossa proposta para prestação de serviços de transporte rodoviário de containers, conforme as condições abaixo.",
    itens: [
      { tipo: "direto", descricao: "Transporte de container – entrega direta (terminal portuário → cliente → devolução do vazio)", unidade: "viagem", qtd: 1, preco: 0 }
    ],
    pagamento: "",
    prazo: "",
    observacoes: "Valores com impostos inclusos (ISS, PIS e COFINS).\nAd valorem de 0,15% sobre o valor da carga."
  };
}

const CHAVE_STORAGE = "norte-terminais:valores:v1";
const copia = (o) => JSON.parse(JSON.stringify(o));
function padrao() {
  const base = copia(window.VALORES_PADRAO || MODELO_EM_BRANCO);
  if (!base.proposta) {
    base.proposta = PROPOSTA_INICIAL();
    base.proposta.itens[0].preco = base.preco.fretePraticado;
  }
  return base;
}

let estado = carregar();
if (estado.proposta && !estado.proposta.data) estado.proposta.data = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
let abaAtual = location.hash.slice(1) in { resumo: 1, viagem: 1, terminal: 1, equipe: 1, encargos: 1, proposta: 1 } ? location.hash.slice(1) : "resumo";

function carregar() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    if (salvo) return { ...padrao(), ...JSON.parse(salvo) }; // opções novas assumem o padrão
  } catch (e) { /* ignora */ }
  return padrao();
}

let timerSalvar;
function salvar() {
  clearTimeout(timerSalvar);
  timerSalvar = setTimeout(() => {
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado));
      document.getElementById("status-salvo").textContent =
        "Salvo neste navegador às " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + ".";
    } catch (e) { /* ignora */ }
  }, 300);
}

/* ------------------------------------------------------------------ *
 * Cálculos (mesmas fórmulas da planilha)                              *
 * ------------------------------------------------------------------ */
const soma = (lista, f) => lista.reduce((t, x) => t + (Number(f(x)) || 0), 0);
const div = (a, b) => (b ? a / b : 0);

function calcular(s) {
  const r = {};

  // Encargos sociais
  r.encA = soma(s.encargos.A, (x) => x.pct);
  r.encB = soma(s.encargos.B, (x) => x.pct);
  r.encC = soma(s.encargos.C, (x) => x.pct);
  r.encD = r.encA * r.encB; // reincidência de A sobre B
  r.encTotal = r.encA + r.encB + r.encC + r.encD;
  // A planilha aplica o total arredondado em 2 casas (78,83%) sobre os salários
  r.encAplicado = s.arredondarEncargos ? Math.round(r.encTotal * 10000) / 10000 : r.encTotal;

  // Operação
  const op = s.operacao;
  r.carretas = op.cavalos * op.carretasPorCavalo;
  r.entregasDia = op.cavalos * op.entregasPorCavaloDia;
  r.viagensPorCavaloMes = op.entregasPorCavaloDia * op.diasMes;
  r.viagensMes = op.cavalos * r.viagensPorCavaloMes;

  // Equipe
  r.equipe = s.equipe.map((f) => {
    const qtd = f.porCavalo ? op.cavalos : f.qtd;
    const encargos = f.aplicaEncargos ? f.salario * r.encAplicado : 0;
    const diversos = (f.alimentacao || 0) + (f.transporte || 0) + (f.outros || 0);
    const total = f.salario + encargos + diversos;
    const comBdi = total * (1 + s.bdi);
    return {
      qtd, encargos, diversos, total, comBdi,
      hora: div(total, s.horasMes),
      horaBdi: div(comBdi, s.horasMes),
      totalMes: total * qtd,
      porViagem: div(total * qtd, r.viagensMes)
    };
  });
  r.pessoalMes = soma(r.equipe, (x) => x.totalMes);
  r.pessoalViagem = soma(r.equipe, (x) => x.porViagem);

  // Custo fixo por viagem
  r.mensais = s.custosMensais.map((c) => div(c.valor * c.rateio, r.viagensMes));
  r.mensaisViagem = soma(r.mensais, (x) => x);
  r.porViagemViagem = soma(s.custosPorViagem, (c) => c.valor);
  r.fixoViagem = r.pessoalViagem + r.mensaisViagem + r.porViagemViagem;
  r.cpkFixo = div(r.fixoViagem, op.kmViagem);

  // Custo variável por viagem
  const v = s.variavel;
  r.combustivelViagem = div(op.kmViagem, v.consumoKmL) * v.precoDiesel;
  r.manutencaoViagem = v.manutencaoPorKm * op.kmViagem;
  r.variavelViagem = r.combustivelViagem + r.manutencaoViagem;

  // Preço
  r.custoViagem = r.fixoViagem + r.variavelViagem;
  r.custoKm = div(r.custoViagem, op.kmViagem);
  r.divisor = 1 - s.preco.lucro - s.preco.impostos; // "percentuais por dentro"
  r.freteRecomendado = r.divisor > 0 ? r.custoViagem / r.divisor : 0;
  r.impostosViagem = r.freteRecomendado * s.preco.impostos;
  r.lucroViagem = r.freteRecomendado - r.custoViagem - r.impostosViagem;

  const fp = s.preco.fretePraticado;
  r.impostosPraticado = fp * s.preco.impostos;
  r.lucroPraticado = fp - r.custoViagem - r.impostosPraticado;
  r.margemPraticado = div(r.lucroPraticado, fp);

  // Mensal (entrega direta)
  r.faturamentoMes = r.freteRecomendado * r.viagensMes;
  r.custoMes = r.custoViagem * r.viagensMes;
  r.impostosMes = r.impostosViagem * r.viagensMes;
  r.lucroMes = r.lucroViagem * r.viagensMes;

  // Operação via terminal
  const t = s.terminal;
  r.precoTransporteTerminal = fp + t.adicionalTransporte;
  r.receitaTransporte = r.precoTransporteTerminal * t.qtdTransporte;
  r.receitas = t.receitas.map((x) => x.preco * (x.periodos || 1) * x.qtd);
  r.receitaOutras = soma(r.receitas, (x) => x);
  r.receitaTerminal = r.receitaTransporte + r.receitaOutras;

  r.combustivelEmpilhadeira = t.horasEmpilhadeira * t.consumoEmpilhadeiraLh * v.precoDiesel;
  r.puxada = r.custoViagem * t.qtdTransporte;
  r.aluguelContainers = t.aluguelContainerUnit * t.qtdTransporte;
  r.outrosCustosTerminal = soma(t.outrosCustos, (x) => x.valor);
  r.subtotalTerminal = t.empilhadeira + r.combustivelEmpilhadeira + r.puxada + r.aluguelContainers + r.outrosCustosTerminal;
  r.impostosTerminal = r.receitaTerminal * t.impostos;
  r.custoTerminal = r.subtotalTerminal + r.impostosTerminal;
  r.saldoTerminal = r.receitaTerminal - r.custoTerminal;
  r.lucroPrevisto = r.saldoTerminal + r.lucroMes;

  // Proposta
  r.propostaItens = (s.proposta?.itens || []).map((it) => it.qtd * it.preco);

  // Avisos
  r.avisos = [];
  if (r.viagensMes <= 0) r.avisos.push("Informe cavalos, entregas por dia e dias trabalhados: sem viagens no mês, os custos fixos não podem ser rateados.");
  if (r.divisor <= 0) r.avisos.push("Lucro desejado + impostos somam 100% ou mais. Não é possível calcular o frete recomendado.");
  s.equipe.forEach((f, i) => {
    if (!f.aplicaEncargos && f.salario > 0 && r.equipe[i].qtd > 0)
      r.avisos.push(`${f.nome}: encargos sociais não estão sendo aplicados. Com encargos, o custo mensal passaria de ${brl(r.equipe[i].total)} para ${brl(r.equipe[i].total + f.salario * r.encAplicado)}.`);
  });
  if (fp > 0 && r.lucroPraticado < 0) r.avisos.push(`O frete praticado (${brl(fp)}) não cobre custo + impostos: prejuízo de ${brl(-r.lucroPraticado)} por viagem.`);
  if (r.saldoTerminal < 0) r.avisos.push("A operação via terminal está com saldo negativo.");

  return r;
}

/* ------------------------------------------------------------------ *
 * Formatação                                                          *
 * ------------------------------------------------------------------ */
const fmtBrl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const fmtNum = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
const fmtPct = new Intl.NumberFormat("pt-BR", { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const brl = (n) => fmtBrl.format(Number.isFinite(n) ? n : 0);
const num = (n) => fmtNum.format(Number.isFinite(n) ? n : 0);
const pct = (n) => fmtPct.format(Number.isFinite(n) ? n : 0);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ------------------------------------------------------------------ *
 * Ligação entre campos e estado                                       *
 * ------------------------------------------------------------------ */
function lerCaminho(obj, caminho) { return caminho.split(".").reduce((o, k) => o?.[k], obj); }
function gravarCaminho(obj, caminho, valor) {
  const partes = caminho.split(".");
  const ultimo = partes.pop();
  partes.reduce((o, k) => o[k], obj)[ultimo] = valor;
}

// Campo numérico. tipo: "num" | "pct" (guardado como fração, exibido em %)
// Campo de texto com teclado numérico: aceita vírgula (padrão brasileiro) e não dá zoom no celular.
function campo(caminho, { tipo = "num", sufixo = "", passo = "any", desativado = false } = {}) {
  let v = Number(lerCaminho(estado, caminho)) || 0;
  if (tipo === "pct") v = +(v * 100).toFixed(6);
  const texto = String(+v.toFixed(6)).replace(".", ",");
  const modo = passo === 1 ? "numeric" : "decimal";
  const s = sufixo || (tipo === "pct" ? "%" : "");
  const input = `<input type="text" inputmode="${modo}" autocomplete="off" data-caminho="${caminho}" data-tipo="${tipo}" value="${texto}"${desativado ? " disabled" : ""}>`;
  return s ? `<div class="campo-com-sufixo">${input}<span>${s}</span></div>` : input;
}

// "1.234,56" → 1234.56 · "1234,5" → 1234.5 · "1234.5" → 1234.5 · "63.205" → 63205
function lerNumero(texto) {
  let t = String(texto).trim().replace(/\s|R\$|%/g, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
  const n = parseFloat(t);
  return Number.isFinite(n) ? n : 0;
}
function campoTexto(caminho, placeholder = "", tipoInput = "text") {
  return `<input type="${tipoInput}" data-caminho="${caminho}" data-tipo="texto" value="${esc(lerCaminho(estado, caminho) ?? "")}"${placeholder ? ` placeholder="${esc(placeholder)}"` : ""}>`;
}
function campoArea(caminho, linhas = 3) {
  return `<textarea rows="${linhas}" data-caminho="${caminho}" data-tipo="texto">${esc(lerCaminho(estado, caminho) ?? "")}</textarea>`;
}

function caixa(caminho) {
  return `<input type="checkbox" data-caminho="${caminho}" data-tipo="bool"${lerCaminho(estado, caminho) ? " checked" : ""}>`;
}
// Saída calculada, atualizada a cada digitação
const saida = (chave, fmt = "brl") => `<span data-saida="${chave}" data-fmt="${fmt}"></span>`;

document.addEventListener("input", (ev) => {
  const el = ev.target;
  const caminho = el.dataset?.caminho;
  if (!caminho) return;
  let valor;
  if (el.dataset.tipo === "bool") valor = el.checked;
  else if (el.dataset.tipo === "texto") valor = el.value;
  else {
    valor = lerNumero(el.value);
    if (el.dataset.tipo === "pct") valor = valor / 100;
  }
  gravarCaminho(estado, caminho, valor);
  salvar();
  // mudanças que alteram a estrutura da tela pedem novo desenho
  if (el.dataset.redesenhar !== undefined || el.dataset.tipo === "bool") desenhar();
  else atualizarSaidas();
});

document.addEventListener("focusin", (ev) => {
  const el = ev.target;
  if (el.matches?.("input[inputmode]")) setTimeout(() => el.select(), 0);
});

function atualizarSaidas() {
  const r = calcular(estado);
  document.querySelectorAll("[data-saida]").forEach((el) => {
    const v = lerCaminho(r, el.dataset.saida);
    const fmt = el.dataset.fmt;
    el.textContent = fmt === "pct" ? pct(v) : fmt === "num" ? num(v) : brl(v);
    el.classList.toggle("negativo", fmt !== "num" && v < 0);
  });
  // partes dinâmicas que não são simples números
  const avisos = document.getElementById("lista-avisos");
  if (avisos) avisos.innerHTML = r.avisos.map((a) => `<li>${esc(a)}</li>`).join("");
  const barras = document.getElementById("barras-composicao");
  if (barras) barras.innerHTML = htmlBarras(r);
  const previa = document.getElementById("previa-proposta");
  if (previa) previa.innerHTML = htmlFolhaProposta();
  const interno = document.getElementById("uso-interno");
  if (interno) interno.innerHTML = htmlUsoInterno(r);
  document.querySelectorAll("[data-saida-sinal]").forEach((el) => {
    const v = lerCaminho(r, el.dataset.saidaSinal);
    el.classList.toggle("positivo", v >= 0);
    el.classList.toggle("negativo", v < 0);
  });
}

/* ------------------------------------------------------------------ *
 * Telas                                                               *
 * ------------------------------------------------------------------ */
const telas = {
  resumo() {
    return `
      <ul class="avisos" id="lista-avisos"></ul>
      <div class="kpis">
        <div class="kpi"><div class="rotulo">Custo por viagem</div><div class="valor">${saida("custoViagem")}</div>
          <div class="detalhe">${saida("custoKm")} por km</div></div>
        <div class="kpi destaque"><div class="rotulo">Frete recomendado</div><div class="valor">${saida("freteRecomendado")}</div>
          <div class="detalhe">lucro de ${saida("lucroViagem")} por viagem</div></div>
        <div class="kpi"><div class="rotulo">Frete praticado</div><div class="valor">${brl(estado.preco.fretePraticado)}</div>
          <div class="detalhe">margem real ${saida("margemPraticado", "pct")}</div></div>
        <div class="kpi"><div class="rotulo">Viagens por mês</div><div class="valor">${saida("viagensMes", "num")}</div>
          <div class="detalhe">${saida("carretas", "num")} carretas · ${saida("entregasDia", "num")} entregas/dia</div></div>
      </div>
      <div class="kpis">
        <div class="kpi"><div class="rotulo">Lucro mensal · entrega direta</div><div class="valor" data-saida-sinal="lucroMes">${saida("lucroMes")}</div>
          <div class="detalhe">faturamento ${saida("faturamentoMes")}</div></div>
        <div class="kpi"><div class="rotulo">Saldo mensal · via terminal</div><div class="valor" data-saida-sinal="saldoTerminal">${saida("saldoTerminal")}</div>
          <div class="detalhe">receita ${saida("receitaTerminal")}</div></div>
        <div class="kpi destaque"><div class="rotulo">Lucro previsto (as duas operações)</div><div class="valor">${saida("lucroPrevisto")}</div>
          <div class="detalhe">por mês</div></div>
      </div>
      <div class="cartao">
        <h2>Composição do custo por viagem</h2>
        <p class="descricao">Quanto cada item pesa no custo de uma viagem.</p>
        <div class="barras" id="barras-composicao"></div>
      </div>`;
  },

  viagem() {
    const e = estado;
    return `
      <div class="grade">
        <div>
          <div class="cartao">
            <h2>Operação</h2>
            <p class="descricao">Define quantas viagens por mês dividem os custos fixos.</p>
            <div class="campos">
              <label>Cavalos mecânicos</label>${campo("operacao.cavalos", { passo: 1 })}
              <label>Carretas por cavalo</label>${campo("operacao.carretasPorCavalo", { passo: 1 })}
              <label>Entregas por cavalo por dia</label>${campo("operacao.entregasPorCavaloDia", { passo: 1 })}
              <label>Dias trabalhados no mês</label>${campo("operacao.diasMes", { passo: 1 })}
              <label>Km por viagem (ida e volta)</label>${campo("operacao.kmViagem", { sufixo: "km" })}
              <label><strong>Viagens no mês</strong></label><div class="saida">${saida("viagensMes", "num")}</div>
            </div>
          </div>
          <div class="cartao">
            <h2>Custo variável</h2>
            <div class="campos">
              <label>Consumo médio</label>${campo("variavel.consumoKmL", { sufixo: "km/l" })}
              <label>Preço do diesel</label>${campo("variavel.precoDiesel", { sufixo: "R$/l" })}
              <label>Combustível por viagem</label><div class="saida">${saida("combustivelViagem")}</div>
              <label>Manutenção / pneus</label>${campo("variavel.manutencaoPorKm", { sufixo: "R$/km" })}
              <label>Manutenção por viagem</label><div class="saida">${saida("manutencaoViagem")}</div>
              <label><strong>Variável por viagem</strong></label><div class="saida">${saida("variavelViagem")}</div>
            </div>
          </div>
          <div class="cartao">
            <h2>Formação do preço</h2>
            <div class="campos">
              <label>Custo fixo</label><div class="saida">${saida("fixoViagem")}</div>
              <label>Custo variável</label><div class="saida">${saida("variavelViagem")}</div>
              <label><strong>Custo total por viagem</strong></label><div class="saida">${saida("custoViagem")}</div>
              <label>Lucro desejado</label>${campo("preco.lucro", { tipo: "pct" })}
              <label>Impostos sobre o frete (ISS, PIS, COFINS)</label>${campo("preco.impostos", { tipo: "pct" })}
              <label>Divisor (percentuais por dentro)</label><div class="saida">${saida("divisor", "pct")}</div>
              <label><strong>Frete recomendado</strong></label><div class="saida">${saida("freteRecomendado")}</div>
              <label>Lucro líquido por viagem</label><div class="saida">${saida("lucroViagem")}</div>
              <label>Custo por km</label><div class="saida">${saida("custoKm")}</div>
            </div>
            <p class="nota">Frete = custo ÷ (1 − lucro − impostos), para lucro e impostos saírem do valor cobrado.</p>
          </div>
          <div class="cartao">
            <h2>Frete praticado</h2>
            <p class="descricao">Simule o valor arredondado ou negociado com o cliente.</p>
            <div class="campos">
              <label>Frete cobrado</label>${campo("preco.fretePraticado", { sufixo: "R$" })}
              <label>Impostos</label><div class="saida">${saida("impostosPraticado")}</div>
              <label><strong>Lucro por viagem</strong></label><div class="saida">${saida("lucroPraticado")}</div>
              <label>Margem real</label><div class="saida">${saida("margemPraticado", "pct")}</div>
            </div>
          </div>
        </div>

        <div>
          <div class="cartao">
            <h2>Custo fixo por viagem</h2>
            <p class="descricao">Pessoal vem da aba Equipe. Custos mensais são divididos pelas viagens do mês.</p>
            <table>
              <thead><tr><th>Item</th><th class="num">Por viagem</th></tr></thead>
              <tbody>
                ${e.equipe.map((f, i) => `<tr><td>${esc(f.nome)} <small>(${saida(`equipe.${i}.qtd`, "num")})</small></td><td class="num">${saida(`equipe.${i}.porViagem`)}</td></tr>`).join("")}
                <tr class="subtotal"><td>Pessoal</td><td class="num">${saida("pessoalViagem")}</td></tr>
              </tbody>
            </table>

            <h3 style="font-size:.9rem;margin:18px 0 6px">Custos mensais rateados</h3>
            <div class="tabela-rolagem"><table class="responsiva">
              <thead><tr><th>Item</th><th class="num">Valor mensal</th><th class="num">Rateio</th><th class="num">Por viagem</th><th></th></tr></thead>
              <tbody>
                ${e.custosMensais.map((c, i) => `<tr>
                  <td class="celula-titulo">${campoTexto(`custosMensais.${i}.nome`)}</td>
                  <td data-rotulo="Valor mensal">${campo(`custosMensais.${i}.valor`, { sufixo: "R$" })}</td>
                  <td data-rotulo="Rateio" style="width:96px">${campo(`custosMensais.${i}.rateio`, { tipo: "pct" })}</td>
                  <td data-rotulo="Por viagem" class="num">${saida(`mensais.${i}`)}</td>
                  <td class="celula-remover"><button class="remover" data-remover="custosMensais.${i}" title="Remover">×</button></td></tr>`).join("")}
              </tbody>
            </table></div>
            <button class="pequeno" data-adicionar="custosMensais">+ adicionar custo mensal</button>
            <p class="nota">Rateio: parte do custo do pátio que cabe a esta operação (na planilha, 50% para pátio, energia e segurança).</p>

            <h3 style="font-size:.9rem;margin:18px 0 6px">Custos já calculados por viagem</h3>
            <table class="responsiva">
              <tbody>
                ${e.custosPorViagem.map((c, i) => `<tr>
                  <td class="celula-titulo">${campoTexto(`custosPorViagem.${i}.nome`)}</td>
                  <td data-rotulo="Por viagem" style="width:130px">${campo(`custosPorViagem.${i}.valor`, { sufixo: "R$" })}</td>
                  <td class="celula-remover"><button class="remover" data-remover="custosPorViagem.${i}" title="Remover">×</button></td></tr>`).join("")}
              </tbody>
            </table>
            <button class="pequeno" data-adicionar="custosPorViagem">+ adicionar custo por viagem</button>

            <table style="margin-top:14px">
              <tbody>
                <tr class="total"><td>Custo fixo por viagem</td><td class="num">${saida("fixoViagem")}</td></tr>
                <tr><td>Custo fixo por km</td><td class="num">${saida("cpkFixo")}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div class="cartao">
        <h2>Projeção mensal · entrega direta</h2>
        <table>
          <thead><tr><th>Indicador</th><th class="num">Por viagem</th><th class="num">Mensal</th></tr></thead>
          <tbody>
            <tr><td>Faturamento bruto do frete</td><td class="num">${saida("freteRecomendado")}</td><td class="num">${saida("faturamentoMes")}</td></tr>
            <tr><td>Custo operacional</td><td class="num">${saida("custoViagem")}</td><td class="num">${saida("custoMes")}</td></tr>
            <tr><td>Impostos</td><td class="num">${saida("impostosViagem")}</td><td class="num">${saida("impostosMes")}</td></tr>
            <tr class="total"><td>Lucro líquido</td><td class="num">${saida("lucroViagem")}</td><td class="num">${saida("lucroMes")}</td></tr>
          </tbody>
        </table>
      </div>`;
  },

  terminal() {
    const t = estado.terminal;
    return `
      <div>
        <div class="cartao">
          <h2>Receitas</h2>
          <p class="descricao">Valor = preço × dias/períodos × quantidade.</p>
          <div class="campos" style="margin-bottom:12px">
            <label>Containers transportados no mês</label>${campo("terminal.qtdTransporte", { passo: 1 })}
            <label>Adicional do terminal sobre o frete</label>${campo("terminal.adicionalTransporte", { sufixo: "R$" })}
            <label>Preço do transporte (frete praticado + adicional)</label><div class="saida">${saida("precoTransporteTerminal")}</div>
            <label><strong>Receita de transporte</strong></label><div class="saida">${saida("receitaTransporte")}</div>
          </div>
          <div class="tabela-rolagem"><table class="responsiva">
            <thead><tr><th>Serviço</th><th class="num">Preço</th><th class="num">Dias / períodos</th><th class="num">Qtd.</th><th class="num">Projeção</th><th></th></tr></thead>
            <tbody>
              ${t.receitas.map((x, i) => `<tr>
                <td class="celula-titulo" style="min-width:300px">${campoTexto(`terminal.receitas.${i}.nome`)}</td>
                <td data-rotulo="Preço">${campo(`terminal.receitas.${i}.preco`)}</td>
                <td data-rotulo="Dias / períodos" style="width:90px">${campo(`terminal.receitas.${i}.periodos`, { passo: 1 })}</td>
                <td data-rotulo="Quantidade" style="width:80px">${campo(`terminal.receitas.${i}.qtd`, { passo: 1 })}</td>
                <td data-rotulo="Projeção" class="num">${saida(`receitas.${i}`)}</td>
                <td class="celula-remover"><button class="remover" data-remover="terminal.receitas.${i}" title="Remover">×</button></td></tr>`).join("")}
              <tr class="subtotal"><td colspan="4">Outras receitas</td><td class="num">${saida("receitaOutras")}</td><td class="vazia"></td></tr>
              <tr class="total"><td colspan="4">Receita prevista</td><td class="num">${saida("receitaTerminal")}</td><td class="vazia"></td></tr>
            </tbody>
          </table></div>
          <button class="pequeno" data-adicionar="terminal.receitas">+ adicionar serviço</button>
          <p class="nota">A planilha menciona cobrança de ad valorem de 0,15% sobre o valor da carga, mas não a soma na receita.</p>
        </div>

        <div class="cartao" style="max-width:640px">
          <h2>Custos</h2>
          <div class="campos">
            <label>Locação mensal de empilhadeira</label>${campo("terminal.empilhadeira", { sufixo: "R$" })}
            <label>Horas de empilhadeira no mês</label>${campo("terminal.horasEmpilhadeira", { sufixo: "h" })}
            <label>Consumo da empilhadeira</label>${campo("terminal.consumoEmpilhadeiraLh", { sufixo: "l/h" })}
            <label>Combustível (usa o preço do diesel)</label><div class="saida">${saida("combustivelEmpilhadeira")}</div>
            <label>Puxada (custo por viagem × containers)</label><div class="saida">${saida("puxada")}</div>
            <label>Aluguel de container (por unidade)</label>${campo("terminal.aluguelContainerUnit", { sufixo: "R$" })}
            <label>Aluguel de containers no mês</label><div class="saida">${saida("aluguelContainers")}</div>
          </div>
          ${t.outrosCustos.length ? `<table class="responsiva" style="margin-top:12px"><tbody>
            ${t.outrosCustos.map((c, i) => `<tr>
              <td class="celula-titulo">${campoTexto(`terminal.outrosCustos.${i}.nome`)}</td>
              <td data-rotulo="Valor mensal" style="width:130px">${campo(`terminal.outrosCustos.${i}.valor`, { sufixo: "R$" })}</td>
              <td class="celula-remover"><button class="remover" data-remover="terminal.outrosCustos.${i}" title="Remover">×</button></td></tr>`).join("")}
          </tbody></table>` : ""}
          <button class="pequeno" data-adicionar="terminal.outrosCustos" style="margin-top:8px">+ adicionar custo</button>
          <table style="margin-top:14px"><tbody>
            <tr class="subtotal"><td>Subtotal</td><td class="num">${saida("subtotalTerminal")}</td></tr>
            <tr><td><div class="campo-com-sufixo">Impostos sobre a receita&nbsp;<span style="width:110px;flex:none">${campo("terminal.impostos", { tipo: "pct" })}</span></div></td><td class="num">${saida("impostosTerminal")}</td></tr>
            <tr class="subtotal"><td>Custo total</td><td class="num">${saida("custoTerminal")}</td></tr>
            <tr class="total"><td>Saldo da operação via terminal</td><td class="num">${saida("saldoTerminal")}</td></tr>
            <tr><td>+ lucro da entrega direta</td><td class="num">${saida("lucroMes")}</td></tr>
            <tr class="total"><td>Lucro previsto</td><td class="num">${saida("lucroPrevisto")}</td></tr>
          </tbody></table>
        </div>
      </div>`;
  },

  equipe() {
    const e = estado;
    return `
      <div class="cartao">
        <h2>Equipe e custo de mão de obra</h2>
        <p class="descricao">Custo mensal = salário + encargos sociais (${saida("encAplicado", "pct")}) + alimentação + transporte + outros.
          Motoristas acompanham o número de cavalos.</p>
        <div class="tabela-rolagem"><table class="responsiva">
          <thead><tr>
            <th>Função</th><th class="num">Qtd.</th><th class="num">Salário</th><th>Encargos?</th>
            <th class="num">Alimentação</th><th class="num">Transporte</th><th class="num">Outros</th>
            <th class="num">Custo/mês</th><th class="num">Hora</th><th class="num">Hora c/ BDI</th><th></th>
          </tr></thead>
          <tbody>
            ${e.equipe.map((f, i) => `<tr>
              <td class="celula-titulo" style="min-width:160px">${campoTexto(`equipe.${i}.nome`)}</td>
              <td data-rotulo="${f.porCavalo ? "Qtd. (= cavalos)" : "Quantidade"}" style="width:70px">${f.porCavalo ? `<div class="saida" title="Igual ao número de cavalos">${saida(`equipe.${i}.qtd`, "num")}</div>` : campo(`equipe.${i}.qtd`, { passo: 1 })}</td>
              <td data-rotulo="Salário" style="min-width:100px">${campo(`equipe.${i}.salario`)}</td>
              <td data-rotulo="Encargos sociais" class="celula-caixa" style="text-align:center"><label>${caixa(`equipe.${i}.aplicaEncargos`)}<span class="so-celular">aplicar</span></label></td>
              <td data-rotulo="Alimentação">${campo(`equipe.${i}.alimentacao`)}</td>
              <td data-rotulo="Transporte">${campo(`equipe.${i}.transporte`)}</td>
              <td data-rotulo="Outros">${campo(`equipe.${i}.outros`)}</td>
              <td data-rotulo="Custo/mês" class="num">${saida(`equipe.${i}.total`)}</td>
              <td data-rotulo="Hora" class="num">${saida(`equipe.${i}.hora`)}</td>
              <td data-rotulo="Hora c/ BDI" class="num">${saida(`equipe.${i}.horaBdi`)}</td>
              <td class="celula-remover"><button class="remover" data-remover="equipe.${i}" title="Remover">×</button></td></tr>`).join("")}
            <tr class="total"><td colspan="7">Custo mensal da equipe (× quantidade)</td><td class="num">${saida("pessoalMes")}</td><td colspan="3" class="vazia"></td></tr>
          </tbody>
        </table></div>
        <button class="pequeno" data-adicionar="equipe">+ adicionar função</button>
        <div class="campos" style="max-width:460px;margin-top:16px">
          <label>Horas trabalhadas no mês</label>${campo("horasMes", { sufixo: "h" })}
          <label>BDI (para custo hora com BDI)</label>${campo("bdi", { tipo: "pct" })}
        </div>
        <p class="nota">"Outros" inclui uniforme, exames admissionais, assistência médica, EPIs e cesta básica. Na planilha esses itens estão zerados.</p>
      </div>`;
  },

  encargos() {
    const grupo = (g, titulo) => `
      <div class="cartao">
        <h2>Grupo ${g} · ${titulo}</h2>
        <table><tbody>
          ${estado.encargos[g].map((x, i) => `<tr><td style="width:46px">${esc(x.cod)}</td><td>${esc(x.nome)}</td>
            <td style="width:120px">${campo(`encargos.${g}.${i}.pct`, { tipo: "pct" })}</td></tr>`).join("")}
          <tr class="total"><td></td><td>Total do grupo ${g}</td><td class="num">${saida("enc" + g, "pct")}</td></tr>
        </tbody></table>
      </div>`;
    return `
      <div class="kpis">
        <div class="kpi destaque"><div class="rotulo">Encargos sociais totais</div><div class="valor">${saida("encTotal", "pct")}</div>
          <div class="detalhe">sobre o salário (A + B + C + D)</div></div>
        <div class="kpi"><div class="rotulo">Percentual aplicado nos salários</div><div class="valor">${saida("encAplicado", "pct")}</div>
          <div class="detalhe"><label style="display:flex;gap:6px;align-items:center">${caixa("arredondarEncargos")} arredondar para 2 casas, como a planilha</label></div></div>
        <div class="kpi"><div class="rotulo">Grupo D · reincidência de A sobre B</div><div class="valor">${saida("encD", "pct")}</div>
          <div class="detalhe">A × B</div></div>
      </div>
      <div class="grade">
        ${grupo("A", "encargos sociais básicos")}
        <div>
          ${grupo("B", "recebem incidência de A")}
          ${grupo("C", "não recebem incidência de A")}
        </div>
      </div>`;
  },

  proposta() {
    const p = estado.proposta;
    const r = calcular(estado);
    const catalogo = opcoesCatalogo(r);
    const linha = (rotulo, html) => `<label>${rotulo}</label>${html}`;
    return `
      <div class="proposta-layout">
        <div class="form-proposta nao-imprimir">
          <div class="cartao">
            <h2>Proposta</h2>
            <div class="campos campos-texto">
              ${linha("Número", campoTexto("proposta.numero", "ex.: 001/2026"))}
              ${linha("Data", `<input type="date" data-caminho="proposta.data" data-tipo="texto" value="${esc(p.data)}">`)}
              ${linha("Validade", campo("proposta.validadeDias", { passo: 1, sufixo: "dias" }))}
            </div>
          </div>

          <div class="cartao">
            <h2>Cliente</h2>
            <div class="campos campos-texto">
              ${linha("Empresa", campoTexto("proposta.cliente.nome", "Razão social ou nome"))}
              ${linha("CNPJ / CPF", campoTexto("proposta.cliente.documento"))}
              ${linha("A/C (contato)", campoTexto("proposta.cliente.contato"))}
              ${linha("Telefone", campoTexto("proposta.cliente.telefone", "", "tel"))}
              ${linha("E-mail", campoTexto("proposta.cliente.email", "", "email"))}
            </div>
          </div>

          <div class="cartao">
            <h2>Itens</h2>
            <p class="descricao">Os preços vêm das outras abas no momento em que o item é adicionado e podem ser ajustados aqui.</p>
            <table class="responsiva">
              <thead><tr><th>Descrição</th><th>Unid.</th><th class="num">Qtd.</th><th class="num">Valor unit.</th><th class="num">Total</th><th></th></tr></thead>
              <tbody>
                ${p.itens.map((it, i) => `<tr>
                  <td class="celula-titulo" style="min-width:220px">${campoArea(`proposta.itens.${i}.descricao`, 2)}</td>
                  <td data-rotulo="Unidade" style="width:90px">${campoTexto(`proposta.itens.${i}.unidade`)}</td>
                  <td data-rotulo="Quantidade" style="width:70px">${campo(`proposta.itens.${i}.qtd`, { passo: 1 })}</td>
                  <td data-rotulo="Valor unitário" style="width:120px">${campo(`proposta.itens.${i}.preco`, { sufixo: "R$" })}</td>
                  <td data-rotulo="Total" class="num">${saida(`propostaItens.${i}`)}</td>
                  <td class="celula-remover"><button class="remover" data-remover="proposta.itens.${i}" title="Remover">×</button></td></tr>`).join("")}
              </tbody>
            </table>
            <div class="adicionar-item">
              <select id="catalogo-proposta" aria-label="Adicionar item">
                <option value="">+ adicionar item…</option>
                ${catalogo.map((c, i) => `<option value="${i}">${esc(c.rotulo)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="cartao">
            <h2>Texto e condições</h2>
            <div class="campos-empilhados">
              <label>Apresentação${campoArea("proposta.apresentacao", 3)}</label>
              <label>Forma de pagamento${campoTexto("proposta.pagamento", "ex.: boleto 15 dias após a entrega")}</label>
              <label>Prazo / início dos serviços${campoTexto("proposta.prazo", "ex.: imediato após aceite")}</label>
              <label>Observações (uma por linha)${campoArea("proposta.observacoes", 4)}</label>
            </div>
          </div>

          <div class="cartao">
            <h2>Dados da Norte Terminais</h2>
            <p class="descricao">Aparecem no cabeçalho e na assinatura. Ficam salvos para as próximas propostas.</p>
            <div class="campos campos-texto">
              ${linha("Empresa", campoTexto("proposta.emissor.nome"))}
              ${linha("CNPJ", campoTexto("proposta.emissor.documento"))}
              ${linha("Endereço", campoTexto("proposta.emissor.endereco"))}
              ${linha("Telefone", campoTexto("proposta.emissor.telefone", "", "tel"))}
              ${linha("E-mail", campoTexto("proposta.emissor.email", "", "email"))}
              ${linha("Responsável", campoTexto("proposta.emissor.responsavel", "Quem assina"))}
            </div>
          </div>

          <div class="cartao uso-interno-cartao">
            <h2>Só para você <small>(não sai no PDF)</small></h2>
            <div id="uso-interno"></div>
          </div>
        </div>

        <div class="coluna-previa">
          <div class="acoes-proposta nao-imprimir">
            <button type="button" class="principal" data-imprimir>Baixar PDF</button>
            <button type="button" class="pequeno" data-nova-proposta>Nova proposta</button>
          </div>
          <p class="nota nao-imprimir">Na janela que abrir, escolha <strong>Salvar como PDF</strong>. No iPhone, toque em Compartilhar e depois em Salvar em Arquivos.</p>
          <div class="folha" id="previa-proposta"></div>
        </div>
      </div>`;
  }
};

/* ---------------- Proposta: apoio ---------------- */

// Itens que podem ser puxados das outras abas, com o preço atual
function opcoesCatalogo(r) {
  const t = estado.terminal;
  return [
    { rotulo: `Transporte – entrega direta · frete praticado (${brl(estado.preco.fretePraticado)})`,
      item: { tipo: "direto", descricao: "Transporte de container – entrega direta (terminal portuário → cliente → devolução do vazio)", unidade: "viagem", qtd: 1, preco: estado.preco.fretePraticado } },
    { rotulo: `Transporte – entrega direta · frete recomendado (${brl(r.freteRecomendado)})`,
      item: { tipo: "direto", descricao: "Transporte de container – entrega direta (terminal portuário → cliente → devolução do vazio)", unidade: "viagem", qtd: 1, preco: Math.round(r.freteRecomendado * 100) / 100 } },
    { rotulo: `Transporte via terminal (${brl(r.precoTransporteTerminal)})`,
      item: { tipo: "terminal", descricao: "Transporte de container via terminal (porto → terminal → cliente → devolução do vazio)", unidade: "container", qtd: 1, preco: r.precoTransporteTerminal } },
    ...t.receitas.map((x) => ({
      rotulo: `${x.nome} (${brl(x.preco)})`,
      item: { tipo: "servico", descricao: x.nome, unidade: (x.periodos || 1) > 1 ? "diária" : "unidade", qtd: Math.max(1, (x.periodos || 1) > 1 ? x.periodos : 1), preco: x.preco }
    })),
    { rotulo: "Item em branco", item: { tipo: "livre", descricao: "", unidade: "unidade", qtd: 1, preco: 0 } }
  ];
}

function hojeISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function dataBR(iso) {
  if (!iso) return "";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}
function somarDias(iso, dias) {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + (Number(dias) || 0));
  return d.toISOString().slice(0, 10);
}
const textoComQuebras = (t) => esc(t || "").replace(/\n/g, "<br>");

function htmlFolhaProposta() {
  const p = estado.proposta;
  const e = p.emissor, c = p.cliente;
  const total = soma(p.itens, (it) => it.qtd * it.preco);
  const data = p.data || hojeISO();
  const validade = somarDias(data, p.validadeDias);
  const obs = (p.observacoes || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const contatoEmissor = [e.documento && `CNPJ ${e.documento}`, e.endereco, e.telefone, e.email].filter(Boolean).map(esc).join(" · ");
  const linhaCliente = (rotulo, v) => (v ? `<div><span>${rotulo}</span>${esc(v)}</div>` : "");

  return `
    <header class="folha-topo">
      <div>
        <div class="folha-emissor">${esc(e.nome || "")}</div>
        ${contatoEmissor ? `<div class="folha-contato">${contatoEmissor}</div>` : ""}
      </div>
      <div class="folha-titulo">
        <div>Proposta comercial</div>
        ${p.numero ? `<div class="folha-numero">Nº ${esc(p.numero)}</div>` : ""}
        <div class="folha-data">${dataBR(data)}</div>
      </div>
    </header>

    <section class="folha-cliente">
      <div class="folha-rotulo">Para</div>
      <div class="folha-cliente-nome">${esc(c.nome || "Nome do cliente")}</div>
      <div class="folha-cliente-dados">
        ${linhaCliente("CNPJ/CPF", c.documento)}
        ${linhaCliente("A/C", c.contato)}
        ${linhaCliente("Telefone", c.telefone)}
        ${linhaCliente("E-mail", c.email)}
      </div>
    </section>

    ${p.apresentacao ? `<p class="folha-apresentacao">${textoComQuebras(p.apresentacao)}</p>` : ""}

    <table class="folha-itens">
      <thead><tr><th>Descrição</th><th>Unid.</th><th class="num">Qtd.</th><th class="num">Valor unit.</th><th class="num">Total</th></tr></thead>
      <tbody>
        ${p.itens.map((it) => `<tr>
          <td>${textoComQuebras(it.descricao)}</td><td>${esc(it.unidade)}</td>
          <td class="num">${num(it.qtd)}</td><td class="num">${brl(it.preco)}</td><td class="num">${brl(it.qtd * it.preco)}</td></tr>`).join("")}
      </tbody>
      <tfoot><tr><td colspan="4">Valor total</td><td class="num">${brl(total)}</td></tr></tfoot>
    </table>

    <section class="folha-condicoes">
      <h3>Condições</h3>
      <dl>
        ${p.pagamento ? `<dt>Pagamento</dt><dd>${esc(p.pagamento)}</dd>` : ""}
        ${p.prazo ? `<dt>Prazo</dt><dd>${esc(p.prazo)}</dd>` : ""}
        <dt>Validade</dt><dd>${num(p.validadeDias)} dias (até ${dataBR(validade)})</dd>
      </dl>
      ${obs.length ? `<ul>${obs.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>` : ""}
    </section>

    <section class="folha-assinatura">
      <div class="linha-assinatura"></div>
      <div>${esc(e.responsavel || "")}</div>
      <div>${esc(e.nome || "")}</div>
    </section>`;
}

// Margem da proposta, usando o custo por viagem calculado (não vai para o PDF)
function htmlUsoInterno(r) {
  const itens = estado.proposta.itens;
  const total = soma(itens, (it) => it.qtd * it.preco);
  const linhas = [];
  itens.forEach((it, i) => {
    if (it.tipo !== "direto" || !it.qtd) return;
    const imp = it.preco * estado.preco.impostos;
    const lucro = it.preco - r.custoViagem - imp;
    const margem = div(lucro, it.preco);
    const abaixo = it.preco + 0.005 < r.freteRecomendado;
    linhas.push(`<tr><td>Item ${i + 1} · transporte direto</td>
      <td class="num">${brl(lucro)} por viagem</td>
      <td class="num ${lucro < 0 ? "negativo" : abaixo ? "" : "positivo"}">${pct(margem)}</td></tr>`);
  });
  return `
    <div class="campos">
      <label>Valor total da proposta</label><div class="saida">${brl(total)}</div>
      <label>Custo por viagem (aba Custo por viagem)</label><div class="saida">${brl(r.custoViagem)}</div>
      <label>Frete recomendado (${pct(estado.preco.lucro)} de lucro)</label><div class="saida">${brl(r.freteRecomendado)}</div>
    </div>
    ${linhas.length ? `<table style="margin-top:12px"><thead><tr><th>Item</th><th class="num">Lucro</th><th class="num">Margem</th></tr></thead><tbody>${linhas.join("")}</tbody></table>
      <p class="nota">Margem = (preço − custo − impostos de ${pct(estado.preco.impostos)}) ÷ preço.</p>`
      : `<p class="nota">Adicione um item de transporte direto para ver a margem.</p>`}`;
}

function htmlBarras(r) {
  const itens = [
    ...estado.equipe.map((f, i) => ({ nome: f.nome, v: r.equipe[i].porViagem, cls: "pessoal" })),
    ...estado.custosMensais.map((c, i) => ({ nome: c.nome, v: r.mensais[i], cls: "" })),
    ...estado.custosPorViagem.map((c) => ({ nome: c.nome, v: c.valor, cls: "" })),
    { nome: "Combustível", v: r.combustivelViagem, cls: "variavel" },
    { nome: "Manutenção / pneus", v: r.manutencaoViagem, cls: "variavel" }
  ].filter((x) => x.v > 0).sort((a, b) => b.v - a.v);
  const max = Math.max(...itens.map((x) => x.v), 1);
  if (!itens.length) return `<p class="nota">Preencha os valores para ver a composição.</p>`;
  return itens.map((x) => `
    <div class="barra"><span>${esc(x.nome)}</span>
      <div class="trilho"><div class="preenchimento ${x.cls}" style="width:${(x.v / max) * 100}%"></div></div>
      <span class="valor">${brl(x.v)}</span></div>`).join("") +
    `<p class="nota">Azul-escuro: custos fixos · azul-claro: pessoal · azul-médio: variáveis.</p>`;
}

function desenhar() {
  const rolagem = window.scrollY;
  document.getElementById("conteudo").innerHTML = telas[abaAtual]();
  atualizarSaidas();
  window.scrollTo(0, rolagem);
}

/* ------------------------------------------------------------------ *
 * Ações                                                               *
 * ------------------------------------------------------------------ */
const NOVOS = {
  "proposta.itens": () => ({ tipo: "livre", descricao: "", unidade: "unidade", qtd: 1, preco: 0 }),
  custosMensais: () => ({ nome: "Novo custo", valor: 0, rateio: 1 }),
  custosPorViagem: () => ({ nome: "Novo custo", valor: 0 }),
  "terminal.receitas": () => ({ nome: "Novo serviço", preco: 0, periodos: 1, qtd: 0 }),
  "terminal.outrosCustos": () => ({ nome: "Novo custo", valor: 0 }),
  equipe: () => ({ nome: "Nova função", porCavalo: false, qtd: 1, salario: 0, aplicaEncargos: true, alimentacao: 0, transporte: 0, outros: 0 })
};

document.addEventListener("click", (ev) => {
  const aba = ev.target.closest("[data-aba]");
  if (aba) {
    abaAtual = aba.dataset.aba;
    history.replaceState(null, "", "#" + abaAtual);
    document.querySelectorAll(".abas button").forEach((b) => b.classList.toggle("ativa", b === aba));
    document.getElementById("conteudo").innerHTML = telas[abaAtual]();
    atualizarSaidas();
    window.scrollTo(0, 0);
    return;
  }
  if (ev.target.closest("[data-imprimir]")) { imprimirProposta(); return; }
  if (ev.target.closest("[data-nova-proposta]")) {
    const botao = ev.target.closest("[data-nova-proposta]");
    if (botao.dataset.confirmar !== "1") {
      botao.dataset.confirmar = "1";
      botao.textContent = "Limpar cliente e itens? Clique de novo";
      setTimeout(() => { botao.dataset.confirmar = ""; botao.textContent = "Nova proposta"; }, 3000);
      return;
    }
    const nova = PROPOSTA_INICIAL();
    nova.emissor = estado.proposta.emissor; // mantém os dados da empresa
    nova.pagamento = estado.proposta.pagamento;
    nova.observacoes = estado.proposta.observacoes;
    nova.validadeDias = estado.proposta.validadeDias;
    nova.itens[0].preco = estado.preco.fretePraticado;
    nova.data = hojeISO();
    estado.proposta = nova;
    salvar(); desenhar();
    return;
  }
  const add = ev.target.dataset?.adicionar;
  if (add) {
    lerCaminho(estado, add).push(NOVOS[add]());
    salvar(); desenhar();
    return;
  }
  const rem = ev.target.dataset?.remover;
  if (rem) {
    const partes = rem.split(".");
    const i = Number(partes.pop());
    lerCaminho(estado, partes.join(".")).splice(i, 1);
    salvar(); desenhar();
  }
});

// Escolha no catálogo de itens da proposta
document.addEventListener("change", (ev) => {
  if (ev.target.id !== "catalogo-proposta" || ev.target.value === "") return;
  const opcao = opcoesCatalogo(calcular(estado))[Number(ev.target.value)];
  estado.proposta.itens.push(copia(opcao.item));
  salvar(); desenhar();
});

// O nome sugerido para o PDF vem do título da página
function imprimirProposta() {
  const p = estado.proposta;
  const tituloOriginal = document.title;
  const partes = ["Proposta", p.numero && p.numero.replace(/[\/\\]/g, "-"), p.cliente.nome].filter(Boolean);
  document.title = partes.join(" - ");
  document.body.classList.add("imprimindo-proposta");
  const restaurar = () => {
    document.title = tituloOriginal;
    document.body.classList.remove("imprimindo-proposta");
    window.removeEventListener("afterprint", restaurar);
  };
  window.addEventListener("afterprint", restaurar);
  window.print();
  setTimeout(restaurar, 1000);
}

document.getElementById("btn-exportar").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(estado, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `norte-terminais-valores-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById("arquivo-importar").addEventListener("change", async (ev) => {
  const arq = ev.target.files[0];
  if (!arq) return;
  try {
    const dados = JSON.parse(await arq.text());
    if (!dados.operacao || !dados.equipe || !dados.terminal) throw new Error("formato");
    estado = dados;
    salvar(); desenhar();
    document.getElementById("status-salvo").textContent = `Valores importados de "${arq.name}".`;
  } catch (e) {
    document.getElementById("status-salvo").textContent = "Não foi possível ler esse arquivo. Use um .json exportado por este app.";
  }
  ev.target.value = "";
});

document.getElementById("btn-restaurar").addEventListener("click", () => {
  const botao = document.getElementById("btn-restaurar");
  // confirmação em dois cliques, sem caixa de diálogo do navegador
  if (botao.dataset.confirmar !== "1") {
    botao.dataset.confirmar = "1";
    botao.textContent = "Clique de novo para confirmar";
    setTimeout(() => { botao.dataset.confirmar = ""; botao.textContent = "Restaurar padrão"; }, 3000);
    return;
  }
  botao.dataset.confirmar = "";
  botao.textContent = "Restaurar padrão";
  estado = padrao();
  localStorage.removeItem(CHAVE_STORAGE);
  desenhar();
  document.getElementById("status-salvo").textContent = window.VALORES_PADRAO
    ? "Valores originais da planilha restaurados."
    : "Modelo em branco restaurado. Use \"Importar valores\" para carregar seus números.";
});

document.querySelectorAll(".abas button").forEach((b) => b.classList.toggle("ativa", b.dataset.aba === abaAtual));
desenhar();

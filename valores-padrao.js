// Valores da planilha "NORTE TERMINAIS - TRANSPORTE DE CONTAINERS" (e-mail de 14/10/2026).
// São os valores com que o app abre. Quem já usou o app continua com os valores salvos
// no próprio navegador até clicar em "Restaurar padrão".
window.VALORES_PADRAO = {
  versao: 1,
  operacao: { cavalos: 4, carretasPorCavalo: 3, entregasPorCavaloDia: 3, diasMes: 22, kmViagem: 50 },
  horasMes: 220,
  bdi: 0.1633,
  arredondarEncargos: true,
  equipe: [
    { nome: "Motorista", porCavalo: true, qtd: 4, salario: 3384.77, aplicaEncargos: true, alimentacao: 0, transporte: 290.5, outros: 0 },
    { nome: "Operador multifuncional", porCavalo: false, qtd: 0, salario: 3643.20, aplicaEncargos: true, alimentacao: 0, transporte: 220, outros: 0 },
    { nome: "Assistente operacional", porCavalo: false, qtd: 1, salario: 3843.31, aplicaEncargos: true, alimentacao: 0, transporte: 220, outros: 0 },
    { nome: "Auxiliar operacional", porCavalo: false, qtd: 1, salario: 1989, aplicaEncargos: true, alimentacao: 321.15, transporte: 220, outros: 0 },
    { nome: "Auxiliar administrativo", porCavalo: false, qtd: 1, salario: 1989, aplicaEncargos: true, alimentacao: 321.15, transporte: 220, outros: 0 },
    { nome: "Mecânico / borracheiro", porCavalo: false, qtd: 1, salario: 3500, aplicaEncargos: true, alimentacao: 321.15, transporte: 220, outros: 0 },
    { nome: "Gestor", porCavalo: false, qtd: 1, salario: 20000, aplicaEncargos: false, alimentacao: 0, transporte: 0, outros: 0 }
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
    { nome: "Internet", valor: 300, rateio: 1 },
    { nome: "Locação do pátio", valor: 63205.53, rateio: 0.5 },
    { nome: "Energia", valor: 11249.87, rateio: 0.5 },
    { nome: "Segurança", valor: 25664.73, rateio: 0.5 }
  ],
  custosPorViagem: [
    { nome: "Seguro do veículo", valor: 12.5 },
    { nome: "IPVA", valor: 42.73 },
    { nome: "Depreciação + remuneração do capital (cavalo + carreta)", valor: 210.66 },
    { nome: "Rastreamento / telemetria", valor: 1.88 }
  ],
  variavel: { consumoKmL: 2.5, precoDiesel: 6.89, manutencaoPorKm: 0.72 },
  preco: { lucro: 0.16, impostos: 0.1633, fretePraticado: 1300 },
  terminal: {
    qtdTransporte: 100,
    adicionalTransporte: 750,
    receitas: [
      { nome: "Diária de armazenagem de container", preco: 50, periodos: 30, qtd: 100 },
      { nome: "Locação de container (por mês ou fração)", preco: 1200, periodos: 1, qtd: 100 },
      { nome: "Transbordo de carga batida (por container)", preco: 950, periodos: 1, qtd: 0 },
      { nome: "Transbordo de carga paletizada (por container)", preco: 950, periodos: 1, qtd: 100 },
      { nome: "Handling in/out (por movimento)", preco: 180, periodos: 1, qtd: 100 }
    ],
    empilhadeira: 180000,
    horasEmpilhadeira: 200,
    consumoEmpilhadeiraLh: 14,
    aluguelContainerUnit: 750,
    outrosCustos: [],
    impostos: 0.1633
  }
};

// ============================================
// DADOS MOCKADOS - SERVIÇOS
// ============================================
const servicosMockados = {
  massagens: [
    {
      id: 1,
      titulo: "Massagem Relaxante",
      descricao: "Massagem terapêutica para alívio de tensões e relaxamento profundo",
      duracao: "60 minutos",
      preco: "R$ 120,00",
      imagem: "img/massagemRelaxante.jpg",

    },
    {
      id: 2,
      titulo: "Massagem Desportiva",
      descricao: "Técnicas especializadas para atletas e pessoas ativas",
      duracao: "50 minutos",
      preco: "R$ 100,00",
      imagem: "img/massagemDesportiva.png"
    },
    {
      id: 3,
      titulo: "Massagem Aromaterápica",
      descricao: "Combinação de massagem com óleos essenciais relaxantes",
      duracao: "60 minutos",
      preco: "R$ 150,00",
      imagem: "img/massagemAromaterapica.png"
    }
  ],
  limpezaPele: [
    {
      id: 4,
      titulo: "Limpeza de Pele Profunda",
      descricao: "Tratamento completo para limpeza e hidratação da pele",
      duracao: "45 minutos",
      preco: "R$ 80,00",
      imagem: "img/limpezaProfunda.png"
    },
    {
      id: 5,
      titulo: "Peeling Químico",
      descricao: "Renovação celular com produtos de qualidade profissional",
      duracao: "40 minutos",
      preco: "R$ 95,00",
      imagem: "img/peelingQuimico.png"
    },
    {
      id: 6,
      titulo: "Limpeza de Pele Hidratante",
      descricao: "Procedimento suave para remoção de impurezas e hidratação profunda",
      duracao: "50 minutos",
      preco: "R$ 90,00",
      imagem: "img/limpezaHidratante.png"
    }
  ],
  banhoErvas: [
    {
      id: 7,
      titulo: "Banho de Ervas Relaxante",
      descricao: "Banho aromático com ervas naturais para total relaxamento",
      duracao: "30 minutos",
      preco: "R$ 70,00",
      imagem: "img/banhoRelaxante.png"
    },
    {
      id: 8,
      titulo: "Banho Desintoxicante",
      descricao: "Tratamento com ervas que ajudam na desintoxicação do corpo",
      duracao: "35 minutos",
      preco: "R$ 85,00",
      imagem: "img/banhoDesintoxicante.png"
    },
    {
      id: 9,
      titulo: "Banho Energizante",
      descricao: "Banho preparado com ervas revigorantes para renovar corpo e mente",
      duracao: "30 minutos",
      preco: "R$ 75,00",
      imagem: "img/banhoEnergizante.png"
    }
  ]
};

const agendamentos = [
  { "dia": "2025-11-15", "horario": "14:00" },
  { "dia": "2025-11-17", "horario": "10:00" },
  { "dia": "2025-11-24", "horario": "14:00" },
  { "dia": "2025-11-27", "horario": "15:00" },
  { "dia": "2025-11-17", "horario": "16:00" }
];



// Chave principal do localStorage
const STORAGE_KEY = "agendamentosSpa";

// Inicializa o localStorage caso não exista
function inicializarAgendamentos() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const dadosIniciais = {
      massagens: [],
      limpezaPele: [],
      banhoErvas: []
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosIniciais));
  }
}

function agendarHorario(diaSelecionado, horarioSelecionado) {
  const index = agendamentos.findIndex(
    item => item.dia === diaSelecionado && item.horario === horarioSelecionado
  );

  if (index !== -1) {
    agendamentos.splice(index, 1);
    alert("Horário agendado com sucesso!");
  } else {
    alert("Erro ao agendar horário");
  }
}

function confirmarAgendamento() {
  const dia = document.getElementById("data").value;
  const horario = document.getElementById("hora").value;

  agendarHorario(dia, horario);
}

// ----------------------------------------------------------------

// FUNÇÕES PARA RENDERIZAR DADOS MOCKADOS

function renderizarHorarios(agendamentos, seletorLista) {
  const lista = document.querySelector(seletorLista);
  if (!lista) return console.log('erro ao achar listaAgendamentos');
  if (!agendamentos) return console.log('erro ao achar agendamentos');

  lista.innerHTML = "";

  // Se não houver horários
  if (!agendamentos || agendamentos.length === 0) {
    lista.innerHTML = "<p>Nenhum horário disponível no momento.</p>";
    return;
  }

  const ul = document.createElement("ul");
  ul.style.listStyle = "none";
  ul.style.padding = "0";

  // Cada horário
  agendamentos.forEach((agendamento, i) => {
    const dataFormatada = agendamento.dia.split('-').reverse().join('-');

    const li = document.createElement("li");
    li.innerHTML = `<strong>Opção ${i + 1}:</strong> ${dataFormatada} às ${agendamento.horario}`;
    li.style.padding = "0.5rem";
    li.style.margin = "0.5rem 0";
    li.style.background = "#f5f5f5";
    li.style.borderLeft = "4px solid #D2B48C";
    li.style.borderRadius = "4px";
    ul.appendChild(li);
  });

  lista.appendChild(ul);
}


function renderizarServicos() {
  const paginaServicos = document.querySelector('.servicos');

  paginaServicos.innerHTML = '';

  Object.keys(servicosMockados).forEach((categoria) => {

    const h2 = document.createElement('h2');
    h2.textContent = categoria === 'massagens' ? 'Massagens' :
      categoria === 'limpezaPele' ? 'Limpeza de Pele' :
        'Banho de Ervas';
    paginaServicos.appendChild(h2);


    const divCategoria = document.createElement('div');
    divCategoria.className = 'categoria';

    // Renderiza cada serviço
    servicosMockados[categoria].forEach(servico => {
      const divServico = document.createElement('div');
      divServico.className = 'servico';
      divServico.id = `servico-${servico.id}`;
      divServico.innerHTML = `
        <img src="${servico.imagem}" alt="${servico.titulo}">
        <h3>${servico.titulo}</h3>
        <p>${servico.descricao}</p>
        <p><strong>Duração:</strong> ${servico.duracao}</p>
        <p><strong>${servico.preco}</strong></p>
        <a href="contato.html" class="agendar">AGENDAR</a>
      `;
      divCategoria.appendChild(divServico);
    });

    paginaServicos.appendChild(divCategoria);
  });
}


/**
 * Renderiza serviços em destaque na página inicial (index.html)
 */
function renderizarServicosDestaque() {
  const secaoDestaque = document.querySelector('.grid-destaque');

  if (!secaoDestaque) return;

  // Obtém os 3 primeiros serviços de todas as categorias
  let servicosDestaque = [];
  Object.keys(servicosMockados).forEach(categoria => {
    servicosDestaque = servicosDestaque.concat(servicosMockados[categoria]);
  });

  servicosDestaque.sort(() => Math.random() - 0.5);
  servicosDestaque = servicosDestaque.slice(0, 3);

  // Limpa e renderiza
  secaoDestaque.innerHTML = '';
  servicosDestaque.forEach(servico => {
    const cartao = document.createElement('div');
    cartao.className = 'cartao';
    cartao.innerHTML = `
      <img src="${servico.imagem}" alt="${servico.titulo}">
      <h3>${servico.titulo}</h3>
      <p>${servico.descricao}</p>
      <p><strong>${servico.preco}</strong></p>
    `;
    secaoDestaque.appendChild(cartao);
  });
}

// ----------------------------------------------------------------------------------------


function agruparAgendamentosPorDia(agendamentos) {
  const mapa = {};

  agendamentos.forEach(a => {
    if (!mapa[a.dia]) {
      mapa[a.dia] = [];
    }
    mapa[a.dia].push(a.horario);
  });

  return mapa;
}

function formatarDataBR(dataISO) {
  const partes = dataISO.split("-");
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function configurarCamposFormulario(agendamentos) {

  const mapa = agruparAgendamentosPorDia(agendamentos);

  const inputData = document.getElementById("data");
  const selectHora = document.getElementById("hora");

  if (!inputData || !selectHora) return;

  // Preencher datas permitidas
  const datasDisponiveis = Object.keys(mapa);

  // Define limites para o input date
  inputData.min = datasDisponiveis[0];
  inputData.max = datasDisponiveis[datasDisponiveis.length - 1];

  // Ao mudar a data, atualizar horários
  inputData.addEventListener("change", function () {
    const dataSelecionada = inputData.value;

    // Limpa horários anteriores
    selectHora.innerHTML = '<option value="">Selecione uma hora</option>';

    if (!mapa[dataSelecionada]) return;

    mapa[dataSelecionada].forEach(hora => {
      const opt = document.createElement("option");
      opt.value = hora;
      opt.textContent = hora;
      selectHora.appendChild(opt);
    });
  });
}

function gerarListaHorarios(inicio = 8, fim = 18, intervaloMinutos = 30) {
  const horarios = [];
  let hora = inicio;
  let minuto = 0;

  while (hora <= fim) {
    const h = String(hora).padStart(2, "0");
    const m = String(minuto).padStart(2, "0");
    horarios.push(`${h}:${m}`);

    minuto += intervaloMinutos;
    if (minuto >= 60) {
      minuto = 0;
      hora++;
    }
  }

  return horarios;
}


// Gera horários **livres** no SELECT com base no dia selecionado
function gerarHorariosPorData(dataSelecionada, idSelect) {
  const select = document.getElementById(idSelect);
  select.innerHTML = "";

  if (!dataSelecionada) return;

  // Pega horários ocupados no dia escolhido
  const ocupados = agendamentos
    .filter(item => item.dia === dataSelecionada)
    .map(item => item.horario);

  // Todos horários possíveis
  const todos = gerarListaHorarios();

  // Filtra horários livres
  const livres = todos.filter(h => !ocupados.includes(h));

  // Preencher o <select>
  if (livres.length > 0) {
    livres.forEach(horario => {
      const opt = document.createElement("option");
      opt.value = horario;
      opt.textContent = horario;
      select.appendChild(opt);
    });
  } else {
    const opt = document.createElement("option");
    opt.disabled = true;
    opt.textContent = "Nenhum horário disponível";
    select.appendChild(opt);
  }
}


// ----------------------------------------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', function () {
  inicializarAgendamentos();
  renderizarHorarios(agendamentos, '.listaAgendamentos');
  configurarCamposFormulario(agendamentos);
  renderizarServicos();
  renderizarServicosDestaque();

  // Preencher datas e horários válidos no formulário

  document.addEventListener('click', function (event) {
    if (event.target.classList.contains('agendar')) {
      event.preventDefault();

      const card = event.target.closest('.servico');

      if (card) {
        const nomeServico = card.querySelector('h3').textContent.trim();
        localStorage.setItem('servicoSelecionado', nomeServico);

        window.location.href = 'contato.html';
      }
    }
  });



});

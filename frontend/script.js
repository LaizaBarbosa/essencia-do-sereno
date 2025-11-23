const BASE_URL = 'http://localhost:3000/api/servicos';

const ULTIMO_AGENDAMENTO_KEY = 'ultimoAgendamento';



async function agendarHorario(servicoId, indexHorario, cliente = null) {

  const res = await fetch(`${BASE_URL}/${servicoId}/horarios/${indexHorario}`, { method: 'DELETE' });
  if (!res.ok) {
    const j = await res.json().catch(() => null);
    mostrarMensagem(j?.erro || 'Erro ao agendar.');
    return;
  }

  // salvo localmente o último agendamento (apenas após sucesso)
  try {
    if (cliente) {
      const ultimo = {
        nome: cliente.nome || '',
        telefone: cliente.telefone || '',
        servicoId: Number(servicoId),
        horarioIndex: Number(indexHorario),
        timestamp: Date.now()
      };
      localStorage.setItem(ULTIMO_AGENDAMENTO_KEY, JSON.stringify(ultimo));
    }
  } catch (e) {
    console.error('Erro ao salvar ultimo agendamento:', e);
  }

  await renderizarHorarios();
  mostrarMensagem(`Horário agendado com sucesso!`);
}


async function getServicos(){
  try {
    const res = await fetch(BASE_URL);
    if (!res.ok) {
      console.error('Erro ao carregar serviços', res.status);
      return;
    }
    const data = await res.json();
    if (document.querySelector('.grid-destaque')) renderizarServicosDestaque(data);
    if (document.querySelector('.servicos')) renderizarServicos(data);
  } catch (err) {
    console.error('Erro ao buscar serviços:', err);
  }
} 


async function getServicoPorId(servicoId){
  const res = await fetch(`${BASE_URL}/${servicoId}`);
  if (!res.ok) {
    console.error('Erro ao buscar serviço', res.status);
    return;
  }
  const servico = await res.json();
  renderizarHorarios(servicoId);
}

// ----------------------------------------------------------------

async function renderizarHorarios(servicoId) {
  const lista = document.querySelector('.listaAgendamentos');
  if (!lista) {
    console.log('elemento .listaAgendamentos não encontrado');
    return;
  }

  // Se não recebeu servicoId, tenta obter do select de serviços
  if (!servicoId) {
    const selectServico = document.getElementById('servico');
    if (!selectServico) {
      lista.innerHTML = "<p>Nenhum serviço selecionado.</p>";
      return;
    }
    servicoId = selectServico.value;
  }

  lista.innerHTML = "<p>Carregando horários...</p>";

  try {
    const res = await fetch(`${BASE_URL}/${servicoId}`);
    if (!res.ok) {
      console.error('Erro ao buscar serviço', res.status);
      lista.innerHTML = "<p>Erro ao carregar horários.</p>";
      return;
    }

    const servico = await res.json();
    const horarios = servico.horarios || [];

    // Se não houver horários
    if (!horarios || horarios.length === 0) {
      lista.innerHTML = "<p>Nenhum horário disponível no momento.</p>";
      return;
    }

    lista.innerHTML = "";
    const ul = document.createElement("ul");
    ul.style.listStyle = "none";
    ul.style.padding = "0";

    // Cada horário
    horarios.forEach((agendamento, i) => {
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
    popularSelectHorarios(horarios);
  } catch (err) {
    console.error('Erro ao renderizar horários:', err);
    lista.innerHTML = "<p>Erro ao carregar horários.</p>";
  }
}

// Popula o select#horario no formulário com os horários do serviço
function popularSelectHorarios(horarios) {
  const selectHorario = document.getElementById('horario');
  if (!selectHorario) return;
  selectHorario.innerHTML = '';

  if (!horarios || horarios.length === 0) {
    const opt = document.createElement('option');
    opt.disabled = true;
    opt.textContent = 'Nenhum horário disponível';
    selectHorario.appendChild(opt);
    return;
  }

  horarios.forEach((h, idx) => {
    const opt = document.createElement('option');
    opt.value = String(idx);
    // formata dd/mm/yyyy - hh:mm
    const partes = String(h.dia).split('-');
    let dataFmt = h.dia;
    if (partes.length === 3) dataFmt = `${partes[2].padStart(2,'0')}/${partes[1].padStart(2,'0')}/${partes[0]}`;
    opt.textContent = `${dataFmt} — ${h.horario}`;
    selectHorario.appendChild(opt);
  });
}

// Função chamada pelo botão de agendamento no formulário
function confirmarAgendamento(event) {
  if (event) event.preventDefault();
  const selectServico = document.getElementById('servico');
  const selectHorario = document.getElementById('horario');
  if (!selectServico || !selectHorario) {
    mostrarMensagem('Selecione um serviço e horário.');
    return;
  }
  const servicoId = selectServico.value;
  const horarioIndex = selectHorario.value;

  // Validações dos outros campos do formulário
  const nomeEl = document.getElementById('nome');
  const telefoneEl = document.getElementById('telefone');
  const nome = nomeEl ? String(nomeEl.value).trim() : '';
  const telefone = telefoneEl ? String(telefoneEl.value).trim() : '';

  if (!nome) {
    mostrarMensagem('Por favor informe seu nome.');
    nomeEl?.focus();
    return;
  }

  if (!telefone) {
    mostrarMensagem('Por favor informe seu telefone.');
    telefoneEl?.focus();
    return;
  }

  // valida formato básico do telefone: apenas dígitos e 10 ou 11 caracteres (DDD + número)
  const apenasDigitos = telefone.replace(/\D/g, '');
  if (apenasDigitos.length < 10 || apenasDigitos.length > 11) {
    mostrarMensagem('Informe um telefone válido (somente números, 10 ou 11 dígitos).');
    telefoneEl?.focus();
    return;
  }

  if (!servicoId || horarioIndex === '') {
    mostrarMensagem('Selecione um serviço e horário.');
    return;
  }

  // tudo ok -> efetua agendamento
  agendarHorario(Number(servicoId), Number(horarioIndex), { nome, telefone });
}

// Mensagens simples para o formulário
function mostrarMensagem(msg) {
  const lbl = document.getElementById('lblMensagem');
  if (lbl) {
    lbl.textContent = msg;
    setTimeout(() => { lbl.textContent = ''; }, 4000);
  } else {
    alert(msg);
  }
}


function renderizarServicos(servicos) {
  const paginaServicos = document.querySelector('.servicos');
  if (!paginaServicos) return; // nada a fazer nesta página

  paginaServicos.innerHTML = '';

  Object.keys(servicos).forEach((categoria) => {

    const h2 = document.createElement('h2');
    h2.textContent = categoria === 'massagens' ? 'Massagens' :
      categoria === 'limpezaPele' ? 'Limpeza de Pele' :
        'Banho de Ervas';
    paginaServicos.appendChild(h2);


    const divCategoria = document.createElement('div');
    divCategoria.className = 'categoria';

    // Renderiza cada serviço
    servicos[categoria].forEach(servico => {
      const divServico = document.createElement('div');
      divServico.className = 'servico';
      divServico.id = `servico-${servico.id}`;
      divServico.innerHTML = `
        <img src="${servico.imagem}" alt="${servico.titulo}">
        <h3>${servico.titulo}</h3>
        <p>${servico.descricao}</p>
        <p><strong>Duração:</strong> ${servico.duracao}</p>
        <p><strong>${servico.preco}</strong></p>
        <a href="contato.html?servico=${servico.id}" class="agendar">AGENDAR</a>
      `;
      divCategoria.appendChild(divServico);
    });

    paginaServicos.appendChild(divCategoria);
  });
}


/**
 * Renderiza serviços em destaque na página inicial (index.html)
 */
function renderizarServicosDestaque(servicos) {
  const secaoDestaque = document.querySelector('.grid-destaque');
  if (!secaoDestaque) return;

  // Obtém os serviços de todas as categorias e seleciona 3 aleatórios
  let servicosDestaque = [];
  Object.keys(servicos).forEach(categoria => {
    servicosDestaque = servicosDestaque.concat(servicos[categoria]);
  });

  servicosDestaque = servicosDestaque.sort(() => Math.random() - 0.5).slice(0,3);
  // servicosDestaque = servicosDestaque.slice(0, 3);
  console.log(servicosDestaque);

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

// carrega último agendamento do localStorage
function carregarUltimoAgendamento() {
  try {
    const raw = localStorage.getItem(ULTIMO_AGENDAMENTO_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Erro ao carregar ultimo agendamento:', e);
    return null;
  }
}

document.addEventListener('DOMContentLoaded', async function () {
  // Carrega os serviços ao iniciar a página
  await getServicos();

  // Adiciona listener ao select de serviços para renderizar horários quando mudar
  const selectServico = document.getElementById('servico');
  if (selectServico) {
    // Verifica se há parâmetro de query para selecionar um serviço específico
    const params = new URLSearchParams(window.location.search);
    const paramServicoId = params.get('servico');

    // Carrega último agendamento e preenche o formulário se existir
    const ultimo = carregarUltimoAgendamento();

    if (paramServicoId) {
      selectServico.value = paramServicoId;
    } else if (ultimo && ultimo.servicoId) {
      selectServico.value = String(ultimo.servicoId);
    }

    // Carrega horários do serviço selecionado e, se houver último agendamento, seleciona o horário
    await renderizarHorarios(selectServico.value);
    const selectHorario = document.getElementById('horario');
    if (selectHorario && ultimo && typeof ultimo.horarioIndex !== 'undefined') {
      selectHorario.value = String(ultimo.horarioIndex);
    }

    // Preenche nome e telefone com último agendamento, se houver
    if (ultimo) {
      const nomeEl = document.getElementById('nome');
      const telefoneEl = document.getElementById('telefone');
      if (nomeEl && ultimo.nome) nomeEl.value = ultimo.nome;
      if (telefoneEl && ultimo.telefone) telefoneEl.value = ultimo.telefone;
    }

    // Listener para quando o usuário seleciona um serviço diferente
    selectServico.addEventListener('change', function () {
      renderizarHorarios();
    });
  }
});

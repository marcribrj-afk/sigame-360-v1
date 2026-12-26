let fat = 92000;
let parado = 18400;
let rec = 0;
let chartLinha, chartRosca, chartBarras;

const perguntas = [
  "Pergunta 1: Qual percentual aproximado das propostas ou orçamentos enviados permanece sem resposta definitiva após 72 horas?",
  "Pergunta 2: Quando uma negociação esfria, o acompanhamento depende exclusivamente da lembrança individual da equipe?",
  "Pergunta 3: Existem clientes ativos ou já atendidos que deveriam retornar periodicamente, mas não são acionados no prazo ideal?",
  "Pergunta 4: Durante o atendimento ao cliente, a equipe oferece soluções complementares de forma estruturada e recorrente?",
  "Pergunta 5: A operação diária flui com autonomia ou exige cobrança constante da diretoria para cumprimento de prazos?",
  "Pergunta 6: Os colaboradores possuem metas claras de curto prazo vinculadas a incentivos financeiros transparentes?",
  "Pergunta 7: A diretoria visualiza diariamente, sem planilhas manuais, o lucro líquido real e os principais gargalos de margem?"
];

const respostas = {};

function inicializar() {
  const p = localStorage.getItem('sigame_perfil');
  if (p) document.getElementById('seletor-visao').value = p;
  renderPerguntas();
  renderGraficos();
}

function trocarAba(id, btn) {
  ['painel', 'diagnostico', 'missoes', 'apresentacao'].forEach(a => {
    document.getElementById('aba-' + a).style.display = a === id ? 'block' : 'none';
  });
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function abrirAjuda(titulo, oque, resolve, quem, quando, como) {
  document.getElementById('modal-titulo').innerText = titulo;
  document.getElementById('modal-conteudo').innerHTML = `
    <p style="margin-bottom:10px;"><strong style="color:#00A8E8;">O QUE É:</strong> ${oque}</p>
    <p style="margin-bottom:10px;"><strong style="color:#00A8E8;">O QUE RESOLVE:</strong> ${resolve}</p>
    <p style="margin-bottom:10px;"><strong style="color:#00A8E8;">COM QUEM:</strong> ${quem}</p>
    <p style="margin-bottom:10px;"><strong style="color:#00A8E8;">QUANDO APLICAR:</strong> ${quando}</p>
    <p><strong style="color:#00A8E8;">COMO APLICAR:</strong> ${como}</p>
  `;
  document.getElementById('modal-info').classList.add('open');
}

function abrirDetalheKPI(titulo, valor, desc) {
  document.getElementById('modal-titulo').innerText = titulo + ' — ' + valor;
  document.getElementById('modal-conteudo').innerHTML = `<p>${desc}</p>`;
  document.getElementById('modal-info').classList.add('open');
}

function renderPerguntas() {
  const box = document.getElementById('container-perguntas');
  box.innerHTML = perguntas.map((p, idx) => `
    <div style="padding:14px 0; border-bottom:1px solid #E2E8F0; display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap;">
      <div style="font-size:13.5px; font-weight:500; max-width:680px;">${p}</div>
      <div style="display:flex; gap:8px;">
        <button id="q-${idx}-sim" class="btn-outline" style="padding:6px 14px;" onclick="marcarResp(${idx}, 'Sim')">Sim</button>
        <button id="q-${idx}-nao" class="btn-outline" style="padding:6px 14px;" onclick="marcarResp(${idx}, 'Não')">Não</button>
      </div>
    </div>
  `).join('');
}

function marcarResp(idx, val) {
  respostas[idx] = val;
  document.getElementById(`q-${idx}-sim`).style.background = val === 'Sim' ? '#00A8E8' : '#FFFFFF';
  document.getElementById(`q-${idx}-sim`).style.color = val === 'Sim' ? '#0B132B' : '#0F172A';
  document.getElementById(`q-${idx}-nao`).style.background = val === 'Não' ? '#0B132B' : '#FFFFFF';
  document.getElementById(`q-${idx}-nao`).style.color = val === 'Não' ? '#FFFFFF' : '#0F172A';

  const total = Object.keys(respostas).length;
  document.getElementById('prog-diag').innerText = `${total} de 7 respondidas`;

  if (total === 7) {
    document.getElementById('box-devolutiva').style.display = 'block';
    document.getElementById('texto-devolutiva').innerText =
      'Com base nas sete respostas registradas, o SIGA-ME 360 recomenda a ativação prioritária dos motores de Recuperação de Propostas Pendentes, Acionamento Programado de Recorrência e Placar Operacional de Curto Prazo. Ratifique esta configuração para calibrar automaticamente os indicadores do Painel Executivo.';
  }
}

function ratificarDiagnostico() {
  document.getElementById('perfil-unidade').innerText = 'Configuração Ratificada • 3 Motores Ativos';
  trocarAba('painel', document.querySelectorAll('.nav-item')[0]);
}

function aprovarMissao() {
  document.getElementById('card-missao-principal').style.borderLeftColor = '#10B981';
  document.getElementById('status-missao-lbl').style.color = '#10B981';
  document.getElementById('status-missao-lbl').innerText = 'Missão Ativa em Execução Operacional';
  document.getElementById('btn-aprovar-m').disabled = true;
  document.getElementById('btn-exec-m').disabled = false;
  document.getElementById('btn-exec-m').className = 'btn-green';
}

function registrarConversao() {
  const ticket = 2300;
  fat += ticket;
  parado = Math.max(0, parado - ticket);
  rec += 1650;
  document.getElementById('val-fat').innerText = fat.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  document.getElementById('val-parado').innerText = parado.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  document.getElementById('val-rec').innerText = rec.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  if (chartRosca) {
    chartRosca.data.datasets[0].data = new Array(fat, parado, Math.max(0, 115000 - fat));
    chartRosca.update();
  }
}

function responderSiga(txt) {
  const box = document.getElementById('chat-box');
  const u = document.createElement('div');
  u.className = 'bubble-user';
  u.innerText = txt;
  box.appendChild(u);

  setTimeout(() => {
    const s = document.createElement('div');
    s.className = 'bubble-siga text-justify';
    if (txt.includes('Autorizo')) {
      aprovarMissao();
      s.innerHTML = '<strong>Autorização Registrada:</strong> A missão foi ativada no módulo operacional. Você pode acompanhar a evolução das entregas diretamente no Painel Executivo ou na aba Missões e Incentivos.';
    } else {
      s.innerHTML = '<strong>Simulação de Impacto:</strong> Sem incentivo variável de curto prazo, a taxa histórica de conversão reduz de 35% para 11%, mantendo aproximadamente R$ 11.900,00 retidos sem fechamento neste ciclo.';
    }
    box.appendChild(s);
    box.scrollTop = box.scrollHeight;
  }, 300);
}

function renderGraficos() {
  if (typeof Chart === 'undefined') return;

  chartLinha = new Chart(document.getElementById('chartLinha'), {
    type: 'line',
    data: {
      labels: new Array('Semana 1', 'Semana 2', 'Semana 3', 'Semana 4 (Projeção)'),
      datasets: new Array(
        { label: 'Faturamento Realizado (R$)', data: new Array(28000, 59000, 92000, 118500), borderColor: '#00A8E8', backgroundColor: 'rgba(0,168,232,0.1)', fill: true, tension: 0.35 },
        { label: 'Meta Planejada (R$)', data: new Array(28750, 57500, 86250, 115000), borderColor: '#10B981', borderDash: new Array(6, 6), fill: false }
      )
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
  });

  chartRosca = new Chart(document.getElementById('chartRosca'), {
    type: 'doughnut',
    data: {
      labels: new Array('Receita Efetivada', 'Oportunidades em Aberto', 'Saldo para Meta'),
      datasets: new Array({ data: new Array(92000, 18400, 4600), backgroundColor: new Array('#00A8E8', '#F59E0B', '#E2E8F0'), borderWidth: 0 })
    },
    options: { responsive: true, cutout: '68%', plugins: { legend: { position: 'bottom' } } }
  });

  chartBarras = new Chart(document.getElementById('chartBarras'), {
    type: 'bar',
    data: {
      labels: new Array('Atendimento Comercial', 'Operação Técnica', 'Recorrência e Pós-Venda'),
      datasets: new Array(
        { label: 'Meta (R$)', data: new Array(45000, 40000, 30000), backgroundColor: '#CBD5E1' },
        { label: 'Realizado (R$)', data: new Array(38000, 34000, 20000), backgroundColor: '#0B132B' }
      )
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
  });
}

inicializar();

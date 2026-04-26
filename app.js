const mockUsers = {
  citizen: [
    {
      id: "citizen-1",
      identifier: "123.456.789-00",
      password: "dec123",
      name: "Maria Clara de Souza",
      roleLabel: "Cidadã",
      location: "Sobral • CE",
      govLevel: "Prata",
      channels: {
        email: "maria.souza@exemplo.gov.br",
        phone: "(88) 99999-1111",
        push: "Aplicativo habilitado",
      },
      preferences: {
        preferredChannel: "E-mail",
        fallback: "SMS e push habilitados",
        quietHours: "22h às 7h",
        accessibility: "Fonte ampliada e linguagem simples",
      },
      stats: {
        unread: 2,
        activeDeadlines: 1,
        receipts: 3,
      },
      communications: [
        {
          id: "com-101",
          type: "Intimação",
          title: "Manifestação em processo administrativo",
          institution: "AGU • Procuradoria Regional",
          status: "Não lida",
          statusTone: "warning",
          date: "21 abr 2026",
          deadline: "06 mai 2026",
          channel: "E-mail entregue • SMS fallback preparado",
          excerpt:
            "Comparecimento solicitado para ciência de decisão e apresentação de documentos complementares.",
          body:
            "Prezada cidadã, esta comunicação oficial informa a necessidade de manifestação no prazo legal indicado. O conteúdo completo está disponível neste ambiente, com rastreabilidade e confirmação de leitura.",
          attachments: ["Ofício_DEC_001.pdf", "Orientações_de_resposta.pdf"],
          receipt: null,
          timeline: [
            "20 abr 2026 • Comunicação gerada pela instituição",
            "20 abr 2026 • Entregue por e-mail no canal preferencial",
            "21 abr 2026 • SMS preparado como contingência",
          ],
        },
        {
          id: "com-102",
          type: "Notificação",
          title: "Atualização cadastral de contato",
          institution: "Programa de Atendimento Integrado",
          status: "Lida",
          statusTone: "success",
          date: "16 abr 2026",
          deadline: "30 abr 2026",
          channel: "Push entregue",
          excerpt:
            "Solicitação de revisão de e-mail e telefone para manter a efetividade das futuras comunicações oficiais.",
          body:
            "Foi identificada necessidade de confirmação dos seus canais de contato. A atualização garante que notificações futuras cheguem com mais agilidade e segurança.",
          attachments: ["Formulario_atualizacao.pdf"],
          receipt: {
            signedAt: "16 abr 2026 • 14:22",
            protocol: "AR-DEC-2026-000184",
            certificate: "ICP-Brasil • demonstração visual",
          },
          timeline: [
            "15 abr 2026 • Comunicação publicada",
            "16 abr 2026 • Push recebido no aplicativo",
            "16 abr 2026 • Leitura confirmada e AR gerado",
          ],
        },
        {
          id: "com-103",
          type: "Ofício",
          title: "Convite para adesão digital assistida",
          institution: "Rede de Inclusão Cidadã",
          status: "Arquivada",
          statusTone: "neutral",
          date: "02 abr 2026",
          deadline: "Sem prazo",
          channel: "SMS entregue",
          excerpt:
            "Iniciativa de apoio para orientar cidadãos no uso do portal e reforçar canais de atendimento acessível.",
          body:
            "Esta comunicação apresenta os canais de apoio disponíveis para uso do DEC, incluindo atendimento assistido e orientações de navegação simplificada.",
          attachments: ["Cartilha_DEC.pdf"],
          receipt: {
            signedAt: "03 abr 2026 • 09:08",
            protocol: "AR-DEC-2026-000097",
            certificate: "ICP-Brasil • demonstração visual",
          },
          timeline: [
            "02 abr 2026 • SMS entregue com sucesso",
            "03 abr 2026 • Leitura registrada",
            "10 abr 2026 • Comunicação arquivada pelo cidadão",
          ],
        },
      ],
      auditTrail: [
        {
          actor: "Maria Clara de Souza",
          action: "Acessou a comunicação 'Atualização cadastral de contato'",
          date: "16 abr 2026 • 14:22",
          context: "Leitura autenticada no portal do cidadão.",
        },
        {
          actor: "AGU • Procuradoria Regional",
          action: "Consultou status de ciência da intimação",
          date: "21 abr 2026 • 08:40",
          context: "Consulta institucional rastreada para fins legais e LGPD.",
        },
        {
          actor: "Sistema DEC",
          action: "Preparou fallback de SMS",
          date: "21 abr 2026 • 08:35",
          context: "Ação automática prevista na estratégia multicanal.",
        },
      ],
    },
  ],
  operator: [
    {
      id: "operator-1",
      identifier: "operador@agu.demo",
      password: "agu123",
      name: "Rafael Mendes",
      roleLabel: "Operador institucional",
      location: "Brasília • DF",
      govLevel: "Ouro",
      stats: {
        queued: 128,
        delivered: "94,8%",
        responseTime: "< 22 s",
      },
      pipeline: [
        {
          cpf: "123.456.789-00",
          title: "Intimação para manifestação",
          channel: "E-mail",
          status: "Entregue",
          deadline: "06 mai 2026",
        },
        {
          cpf: "987.654.321-00",
          title: "Notificação de atualização cadastral",
          channel: "SMS fallback",
          status: "Em andamento",
          deadline: "28 abr 2026",
        },
        {
          cpf: "555.111.999-20",
          title: "Ofício de comparecimento",
          channel: "Push",
          status: "Lido com AR",
          deadline: "24 abr 2026",
        },
      ],
      operatorInsights: [
        "Fila multicanal preparada para pico processual do fim do mês.",
        "3 comunicações aguardando ciência do cidadão há mais de 5 dias.",
        "1 cidadão com sinalização de canal desatualizado no cadastro.",
      ],
    },
  ],
};

const state = {
  persona: "citizen",
  currentUser: null,
  currentView: "overview",
  selectedCommunicationId: null,
};

const elements = {
  pageLanding: document.getElementById("page-landing"),
  pageLogin: document.getElementById("page-login"),
  loginForm: document.getElementById("login-form"),
  feedback: document.getElementById("login-feedback"),
  mockUsers: document.getElementById("mock-users"),
  appShell: document.getElementById("app-shell"),
  welcomeTitle: document.getElementById("welcome-title"),
  sessionPill: document.getElementById("session-pill"),
  dashboardNav: document.getElementById("dashboard-nav"),
  logoutButton: document.getElementById("logout-button"),
  overview: document.getElementById("view-overview"),
  communications: document.getElementById("view-communications"),
  detail: document.getElementById("view-detail"),
  preferences: document.getElementById("view-preferences"),
  audit: document.getElementById("view-audit"),
  operator: document.getElementById("view-operator"),
};

const viewRegistry = [
  { key: "overview", label: "Visão geral", personas: ["citizen", "operator"] },
  { key: "communications", label: "Comunicações", personas: ["citizen"] },
  { key: "detail", label: "Detalhes", personas: ["citizen"] },
  { key: "preferences", label: "Preferências", personas: ["citizen"] },
  { key: "audit", label: "Auditoria", personas: ["citizen"] },
  { key: "operator", label: "Painel institucional", personas: ["operator"] },
];

function init() {
  bindGoToLogin();
  bindBackToLanding();
  bindScrollButtons();
  bindPersonaSwitch();
  bindLogin();
  bindLogout();
  renderMockUsers();
}

function showPage(name) {
  elements.pageLanding.classList.toggle("is-hidden", name !== "landing");
  elements.pageLogin.classList.toggle("is-hidden", name !== "login");
  elements.appShell.classList.toggle("is-hidden", name !== "app");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function bindGoToLogin() {
  document.getElementById("go-to-login").addEventListener("click", () => {
    showPage("login");
  });
}

function bindBackToLanding() {
  document.getElementById("back-to-landing").addEventListener("click", () => {
    resetFeedback();
    elements.loginForm.reset();
    showPage("landing");
  });
}

function bindScrollButtons() {
  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}

function bindPersonaSwitch() {
  document.querySelectorAll(".persona-switch__button").forEach((button) => {
    button.addEventListener("click", () => {
      state.persona = button.dataset.persona;
      document.querySelectorAll(".persona-switch__button").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      resetFeedback();
      renderMockUsers();
    });
  });
}

function bindLogin() {
  elements.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(elements.loginForm);
    const identifier = String(formData.get("identifier") || "").trim();
    const password = String(formData.get("password") || "").trim();
    const account = mockUsers[state.persona].find(
      (user) => user.identifier === identifier && user.password === password,
    );

    if (!account) {
      showFeedback(
        "Credenciais mock não encontradas. Use um dos acessos de demonstração abaixo.",
        "error",
      );
      return;
    }

    state.currentUser = account;
    state.selectedCommunicationId = account.communications?.[0]?.id || null;
    state.currentView = "overview";
    renderApp();
    showPage("app");
  });
}

function bindLogout() {
  elements.logoutButton.addEventListener("click", () => {
    state.currentUser = null;
    state.currentView = "overview";
    state.selectedCommunicationId = null;
    elements.loginForm.reset();
    resetFeedback();
    showPage("landing");
  });
}

function renderMockUsers() {
  const cards = mockUsers[state.persona]
    .map((user) => {
      const secondary =
        state.persona === "citizen"
          ? `Use CPF <code>${user.identifier}</code> e senha <code>${user.password}</code>`
          : `Use e-mail <code>${user.identifier}</code> e senha <code>${user.password}</code>`;

      return `
        <article class="mock-card">
          <h3>${user.name}</h3>
          <p>${user.roleLabel} • ${user.location} • Conta ${user.govLevel}</p>
          <p>${secondary}</p>
        </article>
      `;
    })
    .join("");

  elements.mockUsers.innerHTML = cards;
}

function renderApp() {
  if (!state.currentUser) return;

  elements.welcomeTitle.textContent = `${getGreeting()}, ${state.currentUser.name.split(" ")[0]}`;
  elements.sessionPill.textContent = `${state.currentUser.roleLabel} • Conta ${state.currentUser.govLevel}`;

  renderNavigation();
  renderOverview();

  if (state.persona === "citizen") {
    renderCommunications();
    renderDetail();
    renderPreferences();
    renderAudit();
  } else {
    renderOperatorView();
  }

  syncViews();
}

function renderNavigation() {
  const availableViews = viewRegistry.filter((view) => view.personas.includes(state.persona));

  elements.dashboardNav.innerHTML = availableViews
    .map(
      (view) => `
        <button
          class="${state.currentView === view.key ? "is-active" : ""}"
          data-view="${view.key}"
        >
          ${view.label}
        </button>
      `,
    )
    .join("");

  elements.dashboardNav.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentView = button.dataset.view;
      if (state.currentView === "detail" && !state.selectedCommunicationId) {
        state.selectedCommunicationId = state.currentUser.communications?.[0]?.id || null;
      }
      syncViews();
      renderNavigation();
    });
  });
}

function renderOverview() {
  const user = state.currentUser;

  if (state.persona === "citizen") {
    elements.overview.innerHTML = `
      <div class="dashboard-block">
        <span class="eyebrow">Resumo do cidadão</span>
        <h3>Suas comunicações e prazos em um só lugar</h3>
        <p>
          Acompanhe notificações oficiais, confirme leituras com rastreabilidade
          e ajuste seus canais de contato com simplicidade.
        </p>
      </div>

      <div class="summary-grid">
        <article class="summary-tile">
          <strong>${user.stats.unread}</strong>
          <span>comunicações aguardando leitura</span>
        </article>
        <article class="summary-tile">
          <strong>${user.stats.activeDeadlines}</strong>
          <span>prazo ativo que precisa de atenção</span>
        </article>
        <article class="summary-tile">
          <strong>${user.stats.receipts}</strong>
          <span>ARs eletrônicos disponíveis</span>
        </article>
      </div>

      <div class="dashboard-block">
        <div class="communication-layout">
          <div class="mini-panel">
            <h3>Canais cadastrados</h3>
            <div class="channel-item">
              <strong>E-mail</strong>
              <small>${user.channels.email}</small>
            </div>
            <div class="channel-item">
              <strong>Celular</strong>
              <small>${user.channels.phone}</small>
            </div>
            <div class="channel-item">
              <strong>Push</strong>
              <small>${user.channels.push}</small>
            </div>
          </div>

          <div class="mini-panel">
            <h3>Próxima ação sugerida</h3>
            <p>
              Revise a intimação mais recente e confirme se seus canais de
              contato continuam atualizados.
            </p>
            <div class="card-actions">
              <button class="btn btn--primary" data-go-view="detail">
                Abrir comunicação
              </button>
              <button class="btn btn--ghost" data-go-view="preferences">
                Atualizar preferências
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    elements.overview.innerHTML = `
      <div class="dashboard-block">
        <span class="eyebrow">Visão institucional</span>
        <h3>Operação pronta para comunicação oficial em escala</h3>
        <p>
          Esta demonstração resume o acompanhamento operacional com foco em
          entrega, prazos e leitura das comunicações.
        </p>
      </div>

      <div class="operator-stats">
        <article class="operator-stat">
          <strong>${user.stats.queued}</strong>
          <span>comunicações em fila ou processamento</span>
        </article>
        <article class="operator-stat">
          <strong>${user.stats.delivered}</strong>
          <span>taxa simulada de entrega bem-sucedida</span>
        </article>
        <article class="operator-stat">
          <strong>${user.stats.responseTime}</strong>
          <span>latência média projetada para envio</span>
        </article>
      </div>

      <div class="dashboard-block">
        <div class="mini-panel">
          <h3>Leituras do dia</h3>
          <ul class="operator-list">
            ${user.operatorInsights.map((item) => `<li><span class="status-list__dot"></span>${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  elements.overview.querySelectorAll("[data-go-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.currentView = button.dataset.goView;
      renderNavigation();
      syncViews();
    });
  });
}

function renderCommunications() {
  const items = state.currentUser.communications || [];
  const list = items
    .map(
      (communication) => `
        <article
          class="communication-card ${state.selectedCommunicationId === communication.id ? "is-active" : ""}"
          data-communication-id="${communication.id}"
        >
          <div class="communication-card__top">
            <div>
              <h4>${communication.title}</h4>
              <p>${communication.institution}</p>
            </div>
            ${renderBadge(communication.status, communication.statusTone)}
          </div>
          <p>${communication.excerpt}</p>
          <div class="communication-card__meta">
            <div class="meta-line">
              <span class="meta-chip">${communication.type}</span>
              <span class="meta-chip">Recebida em ${communication.date}</span>
              <span class="meta-chip">Prazo ${communication.deadline}</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  elements.communications.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">Caixa de entrada oficial</span>
      <h3>Comunicações recebidas</h3>
    </div>
    <div class="communication-list">
      ${list}
    </div>
  `;

  elements.communications.querySelectorAll("[data-communication-id]").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedCommunicationId = card.dataset.communicationId;
      state.currentView = "detail";
      renderCommunications();
      renderDetail();
      renderNavigation();
      syncViews();
    });
  });
}

function renderDetail() {
  const communication = getSelectedCommunication();

  if (!communication) {
    elements.detail.innerHTML = `
      <div class="empty-state">
        <h3>Nenhuma comunicação selecionada</h3>
        <p>Escolha um item da caixa de entrada para visualizar os detalhes.</p>
      </div>
    `;
    return;
  }

  elements.detail.innerHTML = `
    <div class="communication-detail__header">
      <span class="eyebrow">Detalhes da comunicação</span>
      <h3>${communication.title}</h3>
    </div>

    <div class="communication-detail__meta">
      <div class="meta-line">
        <span class="meta-chip">${communication.type}</span>
        <span class="meta-chip">${communication.institution}</span>
        <span class="meta-chip">Prazo: ${communication.deadline}</span>
      </div>
      ${renderBadge(communication.status, communication.statusTone)}
    </div>

    <div class="dashboard-block">
      <p>${communication.body}</p>
      <div class="card-actions">
        <button class="btn btn--primary" id="mark-read-button">
          ${communication.receipt ? "Visualização registrada" : "Registrar leitura"}
        </button>
        <button class="btn btn--ghost" id="back-to-list-button">
          Voltar para lista
        </button>
      </div>
    </div>

    <div class="dashboard-block">
      <h3>Anexos simulados</h3>
      <div class="meta-line">
        ${communication.attachments.map((item) => `<span class="meta-chip">${item}</span>`).join("")}
      </div>
    </div>

    <div class="communication-layout">
      <div class="mini-panel">
        <h3>Roteiro de entrega</h3>
        <ul class="timeline">
          ${communication.timeline.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>

      <div class="${communication.receipt ? "receipt-card" : "mini-panel"}">
        <h3>${communication.receipt ? "Aviso de recebimento" : "AR pendente"}</h3>
        ${
          communication.receipt
            ? `
              <p>Protocolo: <strong>${communication.receipt.protocol}</strong></p>
              <p>Assinado em: <strong>${communication.receipt.signedAt}</strong></p>
              <p>Certificação: <strong>${communication.receipt.certificate}</strong></p>
            `
            : `
              <p>
                Ao registrar a leitura, o sistema pode gerar o AR eletrônico com
                valor jurídico, conforme a proposta do DEC.
              </p>
            `
        }
      </div>
    </div>
  `;

  const markReadButton = document.getElementById("mark-read-button");
  markReadButton?.addEventListener("click", () => {
    if (!communication.receipt) {
      communication.status = "Lida";
      communication.statusTone = "success";
      communication.receipt = {
        signedAt: "22 abr 2026 • 10:15",
        protocol: `AR-DEC-2026-${Math.floor(100000 + Math.random() * 900000)}`,
        certificate: "ICP-Brasil • demonstração visual",
      };
      communication.timeline.push("22 abr 2026 • Leitura registrada no portal");
      state.currentUser.stats.unread = Math.max(0, state.currentUser.stats.unread - 1);
      state.currentUser.stats.receipts += 1;
      state.currentUser.auditTrail.unshift({
        actor: state.currentUser.name,
        action: `Leu a comunicação '${communication.title}'`,
        date: "22 abr 2026 • 10:15",
        context: "Registro de leitura gerado no ambiente demonstrativo.",
      });
      renderOverview();
      renderCommunications();
      renderDetail();
      renderAudit();
    }
  });

  document.getElementById("back-to-list-button")?.addEventListener("click", () => {
    state.currentView = "communications";
    renderNavigation();
    syncViews();
  });
}

function renderPreferences() {
  const preferences = state.currentUser.preferences;

  elements.preferences.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">Preferências do cidadão</span>
      <h3>Como você quer ser avisado</h3>
      <p>
        No MVP, esta área demonstra como o cidadão pode entender seus canais
        principais, fallback e recursos de acessibilidade.
      </p>
    </div>

    <div class="preferences-grid">
      <article class="preference-card">
        <h4>Canal preferencial</h4>
        <p>${preferences.preferredChannel}</p>
      </article>
      <article class="preference-card">
        <h4>Fallback</h4>
        <p>${preferences.fallback}</p>
      </article>
      <article class="preference-card">
        <h4>Horário sensível</h4>
        <p>${preferences.quietHours}</p>
      </article>
    </div>

    <div class="dashboard-block">
      <div class="mini-panel">
        <h3>Acessibilidade configurada</h3>
        <p>${preferences.accessibility}</p>
        <div class="preferences-actions">
          <button class="btn btn--primary" id="simulate-update-button">
            Simular atualização
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("simulate-update-button")?.addEventListener("click", () => {
    state.currentUser.preferences.preferredChannel = "Push + e-mail";
    state.currentUser.preferences.quietHours = "21h às 6h";
    renderPreferences();
  });
}

function renderAudit() {
  elements.audit.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">Transparência LGPD</span>
      <h3>Trilha de auditoria do cidadão</h3>
      <p>
        Veja quem acessou informações relevantes e quais eventos automáticos
        foram registrados.
      </p>
    </div>

    <div class="audit-list">
      ${state.currentUser.auditTrail
        .map(
          (item) => `
            <article class="audit-item">
              <div class="audit-item__top">
                <div>
                  <h4>${item.action}</h4>
                  <p>${item.actor}</p>
                </div>
                <span class="meta-chip">${item.date}</span>
              </div>
              <p>${item.context}</p>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderOperatorView() {
  const user = state.currentUser;
  elements.operator.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">Painel institucional</span>
      <h3>Operação resumida de comunicações oficiais</h3>
      <p>
        Visão mock para demonstrar acompanhamento de envios, canais e prazos
        processuais no lado institucional do DEC.
      </p>
    </div>

    <div class="operator-table-wrap">
      <table class="operator-table">
        <thead>
          <tr>
            <th>CPF</th>
            <th>Comunicação</th>
            <th>Canal</th>
            <th>Status</th>
            <th>Prazo</th>
          </tr>
        </thead>
        <tbody>
          ${user.pipeline
            .map(
              (item) => `
                <tr>
                  <td>${item.cpf}</td>
                  <td>${item.title}</td>
                  <td>${item.channel}</td>
                  <td>${item.status}</td>
                  <td>${item.deadline}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="dashboard-block">
      <div class="mini-panel">
        <h3>Indicadores operacionais</h3>
        <ul class="operator-list">
          ${user.operatorInsights.map((item) => `<li><span class="status-list__dot"></span>${item}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function syncViews() {
  const mapping = {
    overview: elements.overview,
    communications: elements.communications,
    detail: elements.detail,
    preferences: elements.preferences,
    audit: elements.audit,
    operator: elements.operator,
  };

  Object.entries(mapping).forEach(([key, element]) => {
    element.classList.toggle("is-hidden", key !== state.currentView);
  });
}

function getSelectedCommunication() {
  return state.currentUser?.communications?.find(
    (communication) => communication.id === state.selectedCommunicationId,
  );
}

function renderBadge(label, tone = "neutral") {
  const toneClass =
    tone === "success" ? "badge--success" : tone === "warning" ? "badge--warning" : tone === "danger" ? "badge--danger" : "";
  return `<span class="badge ${toneClass}">${label}</span>`;
}

function showFeedback(message, type) {
  elements.feedback.textContent = message;
  elements.feedback.className = `login-feedback ${type === "error" ? "is-error" : "is-success"}`;
}

function resetFeedback() {
  elements.feedback.textContent = "";
  elements.feedback.className = "login-feedback";
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Bom dia";
  if (hour < 18) return "Boa tarde";
  return "Boa noite";
}

init();

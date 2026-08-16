let currentLang = getStoredLang();

function t(path) {
  const parts = path.split(".");
  let node = translations[currentLang];
  for (const part of parts) {
    node = node[part];
  }
  return node;
}

function ui(path) {
  return t(`ui.${path}`);
}

function mockUsers() {
  return translations[currentLang].data.mockUsers;
}

const state = {
  persona: "citizen",
  currentUser: null,
  currentView: "overview",
  selectedCommunicationId: null,
  hasInteracted: false,
};

const elements = {
  langSwitch: document.getElementById("langSwitch"),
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
  heroMetrics: document.getElementById("heroMetrics"),
  statusList: document.getElementById("statusList"),
  journeySteps: document.getElementById("journeySteps"),
};

function viewRegistry() {
  return [
    { key: "overview", label: ui("nav.overview"), personas: ["citizen", "operator"] },
    { key: "communications", label: ui("nav.communications"), personas: ["citizen"] },
    { key: "detail", label: ui("nav.detail"), personas: ["citizen"] },
    { key: "preferences", label: ui("nav.preferences"), personas: ["citizen"] },
    { key: "audit", label: ui("nav.audit"), personas: ["citizen"] },
    { key: "operator", label: ui("nav.operator"), personas: ["operator"] },
  ];
}

function init() {
  bindGoToLogin();
  bindBackToLanding();
  bindScrollButtons();
  bindPersonaSwitch();
  bindLogin();
  bindLogout();
  bindLangSwitch();
  renderStaticContent();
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
    const account = mockUsers()[state.persona].find(
      (user) => user.identifier === identifier && user.password === password,
    );

    if (!account) {
      showFeedback(ui("login.invalidCredentials"), "error");
      return;
    }

    state.currentUser = account;
    state.selectedCommunicationId = account.communications?.[0]?.id || null;
    state.currentView = "overview";
    state.hasInteracted = false;
    renderApp();
    showPage("app");
  });
}

function bindLogout() {
  elements.logoutButton.addEventListener("click", () => {
    state.currentUser = null;
    state.currentView = "overview";
    state.selectedCommunicationId = null;
    state.hasInteracted = false;
    elements.loginForm.reset();
    resetFeedback();
    showPage("landing");
  });
}

function bindLangSwitch() {
  elements.langSwitch.addEventListener("click", (event) => {
    const target = event.target.closest("[data-lang]");
    if (!target) return;
    setLanguage(target.dataset.lang);
  });
}

function setLanguage(lang) {
  if (lang !== "pt" && lang !== "en") return;
  currentLang = lang;
  setStoredLang(lang);
  renderStaticContent();
  renderMockUsers();
  if (state.currentUser && !state.hasInteracted) {
    const key = state.currentUser.id.startsWith("operator") ? "operator" : "citizen";
    state.currentUser = mockUsers()[key].find((user) => user.id === state.currentUser.id);
  }
  if (state.currentUser) {
    renderApp();
  }
}

function renderStaticContent() {
  document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  elements.langSwitch.querySelectorAll(".lang-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
  });

  elements.heroMetrics.innerHTML = ui("landing.metrics")
    .map((metric) => `<article><strong>${metric.value}</strong><span>${metric.label}</span></article>`)
    .join("");

  elements.statusList.innerHTML = ui("landing.statusList")
    .map((item) => `<li><span class="status-list__dot"></span>${item}</li>`)
    .join("");

  elements.journeySteps.innerHTML = ui("landing.journeySteps")
    .map(
      (step, index) => `
        <article>
          <strong>${index + 1}</strong>
          <h3>${step.title}</h3>
          <p>${step.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderMockUsers() {
  const cards = mockUsers()[state.persona]
    .map((user) => {
      const secondary =
        state.persona === "citizen"
          ? ui("login.useCpf")(user.identifier, user.password)
          : ui("login.useEmail")(user.identifier, user.password);

      return `
        <article class="mock-card">
          <h3>${user.name}</h3>
          <p>${user.roleLabel} • ${user.location} • ${ui("login.accountSuffix")(user.govLevel)}</p>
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
  elements.sessionPill.textContent = `${state.currentUser.roleLabel} • ${ui("login.accountSuffix")(state.currentUser.govLevel)}`;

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
  const availableViews = viewRegistry().filter((view) => view.personas.includes(state.persona));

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
        <span class="eyebrow">${ui("overviewCitizen.eyebrow")}</span>
        <h3>${ui("overviewCitizen.title")}</h3>
        <p>${ui("overviewCitizen.text")}</p>
      </div>

      <div class="summary-grid">
        <article class="summary-tile">
          <strong>${user.stats.unread}</strong>
          <span>${ui("overviewCitizen.tileUnread")}</span>
        </article>
        <article class="summary-tile">
          <strong>${user.stats.activeDeadlines}</strong>
          <span>${ui("overviewCitizen.tileDeadline")}</span>
        </article>
        <article class="summary-tile">
          <strong>${user.stats.receipts}</strong>
          <span>${ui("overviewCitizen.tileReceipts")}</span>
        </article>
      </div>

      <div class="dashboard-block">
        <div class="communication-layout">
          <div class="mini-panel">
            <h3>${ui("overviewCitizen.channelsTitle")}</h3>
            <div class="channel-item">
              <strong>${ui("overviewCitizen.emailLabel")}</strong>
              <small>${user.channels.email}</small>
            </div>
            <div class="channel-item">
              <strong>${ui("overviewCitizen.phoneLabel")}</strong>
              <small>${user.channels.phone}</small>
            </div>
            <div class="channel-item">
              <strong>${ui("overviewCitizen.pushLabel")}</strong>
              <small>${user.channels.push}</small>
            </div>
          </div>

          <div class="mini-panel">
            <h3>${ui("overviewCitizen.nextActionTitle")}</h3>
            <p>${ui("overviewCitizen.nextActionText")}</p>
            <div class="card-actions">
              <button class="btn btn--primary" data-go-view="detail">
                ${ui("overviewCitizen.openCommunication")}
              </button>
              <button class="btn btn--ghost" data-go-view="preferences">
                ${ui("overviewCitizen.updatePreferences")}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  } else {
    elements.overview.innerHTML = `
      <div class="dashboard-block">
        <span class="eyebrow">${ui("overviewOperator.eyebrow")}</span>
        <h3>${ui("overviewOperator.title")}</h3>
        <p>${ui("overviewOperator.text")}</p>
      </div>

      <div class="operator-stats">
        <article class="operator-stat">
          <strong>${user.stats.queued}</strong>
          <span>${ui("overviewOperator.statQueued")}</span>
        </article>
        <article class="operator-stat">
          <strong>${user.stats.delivered}</strong>
          <span>${ui("overviewOperator.statDelivered")}</span>
        </article>
        <article class="operator-stat">
          <strong>${user.stats.responseTime}</strong>
          <span>${ui("overviewOperator.statResponse")}</span>
        </article>
      </div>

      <div class="dashboard-block">
        <div class="mini-panel">
          <h3>${ui("overviewOperator.todayReadsTitle")}</h3>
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
              <span class="meta-chip">${ui("communications.receivedOn")(communication.date)}</span>
              <span class="meta-chip">${ui("communications.deadlineChip")(communication.deadline)}</span>
            </div>
          </div>
        </article>
      `,
    )
    .join("");

  elements.communications.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">${ui("communications.eyebrow")}</span>
      <h3>${ui("communications.title")}</h3>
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
        <h3>${ui("detail.emptyTitle")}</h3>
        <p>${ui("detail.emptyText")}</p>
      </div>
    `;
    return;
  }

  elements.detail.innerHTML = `
    <div class="communication-detail__header">
      <span class="eyebrow">${ui("detail.eyebrow")}</span>
      <h3>${communication.title}</h3>
    </div>

    <div class="communication-detail__meta">
      <div class="meta-line">
        <span class="meta-chip">${communication.type}</span>
        <span class="meta-chip">${communication.institution}</span>
        <span class="meta-chip">${ui("detail.deadlinePrefix")(communication.deadline)}</span>
      </div>
      ${renderBadge(communication.status, communication.statusTone)}
    </div>

    <div class="dashboard-block">
      <p>${communication.body}</p>
      <div class="card-actions">
        <button class="btn btn--primary" id="mark-read-button">
          ${communication.receipt ? ui("detail.markReadDone") : ui("detail.markReadAction")}
        </button>
        <button class="btn btn--ghost" id="back-to-list-button">
          ${ui("detail.backToList")}
        </button>
      </div>
    </div>

    <div class="dashboard-block">
      <h3>${ui("detail.attachmentsTitle")}</h3>
      <div class="meta-line">
        ${communication.attachments.map((item) => `<span class="meta-chip">${item}</span>`).join("")}
      </div>
    </div>

    <div class="communication-layout">
      <div class="mini-panel">
        <h3>${ui("detail.timelineTitle")}</h3>
        <ul class="timeline">
          ${communication.timeline.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>

      <div class="${communication.receipt ? "receipt-card" : "mini-panel"}">
        <h3>${communication.receipt ? ui("detail.receiptTitle") : ui("detail.pendingTitle")}</h3>
        ${
          communication.receipt
            ? `
              <p>${ui("detail.protocolLabel")} <strong>${communication.receipt.protocol}</strong></p>
              <p>${ui("detail.signedLabel")} <strong>${communication.receipt.signedAt}</strong></p>
              <p>${ui("detail.certificateLabel")} <strong>${communication.receipt.certificate}</strong></p>
            `
            : `
              <p>
                ${ui("detail.pendingText")}
              </p>
            `
        }
      </div>
    </div>
  `;

  const markReadButton = document.getElementById("mark-read-button");
  markReadButton?.addEventListener("click", () => {
    if (!communication.receipt) {
      state.hasInteracted = true;
      communication.status = readStatusLabel();
      communication.statusTone = "success";
      communication.receipt = {
        signedAt: ui("detail.readSignedAt"),
        protocol: `AR-DEC-2026-${Math.floor(100000 + Math.random() * 900000)}`,
        certificate: ui("detail.readCertificate"),
      };
      communication.timeline.push(ui("detail.readTimelineEntry"));
      state.currentUser.stats.unread = Math.max(0, state.currentUser.stats.unread - 1);
      state.currentUser.stats.receipts += 1;
      state.currentUser.auditTrail.unshift({
        actor: state.currentUser.name,
        action: ui("detail.auditActionRead")(communication.title),
        date: ui("detail.auditDateRead"),
        context: ui("detail.auditContextRead"),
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

function readStatusLabel() {
  return currentLang === "en" ? "Read" : "Lida";
}

function renderPreferences() {
  const preferences = state.currentUser.preferences;

  elements.preferences.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">${ui("preferences.eyebrow")}</span>
      <h3>${ui("preferences.title")}</h3>
      <p>
        ${ui("preferences.text")}
      </p>
    </div>

    <div class="preferences-grid">
      <article class="preference-card">
        <h4>${ui("preferences.preferredChannelLabel")}</h4>
        <p>${preferences.preferredChannel}</p>
      </article>
      <article class="preference-card">
        <h4>${ui("preferences.fallbackLabel")}</h4>
        <p>${preferences.fallback}</p>
      </article>
      <article class="preference-card">
        <h4>${ui("preferences.quietHoursLabel")}</h4>
        <p>${preferences.quietHours}</p>
      </article>
    </div>

    <div class="dashboard-block">
      <div class="mini-panel">
        <h3>${ui("preferences.accessibilityTitle")}</h3>
        <p>${preferences.accessibility}</p>
        <div class="preferences-actions">
          <button class="btn btn--primary" id="simulate-update-button">
            ${ui("preferences.simulateButton")}
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("simulate-update-button")?.addEventListener("click", () => {
    state.hasInteracted = true;
    state.currentUser.preferences.preferredChannel = ui("preferences.simulatedChannel");
    state.currentUser.preferences.quietHours = ui("preferences.simulatedQuietHours");
    renderPreferences();
  });
}

function renderAudit() {
  elements.audit.innerHTML = `
    <div class="dashboard-block">
      <span class="eyebrow">${ui("audit.eyebrow")}</span>
      <h3>${ui("audit.title")}</h3>
      <p>
        ${ui("audit.text")}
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
      <span class="eyebrow">${ui("operatorView.eyebrow")}</span>
      <h3>${ui("operatorView.title")}</h3>
      <p>
        ${ui("operatorView.text")}
      </p>
    </div>

    <div class="operator-table-wrap">
      <table class="operator-table">
        <thead>
          <tr>
            <th>${ui("operatorView.tableCpf")}</th>
            <th>${ui("operatorView.tableCommunication")}</th>
            <th>${ui("operatorView.tableChannel")}</th>
            <th>${ui("operatorView.tableStatus")}</th>
            <th>${ui("operatorView.tableDeadline")}</th>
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
        <h3>${ui("operatorView.indicatorsTitle")}</h3>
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
  const greetings = ui("app.greetings");
  if (hour < 12) return greetings.morning;
  if (hour < 18) return greetings.afternoon;
  return greetings.evening;
}

init();

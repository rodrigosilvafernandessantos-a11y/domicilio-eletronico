const translations = {
  pt: {
    ui: {
      landing: {
        eyebrow: "AGU • LABORI • MVP Front-end",
        heroLead: "Uma experiência digital simples, acessível e juridicamente confiável para aproximar Estado e cidadão.",
        actionPrimary: "Entrar na demonstração",
        actionSecondary: "Ver jornada do serviço",
        metrics: [
          { value: "50M+", label: "cidadãos no alcance do ecossistema" },
          { value: "40%", label: "de redução esperada em custos processuais" },
          { value: "5x", label: "mais comparecimento voluntário ao sistema" }
        ],
        panelBadgeSuccess: "Entrega multicanal ativa",
        panelBadgeWcag: "WCAG 2.1 AA",
        panelTitle: "Portal do cidadão com valor demonstrativo",
        panelText: "Login simulado, comunicações recebidas, confirmação de leitura, trilha de auditoria e preferências de contato.",
        statusList: [
          "Autenticação inspirada no fluxo GOV.BR",
          "Comunicações oficiais com prazos e anexos",
          "Visão institucional resumida para operadores"
        ],
        journeyEyebrow: "Fluxo principal",
        journeyTitle: "Como a comunicação acontece",
        journeySteps: [
          { title: "Autenticação", text: "Entrada segura no portal inspirada no GOV.BR." },
          { title: "Recebimento", text: "Entrega oficial por e-mail, SMS e push, com fallback." },
          { title: "Leitura", text: "Ao abrir a comunicação, a leitura é registrada." },
          { title: "Rastreabilidade", text: "AR eletrônico, prazo legal e trilha de auditoria clara." }
        ]
      },
      login: {
        back: "← Voltar",
        eyebrow: "Acesso",
        title: "Entrar no DEC",
        text: "Esta versão usa dados mock apenas para demonstração visual e de navegação.",
        personaCitizen: "Cidadão",
        personaOperator: "Operador institucional",
        idLabel: "CPF ou e-mail",
        idPlaceholder: "Ex.: 123.456.789-00",
        passwordLabel: "Senha mock",
        passwordPlaceholder: "Digite a senha de demonstração",
        submit: "Acessar ambiente",
        invalidCredentials: "Credenciais mock não encontradas. Use um dos acessos de demonstração abaixo.",
        useCpf: (identifier, password) => `Use CPF <code>${identifier}</code> e senha <code>${password}</code>`,
        useEmail: (identifier, password) => `Use e-mail <code>${identifier}</code> e senha <code>${password}</code>`,
        accountSuffix: (govLevel) => `Conta ${govLevel}`
      },
      app: {
        topbarEyebrow: "Ambiente demonstrativo",
        logout: "Sair",
        trustTitle: "Confiança digital",
        trustText: "Toda comunicação exibida aqui usa dados simulados, mas reflete o fluxo de valor legal proposto para o DEC.",
        greetings: { morning: "Bom dia", afternoon: "Boa tarde", evening: "Boa noite" }
      },
      nav: {
        overview: "Visão geral",
        communications: "Comunicações",
        detail: "Detalhes",
        preferences: "Preferências",
        audit: "Auditoria",
        operator: "Painel institucional"
      },
      overviewCitizen: {
        eyebrow: "Resumo do cidadão",
        title: "Suas comunicações e prazos em um só lugar",
        text: "Acompanhe notificações oficiais, confirme leituras com rastreabilidade e ajuste seus canais de contato com simplicidade.",
        tileUnread: "comunicações aguardando leitura",
        tileDeadline: "prazo ativo que precisa de atenção",
        tileReceipts: "ARs eletrônicos disponíveis",
        channelsTitle: "Canais cadastrados",
        emailLabel: "E-mail",
        phoneLabel: "Celular",
        pushLabel: "Push",
        nextActionTitle: "Próxima ação sugerida",
        nextActionText: "Revise a intimação mais recente e confirme se seus canais de contato continuam atualizados.",
        openCommunication: "Abrir comunicação",
        updatePreferences: "Atualizar preferências"
      },
      overviewOperator: {
        eyebrow: "Visão institucional",
        title: "Operação pronta para comunicação oficial em escala",
        text: "Esta demonstração resume o acompanhamento operacional com foco em entrega, prazos e leitura das comunicações.",
        statQueued: "comunicações em fila ou processamento",
        statDelivered: "taxa simulada de entrega bem-sucedida",
        statResponse: "latência média projetada para envio",
        todayReadsTitle: "Leituras do dia"
      },
      communications: {
        eyebrow: "Caixa de entrada oficial",
        title: "Comunicações recebidas",
        receivedOn: (date) => `Recebida em ${date}`,
        deadlineChip: (deadline) => `Prazo ${deadline}`
      },
      detail: {
        emptyTitle: "Nenhuma comunicação selecionada",
        emptyText: "Escolha um item da caixa de entrada para visualizar os detalhes.",
        eyebrow: "Detalhes da comunicação",
        deadlinePrefix: (deadline) => `Prazo: ${deadline}`,
        markReadDone: "Visualização registrada",
        markReadAction: "Registrar leitura",
        backToList: "Voltar para lista",
        attachmentsTitle: "Anexos simulados",
        timelineTitle: "Roteiro de entrega",
        receiptTitle: "Aviso de recebimento",
        pendingTitle: "AR pendente",
        protocolLabel: "Protocolo:",
        signedLabel: "Assinado em:",
        certificateLabel: "Certificação:",
        pendingText: "Ao registrar a leitura, o sistema pode gerar o AR eletrônico com valor jurídico, conforme a proposta do DEC.",
        readTimelineEntry: "22 abr 2026 • Leitura registrada no portal",
        readSignedAt: "22 abr 2026 • 10:15",
        readCertificate: "ICP-Brasil • demonstração visual",
        auditActionRead: (title) => `Leu a comunicação '${title}'`,
        auditContextRead: "Registro de leitura gerado no ambiente demonstrativo.",
        auditDateRead: "22 abr 2026 • 10:15"
      },
      preferences: {
        eyebrow: "Preferências do cidadão",
        title: "Como você quer ser avisado",
        text: "No MVP, esta área demonstra como o cidadão pode entender seus canais principais, fallback e recursos de acessibilidade.",
        preferredChannelLabel: "Canal preferencial",
        fallbackLabel: "Fallback",
        quietHoursLabel: "Horário sensível",
        accessibilityTitle: "Acessibilidade configurada",
        simulateButton: "Simular atualização",
        simulatedChannel: "Push + e-mail",
        simulatedQuietHours: "21h às 6h"
      },
      audit: {
        eyebrow: "Transparência LGPD",
        title: "Trilha de auditoria do cidadão",
        text: "Veja quem acessou informações relevantes e quais eventos automáticos foram registrados."
      },
      operatorView: {
        eyebrow: "Painel institucional",
        title: "Operação resumida de comunicações oficiais",
        text: "Visão mock para demonstrar acompanhamento de envios, canais e prazos processuais no lado institucional do DEC.",
        tableCpf: "CPF",
        tableCommunication: "Comunicação",
        tableChannel: "Canal",
        tableStatus: "Status",
        tableDeadline: "Prazo",
        indicatorsTitle: "Indicadores operacionais"
      }
    },
    data: {
      mockUsers: {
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
              push: "Aplicativo habilitado"
            },
            preferences: {
              preferredChannel: "E-mail",
              fallback: "SMS e push habilitados",
              quietHours: "22h às 7h",
              accessibility: "Fonte ampliada e linguagem simples"
            },
            stats: { unread: 2, activeDeadlines: 1, receipts: 3 },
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
                excerpt: "Comparecimento solicitado para ciência de decisão e apresentação de documentos complementares.",
                body: "Prezada cidadã, esta comunicação oficial informa a necessidade de manifestação no prazo legal indicado. O conteúdo completo está disponível neste ambiente, com rastreabilidade e confirmação de leitura.",
                attachments: ["Ofício_DEC_001.pdf", "Orientações_de_resposta.pdf"],
                receipt: null,
                timeline: [
                  "20 abr 2026 • Comunicação gerada pela instituição",
                  "20 abr 2026 • Entregue por e-mail no canal preferencial",
                  "21 abr 2026 • SMS preparado como contingência"
                ]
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
                excerpt: "Solicitação de revisão de e-mail e telefone para manter a efetividade das futuras comunicações oficiais.",
                body: "Foi identificada necessidade de confirmação dos seus canais de contato. A atualização garante que notificações futuras cheguem com mais agilidade e segurança.",
                attachments: ["Formulario_atualizacao.pdf"],
                receipt: {
                  signedAt: "16 abr 2026 • 14:22",
                  protocol: "AR-DEC-2026-000184",
                  certificate: "ICP-Brasil • demonstração visual"
                },
                timeline: [
                  "15 abr 2026 • Comunicação publicada",
                  "16 abr 2026 • Push recebido no aplicativo",
                  "16 abr 2026 • Leitura confirmada e AR gerado"
                ]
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
                excerpt: "Iniciativa de apoio para orientar cidadãos no uso do portal e reforçar canais de atendimento acessível.",
                body: "Esta comunicação apresenta os canais de apoio disponíveis para uso do DEC, incluindo atendimento assistido e orientações de navegação simplificada.",
                attachments: ["Cartilha_DEC.pdf"],
                receipt: {
                  signedAt: "03 abr 2026 • 09:08",
                  protocol: "AR-DEC-2026-000097",
                  certificate: "ICP-Brasil • demonstração visual"
                },
                timeline: [
                  "02 abr 2026 • SMS entregue com sucesso",
                  "03 abr 2026 • Leitura registrada",
                  "10 abr 2026 • Comunicação arquivada pelo cidadão"
                ]
              }
            ],
            auditTrail: [
              {
                actor: "Maria Clara de Souza",
                action: "Acessou a comunicação 'Atualização cadastral de contato'",
                date: "16 abr 2026 • 14:22",
                context: "Leitura autenticada no portal do cidadão."
              },
              {
                actor: "AGU • Procuradoria Regional",
                action: "Consultou status de ciência da intimação",
                date: "21 abr 2026 • 08:40",
                context: "Consulta institucional rastreada para fins legais e LGPD."
              },
              {
                actor: "Sistema DEC",
                action: "Preparou fallback de SMS",
                date: "21 abr 2026 • 08:35",
                context: "Ação automática prevista na estratégia multicanal."
              }
            ]
          }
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
            stats: { queued: 128, delivered: "94,8%", responseTime: "< 22 s" },
            pipeline: [
              { cpf: "123.456.789-00", title: "Intimação para manifestação", channel: "E-mail", status: "Entregue", deadline: "06 mai 2026" },
              { cpf: "987.654.321-00", title: "Notificação de atualização cadastral", channel: "SMS fallback", status: "Em andamento", deadline: "28 abr 2026" },
              { cpf: "555.111.999-20", title: "Ofício de comparecimento", channel: "Push", status: "Lido com AR", deadline: "24 abr 2026" }
            ],
            operatorInsights: [
              "Fila multicanal preparada para pico processual do fim do mês.",
              "3 comunicações aguardando ciência do cidadão há mais de 5 dias.",
              "1 cidadão com sinalização de canal desatualizado no cadastro."
            ]
          }
        ]
      }
    }
  },
  en: {
    ui: {
      landing: {
        eyebrow: "AGU • LABORI • Front-end MVP",
        heroLead: "A simple, accessible and legally reliable digital experience bringing the State closer to the citizen.",
        actionPrimary: "Enter the demo",
        actionSecondary: "See the service journey",
        metrics: [
          { value: "50M+", label: "citizens within the ecosystem's reach" },
          { value: "40%", label: "expected reduction in procedural costs" },
          { value: "5x", label: "more voluntary engagement with the system" }
        ],
        panelBadgeSuccess: "Multichannel delivery active",
        panelBadgeWcag: "WCAG 2.1 AA",
        panelTitle: "Citizen portal with demonstrative value",
        panelText: "Simulated login, received communications, read confirmation, audit trail and contact preferences.",
        statusList: [
          "Authentication inspired by the GOV.BR flow",
          "Official communications with deadlines and attachments",
          "Summarized institutional view for operators"
        ],
        journeyEyebrow: "Main flow",
        journeyTitle: "How the communication happens",
        journeySteps: [
          { title: "Authentication", text: "Secure portal entry inspired by GOV.BR." },
          { title: "Delivery", text: "Official delivery via email, SMS and push, with fallback." },
          { title: "Reading", text: "When the communication is opened, the read is logged." },
          { title: "Traceability", text: "Electronic proof of receipt, legal deadline and a clear audit trail." }
        ]
      },
      login: {
        back: "← Back",
        eyebrow: "Access",
        title: "Sign in to DEC",
        text: "This version uses mock data for visual and navigation demonstration only.",
        personaCitizen: "Citizen",
        personaOperator: "Institutional operator",
        idLabel: "ID number or email",
        idPlaceholder: "E.g.: 123.456.789-00",
        passwordLabel: "Mock password",
        passwordPlaceholder: "Enter the demo password",
        submit: "Access environment",
        invalidCredentials: "Mock credentials not found. Use one of the demo accounts below.",
        useCpf: (identifier, password) => `Use ID <code>${identifier}</code> and password <code>${password}</code>`,
        useEmail: (identifier, password) => `Use email <code>${identifier}</code> and password <code>${password}</code>`,
        accountSuffix: (govLevel) => `${govLevel} account`
      },
      app: {
        topbarEyebrow: "Demo environment",
        logout: "Log out",
        trustTitle: "Digital trust",
        trustText: "Every communication shown here uses simulated data, but reflects the legal value flow proposed for DEC.",
        greetings: { morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening" }
      },
      nav: {
        overview: "Overview",
        communications: "Communications",
        detail: "Details",
        preferences: "Preferences",
        audit: "Audit",
        operator: "Institutional panel"
      },
      overviewCitizen: {
        eyebrow: "Citizen summary",
        title: "Your communications and deadlines in one place",
        text: "Track official notifications, confirm reads with traceability, and adjust your contact channels with ease.",
        tileUnread: "communications awaiting reading",
        tileDeadline: "active deadline that needs attention",
        tileReceipts: "electronic receipts available",
        channelsTitle: "Registered channels",
        emailLabel: "Email",
        phoneLabel: "Mobile phone",
        pushLabel: "Push",
        nextActionTitle: "Suggested next action",
        nextActionText: "Review the most recent notice and confirm your contact channels are still up to date.",
        openCommunication: "Open communication",
        updatePreferences: "Update preferences"
      },
      overviewOperator: {
        eyebrow: "Institutional view",
        title: "Operation ready for official communication at scale",
        text: "This demo summarizes operational tracking focused on delivery, deadlines and reading of communications.",
        statQueued: "communications queued or processing",
        statDelivered: "simulated successful delivery rate",
        statResponse: "average projected sending latency",
        todayReadsTitle: "Today's reads"
      },
      communications: {
        eyebrow: "Official inbox",
        title: "Received communications",
        receivedOn: (date) => `Received on ${date}`,
        deadlineChip: (deadline) => `Deadline ${deadline}`
      },
      detail: {
        emptyTitle: "No communication selected",
        emptyText: "Choose an item from the inbox to view the details.",
        eyebrow: "Communication details",
        deadlinePrefix: (deadline) => `Deadline: ${deadline}`,
        markReadDone: "View logged",
        markReadAction: "Log reading",
        backToList: "Back to list",
        attachmentsTitle: "Simulated attachments",
        timelineTitle: "Delivery timeline",
        receiptTitle: "Proof of receipt",
        pendingTitle: "Pending receipt",
        protocolLabel: "Protocol:",
        signedLabel: "Signed on:",
        certificateLabel: "Certification:",
        pendingText: "By logging the reading, the system can generate the electronic proof of receipt with legal value, as proposed for DEC.",
        readTimelineEntry: "Apr 22, 2026 • Reading logged in the portal",
        readSignedAt: "Apr 22, 2026 • 10:15 AM",
        readCertificate: "ICP-Brasil • visual demonstration",
        auditActionRead: (title) => `Read the communication '${title}'`,
        auditContextRead: "Reading log generated in the demo environment.",
        auditDateRead: "Apr 22, 2026 • 10:15 AM"
      },
      preferences: {
        eyebrow: "Citizen preferences",
        title: "How you want to be notified",
        text: "In this MVP, this area shows how the citizen can understand their main channels, fallback and accessibility features.",
        preferredChannelLabel: "Preferred channel",
        fallbackLabel: "Fallback",
        quietHoursLabel: "Quiet hours",
        accessibilityTitle: "Configured accessibility",
        simulateButton: "Simulate update",
        simulatedChannel: "Push + email",
        simulatedQuietHours: "9 PM to 6 AM"
      },
      audit: {
        eyebrow: "Data protection transparency",
        title: "Citizen audit trail",
        text: "See who accessed relevant information and which automatic events were logged."
      },
      operatorView: {
        eyebrow: "Institutional panel",
        title: "Summarized operation of official communications",
        text: "Mock view to demonstrate tracking of dispatches, channels and procedural deadlines on the institutional side of DEC.",
        tableCpf: "ID number",
        tableCommunication: "Communication",
        tableChannel: "Channel",
        tableStatus: "Status",
        tableDeadline: "Deadline",
        indicatorsTitle: "Operational indicators"
      }
    },
    data: {
      mockUsers: {
        citizen: [
          {
            id: "citizen-1",
            identifier: "123.456.789-00",
            password: "dec123",
            name: "Maria Clara de Souza",
            roleLabel: "Citizen",
            location: "Sobral • CE",
            govLevel: "Silver",
            channels: {
              email: "maria.souza@exemplo.gov.br",
              phone: "(88) 99999-1111",
              push: "App enabled"
            },
            preferences: {
              preferredChannel: "Email",
              fallback: "SMS and push enabled",
              quietHours: "10 PM to 7 AM",
              accessibility: "Enlarged font and plain language"
            },
            stats: { unread: 2, activeDeadlines: 1, receipts: 3 },
            communications: [
              {
                id: "com-101",
                type: "Notice",
                title: "Response required in administrative proceeding",
                institution: "AGU • Regional Attorney's Office",
                status: "Unread",
                statusTone: "warning",
                date: "Apr 21, 2026",
                deadline: "May 06, 2026",
                channel: "Email delivered • SMS fallback prepared",
                excerpt: "Appearance requested to acknowledge a decision and submit supplementary documents.",
                body: "Dear citizen, this official communication informs you of the need to respond within the legal deadline indicated. The full content is available in this environment, with traceability and read confirmation.",
                attachments: ["DEC_Notice_001.pdf", "Response_guidelines.pdf"],
                receipt: null,
                timeline: [
                  "Apr 20, 2026 • Communication generated by the institution",
                  "Apr 20, 2026 • Delivered by email on the preferred channel",
                  "Apr 21, 2026 • SMS prepared as a contingency"
                ]
              },
              {
                id: "com-102",
                type: "Notification",
                title: "Contact information update",
                institution: "Integrated Service Program",
                status: "Read",
                statusTone: "success",
                date: "Apr 16, 2026",
                deadline: "Apr 30, 2026",
                channel: "Push delivered",
                excerpt: "Request to review email and phone number to keep future official communications effective.",
                body: "A need was identified to confirm your contact channels. The update ensures future notifications arrive more quickly and securely.",
                attachments: ["Update_form.pdf"],
                receipt: {
                  signedAt: "Apr 16, 2026 • 2:22 PM",
                  protocol: "AR-DEC-2026-000184",
                  certificate: "ICP-Brasil • visual demonstration"
                },
                timeline: [
                  "Apr 15, 2026 • Communication published",
                  "Apr 16, 2026 • Push received in the app",
                  "Apr 16, 2026 • Reading confirmed and receipt generated"
                ]
              },
              {
                id: "com-103",
                type: "Letter",
                title: "Invitation to assisted digital enrollment",
                institution: "Citizen Inclusion Network",
                status: "Archived",
                statusTone: "neutral",
                date: "Apr 02, 2026",
                deadline: "No deadline",
                channel: "SMS delivered",
                excerpt: "Support initiative to guide citizens in using the portal and strengthen accessible service channels.",
                body: "This communication presents the support channels available for using DEC, including assisted service and simplified navigation guidance.",
                attachments: ["DEC_Handbook.pdf"],
                receipt: {
                  signedAt: "Apr 03, 2026 • 9:08 AM",
                  protocol: "AR-DEC-2026-000097",
                  certificate: "ICP-Brasil • visual demonstration"
                },
                timeline: [
                  "Apr 02, 2026 • SMS delivered successfully",
                  "Apr 03, 2026 • Reading logged",
                  "Apr 10, 2026 • Communication archived by the citizen"
                ]
              }
            ],
            auditTrail: [
              {
                actor: "Maria Clara de Souza",
                action: "Accessed the communication 'Contact information update'",
                date: "Apr 16, 2026 • 2:22 PM",
                context: "Authenticated reading in the citizen portal."
              },
              {
                actor: "AGU • Regional Attorney's Office",
                action: "Checked acknowledgment status of the notice",
                date: "Apr 21, 2026 • 8:40 AM",
                context: "Institutional inquiry tracked for legal and data protection purposes."
              },
              {
                actor: "DEC System",
                action: "Prepared SMS fallback",
                date: "Apr 21, 2026 • 8:35 AM",
                context: "Automatic action foreseen in the multichannel strategy."
              }
            ]
          }
        ],
        operator: [
          {
            id: "operator-1",
            identifier: "operador@agu.demo",
            password: "agu123",
            name: "Rafael Mendes",
            roleLabel: "Institutional operator",
            location: "Brasília • DF",
            govLevel: "Gold",
            stats: { queued: 128, delivered: "94.8%", responseTime: "< 22 s" },
            pipeline: [
              { cpf: "123.456.789-00", title: "Notice requesting response", channel: "Email", status: "Delivered", deadline: "May 06, 2026" },
              { cpf: "987.654.321-00", title: "Contact update notification", channel: "SMS fallback", status: "In progress", deadline: "Apr 28, 2026" },
              { cpf: "555.111.999-20", title: "Appearance letter", channel: "Push", status: "Read with receipt", deadline: "Apr 24, 2026" }
            ],
            operatorInsights: [
              "Multichannel queue prepared for the end-of-month procedural peak.",
              "3 communications awaiting citizen acknowledgment for more than 5 days.",
              "1 citizen flagged with an outdated channel in their registration."
            ]
          }
        ]
      }
    }
  }
};

const LANG_STORAGE_KEY = "dec-lang";

function getStoredLang() {
  const stored = localStorage.getItem(LANG_STORAGE_KEY);
  return stored === "en" ? "en" : "pt";
}

function setStoredLang(lang) {
  localStorage.setItem(LANG_STORAGE_KEY, lang);
}

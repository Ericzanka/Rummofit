/*
 * Rummofit — dados do site
 * ------------------------------------------------------------
 * Tudo o que depende da academia fica aqui. Enquanto um campo estiver
 * vazio (""), null ou [], o site mostra um aviso de "Pendente" no lugar,
 * em vez de exibir dados inventados.
 *
 * Fonte: projeto.md → Briefing. Nenhum destes dados foi recebido ainda.
 */
window.RUMMOFIT = {
  // Número do WhatsApp da recepção, só dígitos com DDI e DDD. Ex.: "5585999999999"
  whatsapp: "558189363077", // +55 81 8936-3077 (recepção)

  endereco: "R. 13 de Maio, 103 - Centro, Vicência - PE, 55850-000",

  // Link do Google Maps (busca pelo endereço acima)
  mapaUrl: "https://www.google.com/maps/search/?api=1&query=R.+13+de+Maio%2C+103+-+Centro%2C+Vic%C3%AAncia+-+PE%2C+55850-000",

  // Mapa mostrado na seção "Horários e local" (Google Maps incorporado, pelo endereço acima)
  mapaIncorporado: "https://www.google.com/maps?q=R.+13+de+Maio,+103+-+Centro,+Vic%C3%AAncia+-+PE,+55850-000&output=embed&hl=pt-BR&z=17",

  // Rota até a academia (abre o Google Maps já com o destino)
  mapaRota: "https://www.google.com/maps/dir/?api=1&destination=R.+13+de+Maio%2C+103+-+Centro%2C+Vic%C3%AAncia+-+PE%2C+55850-000",

  horarios: [
    { dias: "Segunda a sexta", horario: "06:00 às 21:30" },
    { dias: "Sábado", horario: "06:00 às 13:00" },
    { dias: "Domingo", horario: "Fechado" }
  ],

  // Dados da empresa (rodapé e páginas legais). Vazio ("") = aparece "Pendente".
  empresa: {
    razaoSocial: "",          // nome jurídico que está no CNPJ
    cnpj: "",                 // Ex.: "00.000.000/0001-00"
    email: "",                // e-mail de contato e para pedidos sobre dados pessoais
    encarregadoDados: ""      // pessoa responsável pelos dados pessoais (LGPD). Ex.: "Fulano de Tal"
  },

  // Data da última revisão das páginas de privacidade, termos e cookies. Ex.: "11/12/2026"
  politicasAtualizadasEm: "",

  // Regras que só a academia pode definir. Vazio = aparece "Pendente" no site.
  regras: {
    renovacao: "",            // Ex.: "O plano renova sozinho no fim do período pelo valor de renovação, salvo cancelamento."
    cancelamento: "",         // Ex.: "Peça com X dias de antecedência. Plano com fidelidade: multa de X%."
    prazoReembolso: "",       // Ex.: "Pix devolvido em até X dias úteis; no cartão, a academia pede o estorno no mesmo dia."
    reembolsoForaDoPrazo: "", // regra para quem contratou na recepção ou passou dos 7 dias
    guardaDados: ""           // por quanto tempo a recepção guarda as conversas de agendamento. Ex.: "até 6 meses"
  },

  // Perguntas frequentes. Deixe "resposta" vazia ("") para mostrar "Resposta pendente".
  // usar: "horarios" ou "endereco" monta a resposta a partir dos dados acima.
  // "resposta" também aceita uma lista de blocos: texto, { lista: [...] }, { regra: "cancelamento" }
  // (mostra o texto de "regras" ou "Pendente"), { botoes: ["cancelar", "reembolso"] } e { link: "termos.html#…", texto: "…" }.
  faq: [
    { pergunta: "Como faço para me matricular e o que preciso levar?", resposta: "" },
    { pergunta: "Há professores disponíveis na sala de musculação para ajudar?", resposta: "" },
    { pergunta: "Preciso fazer avaliação física antes de começar?", resposta: "" },
    { pergunta: "Quais as formas de pagamento? Pix e cartão custam o mesmo?", resposta: [
      "A tabela de planos mostra o valor no Pix e o valor no cartão separados, além do valor da renovação. Você sabe quanto vai pagar antes de contratar.",
      { link: "#planos", texto: "Ver a tabela de planos" }
    ] },
    { pergunta: "O plano renova sozinho? Quanto custa a renovação?", resposta: [
      "O valor de renovação aparece em cada plano, junto do preço da primeira contratação.",
      { regra: "renovacao" }
    ] },
    { pergunta: "Como cancelo meu plano?", resposta: [
      "Você pode pedir o cancelamento a qualquer momento pelo WhatsApp da recepção ou pessoalmente. O botão abaixo já abre a conversa com o pedido escrito.",
      { regra: "cancelamento" },
      { botoes: ["cancelar"] }
    ] },
    { pergunta: "O que é o direito de arrependimento de 7 dias?", resposta: [
      "É um direito do Código de Defesa do Consumidor (art. 49). Se você contratou fora da academia, pelo site, WhatsApp, telefone ou redes sociais, pode desistir em até 7 dias corridos, contados da contratação ou do início do serviço.",
      "Não precisa explicar o motivo. Tudo o que você pagou é devolvido, inclusive taxas como a de matrícula.",
      "Se a contratação foi feita na recepção, a lei não garante esse prazo automaticamente. Nesse caso valem as regras de cancelamento do plano.",
      { link: "termos.html#arrependimento", texto: "Ler a regra completa nos Termos de uso" }
    ] },
    { pergunta: "Tenho direito a reembolso?", resposta: [
      "Sim, nos 7 dias do direito de arrependimento, se a contratação foi feita fora da academia: a devolução é integral e imediata. No Pix, o valor volta por Pix. No cartão, a academia pede o estorno à operadora do cartão; o prazo para aparecer na fatura depende da operadora.",
      "Fora desses casos, vale a regra da academia:",
      { regra: "reembolsoForaDoPrazo" }
    ] },
    { pergunta: "Como peço o reembolso?", resposta: [
      { lista: [
        "Toque em \"Pedir reembolso\" abaixo. Abre o WhatsApp da recepção com a mensagem pronta.",
        "Informe seu nome completo, o plano, a data em que contratou e se pagou no Pix ou no cartão.",
        "A recepção confirma que recebeu o pedido pelo próprio WhatsApp.",
        "No Pix, o valor volta para a conta que pagou. No cartão, a academia pede o estorno à operadora."
      ] },
      { regra: "prazoReembolso" },
      { botoes: ["reembolso"] }
    ] }
  ],

  // Planos. Mostre sempre o valor no Pix, no cartão e o da renovação.
  // Ex.: [{ nome: "Mensal", periodo: "/mês", precoPix: "R$ 00,00", precoCartao: "R$ 00,00", parcelas: "em até 1x",
  //         renovacao: "R$ 00,00/mês", fidelidade: "Sem fidelidade", descricao: "…", destaque: false }]
  planos: [],

  // Promoções vigentes. Ex.: [{ titulo: "…", descricao: "…", validade: "até 31/12" }]
  promocoes: [],

  // Ex.: [{ nome: "Musculação", descricao: "…" }]
  modalidades: [],

  // Ex.: [{ nome: "Fulano", funcao: "Professor", qualificacoes: "CREF …", foto: "img/equipe/fulano.jpg" }]
  equipe: [],

  // Ex.: [{ titulo: "…", data: "…", descricao: "…", foto: "img/eventos/…jpg" }]
  eventos: [],

  // Fotos reais da estrutura para o carrossel. Ex.: [{ src: "img/estrutura/01.jpg", alt: "Área de musculação", legenda: "Área de musculação" }]
  // AMOSTRA PROVISÓRIA: os itens com amostra: true são recortes de 2 fotos de referência (não são da Rummofit),
  // só para ver como o carrossel fica. Troque pelas fotos reais e apague "amostra: true".
  fotosEstrutura: [
    { src: "img/amostras/estrutura-1.jpg", alt: "Sala de musculação com halteres, bancos e suporte de barras (foto de referência)", legenda: "Foto de referência", amostra: true },
    { src: "img/amostras/estrutura-2.jpg", alt: "Teto com iluminação em linhas e espelhos ao fundo (foto de referência)", legenda: "Foto de referência", amostra: true },
    { src: "img/amostras/estrutura-3.jpg", alt: "Fileiras de halteres e banco ajustável (foto de referência)", legenda: "Foto de referência", amostra: true }
  ],

  // Fotos dos equipamentos e ambientes para o segundo carrossel (mesma regra de amostra acima).
  fotosEquipamentos: [
    { src: "img/amostras/equipamentos-1.jpg", alt: "Suporte de halteres com corda naval ao fundo (foto de referência)", legenda: "Foto de referência", amostra: true },
    { src: "img/amostras/equipamentos-2.jpg", alt: "Halteres sextavados no suporte, com banco e kettlebell ao fundo (foto de referência)", legenda: "Foto de referência", amostra: true },
    { src: "img/amostras/equipamentos-3.jpg", alt: "Banco, corda naval e kettlebell em ambiente escuro (foto de referência)", legenda: "Foto de referência", amostra: true }
  ],

  // Logotipo do topo (símbolo sólido + RUMMO FIT, versão para fundo escuro).
  // Outras versões em img/logo/ (ver styleguide.html, seção 03).
  logo: "img/logo/logo-site.svg"
};

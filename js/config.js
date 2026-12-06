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

  // Perguntas frequentes. Deixe "resposta" vazia ("") para mostrar "Resposta pendente".
  // usar: "horarios" ou "endereco" monta a resposta a partir dos dados acima.
  faq: [
    { pergunta: "Como faço para me matricular e o que preciso levar?", resposta: "" },
    { pergunta: "Há professores disponíveis na sala de musculação para ajudar?", resposta: "" },
    { pergunta: "Preciso fazer avaliação física antes de começar?", resposta: "" }
  ],

  // Ex.: [{ nome: "Mensal", preco: "R$ 00,00", periodo: "/mês", descricao: "…", destaque: false }]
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

/*
 * Rummofit — dados da academia no rodapé e nas páginas legais
 * ------------------------------------------------------------
 * Preenche os elementos marcados com data-dado="caminho.no.config" usando js/config.js.
 * Campo vazio vira "Pendente: …" (texto de data-pendente), nunca um dado inventado.
 *   data-tipo="email"     → link mailto
 *   data-tipo="whatsapp"  → número formatado com link para o WhatsApp
 * Blocos com data-regra="cancelamento" mostram o texto de RUMMOFIT.regras ou um aviso de pendência.
 * Botões data-pedido="cancelar" | "reembolso" abrem o WhatsApp com o pedido escrito.
 */
(function () {
  var d = window.RUMMOFIT || {};

  function valor(caminho) {
    return caminho.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, d);
  }
  function vazio(v) { return v == null || v === "" || (Array.isArray(v) && v.length === 0); }

  function formatarWhatsapp(n) {
    n = String(n).replace(/\D/g, "");
    var m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? "+55 (" + m[1] + ") " + m[2] + "-" + m[3] : "+" + n;
  }

  document.querySelectorAll("[data-dado]").forEach(function (el) {
    var v = valor(el.getAttribute("data-dado"));
    if (vazio(v)) {
      el.textContent = "Pendente: " + (el.getAttribute("data-pendente") || "dado da academia");
      el.classList.add("dado-pendente");
      return;
    }
    var tipo = el.getAttribute("data-tipo");
    if (tipo === "email") {
      el.innerHTML = "";
      var a = document.createElement("a"); a.href = "mailto:" + v; a.textContent = v; el.appendChild(a);
    } else if (tipo === "whatsapp") {
      el.innerHTML = "";
      var w = document.createElement("a"); w.href = "https://wa.me/" + String(v).replace(/\D/g, "");
      w.target = "_blank"; w.rel = "noopener"; w.textContent = formatarWhatsapp(v); el.appendChild(w);
    } else {
      el.textContent = v;
    }
  });

  var nomesRegra = {
    renovacao: "regra de renovação automática e valor da renovação",
    cancelamento: "regras de cancelamento (aviso prévio, fidelidade e multa, se houver)",
    prazoReembolso: "prazo da academia para devolver o valor",
    reembolsoForaDoPrazo: "regra de reembolso para quem contratou na recepção ou passou dos 7 dias",
    guardaDados: "por quanto tempo a recepção guarda as conversas de agendamento"
  };
  document.querySelectorAll("[data-regra]").forEach(function (el) {
    var chave = el.getAttribute("data-regra");
    var v = (d.regras || {})[chave];
    if (vazio(v)) {
      el.textContent = "Pendente: " + (nomesRegra[chave] || "regra da academia") + ", a definir pela academia.";
      el.classList.add("texto-pendente");
    } else {
      el.textContent = v;
    }
  });

  /* Pedidos de cancelamento e reembolso: sempre visíveis, abrem o WhatsApp com a mensagem pronta */
  var pedidos = {
    cancelar: "Olá! Quero cancelar meu plano na Rummofit.\n\nNome completo: \nPlano: ",
    reembolso: "Olá! Quero pedir o reembolso do meu plano na Rummofit.\n\nNome completo: \nPlano: \nData da contratação: \nForma de pagamento (Pix ou cartão): \nContratei pelo (site, WhatsApp, telefone ou recepção): "
  };
  var numero = String(d.whatsapp || "").replace(/\D/g, "");
  document.querySelectorAll("[data-pedido]").forEach(function (el) {
    var msg = pedidos[el.getAttribute("data-pedido")];
    if (!msg) return;
    if (numero && el.tagName === "A") {
      el.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg);
      el.target = "_blank"; el.rel = "noopener";
    }
  });

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();

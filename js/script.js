/* =====================================================
   SCRIPT DO SITE "SABOR DE CASA"
   Este ficheiro é carregado nas 4 páginas, mas cada parte
   só corre se os elementos existirem (por isso os "if").

   Ideia geral de JavaScript no navegador:
     1. APANHAR um elemento da página  -> document.getElementById("...")
     2. OUVIR um evento nele          -> elemento.addEventListener("click", função)
     3. MUDAR a página quando acontece -> elemento.textContent = "..."
   ===================================================== */


/* ===== PARTE 1: PEDIDO DE COMIDA (servicos.html) ===== */

// Variáveis que guardam o estado do pedido
let pedido = [];   // lista de textos, ex.: "Matapa - 250 MT"
let total = 0;     // soma dos preços

// Apanhar os elementos da página
// querySelectorAll devolve TODOS os elementos que têm class="btn-add"
const botoesAdicionar = document.querySelectorAll(".btn-add");
const listaPedido = document.getElementById("lista-pedido");
const spanTotal = document.getElementById("total");
const btnLimpar = document.getElementById("btn-limpar");
const btnFinalizar = document.getElementById("btn-finalizar");
const mensagemPedido = document.getElementById("mensagem-pedido");

// Função que desenha o pedido na página (ALTERAÇÃO DINÂMICA)
function mostrarPedido() {
  listaPedido.innerHTML = "";                 // esvazia a lista
  for (let i = 0; i < pedido.length; i++) {   // percorre cada prato do pedido
    const li = document.createElement("li");  // cria um <li> novo
    li.textContent = pedido[i];               // escreve o texto no <li>
    listaPedido.appendChild(li);              // mete o <li> dentro da <ul>
  }
  spanTotal.textContent = total;              // atualiza o número do total
}

// Só corre se estivermos na página do menu (se os botões existirem)
if (botoesAdicionar.length > 0) {

  // EVENTO 1: "click" em cada botão "Adicionar"
  for (let i = 0; i < botoesAdicionar.length; i++) {
    botoesAdicionar[i].addEventListener("click", function () {
      // this = o botão que foi clicado
      // dataset.nome lê o atributo data-nome="..." do HTML
      const nome = this.dataset.nome;
      const preco = Number(this.dataset.preco);   // Number() converte texto em número

      pedido.push(nome + " - " + preco + " MT");  // push = acrescenta ao fim da lista
      total = total + preco;
      mensagemPedido.textContent = "";            // apaga mensagem antiga
      mostrarPedido();
    });
  }

  // Botão "Limpar pedido"
  btnLimpar.addEventListener("click", function () {
    pedido = [];
    total = 0;
    mensagemPedido.textContent = "";
    mostrarPedido();
  });

  // Botão "Finalizar pedido" (simula a compra)
  btnFinalizar.addEventListener("click", function () {
    if (pedido.length === 0) {
      mensagemPedido.style.color = "red";         // style muda o CSS pelo JavaScript
      mensagemPedido.textContent = "Adiciona pelo menos um prato.";
    } else {
      mensagemPedido.style.color = "green";
      mensagemPedido.textContent = "Pedido confirmado! Total: " + total + " MT. Obrigado!";
      pedido = [];                                // limpa o pedido
      total = 0;
      mostrarPedido();
    }
  });
}


/* ===== PARTE 2: FORMULÁRIO (contacto.html) ===== */

const form = document.getElementById("form-contacto");

if (form) {
  const campoMensagem = document.getElementById("mensagem");
  const contador = document.getElementById("contador");

  // EVENTO 2: "input" -> dispara sempre que escreves ou apagas no campo
  campoMensagem.addEventListener("input", function () {
    contador.textContent = campoMensagem.value.length;   // .length = nº de caracteres
  });

  // Função auxiliar: escreve uma mensagem de erro no <span> de um campo
  function mostrarErro(idDoSpan, texto) {
    document.getElementById(idDoSpan).textContent = texto;
  }

  // EVENTO 3: "submit" -> dispara quando carregas em "Enviar"
  form.addEventListener("submit", function (e) {
    // e = o evento; guardamos os valores dos campos
    // .value lê o que foi escrito; .trim() tira espaços do início e do fim
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const data = document.getElementById("data").value;
    const assunto = document.getElementById("assunto").value;
    const mensagem = campoMensagem.value.trim();

    let temErros = false;   // começa sem erros; passa a true se houver algum

    // Limpar os erros da tentativa anterior
    const erros = document.querySelectorAll(".erro");
    for (let i = 0; i < erros.length; i++) {
      erros[i].textContent = "";
    }

    // --- Validações ---
    // Campo obrigatório: se estiver vazio ("") é erro
    if (nome === "") {
      mostrarErro("erro-nome", "O nome é obrigatório.");
      temErros = true;
    }

    // Email: obrigatório e tem de ter @ e ponto
    if (email === "") {
      mostrarErro("erro-email", "O email é obrigatório.");
      temErros = true;
    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      // indexOf devolve -1 quando o carácter NÃO existe no texto
      mostrarErro("erro-email", "Email inválido (ex.: nome@gmail.com).");
      temErros = true;
    }

    // Telefone: obrigatório e exatamente 9 dígitos
    if (telefone === "") {
      mostrarErro("erro-telefone", "O telefone é obrigatório.");
      temErros = true;
    } else if (!/^[0-9]{9}$/.test(telefone)) {
      // Expressão regular: ^ início, [0-9] um dígito, {9} nove vezes, $ fim
      mostrarErro("erro-telefone", "O telefone deve ter 9 dígitos.");
      temErros = true;
    }

    if (data === "") {
      mostrarErro("erro-data", "Escolhe uma data.");
      temErros = true;
    }

    if (assunto === "") {
      mostrarErro("erro-assunto", "Escolhe um assunto.");
      temErros = true;
    }

    if (mensagem === "") {
      mostrarErro("erro-mensagem", "Escreve uma mensagem.");
      temErros = true;
    }

    // preventDefault() cancela o envio. O exame pede: SÓ quando há erros.
    if (temErros) {
      e.preventDefault();
    } else {
      // Sem erros: o formulário segue o envio normal (a página recarrega depois do OK)
      alert("Mensagem enviada com sucesso!");
    }
  });
}
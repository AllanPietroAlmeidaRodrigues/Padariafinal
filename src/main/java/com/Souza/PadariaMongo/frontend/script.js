document.addEventListener("DOMContentLoaded", () => {
    const btnCadastrar = document.getElementById("btnCadastrar");
    const lojaSection = document.getElementById("lojaSection");
    const cadastroSection = document.getElementById("cadastroSection");
    const pagamentoSection = document.getElementById("pagamentoSection");
    const btnFinalizar = document.getElementById("btnFinalizar");
    const btnConfirmarPagamento = document.getElementById("btnConfirmarPagamento");
    const carrinho = [];

    // ======== Função de mensagem visual ========
    function exibirMensagem(texto, cor = "#4caf50") {
        const msg = document.createElement("div");
        msg.textContent = texto;
        msg.classList.add("mensagem-sucesso");
        msg.style.backgroundColor = cor;
        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 3000);
    }

    // ======== Máscara de CPF ========
    const cpfInput = document.getElementById("cpf");
    cpfInput.addEventListener("input", function () {
        let valor = this.value.replace(/\D/g, "");
        valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
        valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
        valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        this.value = valor;
    });

    // ======== Cadastro ========
    btnCadastrar.addEventListener("click", () => {
        const nome = document.getElementById("nome").value.trim();
        const cpf = document.getElementById("cpf").value.trim();
        const email = document.getElementById("email").value.trim();

        const erros = [];
        if (nome.length < 3) erros.push("O nome deve ter pelo menos 3 caracteres.");
        const cpfRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;
        if (!cpfRegex.test(cpf)) erros.push("O CPF deve estar no formato 000.000.000-00.");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) erros.push("Digite um e-mail válido.");

        if (erros.length > 0) {
            exibirMensagem("⚠️ Corrija os seguintes erros:\n" + erros.join("\n"), "#e74c3c");
            return;
        }

        exibirMensagem(`✅ Cadastro realizado com sucesso! Bem-vindo(a), ${nome}.`);
        cadastroSection.classList.add("hidden");
        lojaSection.classList.remove("hidden");
    });

    // ======== CARRINHO COM QUANTIDADE ========
    window.adicionarCarrinho = (nome, preco, quantidade = 1) => {
        const itemExistente = carrinho.find((item) => item.nome === nome);
        if (itemExistente) {
            itemExistente.quantidade += quantidade;
        } else {
            carrinho.push({ nome, preco, quantidade });
        }
        atualizarCarrinho();
    };

    function atualizarCarrinho() {
        const lista = document.getElementById("carrinho");
        const totalEl = document.getElementById("total");
        lista.innerHTML = "";
        let total = 0;

        carrinho.forEach((item) => {
            const subtotal = item.preco * item.quantidade;
            const li = document.createElement("li");
            li.textContent = `${item.nome} x${item.quantidade} — R$ ${subtotal.toFixed(2)}`;
            lista.appendChild(li);
            total += subtotal;
        });

        totalEl.textContent = total.toFixed(2);
    }

    // ======== Finalizar compra (ir para pagamento) ========
    btnFinalizar.addEventListener("click", () => {
        if (carrinho.length === 0) {
            exibirMensagem("⚠️ O carrinho está vazio!", "#e74c3c");
            return;
        }

        lojaSection.classList.add("hidden");
        pagamentoSection.classList.remove("hidden");

        // Gera resumo da compra
        const resumo = document.getElementById("resumoCompra");
        let total = 0;
        resumo.innerHTML = `
            <h3>Resumo da Compra</h3>
            <ul>
                ${carrinho
            .map((p) => {
                const subtotal = p.preco * p.quantidade;
                total += subtotal;
                return `<li>${p.nome} x${p.quantidade} — R$ ${subtotal.toFixed(2)}</li>`;
            })
            .join("")}
            </ul>
            <p><strong>Total: R$ ${total.toFixed(2)}</strong></p>
        `;
    });

    // ======== Detalhes de pagamento ========
    const formaPagamento = document.getElementById("formaPagamento");
    const detalhesPagamento = document.getElementById("detalhesPagamento");

    formaPagamento.addEventListener("change", () => {
        detalhesPagamento.innerHTML = "";
        detalhesPagamento.classList.add("hidden");

        if (formaPagamento.value === "cartao") {
            detalhesPagamento.innerHTML = `
                <label>Número do Cartão</label>
                <input type="text" placeholder="0000 0000 0000 0000" maxlength="19" />
                <label>Validade</label>
                <input type="month" />
                <label>CVV</label>
                <input type="text" placeholder="123" maxlength="3" />
            `;
        } else if (formaPagamento.value === "pix") {
            detalhesPagamento.innerHTML = `
                <p>Use o QR Code abaixo para pagar com PIX:</p>
                <img src="https://via.placeholder.com/150?text=QR+Code+PIX" alt="QR Code PIX" />
            `;
        } else if (formaPagamento.value === "dinheiro") {
            detalhesPagamento.innerHTML = `<p>O pagamento será feito na entrega. 💵</p>`;
        }

        if (formaPagamento.value) detalhesPagamento.classList.remove("hidden");
    });

    // ======== Confirmar pagamento ========
    btnConfirmarPagamento.addEventListener("click", () => {
        if (!formaPagamento.value) {
            exibirMensagem("⚠️ Selecione uma forma de pagamento.", "#e74c3c");
            return;
        }

        exibirMensagem("🎉 Pagamento confirmado com sucesso! Obrigado pela compra. 🥖");
        pagamentoSection.classList.add("hidden");
        cadastroSection.classList.remove("hidden");

        carrinho.length = 0;
        atualizarCarrinho();
        formaPagamento.value = "";
        detalhesPagamento.innerHTML = "";
        detalhesPagamento.classList.add("hidden");
    });
});
btnCadastrar.addEventListener("click", async () => {
    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const email = document.getElementById("email").value.trim();

    const erros = [];
    if (nome.length < 3) erros.push("O nome deve ter pelo menos 3 caracteres.");
    const cpfRegex = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;
    if (!cpfRegex.test(cpf)) erros.push("O CPF deve estar no formato 000.000.000-00.");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) erros.push("Digite um e-mail válido.");

    if (erros.length > 0) {
        exibirMensagem("⚠️ Corrija os seguintes erros:\n" + erros.join("\n"), "#e74c3c");
        return;
    }

    // ===== Envia para o back-end =====
    const usuario = { nome, cpf, email };

    try {
        const response = await fetch("http://localhost:8080/usuario", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(usuario)
        });

        if (!response.ok) throw new Error("Erro ao cadastrar usuário");

        exibirMensagem(`✅ Cadastro realizado com sucesso! Bem-vindo(a), ${nome}.`);
        cadastroSection.classList.add("hidden");
        lojaSection.classList.remove("hidden");

    } catch (error) {
        console.error(error);
        exibirMensagem("⚠️ Não foi possível cadastrar. Tente novamente.", "#e74c3c");
    }
});

// ======== LISTA DE PRODUTOS ========
const produtos = [
    { nome: "Pão Francês", preco: 0.8, imagem: "https://s2-receitas.glbimg.com/-V4nFrbjz9JMuWJnvQxl2NEplg8=/0x0:1280x922/924x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2020/U/q/B5doHYQcKDxm0YsOynPA/pao-frances.jpeg" },
    { nome: "Bolo de Cenoura", preco: 12.0, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUkailJR9WN7A5QIGFHtyUSs6loU4glkvqlg&s" },
    { nome: "Café Expresso", preco: 5.0, imagem: "https://upload.wikimedia.org/wikipedia/commons/2/23/Captura_de_Tela_2017-08-30_%C3%A0s_23.42.42.png" },
    { nome: "Croissant", preco: 7.5, imagem: "https://storage.googleapis.com/imagens_videos_gou_cooking_prod/production/mesas/2019/11/1acdc8cb-croissant-_-tm-croissant-folhados-brioches-_-claudia-rezende-_-6605-baixa-3.jpg" },
    { nome: "Sonho de Creme", preco: 6.0, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRufVv3SqwubY7inQgQ0NBwh023qnPlEkxtg&s" },
];

// ======== EXIBE PRODUTOS NA LOJA ========
window.addEventListener("DOMContentLoaded", () => {
    const produtosDiv = document.getElementById("produtos");

    produtos.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h4>${produto.nome}</h4>
            <p><strong>R$ ${produto.preco.toFixed(2)}</strong></p>

            <label for="qtd-${produto.nome}">Quantidade:</label>
            <input 
                type="number" 
                id="qtd-${produto.nome}" 
                min="1" 
                value="1" 
                class="input-quantidade"
            />

            <button type="button" class="btn-adicionar">Adicionar ao carrinho</button>
        `;

        // Evento do botão "Adicionar"
        card.querySelector(".btn-adicionar").addEventListener("click", () => {
            const qtdInput = card.querySelector(".input-quantidade");
            const quantidade = parseInt(qtdInput.value) || 1;

            if (quantidade < 1) {
                alert("A quantidade deve ser pelo menos 1.");
                return;
            }

            if (typeof adicionarCarrinho === "function") {
                adicionarCarrinho(produto.nome, produto.preco, quantidade);
            } else {
                console.error("Função adicionarCarrinho não encontrada.");
            }

            qtdInput.value = 1; // reseta campo
        });

        produtosDiv.appendChild(card);
    });
});

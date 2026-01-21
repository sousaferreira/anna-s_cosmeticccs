const urlProdutos = "https://opensheet.elk.sh/1ZJaW3KhVPcEPqgBPeQN9Tg_Ns-8NjnHMDcdYdfT8WqI/produtos";

document.addEventListener('DOMContentLoaded', function () {
    fetch(urlProdutos)
        .then(res => res.json())
        .then(produtos => renderizarProdutos(produtos))
        .catch(err => console.error("Erro ao buscar produtos:", err));
});

function renderizarProdutos(produtos) {
    const container = document.getElementById('produtos-container');
    container.innerHTML = '';

    produtos.forEach((produto, index) => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 mb-4';

        col.innerHTML = `
            <div class="product-card-luxury fade-in-up-luxury"
                 style="animation-delay:${index * 0.05}s">

                ${produto.badge ? `<div class="product-badge-luxury">${produto.badge}</div>` : ''}

                <div class="product-img-luxury">
                    <img src="${produto.imagem}" alt="${produto.nome}">
                </div>

                <div class="product-info-luxury">
                    <div class="product-category-luxury">${produto.categoria || ''}</div>
                    <h3 class="product-name-luxury">${produto.nome}</h3>
                    <div class="product-brand-luxury">${produto.marca || ''}</div>
                    <p class="product-description-luxury">${produto.descricao || ''}</p>

                    <div class="product-price-luxury">${produto.preco}</div>

                    <div class="product-actions-luxury">
                        <button type="button" class="btn-product-luxury">
                            <i class="fab fa-whatsapp"></i> Comprar
                        </button>
                    </div>
                </div>
            </div>
        `;

        // 👉 AQUI É O SEGREDO (SEM onclick inline)
        const botao = col.querySelector('.btn-product-luxury');
        botao.addEventListener('click', function () {
            gerarLinkWhatsApp(produto.nome, produto.preco);
        });

        container.appendChild(col);
    });
}

/* 🔥 FUNÇÃO GLOBAL — SEM TEMPLATE STRING PROBLEMÁTICA */
function gerarLinkWhatsApp(nome, preco) {
    const telefone = "5588982126770";

    const mensagem =
        "Olá! 👋\n\n" +
        "Vim pelo site da *Anna's Cosméticos* ✨\n\n" +
        "Quero finalizar a compra do seguinte perfume:\n\n" +
        "🧴 *Perfume:* " + nome + "\n" +
        "💰 *Valor:* R$" + preco + "\n\n" +
        "Pode me ajudar, por favor?";

    const url =
        "https://api.whatsapp.com/send?phone=" +
        telefone +
        "&text=" +
        encodeURIComponent(mensagem);

    window.location.href = url;
}

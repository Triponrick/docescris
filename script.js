// Carrinho de compras
let carrinho = [];

// Função para alterar quantidade do produto
function alterarQuantidade(btn, delta) {
    const item = btn.closest('.item');
    const quantidadeSpan = item.querySelector('.quantidade');
    let quantidade = parseInt(quantidadeSpan.textContent);
    
    quantidade += delta;
    if (quantidade < 1) quantidade = 1;
    
    quantidadeSpan.textContent = quantidade;
}

// Função para adicionar produto ao carrinho
function adicionarAoCarrinho(btn) {
    const item = btn.closest('.item');
    const produto = item.dataset.produto;
    const preco = parseFloat(item.dataset.preco);
    const quantidade = parseInt(item.querySelector('.quantidade').textContent);
    
    // Verificar se o produto já existe no carrinho
    const produtoExistente = carrinho.find(p => p.nome === produto);
    
    if (produtoExistente) {
        produtoExistente.quantidade += quantidade;
    } else {
        carrinho.push({
            nome: produto,
            preco: preco,
            quantidade: quantidade
        });
    }
    
    atualizarCarrinho();
    
    // Feedback visual
    btn.textContent = 'Adicionado!';
    btn.style.backgroundColor = '#28a745';
    setTimeout(() => {
        btn.textContent = 'Adicionar ao Carrinho';
        btn.style.backgroundColor = '';
    }, 1500);
}

// Função para atualizar o carrinho
function atualizarCarrinho() {
    const carrinhoCount = document.getElementById('carrinho-count');
    const carrinhoItems = document.getElementById('carrinho-items');
    const totalSpan = document.getElementById('total');
    
    // Contar total de itens
    const totalItens = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
    carrinhoCount.textContent = totalItens;
    
    // Limpar itens do carrinho
    carrinhoItems.innerHTML = '';
    
    // Calcular total
    let total = 0;
    
    // Adicionar cada item ao carrinho
    carrinho.forEach((item, index) => {
        const itemTotal = item.preco * item.quantidade;
        total += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'carrinho-item';
        itemDiv.innerHTML = `
            <div class="item-info">
                <span class="item-nome">${item.nome}</span>
                <span class="item-preco">R$ ${item.preco.toFixed(2)} x ${item.quantidade}</span>
            </div>
            <div class="item-controls">
                <button onclick="alterarQuantidadeCarrinho(${index}, -1)">-</button>
                <span>${item.quantidade}</span>
                <button onclick="alterarQuantidadeCarrinho(${index}, 1)">+</button>
                <button onclick="removerDoCarrinho(${index})" class="btn-remover">🗑️</button>
            </div>
            <div class="item-total">R$ ${itemTotal.toFixed(2)}</div>
        `;
        
        carrinhoItems.appendChild(itemDiv);
    });
    
    totalSpan.textContent = total.toFixed(2);
}

// Função para alterar quantidade no carrinho
function alterarQuantidadeCarrinho(index, delta) {
    carrinho[index].quantidade += delta;
    
    if (carrinho[index].quantidade <= 0) {
        carrinho.splice(index, 1);
    }
    
    atualizarCarrinho();
}

// Função para remover item do carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Função para mostrar/ocultar carrinho
function toggleCarrinho() {
    const carrinhoDiv = document.getElementById('carrinho');
    carrinhoDiv.classList.toggle('hidden');
}

// Função para limpar carrinho
function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
}

// Função para finalizar pedido
function finalizarPedido() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    let mensagem = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
    let total = 0;
    
    carrinho.forEach(item => {
        const itemTotal = item.preco * item.quantidade;
        total += itemTotal;
        mensagem += `• ${item.nome} - Qtd: ${item.quantidade} - R$ ${itemTotal.toFixed(2)}\n`;
    });
    
    mensagem += `\n*Total: R$ ${total.toFixed(2)}*\n\n`;
    mensagem += 'Aguardo confirmação! 😊';
    
    // Codificar mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Abrir WhatsApp
    window.open(`https://wa.me/5519999612252?text=${mensagemCodificada}`, '_blank');
    
    // Limpar carrinho após enviar
    limparCarrinho();
    toggleCarrinho();
}

// Fechar carrinho ao clicar fora dele
document.addEventListener('click', function(event) {
    const carrinho = document.getElementById('carrinho');
    const carrinhoBtn = document.querySelector('.carrinho-btn');
    
    if (!carrinho.contains(event.target) && !carrinhoBtn.contains(event.target)) {
        carrinho.classList.add('hidden');
    }
});
const produtos = [
    { 
        id: 1,
        nome: "Notebook",
        preco: 3000
    },
    {
        id: 2,
        nome: "Teclado",
        preco: 200
    },
    {
        id: 3,
        nome: "Mouse",
        preco: 100
    }
];

let carrinho = [];

function renderizarProdutos() {
    //Pegar a div para colocar nos produtos
    const lista = document.getElementById("lista-produtos");

    //Limpar o conteúdo antigo da div
    lista.innerHTML = "";

    //Percorrer o vetor para inserir os produtos
    produtos.forEach(produto => {
        const div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <span>${produto.nome} - R$ ${produto.preco}</span>
            <button onclick="adicionarAoCarrinho(${produto.id})">Adicionar</button>
        `
        lista.appendChild(div);
    });
}

renderizarProdutos();
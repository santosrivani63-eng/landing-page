const servicos = [
    {
        nome: "Pintura Residencial",
        descricao: "Pintura de paredes internas para renovar sua casa.",
        imagem: "imagens/pintura residencial.jpg"
    },
    {
        nome: "Pintura Comercial",
        descricao: "Pintura de lojas, escritórios e espaços comerciais.",
        imagem: "imagens/pintura comercial.jpg"
    },
    {
        nome: "Pintura de Fachadas",
        descricao: "Renovação e pintura da parte externa de imóveis..",
        imagem: "imagens/pintura fachada.jpg"
    },
    {
        nome: "Pintura de Tetos",
        descricao: "Pintura e acabamento de tetos e forros.",
        imagem: "imagens/pintura teto.jpg"
    }
];

function criarCard(servico) {

    const card = document.createElement("article");
    card.className = "card";

    const imagem = document.createElement("img");
    imagem.src = servico.imagem;
    imagem.alt = servico.nome;

    const nome = document.createElement("h3");
    nome.textContent = servico.nome;

    const descricao = document.createElement("p");
    descricao.textContent = servico.descricao;

    const botao = document.createElement("button");
    botao.textContent = "Solicitar orçamento";

    botao.addEventListener("click", function() {
    document.getElementById("contato").scrollIntoView({
        behavior: "smooth"
    });
});

    card.append(imagem, nome, descricao, botao);

    return card;
}


function mostrarServicos() {

    const lista = document.getElementById("lista-servicos");

    servicos.forEach(function(servico) {

        const card = criarCard(servico);

        lista.appendChild(card);

    });
}

// Executa a função
mostrarServicos();

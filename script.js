const servicos = [
    {
        nome: "Pintura Residencial",
        descricao: "Pintura de paredes internas para renovar sua casa.",
        imagem: "https://raw.githubusercontent.com/santosrivani63-eng/landing-page/main/imagens/Pintura%20residencial.jpg"
    },
    {
        nome: "Pintura Comercial",
        descricao: "Pintura de lojas, escritórios e espaços comerciais.",
        imagem: "https://raw.githubusercontent.com/santosrivani63-eng/landing-page/main/imagens/Pintura%20comercial.jpg"
    },
    {
        nome: "Pintura de Fachadas",
        descricao: "Renovação e pintura da parte externa de imóveis.",
        imagem: "https://raw.githubusercontent.com/santosrivani63-eng/landing-page/main/imagens/Pintura%20fachada.jpg"
    },
    {
        nome: "Pintura de Tetos",
        descricao: "Pintura e acabamento de tetos e forros.",
        imagem: "https://raw.githubusercontent.com/santosrivani63-eng/landing-page/main/imagens/Pintura%20teto.jpg"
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

mostrarServicos();

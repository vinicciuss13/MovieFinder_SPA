const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");
const messageArea = document.getElementById("message-area");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    buscarFilmes();
});

async function buscarFilmes() {
    const pesquisa = input.value.trim();

    results.innerHTML = "";
    messageArea.innerHTML = "";

    if (pesquisa === "") {
        mostrarMensagem("Digite o nome de um filme ou série antes de buscar.", "error");
        return;
    }

    try {
        mostrarMensagem("Buscando resultados...", "success");

        const url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(pesquisa)}`;
        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro na resposta da API.");
        }

        const dados = await resposta.json();

        if (dados.length === 0) {
            mostrarMensagem("Nenhum filme ou série encontrado com esse nome.", "error");
            return;
        }

        mostrarMensagem(`${dados.length} resultado(s) encontrado(s).`, "success");
        exibirResultados(dados);

    } catch (error) {
        mostrarMensagem("Erro de conexão. Verifique sua internet e tente novamente.", "error");
        console.error("Erro encontrado:", error);
    }
}

function exibirResultados(dados) {
    results.innerHTML = dados.map(item => {
        const show = item.show;

        const titulo = show.name || "Título não informado";
        const ano = show.premiered ? show.premiered.split("-")[0] : "Ano não informado";
        const generos = show.genres.length > 0 ? show.genres.join(", ") : "Gênero não informado";
        const sinopse = show.summary || "<p>Sinopse não disponível.</p>";
        const imagem = show.image ? show.image.medium : "";

        const posterHTML = imagem
            ? `<img class="poster" src="${imagem}" alt="Poster de ${titulo}">`
            : `<div class="no-poster">Sem imagem</div>`;

        return `
            <article class="card">
                ${posterHTML}
                <div class="card-content">
                    <h2>${titulo}</h2>
                    <p class="info"><strong>Ano:</strong> ${ano}</p>
                    <p class="info"><strong>Gênero:</strong> ${generos}</p>
                    <div class="summary">
                        <strong>Sinopse:</strong>
                        ${sinopse}
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function mostrarMensagem(texto, tipo) {
    messageArea.innerHTML = `<p class="message ${tipo}">${texto}</p>`;
}

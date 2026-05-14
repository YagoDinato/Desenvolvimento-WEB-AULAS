import { catalogoAnimes } from './database.js';

// Estado da aplicação
let idadeUsuario = prompt("Qual a sua idade?");
const container = document.getElementById('anime-container');

function renderizarCatalogo() {
    container.innerHTML = '';

    catalogoAnimes.forEach(anime => {
        const isPremium = anime.nota > 9 && anime.episodios > 100;
        const corNota = anime.nota >= 9 ? 'gold' : 'silver';
        const acessoRestrito = idadeUsuario < anime.censura;

        const card = document.createElement('div');
        card.className = `card ${isPremium ? 'premium' : ''}`;
        
        card.innerHTML = `
            <div class="media-container ${acessoRestrito ? 'blur' : ''}">
                <img src="${anime.linkImagem}" alt="${anime.nome}">
                ${acessoRestrito ? '<div class="overlay">CONTEÚDO RESTRITO</div>' : ''}
            </div>
            <div class="info">
                <h2 style="color: ${corNota}">${anime.nome}</h2>
                <p><strong>Gênero:</strong> ${anime.genero}</p>
                <p><strong>Nota:</strong> ${anime.nota}</p>
                <div class="content ${acessoRestrito ? 'hidden' : ''}">
                    <p><strong>Resumo:</strong> ${anime.resumo}</p>
                    <div class="curiosidade">
                        <strong>Você sabia?</strong> ${anime.curiosidade}
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

renderizarCatalogo();
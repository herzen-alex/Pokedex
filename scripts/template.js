
function getTemplatePokemon(i) {
    let pokemon = currentPokemons[i];
    return `
        <div class="card" onclick="toggleOverlay(${i})">
            <div class="card_header">
                <b># ${pokemon.id}</b>
                <h2>${pokemon.name}</h2>
            </div>
            <div class="bg_${pokemon.types[0]} card_main">
                <img class="pokemon_img" src="${pokemon.image}" alt="${pokemon.name}">
            </div>
            <div class="card_footer">
                <div class="footer_info">
                    <b>${pokemon.types[0]}</b>
                    <img src="./assets/icons/${pokemon.types[0]}.svg" alt="">
                    ${pokemon.types[1] ? `
                        <img src="./assets/icons/${pokemon.types[1]}.svg" alt="">
                        <b>${pokemon.types[1]}</b>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

function getOverlayHtml(i) {
    let pokemon = currentPokemons[i];
    return `
            <div onclick="overlayProtection (event)" class="inner_content">
                <div class="card_header">
                    <b># ${pokemon.id}</b>
                    <h2>${pokemon.name}</h2>
                    <img onclick="toggleOverlay()" class="close_icon" src="./assets/img/cancel.svg" alt="">
                </div>
                <div class="bg_${pokemon.types[0]} card_main">
                    <div onclick="back()" class="overlay_icon">
                        <img src="./assets/img/arrow_back.svg" alt="">
                    </div>
                    <img class="pokemon_img_overlay" src="${pokemon.image}" alt="${pokemon.name}">
                    <div onclick="next()" class="overlay_icon">
                        <img src="./assets/img/arrow_forward.svg" alt="">
                    </div>
                </div>
                <div class="card_footer">
                    <div class="footer_info_overlay">
                        <b>${pokemon.types[0]}</b>
                        <b>${pokemon.types[1] ? pokemon.types[1] : ''}</b>
                    </div>
                </div>
                <div class="overlay_btn">
                    <button onclick="infoMain(${i})" class="btn_main active">main</button>
                    <button onclick="infoStats(${i})" class="btn_main">stats</button>
                    <button onclick="infoChain(${i})" class="btn_main">evo chain</button>
                </div>
                <div id="overlay_main_info" class="overlay_main_info">
                    <div class="main_card">
                        <table class="main_table">
                            <tr>
                                <td class="main_td">Height</td>
                                <td>: ${pokemon.height} m</td>
                            </tr>
                            <tr>
                                <td class="main_td">Weight</td>
                                <td>: ${pokemon.weight} kg</td>
                            </tr>
                            <tr>
                                <td class="main_td">Base Experience</td>
                                <td>: ${pokemon.baseExperience}</td>
                            </tr>
                            <tr>
                                <td class="main_td">Base Experience</td>
                                <td>: ${pokemon.abilities}</td>
                            </tr>
                        </table>
                    </div>
                </div>
            </div>
    `;
}

function getTemplateMain(i) {
    let pokemon = currentPokemons[i];
    return `
        <div class="main_card">
                    <table class="main_table">
                        <tr>
                            <td class="main_td">Height</td>
                            <td>: ${pokemon.height} m</td>
                        </tr>
                        <tr>
                            <td class="main_td">Weight</td>
                            <td>: ${pokemon.weight} kg</td>
                        </tr>
                        <tr>
                            <td class="main_td">Base Experience</td>
                            <td>: ${pokemon.baseExperience}</td>
                        </tr>
                        <tr>
                            <td class="main_td">Base Experience</td>
                            <td>: ${pokemon.abilities}</td>
                        </tr>
                    </table>
                </div>
    `;
}

function getTemplateStats(i) {
    let pokemon = currentPokemons[i];
    return `
        <div class="main_card_stats">
                 ${pokemon.stats
                    .map(
                        stat => `
                        <div class="content_stats">
                            <p class="main_p_stats">${stat.name} :${stat.value}</p>
                            <div class="stat_bar">
                                <div class="stat_fill" style="width: ${stat.value}%"></div>
                            </div>
                        </div>
                    `
                    )
                    .join('')}
        </div>
    `;
}

function getTemplateChain(i) {
    let pokemon = currentPokemons[i];
    let chainHtml = pokemon.evolutionChain
        .map((name, index, array) => {
            let evolutionPokemon = currentPokemons.find(p => p.name === name);
            if (evolutionPokemon) {
                return `
                    <div class="evolution_step">
                        <img class="chain_img" src="${evolutionPokemon.image}" alt="${evolutionPokemon.name}">
                        <h3>${evolutionPokemon.name}</h3>
                    </div>
                     ${
                        index < array.length - 1
                            ? '<span class="arrow">→</span>'
                            : ''
                    }
                `;
            }
        })
        .join('');
    return `
        <div class="evolution_chain">
            <div class="chain_container">
                ${chainHtml}
            </div>
        </div>
    `;
}



function getTemplateAlert() {
    return `
        <p class="alert">Bitte 3 Buchstaben eingeben!</p>
    `;
} 

function noFoundTemplate() {
    return `
        <p>Kein Pokemon gefunden! Überprüfen Sie eingabe</p>
    `;
}

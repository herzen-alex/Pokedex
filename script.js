
let allPokenons = [];
let currentPokemons = [];
let offset = 0;
let limit = 20;
let indexPokemon =0;

const BASE_URL = "https://pokeapi.co/api/v2/pokemon"

async function init() {
    allPokenons = currentPokemons;
   await onloadPokemons();
   setupSearch();
} 

function renderAllPokemons() {
    let renderPokemonsRef = document.getElementById('content');
    renderPokemonsRef.innerHTML = '';
    for (let i = 0; i < currentPokemons.length; i++) {
        renderPokemonsRef.innerHTML += getTemplatePokemon(i);
    }
}

function loadingSpinner(loading) {
    let loadingSpinnerRef = document.getElementById('loader');
    if (loading) {
        loadingSpinnerRef.classList.remove('d_none');
    } else {
        loadingSpinnerRef.classList.add('d_none');
    }
}

async function fetchPokemons() {
    let response = await fetch(`${BASE_URL}?offset=${offset}&limit=${limit}`);
        let data = await response.json();
        let currentPokemon = data.results;
        for (let index = 0; index < currentPokemon.length; index++) {
        let details = await pokemonDetails(currentPokemon[index].url);
        let evolutionChain = await evoChain(details.species.url);
        currentPokemons.push(pokemonObject(details, evolutionChain));
    }
}

async function onloadPokemons() {
    loadingSpinner(true);
    try {
    await fetchPokemons();
    allPokenons = currentPokemons;
    renderAllPokemons();
    } catch(error) {
        console.error(`Fehler beim Laden neuer Pokemon:`, error);
    } finally {
        loadingSpinner(false);
    }
}

async function pokemonDetails(url) {
    let response = await fetch(url);
    return await response.json();
}

async function evoChain(speciesUrl) {
    let speciesResponse = await fetch(speciesUrl);
    let speciesData = await speciesResponse.json();
    let evolutionUrl = speciesData.evolution_chain.url;
    let evolutionResponse = await fetch(evolutionUrl);
    let evolutionData = await evolutionResponse.json();
    let evolutionChain = [];
    let current = evolutionData.chain;
    while (current) {
        evolutionChain.push(current.species.name);
        current = current.evolves_to[0];
    }
    return evolutionChain;
}

function pokemonObject(details, evolutionChain) {
    return {
        id: details.id,
        name: details.name,
        image: details.sprites.other['official-artwork'].front_default,
        types: details.types.map(typeInfo => typeInfo.type.name),
        weight: details.weight,
        height: details.height,
        abilities: details.abilities.map(abilityInfo => abilityInfo.ability.name),
        baseExperience: details.base_experience,
        stats: details.stats.map(statInfo => ({
            name: statInfo.stat.name,
            value: statInfo.base_stat,
        })),
        evolutionChain: evolutionChain,
    };
}

function morePokemons() {
    offset += limit;
    onloadPokemons();
}

function filterAndShowNames() {
    let loadMoreBtn = document.getElementById('load_more_btn');
    let resetBtn = document.getElementById('reset_btn');
    loadMoreBtn.classList.add('btn_none');
    resetBtn.classList.remove('btn_none');
    allShowRef();
}

function allShowRef() {
    let contentRef = document.getElementById('content');
    let showNamesRef = document.getElementById('input').value.trim();
    let alertShowRef = document.getElementById('alert');
    if (showNamesRef.length < 3) {
        alertShow(); 
        return;
    }
    alertShowRef.innerHTML = '';
    currentPokemons = allPokenons.filter(pokemon =>
        pokemon.name.toLowerCase().includes(showNamesRef.toLowerCase())
    );
    if (currentPokemons.length === 0) {
        contentRef.innerHTML = noFoundTemplate();
        return;
    }
    renderAllPokemons();
}

function setupSearch() {
    document.getElementById('input').addEventListener('input', allShowRef);
}





function resetFilter() {
    let alertShowRef = document.getElementById('alert');
    let inputRef = document.getElementById('input');
    let loadMoreBtn = document.getElementById('load_more_btn');
    let resetBtn = document.getElementById('reset_btn');
    inputRef.value = '';
    alertShowRef.innerHTML = '';
    currentPokemons = allPokenons;
    renderAllPokemons();
    loadMoreBtn.classList.remove('btn_none');
    resetBtn.classList.add('btn_none');
}

function alertShow() {
    let alertShowRef = document.getElementById('alert');
    alertShowRef.innerHTML = '';
    alertShowRef.innerHTML = getTemplateAlert();
}

function openImprit() {
    let overlayRef = document.getElementById('open_imprit');
    overlayRef.classList.toggle('imp_none');
    overlayRef.innerHTML = getImpritHtml();
}

function overlayProtection(event) {
    event.stopPropagation();
}

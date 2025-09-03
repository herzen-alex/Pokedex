
function toggleOverlay(i) {
    let overlayRef = document.getElementById('overlay');
    if (i === undefined) {
        overlayRef.classList.toggle('d_none');
        document.body.classList.remove('no-scroll');
        return;
    }
    indexPokemon = i;
    overlayRef.classList.toggle('d_none');
    overlayRef.innerHTML = '';
    overlayRef.innerHTML += getOverlayHtml(indexPokemon);
    document.body.classList.add('no-scroll');
}

function infoMain(i) {
    let infoMainRef = document.getElementById('overlay_main_info');
    infoMainRef.innerHTML = '';
    infoMainRef.innerHTML += getTemplateMain(i)
}

function infoStats(i) {
    let infoStatsRef = document.getElementById('overlay_main_info');
    infoStatsRef.innerHTML = '';
    infoStatsRef.innerHTML += getTemplateStats(i)
}

function infoChain(i) {
    let infoChainRef = document.getElementById('overlay_main_info');
    infoChainRef.innerHTML = '';
    infoChainRef.innerHTML += getTemplateChain(i)
}

function overlayProtection (event) {
    event.stopPropagation();
}

function updateContent() {
    let overlayRef = document.getElementById('overlay');
    let pokemon = currentPokemons[indexPokemon];
    overlayRef.innerHTML = '';
    overlayRef.innerHTML += getOverlayHtml(indexPokemon);
}

function next() {
    if (indexPokemon < currentPokemons.length - 1) {
        indexPokemon++;
    } else {
        indexPokemon = 0
    }
    updateContent();
}

function back() {
    if (indexPokemon > 0) {
        indexPokemon--;
    } else {
        indexPokemon = currentPokemons.length - 1;
    }
    updateContent();
}
const button = document.getElementById("searchButton");
const input = document.getElementById("wikiSearch");
const shortenedDiv = document.getElementById("shortenedLinks");
const shrtButton = document.getElementById("shortenerButton");

button.addEventListener('click', () => {
    search()
})

input.addEventListener('enter', () => {
    search()
})

shrtButton.addEventListener('click', () => {
    shortener()
})

function search() {
    if (!input.value) return;
    window.location.href = `http://margarina.rf.gd/mediawiki/index.php/${input.value}`;
}

function shortener() {
    if (!input.value) return;
    shortenedDiv.innerHTML = `<p><a href="https://mgr.rf.gd/w/${input.value}">https://mgr.rf.gd/w/${input.value}</a></p>` + shortenedDiv.innerHTML;
}

const API = "https://pokeapi.co/api/v2/pokemon/";


let currentId = 1;
let maxId = 0;


const pokeName = document.getElementById("pokeName");
const pokeId = document.getElementById("pokeId");
const pokeImg = document.getElementById("pokeImg");
const imgSkeleton = document.getElementById("imgSkeleton");
const typeRow = document.getElementById("typeRow");
const heightVal = document.getElementById("heightVal");
const weightVal = document.getElementById("weightVal");
const abilities = document.getElementById("abilities");

const posNow = document.getElementById("posNow");
const posMax = document.getElementById("posMax");


const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");


const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const quickList = document.getElementById("quickList");

function showPokemon(idOrName) {
    imgSkeleton.classList.remove("d-none");
    pokeImg.classList.add("d-none");

    fetch(API + idOrName)
        .then(res => res.json())
        .then(data => {
            currentId = data.id;
            pokeName.textContent = data.name;
            pokeId.textContent = "#" + String(data.id).padStart(3, "0");


            let artwork = data.sprites.other["official-artwork"].front_default;
            pokeImg.src = artwork;
            pokeImg.classList.remove("d-none");
            imgSkeleton.classList.add("d-none");

         
            typeRow.innerHTML = "";
            data.types.forEach(t => {
                let span = document.createElement("span");
                span.className = "badge bg-primary me-1";
                span.textContent = t.type.name;
                typeRow.appendChild(span);
            });

       
            heightVal.textContent = (data.height / 10) + " m";
            weightVal.textContent = (data.weight / 10) + " kg";

          
            abilities.innerHTML = "";
            data.abilities.forEach(a => {
                let ab = document.createElement("span");
                ab.className = "badge text-bg-light";
                ab.textContent = a.ability.name;
                abilities.appendChild(ab);
            });

           
            posNow.textContent = currentId;
        })
        .catch(() => {
           
        });
}


function getTotal() {
    fetch(API + "?limit=1")
        .then(res => res.json())
        .then(data => {
            maxId = data.count;
            posMax.textContent = maxId;
        });
}

function loadQuickList() {
    fetch(API + "?offset=0&limit=20")
        .then(res => res.json())
        .then(data => {
            quickList.innerHTML = "";
            data.results.forEach((p, index) => {
                let btn = document.createElement("button");
                btn.className = "list-group-item list-group-item-action text-capitalize";
                btn.textContent = (index + 1) + ". " + p.name;
                btn.onclick = () => showPokemon(index + 1);
                quickList.appendChild(btn);
            });
        });
}


prevBtn.onclick = () => { if (currentId > 1) showPokemon(currentId - 1); };
nextBtn.onclick = () => { if (currentId < maxId) showPokemon(currentId + 1); };



searchForm.onsubmit = e => {
    e.preventDefault();
    let val = searchInput.value.trim().toLowerCase();
    if (val) showPokemon(val);
};

getTotal();
showPokemon(1);
loadQuickList();

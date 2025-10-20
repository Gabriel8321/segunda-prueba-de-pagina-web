const datadragon = document.querySelector(".Campeones");
const dropdownMenu = document.getElementById("dropdown-menu-data");
const apiURL = "https://ddragon.leagueoflegends.com/cdn/14.3.1/data/en_US/champion.json";

// Inicializar dropdown sin Popper para que no se mueva
const dropdownButton = document.getElementById("dropdownMenuButton1");
const dropdown = new bootstrap.Dropdown(dropdownButton, { popperConfig: null });

// Funcion para obtener campeones desde API
async function getCampeones() {
    const res = await fetch(apiURL);
    const Campeones = await res.json();
    return Campeones.data;
}

// Llenar dropdown con imágenes y nombres de los campeones que estan en la API
async function renderDropdown() {
    const campeones = await getCampeones();
    let template = "";

    Object.values(campeones).forEach((Campeon) => {
        const imageUrl = `https://ddragon.leagueoflegends.com/cdn/14.3.1/img/champion/${Campeon.id}.png`;
        template += `
            <li>  
                <a class="dropdown-item" href="#" data-id="${Campeon.id}">
                    <img src="${imageUrl}" alt="${Campeon.name}"> ${Campeon.name}
                </a>
            </li>
        `;
    });

    dropdownMenu.innerHTML = template;

    // Funcion para seleccionar un campeón y desplegar sus datos
    document.querySelectorAll(".dropdown-item").forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const id = e.currentTarget.getAttribute("data-id");
            mostrarCampeon(campeones[id]);
        });
    });
}

// Muestra información completa del campeón seleccionado
function mostrarCampeon(Campeon) {
    const imageUrl = `https://ddragon.leagueoflegends.com/cdn/14.3.1/img/champion/${Campeon.id}.png`;

    datadragon.innerHTML = `
        <div class="Campeon">
            <img src="${imageUrl}" alt="${Campeon.name}" class="Campeon-img"/>
            <h2>${Campeon.name}</h2>
            <p><strong>${Campeon.title}</strong></p>
            <p>${Campeon.blurb}</p>
            <p>${Campeon.tags.join(", ")}</p>
            <ul>
                <li>Attack: ${Campeon.info.attack}</li>
                <li>Defense: ${Campeon.info.defense}</li>
                <li>Magic: ${Campeon.info.magic}</li>
                <li>Difficulty: ${Campeon.info.difficulty}</li>
            </ul>
            <p>${Campeon.partype}</p>
            <ul>
                <li>Hp: ${Campeon.stats.hp}</li>
                <li>Hp per level: ${Campeon.stats.hpperlevel}</li>
                <li>Mp: ${Campeon.stats.mp}</li>
                <li>Mp per level: ${Campeon.stats.mpperlevel}</li>
                <li>Move speed: ${Campeon.stats.movespeed}</li>
                <li>Armor: ${Campeon.stats.armor}</li>
                <li>Spell block: ${Campeon.stats.spellblock}</li>
                <li>Attack range: ${Campeon.stats.attackrange}</li>
                <li>Attack speed: ${Campeon.stats.attackspeed}</li>
            </ul>
        </div>
    `;
}

// Ejecuta la funcion para el dropdown
renderDropdown();

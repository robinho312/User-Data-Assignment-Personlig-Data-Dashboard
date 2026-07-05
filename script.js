/* my buddies, consts. ganske pålitelige, har ikkje særlig til problem med å bruke og
gjør jobben sterkt. */

const input = document.querySelector("input");
const destroyBtn = document.getElementById("Destroy");

const notesDiv = document.getElementById("texts");
const favoritesDiv = document.getElementById("favorites");

let texts = JSON.parse(localStorage.getItem("texts")) || [];

/* Lagrer text på siden */

function save() {
    const cleaned = texts.map(({ text, favorite }) => ({
        text,
        favorite,
    }));

    localStorage.setItem("texts", JSON.stringify(cleaned));
}

function display() {
    notesDiv.innerHTML = "";

    const favoriteCount = texts.reduce((count, note) => {
        return note.favorite ? count + 1 : count;
    }, 0);

    console.log(`Favoritter: ${favoriteCount}`);

    document.getElementById("favoriteCount").textContent =
        `Favoritter: ${favoriteCount}`;

    /* Brukte chatgpt for icons, hadde eigentlig 2 knapper til
 å slette vanlig og favorite text, men er litt poengløst med å slette det i favorite istedenfor å berre
  slette texten i den vanlige listen, siden hvis det ikkje er en favorite så burde det heller ikkje trenge
   å stå i standard loggen.  */

    /* der det står notes i koden, er det chatgpt som hjalp med struktur. */

    /* Såg på youtube att i kunne bruke innerHTML til "knapp" uten å skrive det i html, så ville prøve ut den. 
    litt usikker på om i kan gi javascript knappen en id i javascript koden .*/

    texts.forEach((note, index) => {
        notesDiv.innerHTML += `
            <p>
                ${note.text}

                <button onclick="toggleFavorite(${index})">
                    ${note.favorite ? "★" : "☆"}
                </button>

                <button onclick="deleteText(${index})">Delete</button></p>`;
    });

    favoritesDiv.innerHTML = "";

    /* Her er i ganske sikker på at i treng meir hjelp, va ganske usikker lenge på hvordan dette skulle være,
 og brukte chatgpt og youtube her for innerHTML husket jeg ikkje.    */

    const favoriteNotes = texts.filter((note) => note.favorite);

    favoriteNotes.forEach((note) => {
        favoritesDiv.innerHTML += `<p>★ ${note.text}</p>`;
    });
}

input.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        if (input.value.trim() === "") return;

        texts.push({
            text: input.value,
            favorite: false,
        });

        save();
        input.value = "";
        display();
    }
});

/*  texts = []; og display();, var jeg litt usikker på når jeg kunne "fiske" koden med,
 så med litt youtube, satt det nogenlunde. Med fiske så meine i når i kunne hente eller recalle. */

destroyBtn.addEventListener("click", () => {
    texts = [];
    localStorage.removeItem("texts");
    display();
});

const sortBtn = document.getElementById("sortererKnapp");

if (sortBtn) {
    sortBtn.addEventListener("click", () => {
        texts.sort((a, b) => a.text.localeCompare(b.text));

        save();
        display();
    });
}

/* Strevde med å fokusere på denne oppgaven og såg tiden gå raskt opp */

function toggleFavorite(index) {
    texts[index].favorite = !texts[index].favorite;

    save();
    display();
}

/*  funker bra :)  */

function deleteText(index) {
    texts.splice(index, 1);

    save();
    display();
}
/*  Visuelt refresh som blir kallt på av nesten all forandring på siden  */
display();

/*  Full CRUD = create, Read, Update, Delete. */

const container = document.getElementById("characters");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentURL = "https://rickandmortyapi.com/api/character";
let modal = new bootstrap.Modal(document.getElementById("characterModal"));
const modalTitle = document.getElementById("characterModalLabel");
const modalBody = document.getElementById("modalBody");

async function getCharacters(url = currentURL) {
  try {
    const res = await fetch(url);
    const data = await res.json();

    container.innerHTML = "";

    if (data.error) {
      container.innerHTML = `<p class="text-center">No se encontraron personajes.</p>`;
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
      return;
    }

    data.results.forEach((character) => {
      const card = document.createElement("div");
      card.classList.add("col-md-3");

      card.innerHTML = `
        <div class="card bg-dark text-light h-100" style="cursor:pointer; transition: transform 0.3s ease;">
          <img src="${character.image}" class="card-img-top" alt="${character.name}">
          <div class="card-body">
            <h5 class="card-title">${character.name}</h5>
            <p class="card-text">${character.species} - ${character.status}</p>
          </div>
        </div>
      `;

      card.addEventListener("click", () => showModal(character));
      container.appendChild(card);
    });

    // Paginación
    currentURL = url;
    prevBtn.dataset.url = data.info.prev;
    nextBtn.dataset.url = data.info.next;
    prevBtn.style.display = data.info.prev ? "inline-block" : "none";
    nextBtn.style.display = data.info.next ? "inline-block" : "none";
  } catch (error) {
    container.innerHTML = `<p class="text-center">Error al cargar personajes 😵</p>`;
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";
  }
}

// Mostrar algunos personajes al inicio
getCharacters();

// Buscar por nombre
searchBtn.addEventListener("click", () => {
  getCharacters("https://rickandmortyapi.com/api/character/?name=" + searchInput.value.trim());
});
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

// Paginación
prevBtn.addEventListener("click", () => {
  if (prevBtn.dataset.url) getCharacters(prevBtn.dataset.url);
});

nextBtn.addEventListener("click", () => {
  if (nextBtn.dataset.url) getCharacters(nextBtn.dataset.url);
});

// Modal
function showModal(character) {
  modalTitle.textContent = character.name;
  modalBody.innerHTML = `
    <img src="${character.image}" class="img-fluid rounded mb-3">
    <div class="ms-lg-3">
      <p><strong>Especie:</strong> ${character.species}</p>
      <p><strong>Estado:</strong> ${character.status}</p>
      <p><strong>Género:</strong> ${character.gender}</p>
      <p><strong>Origen:</strong> ${character.origin.name}</p>
      <p><strong>Última ubicación:</strong> ${character.location.name}</p>
    <p><strong>Episodios:</strong> ${character.episode.length}</p>
    </div>
  `;
  modal.show();
}

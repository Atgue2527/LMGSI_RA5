const btnXML = document.getElementById("btnXML");
const btnData = document.getElementById("btnData");

/*
  ============================
  Convertir Pokémon a XML
  ============================
*/
btnXML.addEventListener("click", async () => {
  const name = document.getElementById("pokemonName").value;

  const res = await fetch("/convertPokemon", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: name })
  });

  const json = await res.json();

  document.getElementById("output").textContent = json.result;
});

/*
  ============================
  Mostrar habilidades + imagen
  ============================
*/
btnData.addEventListener("click", async () => {
  const name = document.getElementById("pokemonName").value;

  const res = await fetch("/pokemonData", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: name })
  });

  const json = await res.json();
  const pokemon = json.result;

  document.getElementById("abilities").innerHTML = "";
  document.getElementById("imageContainer").innerHTML = "";
  document.getElementById("output").textContent = "";

  if (!pokemon || !pokemon.abilities) {
    document.getElementById("output").textContent = "Pokémon no encontrado";
    return;
  }

  pokemon.abilities.forEach(a => {
    const li = document.createElement("li");
    li.textContent = a.ability.name;
    document.getElementById("abilities").appendChild(li);
  });

  const img = document.createElement("img");
  img.src = pokemon.sprites.front_default;
  img.alt = pokemon.name;
  img.width = 150;

  document.getElementById("imageContainer").appendChild(img);
});
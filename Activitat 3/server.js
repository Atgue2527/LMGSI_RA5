const express = require("express");
const fetch = require("node-fetch");
const convert = require("xml-js");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

/*
  ============================
  Ruta: Pokémon JSON -> XML
  ============================
*/
app.post("/convertPokemon", async (req, res) => {
  try {
    const name = req.body.data;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const pokemonJson = await response.json();

    const pokemonResume = {
      pokemon: {
        id: { _text: pokemonJson.id },
        name: { _text: pokemonJson.name },
        height: { _text: pokemonJson.height },
        weight: { _text: pokemonJson.weight },
        abilities: {
          ability: pokemonJson.abilities.map(a => ({
            _text: a.ability.name
          }))
        },
        sprite: { _text: pokemonJson.sprites.front_default }
      }
    };

    const xml = convert.json2xml(JSON.stringify(pokemonResume), {
      compact: true,
      spaces: 2
    });

    res.json({ result: xml });

  } catch (error) {
    res.status(500).json({ result: "Error al convertir el Pokémon a XML" });
  }
});

/*
  ============================
  Ruta: Obtener JSON del Pokémon
  ============================
*/
app.post("/pokemonData", async (req, res) => {
  try {
    const name = req.body.data;

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const pokemonJson = await response.json();

    res.json({ result: pokemonJson });

  } catch (error) {
    res.status(500).json({ result: "Error al obtener datos del Pokémon" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor a http://localhost:${PORT}`);
});
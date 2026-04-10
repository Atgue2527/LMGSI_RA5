const express = require("express");

const app = express();
const PORT = 3000;

// Permet rebre JSON
app.use(express.json());

// Servim els fitxers de la carpeta public
app.use(express.static("public"));

// Ruta per convertir a majúscules
app.post("/convert", (req, res) => {
  const { data } = req.body;
  const result = data.toUpperCase();
  res.json({ result });
});

// Ruta per convertir JSON a XML
app.post("/convertTOXMl", (req, res) => {
    const { data } = req.body;

    let textRebut = data;
    textRebut = textRebut.replace("{", "");
    textRebut = textRebut.replace("}", "");
    textRebut = textRebut.replace(/"/g, "");

    let keyvalues = textRebut.split(",");

    let keys = [];
    let values = [];

    for (let i = 0; i < keyvalues.length; i++) {
        let temp = keyvalues[i].split(":");
        keys.push(temp[0]);
        values.push(temp[1]);
    }

    let xml = "<arrel>\n";

    for (let i = 0; i < keys.length; i++) {
        xml += "  <" + keys[i] + ">" + values[i] + "</" + keys[i] + ">\n";
    }

    xml += "</arrel>";

    res.json({ result: xml });
});

app.listen(PORT, () => {
    console.log(`Servidor a http://localhost:${PORT}`);
});
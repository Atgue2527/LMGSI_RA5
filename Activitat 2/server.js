const express = require("express");
const convert = require("xml-js");

const app = express();
const PORT = 3000;

// Permet rebre JSON
app.use(express.json());

// Servim els fitxers de la carpeta public
app.use(express.static("public"));

// XML -> JSON
app.post("/convertXMLtoJSON", (req, res) => {
  const { data } = req.body;

  const result = convert.xml2json(data, {
    compact: true,
    spaces: 2
  });

  res.json({ result });
});

// JSON -> XML
app.post("/convertJSONtoXML", (req, res) => {
  const { data } = req.body;

  const result = convert.json2xml(data, {
    compact: true,
    spaces: 2
  });

  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Servidor a http://localhost:${PORT}`);
});
const btnXMLtoJSON = document.getElementById("btnXMLtoJSON");
const btnJSONtoXML = document.getElementById("btnJSONtoXML");

btnXMLtoJSON.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/convertXMLtoJSON", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();
  document.getElementById("output").value = json.result;
});

btnJSONtoXML.addEventListener("click", async () => {
  const text = document.getElementById("input").value;

  const res = await fetch("/convertJSONtoXML", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ data: text })
  });

  const json = await res.json();
  document.getElementById("output").value = json.result;
});
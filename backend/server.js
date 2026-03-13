const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Servidor Express funcionando 🚀");
});

app.listen(3001, () => {
  console.log("Servidor en puerto 3001");
});
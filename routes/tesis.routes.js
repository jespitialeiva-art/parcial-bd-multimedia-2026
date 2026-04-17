const express = require("express");
const router = express.Router();
const dao = require("../dao/tesis.dao");

router.post("/crear", async (req, res) => {
  try {
    const result = await dao.crearTesis(req.body);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creando tesis" });
  }
});

router.get("/estado/:id", async (req, res) => {
  try {
    const result = await dao.obtenerEstadoTesis(req.params.id);
    res.json(result || { mensaje: "No encontrada" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error consultando estado de tesis" });
  }
});

module.exports = router;
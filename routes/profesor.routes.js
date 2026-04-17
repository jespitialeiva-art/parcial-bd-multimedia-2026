const express = require("express");
const router = express.Router();
const dao = require("../dao/profesor.dao");

router.post("/crear", async (req, res) => {
  try {
    const result = await dao.crearProfesor(req.body);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creando profesor" });
  }
});

module.exports = router;
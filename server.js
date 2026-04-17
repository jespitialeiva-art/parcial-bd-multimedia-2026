const express = require("express");
const testRoutes = require("./routes/test.routes");
const profesorRoutes = require("./routes/profesor.routes");
const tesisRoutes = require("./routes/tesis.routes");

const PORT = 5000;
const api = express();

api.use(express.json());
api.use(express.static("public"));

api.use("/test", testRoutes);
api.use("/profesor", profesorRoutes);
api.use("/tesis", tesisRoutes);

api.listen(PORT, ()=>{
    console.log("Server running in http://localhost:5000")
});
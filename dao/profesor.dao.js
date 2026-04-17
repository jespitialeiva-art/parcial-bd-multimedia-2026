const db = require("../services/mysqlAcademico.service");

const crearProfesor = async (data) => {
  const query = `
    INSERT INTO profesor (nombres, apellidos, correo, titulo_academico, estado)
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    data.nombres,
    data.apellidos,
    data.correo,
    data.titulo_academico,
    data.estado
  ];

  const [result] = await db.execute(query, values);
  return result;
};

module.exports = {
  crearProfesor
};
const db = require("../services/mysqlRepositorio.service");

const crearTesis = async (data) => {
  const query = `
    INSERT INTO tesis (titulo, autor_nombre, autor_correo, tutor_principal_id, cotutor_id, estado)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.titulo,
    data.autor_nombre,
    data.autor_correo,
    data.tutor_principal_id,
    data.cotutor_id,
    data.estado
  ];

  const [result] = await db.execute(query, values);
  return result;
};

const obtenerEstadoTesis = async (id) => {
  const query = `
    SELECT tesis_id, titulo, estado, fecha_registro
    FROM tesis
    WHERE tesis_id = ?
  `;

  const [rows] = await db.execute(query, [id]);
  return rows[0];
};

module.exports = {
  crearTesis,
  obtenerEstadoTesis
};
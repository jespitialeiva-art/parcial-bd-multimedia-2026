const crearProfesorBtn = document.getElementById("crearProfesorBtn");
const crearTesisBtn = document.getElementById("crearTesisBtn");
const consultarEstadoBtn = document.getElementById("consultarEstadoBtn");

// Profesor
crearProfesorBtn.addEventListener("click", async function () {
    const data = {
        nombres: document.getElementById("profNombres").value,
        apellidos: document.getElementById("profApellidos").value,
        correo: document.getElementById("profCorreo").value,
        titulo_academico: document.getElementById("profTitulo").value,
        estado: document.getElementById("profEstado").value
    };

    try {
        const response = await fetch("/profesor/crear", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        document.getElementById("profesorResult").innerText = JSON.stringify(result);
    } catch (error) {
        console.error(error);
        document.getElementById("profesorResult").innerText = "Error registrando profesor";
    }
});

// Tesis
crearTesisBtn.addEventListener("click", async function () {
    const cotutorValue = document.getElementById("cotutor").value;

    const data = {
        titulo: document.getElementById("tesisTitulo").value,
        autor_nombre: document.getElementById("autorNombre").value,
        autor_correo: document.getElementById("autorCorreo").value,
        tutor_principal_id: Number(document.getElementById("tutorPrincipal").value),
        cotutor_id: cotutorValue ? Number(cotutorValue) : null,
        estado: document.getElementById("tesisEstado").value
    };

    try {
        const response = await fetch("/tesis/crear", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        document.getElementById("tesisResult").innerText = JSON.stringify(result);
    } catch (error) {
        console.error(error);
        document.getElementById("tesisResult").innerText = "Error registrando tesis";
    }
});

// Consultar estado
consultarEstadoBtn.addEventListener("click", async function () {
    const tesisId = document.getElementById("tesisIdConsulta").value;

    try {
        const response = await fetch(`/tesis/estado/${tesisId}`);
        const result = await response.json();
        document.getElementById("estadoResult").innerText = JSON.stringify(result, null, 2);
    } catch (error) {
        console.error(error);
        document.getElementById("estadoResult").innerText = "Error consultando estado";
    }
});
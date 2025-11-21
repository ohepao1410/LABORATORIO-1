document.getElementById("suscriptionForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const nombre = document.getElementById("nombre").value;

    const interesesSeleccionados = [];
    document.querySelectorAll(".checkbox-group input:checked").forEach(c => {
        interesesSeleccionados.push(c.value);
    });

    // Guardar en localStorage
    localStorage.setItem("email", email);
    localStorage.setItem("nombre", nombre);
    localStorage.setItem("intereses", JSON.stringify(interesesSeleccionados));

    // Redirigir a Datos.html
    window.location.href = "datos.html";
});

window.onload = function () {
    const email = localStorage.getItem("email");
    const nombre = localStorage.getItem("nombre");
    const intereses = JSON.parse(localStorage.getItem("intereses")) || [];

    document.getElementById("email-check").textContent = email || "No ingresado";
    document.getElementById("name-check").textContent = nombre || "No especificado";
    document.getElementById("interests-check").textContent =
        intereses.length > 0 ? intereses.join(", ") : "Ninguno";
};

function volver() {
    window.location.href = "index.html";
}
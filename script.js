function analizar() {
    let datos = [];

    // Seguridad del navegador
    datos.push("✔ Navegador: " + navigator.userAgent);

    // Verificar conexión segura
    if (location.protocol === "https:") {
        datos.push("✔ Conexión segura (HTTPS)");
    } else {
        datos.push("❌ Conexión no segura (HTTP)");
    }

    // Soporte de cookies
    datos.push(navigator.cookieEnabled ? "✔ Cookies habilitadas" : "❌ Cookies deshabilitadas");

    // Comprobación de batería (indicador de riesgo)
    if (navigator.getBattery) {
        navigator.getBattery().then(function(battery) {
            datos.push("✔ Nivel de batería: " + Math.round(battery.level * 100) + "%");
            mostrar(datos);
        });
    } else {
        mostrar(datos);
    }
}

function mostrar(datos) {
    let div = document.getElementById("resultado");
    div.innerHTML = "<h2>Resultado del Análisis:</h2><ul>" +
        datos.map(d => "<li>" + d + "</li>").join("") +
        "</ul>";
}

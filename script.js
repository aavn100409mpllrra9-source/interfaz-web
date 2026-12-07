// Idioma inicial de la página
let currentLanguage = "es";

// Botón para cambiar de idioma
const languageButton = document.getElementById("language-btn");

// Función para cambiar el idioma
function changeLanguage() {

    // Alternar entre español e inglés
    currentLanguage = currentLanguage === "es" ? "en" : "es";

    // Buscar todos los elementos que tengan traducciones
    const elements = document.querySelectorAll("[data-es][data-en]");

    // Actualizar el contenido de cada elemento
    elements.forEach(element => {
        element.textContent = element.getAttribute(`data-${currentLanguage}`);
    });

    // Actualizar el idioma del documento
    document.documentElement.lang = currentLanguage;

    // Cambiar el texto del botón
    languageButton.textContent =
        currentLanguage === "es" ? "ENGLISH" : "ESPAÑOL";
}

// Escuchar los clics del botón
languageButton.addEventListener("click", changeLanguage);

const temaBtn = document.getElementById("tema-btn");

// Alternar entre tema claro e escuro
temaBtn.addEventListener("click", function () {
    document.body.classList.toggle("escuro");

    if (document.body.classList.contains("escuro")) {
        temaBtn.textContent = "☀";
    } else {
        temaBtn.textContent = "☾";
    }
});

// Saudação automática
const saudacao = document.getElementById("saudacao");
const hora = new Date().getHours();

if (hora >= 5 && hora < 12) {
    saudacao.textContent = "Bom dia! Que bom ter você aqui.";
} else if (hora >= 12 && hora < 18) {
    saudacao.textContent = "Boa tarde! Que bom ter você aqui.";
} else {
    saudacao.textContent = "Boa noite! Que bom ter você aqui.";
}

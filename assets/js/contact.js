const form = document.querySelector("#form");

// Désactive les bulles du navigateur pour gérer les erreurs nous-mêmes
form.noValidate = true;

const messages = {
    prenom: "Au moins 2 lettres.",
    nom: "Au moins 2 lettres.",
    numero: "Format attendu : 418-555-1234",
    "code-postal": "Format attendu : G1R 4P5",
    "mot-de-passe": "Mot de passe incorrect."
};

function effacerErreur(champ) {
    champ.removeAttribute("aria-invalid");
    const erreur = champ.parentElement.querySelector(".erreur");
    if (erreur) erreur.remove();
}

function validerChamp(champ) {
    effacerErreur(champ);

    // validity vérifie required, pattern, type, min et max
    if (champ.validity.valid) return true;

    let texte = champ.validationMessage;
    if (champ.validity.valueMissing) {
        texte = "Ce champ est obligatoire.";
    } else if (champ.validity.patternMismatch) {
        texte = messages[champ.id] || "Format invalide.";
    }

    const erreur = document.createElement("small");
    erreur.className = "erreur";
    erreur.style.color = "red";
    erreur.textContent = " " + texte;

    champ.setAttribute("aria-invalid", "true");
    champ.parentElement.appendChild(erreur);
    return false;
}

// Clic sur « Soumettre »
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const champs = [...form.elements].filter((champ) => champ.willValidate);
    const invalides = champs.filter((champ) => !validerChamp(champ));

    if (invalides.length > 0) {
        invalides[0].focus();
        return;
    }

    alert("Formulaire valide !");
    // form.submit(); // à activer pour envoyer réellement le formulaire
});

// Clic sur « Réinitialiser »
form.addEventListener("reset", (e) => {
    e.preventDefault();

    [...form.elements].forEach((champ) => {
        if (champ.type === "checkbox" || champ.type === "radio") {
            champ.checked = false;
        } else if (champ.type === "color") {
            champ.value = champ.defaultValue; // une couleur ne peut pas être vide
        } else if (champ.tagName === "SELECT") {
            champ.selectedIndex = 0;
        } else if (champ.tagName === "INPUT") {
            champ.value = "";
        }
        effacerErreur(champ);
    });
});

// Enlève le message d'erreur dès qu'on corrige le champ
form.addEventListener("input", (e) => effacerErreur(e.target));
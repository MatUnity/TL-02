const boutonOuvrirHtml = document.getElementById("ouvrir_abonnement");
const fenetreHtml = document.getElementById("abonnement");
const boutonFermerHtml = document.getElementById("fermer_abonnement");
const formulaireHtml = document.getElementById("formulaire_abonnement");
const courrielHtml = document.getElementById("abonnement_courriel");
const messageHtml = document.getElementById("abonnement_message");
const boutonTerminerHtml = document.getElementById("terminer_abonnement");
boutonFermerHtml.addEventListener("click", fermerFenetre);
boutonTerminerHtml.addEventListener("click", fermerFenetre);
const messageDepart = messageHtml.textContent;

// Ouvre la fenêtre avec un clic sur le bouton abonnement
boutonOuvrirHtml.addEventListener("click", function (){
	fenetreHtml.showModal();
})

// Ferme la fenêtre
function fermerFenetre(){
	fenetreHtml.close();
}

// Permet de fermer la fenêtre en cliquant à côté de la fenêtre
fenetreHtml.addEventListener("click", function(event){
	if(event.target === fenetreHtml){
		fermerFenetre();
	}
})

// Quand on soumet le formulaire
formulaireHtml.addEventListener("submit", function (event){
	// Empêche la page de se recharger
	event.preventDefault();

	// Vérifie si le courriel est valide (champ rempli et bon format)
	if(courrielHtml.checkValidity()){
		// Courriel valide : affiche le remerciement et remplace le formulaire par le bouton FERMER
		messageHtml.textContent = "Merci beaucoup pour votre inscription!";
		formulaireHtml.classList.add("hidden");
		boutonTerminerHtml.classList.remove("hidden");
	} else {
		// Courriel non valide : affiche une alerte, la fenêtre reste ouverte
		alert("Votre courriel n'est pas valide!");
	}
})

// Quand la fenêtre se ferme, on la remet comme au départ pour la prochaine ouverture
fenetreHtml.addEventListener("close", function (){
	// Vide le champ du courriel
	formulaireHtml.reset();
	// Remet le texte de départ
	messageHtml.textContent = messageDepart;
	// Réaffiche le formulaire et cache le bouton FERMER
	formulaireHtml.classList.remove("hidden");
	boutonTerminerHtml.classList.add("hidden");
})

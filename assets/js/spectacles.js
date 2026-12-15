const boutonOuvrirHtml = document.getElementById("ouvrir_abonnement");
const fenetreHtml = document.getElementById("abonnement");
const boutonFermerHtml = document.getElementById("fermer_abonnement");
const formulaireHtml = document.getElementById("formulaire_abonnement");
const courrielHtml = document.getElementById("abonnement_courriel");
const messageHtml = document.getElementById("abonnement_message");
const boutonTerminerHtml = document.getElementById("terminer_abonnement");
const messageDepart = messageHtml.textContent;

boutonOuvrirHtml.addEventListener("click", function (){
	fenetreHtml.showModal();
})

function fermerFenetre(){
	fenetreHtml.close();
}

boutonFermerHtml.addEventListener("click", fermerFenetre);
boutonTerminerHtml.addEventListener("click", fermerFenetre);

fenetreHtml.addEventListener("click", function(event){
	if(event.target === fenetreHtml){
		fermerFenetre();
	}
})

formulaireHtml.addEventListener("submit", function (event){
	event.preventDefault();

	if(courrielHtml.checkValidity()){
		messageHtml.textContent = "Merci beaucoup pour votre inscription!";
		formulaireHtml.classList.add("hidden");
		boutonTerminerHtml.classList.remove("hidden");
	} else {
		alert("Votre courriel n'est pas valide!");
	}
})

fenetreHtml.addEventListener("close", function (){
	formulaireHtml.reset();
	messageHtml.textContent = messageDepart;
	formulaireHtml.classList.remove("hidden");
	boutonTerminerHtml.classList.add("hidden");
})

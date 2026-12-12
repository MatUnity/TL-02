// Fenêtre d'abonnement à l'infolettre
const boutonOuvrirHtml = document.getElementById("ouvrir_abonnement");
const fenetreHtml = document.getElementById("abonnement");
const boutonFermerHtml = document.getElementById("fermer_abonnement");

boutonOuvrirHtml.addEventListener("click", function (){
	fenetreHtml.showModal();
})

boutonFermerHtml.addEventListener("click", function (){
	fenetreHtml.close();
})

fenetreHtml.addEventListener("click", function(event){
	if(event.target === fenetreHtml){
		fenetreHtml.close();
	}
})

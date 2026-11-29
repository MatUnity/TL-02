"use strict";

// Recuperer les elements du catalogue et du panier.
const boutonsAjouter = document.querySelectorAll(".ajouter-panier");
const boutonOuvrir = document.getElementById("ouvrir-panier");
const boutonFermer = document.getElementById("fermer-panier");
const panier = document.getElementById("panier");
const compteur = document.getElementById("compteur-panier");
const compteurOuvert = document.getElementById("compteur-panier-ouvert");
const articles = document.getElementById("articles-panier");
const panierVide = document.getElementById("panier-vide");
const message = document.getElementById("message-panier");
const modele = document.getElementById("modele-article-panier");

// La liste des articles est la seule source du nombre d'items.
function mettreAJourPanier() {
    const nombre = articles.children.length;
    const libelle = nombre + (nombre > 1 ? " articles" : " article");

    compteur.textContent = nombre;
    compteurOuvert.textContent = nombre;
    compteur.hidden = nombre === 0;
    compteurOuvert.hidden = nombre === 0;
    panierVide.hidden = nombre !== 0;

    boutonOuvrir.setAttribute("aria-label", "Ouvrir le panier d'achat, " + libelle);
    boutonFermer.setAttribute("aria-label", "Fermer le panier d'achat, " + libelle);
}

// Afficher le panneau et placer le focus sur son bouton de fermeture.
function ouvrirPanier() {
    panier.hidden = false;
    boutonOuvrir.setAttribute("aria-expanded", "true");
    boutonFermer.focus();
}

// Masquer le panneau et rendre le focus au bouton d'ouverture.
function fermerPanier() {
    panier.hidden = true;
    boutonOuvrir.setAttribute("aria-expanded", "false");
    boutonOuvrir.focus();
}

// Retirer uniquement la ligne associee au bouton clique.
function retirerArticle(article, nom, type) {
    const voisin = article.nextElementSibling || article.previousElementSibling;

    article.remove();
    mettreAJourPanier();

    // Conserver un focus utilisable apres la suppression d'une ligne.
    if (voisin) {
        voisin.querySelector(".retirer-panier").focus();
    } else {
        boutonFermer.focus();
    }

    message.textContent = nom + " (" + type + ") retir\u00e9 du panier. "
        + articles.children.length + " article(s) dans le panier.";
}

// Creer une ligne independante a chaque clic, meme pour un doublon.
function ajouterArticle(bouton) {
    const nom = bouton.dataset.nom;
    const type = bouton.dataset.type;
    const prix = bouton.dataset.prix + "$";
    const article = modele.content.firstElementChild.cloneNode(true);
    const boutonRetirer = article.querySelector(".retirer-panier");

    article.querySelector(".panier-nom").textContent = nom;
    article.querySelector(".panier-type").textContent = type;
    article.querySelector(".panier-prix").textContent = prix;
    boutonRetirer.setAttribute("aria-label", "Retirer " + nom + ", " + type
        + ", " + bouton.dataset.prix + " dollars, du panier");

    boutonRetirer.addEventListener("click", function () {
        retirerArticle(article, nom, type);
    });

    articles.appendChild(article);
    mettreAJourPanier();

    // Annoncer l'ajout sans interrompre la consultation du catalogue.
    message.textContent = nom + " (" + type + ") ajout\u00e9 au panier. "
        + articles.children.length + " article(s) dans le panier.";
}

// Associer chaque bouton Ajouter a sa variante de produit.
boutonsAjouter.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        ajouterArticle(bouton);
    });
});

// Permettre l'ouverture, la fermeture et la fermeture au clavier.
boutonOuvrir.addEventListener("click", function () {
    if (panier.hidden) {
        ouvrirPanier();
    } else {
        fermerPanier();
    }
});
boutonFermer.addEventListener("click", fermerPanier);

document.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Escape" && !panier.hidden) {
        evenement.preventDefault();
        fermerPanier();
    }
});

// Initialiser les compteurs et le message du panier vide.
mettreAJourPanier();

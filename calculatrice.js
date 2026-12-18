let ecran = document.getElementById("ecran")

function ajouter(valeur) {
    ecran.value += valeur;
}

function effacer() {
    ecran.value = "";
}

function supprimer() {
    ecran.value = ecran.value.slice(0, -1);
}

function calculer() {
    ecran.value = eval(ecran.value || 0);
}
function calculerIMC() {
    var poids = document.getElementById('poids').value;
    var taille = document.getElementById('taille').value;

    if (poids !== "" && taille !== "") {
        var imc = poids / (taille * taille);
        imc = imc.toFixed(1);
        document.getElementById('resultat').innerHTML = "Votre IMC est de : " + imc;
    } else {
        document.getElementById('resultat').innerHTML = "Veuillez remplir tous les champs.";
    }
}
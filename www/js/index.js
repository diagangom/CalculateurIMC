function calculerIMC() {
    var poids = document.getElementById('poids').value;
    var taille = document.getElementById('taille').value;

    // 1. On commence par enlever la couleur de l'ancien calcul sur toutes les lignes
    var toutesLesLignes = document.querySelectorAll('.imc-table tbody tr');
    toutesLesLignes.forEach(function(ligne) {
        ligne.classList.remove('active-row');
    });

    // 2. Vérification et calcul de l'IMC
    if (poids !== "" && taille !== "") {
        var imc = poids / (taille * taille);
        imc = parseFloat(imc.toFixed(1)); // On garde un chiffre après la virgule
        
        document.getElementById('resultat').innerHTML = "Votre IMC est de : " + imc;

        // 3. On cherche la bonne ligne du tableau à surligner
        if (imc < 16.5) {
            document.getElementById('row-denutrition').classList.add('active-row');
        } else if (imc >= 16.5 && imc < 18.5) {
            document.getElementById('row-maigreur').classList.add('active-row');
        } else if (imc >= 18.5 && imc < 25) {
            document.getElementById('row-normal').classList.add('active-row');
        } else if (imc >= 25 && imc < 30) {
            document.getElementById('row-surpoids').classList.add('active-row');
        } else if (imc >= 30 && imc < 35) {
            document.getElementById('row-obesite1').classList.add('active-row');
        } else if (imc >= 35 && imc < 40) {
            document.getElementById('row-obesite2').classList.add('active-row');
        } else if (imc >= 40) {
            document.getElementById('row-obesite3').classList.add('active-row');
        }

    } else {
        document.getElementById('resultat').innerHTML = "Veuillez remplir tous les champs.";
    }
}
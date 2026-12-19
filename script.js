window.onload = function() {
    genererCaptcha();
}

function genererCaptcha() {
    let captcha = Math.floor(1000 + Math.random() * 9000); // Code à 4 chiffres
    let reponse = prompt("Veuillez entrer ce code pour accéder : " + captcha);

    if (reponse == captcha) {
        alert("Captcha validé ! Bienvenue sur le site.");
    } else {
        alert("Captcha incorrect. Rechargement de la page...");
        location.reload(); // Recharge la page si le captcha est faux
    }
}

function questionnaire() {
    let Rep = 0;
    let Q1 = document.getElementById("idq1").value;

    if (Q1 == "R4") {
        Rep = Rep + 1;
    } else {
    }

    if (document.getElementById("choix1").value) {
        Rep = Rep + 1;
    } else {
    }

    const classique = document.getElementById("LE1").checked;
    const chant = document.getElementById("LE4").checked;

    if (classique && chant) {
        Rep += 1;
    } else {
        if (classique) {
            Rep = Rep + 0.5;
        } else {
            if (chant) {
                Rep = Rep +0.5;
            }
            else {
            }
        }
    }

    if (Rep === 3) {
        alert("Bien jouer tu me connais bien!");
    } else {
        alert("Dommage mais c'est pas ça ! Mais tu as quand même " + Rep + " points.");
    }
}
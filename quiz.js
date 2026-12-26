// Numero de la bonne reponse pour chaque question (0, 1 ou 2)
var bonnes = [1, 0, 2, 1, 0, 2, 1, 0, 2, 1, 2, 0];

// Texte des bonnes reponses
var textes = [
  '<script>',
  'alert()',
  'Saisir une valeur',
  'var',
  'string',
  'undefined',
  '0',
  '123',
  'parseInt()',
  'onclick',
  'La valeur et le type',
  'Ajoute un élément à la fin'
];

function corriger(form) {
    var score = 0;
    var liste = "";

    for (var i = 0; i < bonnes.length; i++) {
        var choix = form["q" + (i + 1)];
        var resultat = "Faux";

        if (choix[bonnes[i]].checked) {
            score++;
            resultat = "Juste";
        }

        liste = liste + (i + 1) + ". " + textes[i] + " (" + resultat + ")\n";
    }

    form.note.value = score + " / " + bonnes.length;
    form.correction.value = liste;
    alert("Votre note est : " + score + " / " + bonnes.length);
}
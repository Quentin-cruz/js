//var permet de déclarer une variable globale
var MyVar="Hello World";
var MonNombre=42;
//let permet de déclarer une variable locale
let MaVariableLocale="Je suis locale";
//const permet de déclarer une constante
const MA_CONSTANTE= 3.14;  //toujour en majuscule

//Affichage dans la console
console.log(MyVar);
console.log("Le nombre est : " + MonNombre);
console.log(MaVariableLocale);
console.log("La constante est : "  + MA_CONSTANTE);

function maFonction(parametre){
    console.log("Bonjour " + parametre + "!");
}

maFonction("Medhy");
maFonction("Alice");
maFonction("Bob");
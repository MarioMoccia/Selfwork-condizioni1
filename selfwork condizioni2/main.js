let temperatura = Number(prompt(`Inserisci la temperatura`));


if (temperatura <= -10) {
    console.log(`Fa molto freddo`);
} else if (temperatura <= 0) {
    console.log(`oggi non fa molto freddo`);
} else if (tempratura < 20) {
    console.log(`non ci sono più le mezze stagioni`);
} else if (temperatura < 30) {
    console.log(`mi dia qualcosa da bere`);
} else {
    console.log(`fa troppo caldo`);
}



let temperatura = Number(prompt(`Inserisci la temperatura`));

let descrizione;

switch (true) {
    case temperatura <= -10:
        descrizione = `Fa molto freddo`;
        break;
    case temperatura <= 0:
        descrizione = `oggi non fa molto freddo`;
        break;
    case temperatura < 20:
        descrizione = `non ci sono più le mezze stagioni`;
        break;
    case temperatura < 30:
        descrizione = `mi dia qualcosa da bere`;
        break;
    default:
        descrizione = `fa troppo caldo`;

}

console.log(descrizione);
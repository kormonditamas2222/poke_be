// import chalk from "chalk";
// import capitalize from "lodash.capitalize";
// import humanizeDuration from "humanize-duration";

// console.log(chalk.red("skibidi"));
// console.log(capitalize("kis"));

// console.log(humanizeDuration(50220000));

import readline from "readline/promises";
import fs from "node:fs";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
// readline
// rl.question("Add meg a neved: ", (nev) => {
//     console.log(`Szia ${nev}`);
//     rl.close();
// });
// readline/promises
// const nev = await rl.question("Add meg a neved: ");
// const kor = await rl.question("Add meg a korod: ");

// console.log(`Szia ${nev}, ${kor} éves vagy`);
// fs.writeFileSync("felhasznalok.txt", nev + ": " + kor + "\n", {flag: "a"});
// rl.close();

// pokémon
const pokemonNev = await rl.question("Add meg a pokémon nevét: ");
const pokemonTipus = await rl.question("Add meg a pokémon típusát: ");
const pokemonSzint = await rl.question("Add meg a pokémon szintjét: ");
fs.appendFileSync("pokemonok.csv", pokemonNev + ";" + pokemonTipus + ";" + pokemonSzint + "\n");
rl.close();
let data = fs.readFileSync("pokemonok.csv");
data = data.toString().split("\n");

let pokemonLista = [];
for (const line of data) {
    pokemonLista.push(line);
    //console.log(line);
}
for (const item of pokemonLista) {
    const pieces = item.toString().split(";");
    console.log(pieces[0], pieces[1], pieces[2]);
}
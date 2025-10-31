// File utama yang menjalankan program

const papan = require("./papancatur");
const isKingInCheck = require("./logikacatur");
const printResult = require("./hasilcatur");

const result = isKingInCheck(papan);
printResult(result);



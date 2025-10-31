// Modul untuk menampilkan hasil permainan catur 

function printResult(isCheck) {
  if (isCheck) {
    console.log("SKAK!");
  } else {
    console.log("Aman");
  }
}

module.exports = printResult;


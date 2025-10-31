// Mengecek apakah Raja kena skak oleh Benteng

function isKingInCheck(board) {
  let kingRow, kingCol, rookRow, rookCol;

  // Cari posisi Raja dan Benteng
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] === "K") {
        kingRow = i;
        kingCol = j;
      } else if (board[i][j] === "R") {
        rookRow = i;
        rookCol = j;
      }
    }
  }

  // Jika tidak ketemu, return pesan error
  if (kingRow === undefined || rookRow === undefined) {
    console.log("Data papan tidak lengkap!");
    return false;
  }

  // Cek jalur horizontal (baris yang sama)
  if (kingRow === rookRow) {
    let aman = true;
    if (kingCol < rookCol) {
      // Raja di kiri, Benteng di kanan
      for (let j = kingCol + 1; j < rookCol; j++) {
        if (board[kingRow][j] !== ".") aman = false;
      }
    } else {
      // Benteng di kiri, Raja di kanan
      for (let j = rookCol + 1; j < kingCol; j++) {
        if (board[kingRow][j] !== ".") aman = false;
      }
    }
    if (aman) return true;
  }

  // Cek jalur vertikal (kolom yang sama) 
  if (kingCol === rookCol) {
    let aman = true;
    if (kingRow < rookRow) {
      // Raja di atas, Benteng di bawah
      for (let i = kingRow + 1; i < rookRow; i++) {
        if (board[i][kingCol] !== ".") aman = false;
      }
    } else {
      // Benteng di atas, Raja di bawah
      for (let i = rookRow + 1; i < kingRow; i++) {
        if (board[i][kingCol] !== ".") aman = false;
      }
    }
    if (aman) return true;
  }

  // Tidak ada skak
  return false;
}

// Ekspor fungsi supaya bisa dipakai di file lain
module.exports = isKingInCheck;


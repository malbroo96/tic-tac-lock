export function checkWinner(board, symbol) {
  for (let i = 0; i < 3; i++) {
    if (board[i].every((c) => c === symbol)) return true;
    if (board.every((row) => row[i] === symbol)) return true;
  }

  if (
    board[0][0] === symbol &&
    board[1][1] === symbol &&
    board[2][2] === symbol
  )
    return true;
  if (
    board[0][2] === symbol &&
    board[1][1] === symbol &&
    board[2][0] === symbol
  )
    return true;
  return false;
}

export function isDraw(board) {
  return board.flat().every((c) => c !== "_");
}

export function checkDiagonalLock(board, symbol) {
  const main = board[0][0] === symbol && board[2][2] === symbol;
  const anti = board[0][2] === symbol && board[2][0] === symbol;
  if((main || anti)&& board[1][1]==="_"){
    return symbol;
  }
  return null;
}

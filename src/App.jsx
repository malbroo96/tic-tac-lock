import { useState } from "react";
import PlayerSetup from "./components/PlayerSetup";
import GameBoard from "./components/GameBoard";
import ResultModal from "./components/ResultModal";

function App() {
  const emptyBoard = [
    ["_", "_", "_"],
    ["_", "_", "_"],
    ["_", "_", "_"],
  ];

  const [player1, setPlayer1] = useState({ name: "", symbol: "" });
  const [player2, setPlayer2] = useState({ name: "", symbol: "" });
  const [gameStarted, setGameStarted] = useState(false);
  const [error, setError] = useState("");

  const [board, setBoard] = useState(emptyBoard);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [centerLockOwner, setCenterLockOwner] = useState(null);

  // ---------- START GAME ----------
  function startGame() {
    setError("");

    if (!player1.name || !player2.name)
      return setError("Both players must enter names.");

    if (!player1.symbol || !player2.symbol)
      return setError("Both players must choose symbols.");

    if (player1.symbol === "_" || player2.symbol === "_")
      return setError("Symbol '_' is reserved.");

    if (player1.symbol === player2.symbol)
      return setError("Symbols must be different.");

    setGameStarted(true);
  }

  // ---------- RULES ----------
  function checkWinner(board, symbol) {
    for (let i = 0; i < 3; i++) {
      if (board[i].every(c => c === symbol)) return true;
      if (board.every(row => row[i] === symbol)) return true;
    }

    if (
      board[0][0] === symbol &&
      board[1][1] === symbol &&
      board[2][2] === symbol
    ) return true;

    if (
      board[0][2] === symbol &&
      board[1][1] === symbol &&
      board[2][0] === symbol
    ) return true;

    return false;
  }

  function checkDraw(board) {
    return board.flat().every(c => c !== "_");
  }

  function checkDiagonalLock(board, symbol) {
    const main =
      board[0][0] === symbol && board[2][2] === symbol;
    const anti =
      board[0][2] === symbol && board[2][0] === symbol;

    if ((main || anti) && board[1][1] === "_") {
      return symbol;
    }
    return null;
  }

  // ---------- MOVE ----------
  function handleCellClick(row, col) {
    if (winner || isDraw) return;

    const symbol =
      currentPlayer === 0 ? player1.symbol : player2.symbol;

    if (
      row === 1 &&
      col === 1 &&
      centerLockOwner &&
      centerLockOwner !== symbol
    ) return;

    if (board[row][col] !== "_") return;

    const newBoard = board.map(r => [...r]);
    newBoard[row][col] = symbol;
    setBoard(newBoard);

    const lockOwner = checkDiagonalLock(newBoard, symbol);
    if (lockOwner) setCenterLockOwner(lockOwner);

    if (checkWinner(newBoard, symbol)) {
      setWinner(currentPlayer === 0 ? player1 : player2);
      return;
    }

    if (checkDraw(newBoard)) {
      setIsDraw(true);
      return;
    }

    setCurrentPlayer(currentPlayer === 0 ? 1 : 0);
  }

  // ---------- RESET (GAME ONLY) ----------
  function resetGame() {
    setBoard(emptyBoard);
    setCurrentPlayer(0);
    setWinner(null);
    setIsDraw(false);
    setCenterLockOwner(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white flex items-center justify-center">
      <div className="w-full max-w-md p-6 rounded-2xl bg-gray-950 shadow-xl relative">

        <h1 className="text-3xl font-bold text-center mb-2">
          Tic-Tac-Toe
        </h1>
        <p className="text-center text-gray-400 mb-6">
          Diagonal Lock Variant
        </p>

        {!gameStarted ? (
          <PlayerSetup
            player1={player1}
            player2={player2}
            setPlayer1={setPlayer1}
            setPlayer2={setPlayer2}
            startGame={startGame}
            error={error}
          />
        ) : (
          <GameBoard
            board={board}
            onCellClick={handleCellClick}
            centerLockOwner={centerLockOwner}
            currentPlayerSymbol={
              currentPlayer === 0 ? player1.symbol : player2.symbol
            }
            currentPlayer={
              currentPlayer === 0
                ? `${player1.name} (${player1.symbol})`
                : `${player2.name} (${player2.symbol})`
            }
          />
        )}

        {(winner || isDraw) && (
          <ResultModal
            winner={winner}
            isDraw={isDraw}
            onReset={resetGame}
          />
        )}

      </div>
    </div>
  );
}

export default App;

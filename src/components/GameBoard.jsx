function GameBoard({
  board,
  onCellClick,
  currentPlayer,
  centerLockOwner,
  currentPlayerSymbol
}) {
  return (
    <>
      <p className="text-center mb-4 text-sm">
        Turn: <span className="font-semibold">{currentPlayer}</span>
      </p>

      <div className="grid grid-cols-3 gap-3">
        {board.map((row, r) =>
          row.map((cell, c) => {
            const isCenter = r === 1 && c === 1;
            const isLocked =
              isCenter &&
              centerLockOwner &&
              centerLockOwner !== currentPlayerSymbol &&
              cell === "_";

            return (
              <button
                key={`${r}-${c}`}
                onClick={() => onCellClick(r, c)}
                disabled={isLocked}
                className={`w-20 h-20 text-3xl font-bold rounded flex items-center justify-center
                  ${
                    isLocked
                      ? "bg-red-900/40 cursor-not-allowed"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
              >
                {cell !== "_" ? cell : ""}
              </button>
            );
          })
        )}
      </div>
    </>
  );
}

export default GameBoard;

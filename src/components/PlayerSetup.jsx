function PlayerSetup({
  player1,
  player2,
  setPlayer1,
  setPlayer2,
  startGame,
  error
}) {
  return (
    <>
      <div className="space-y-3 mb-4">
        <h2 className="font-semibold">Player 1</h2>
        <input
          className="w-full px-3 py-2 rounded bg-gray-800"
          placeholder="Name"
          value={player1.name}
          onChange={e =>
            setPlayer1({ ...player1, name: e.target.value })
          }
        />
        <input
          className="w-full px-3 py-2 rounded bg-gray-800"
          placeholder="Symbol"
          maxLength={1}
          value={player1.symbol}
          onChange={e =>
            setPlayer1({
              ...player1,
              symbol: e.target.value.toUpperCase(),
            })
          }
        />
      </div>

      <div className="space-y-3 mb-4">
        <h2 className="font-semibold">Player 2</h2>
        <input
          className="w-full px-3 py-2 rounded bg-gray-800"
          placeholder="Name"
          value={player2.name}
          onChange={e =>
            setPlayer2({ ...player2, name: e.target.value })
          }
        />
        <input
          className="w-full px-3 py-2 rounded bg-gray-800"
          placeholder="Symbol"
          maxLength={1}
          value={player2.symbol}
          onChange={e =>
            setPlayer2({
              ...player2,
              symbol: e.target.value.toUpperCase(),
            })
          }
        />
      </div>

      {error && (
        <p className="text-red-400 text-sm text-center mb-3">
          {error}
        </p>
      )}

      <button
        onClick={startGame}
        className="w-full py-2 rounded bg-blue-600 hover:bg-blue-700"
      >
        Start Game
      </button>
    </>
  );
}

export default PlayerSetup;

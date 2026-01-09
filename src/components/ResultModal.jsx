function ResultModal({ winner, isDraw, onReset }) {
  return (
    <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-2xl">
      <div className="bg-gray-900 p-6 rounded-xl text-center w-72">
        <p className="text-2xl font-bold mb-3">
          {winner ? "🏆 Winner!" : "🤝 Draw"}
        </p>
        <p className="mb-4 text-gray-300">
          {winner
            ? `${winner.name} wins the game`
            : "No one wins this round"}
        </p>
        <button
          onClick={onReset}
          className="w-full py-2 rounded bg-blue-600 hover:bg-blue-700"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

export default ResultModal;

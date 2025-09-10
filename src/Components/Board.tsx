import { useState } from "react";

function Board() {
  const [board, setBoard] = useState(Array(9).fill(null)); 
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const checkWinner = (squares: (string | null)[]) => {
    const winningCombos = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8], 
      [0, 4, 8], [2, 4, 6],            
    ];
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]; // "X" or "O"
      }
    }
    return null;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return; 

    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);

    const win = checkWinner(newBoard);
    if (win) {
      setWinner(win);
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl p-10 w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 tracking-wide">
            Tic Tac Toe
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full mx-auto"></div>
        </div>

      
        <div className="grid grid-cols-3 gap-4 mb-8 p-6 bg-gradient-to-br from-white/5 to-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
          {board.map((cell, idx) => (
            <button
              key={idx}
              onClick={() => handleClick(idx)}
              className={`
                w-20 h-20 text-4xl font-black rounded-xl border-2 border-white/20 
                bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm
                flex items-center justify-center transition-all duration-300
                hover:scale-105 hover:bg-white/20 hover:border-white/40 hover:shadow-xl
                active:scale-95 group
                ${cell === 'X' ? 'text-cyan-400 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-cyan-400/50' : 
                  cell === 'O' ? 'text-pink-400 bg-gradient-to-br from-pink-500/20 to-orange-500/20 border-pink-400/50' : 
                  'text-white/70'
                }
                ${winner ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
              `}
              disabled={!!winner || !!board[idx]}
            >
              <span className="drop-shadow-lg group-hover:drop-shadow-xl transition-all duration-300">
                {cell}
              </span>
            </button>
          ))}
        </div>

     
        <div className="text-center mb-6">
          {winner ? (
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text">
                🎉 Winner: {winner} 🎉
              </h2>
              <div className="flex items-center justify-center">
                <div className="w-4 h-4 bg-green-400 rounded-full animate-ping opacity-75"></div>
              </div>
            </div>
          ) : board.every((cell) => cell !== null) ? (
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-transparent bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text">
                🤝 It's a Draw! 🤝
              </h2>
              <div className="flex items-center justify-center gap-2">
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-white/90">
                Current Turn
              </h2>
              <div className="flex items-center justify-center gap-3">
                <div className={`
                  w-12 h-12 rounded-xl border-2 flex items-center justify-center text-2xl font-black transition-all duration-300
                  ${isXTurn ? 
                    'bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border-cyan-400 text-cyan-400 scale-110 shadow-lg shadow-cyan-400/25' : 
                    'bg-white/10 border-white/20 text-white/40'
                  }
                `}>
                  X
                </div>
                <div className="text-white/60 text-lg font-medium">vs</div>
                <div className={`
                  w-12 h-12 rounded-xl border-2 flex items-center justify-center text-2xl font-black transition-all duration-300
                  ${!isXTurn ? 
                    'bg-gradient-to-br from-pink-500/30 to-orange-500/30 border-pink-400 text-pink-400 scale-110 shadow-lg shadow-pink-400/25' : 
                    'bg-white/10 border-white/20 text-white/40'
                  }
                `}>
                  O
                </div>
              </div>
            </div>
          )}
        </div>

      
        <div className="text-center">
          <button
            onClick={resetGame}
            className="px-8 py-4 text-lg font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl border-0 shadow-xl hover:shadow-2xl hover:scale-105 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 active:scale-95 backdrop-blur-sm"
          >
            🔄 Reset Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default Board;
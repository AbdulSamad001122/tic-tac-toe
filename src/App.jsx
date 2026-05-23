import { useState } from 'react';

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  if (!squares.includes(null)) {
    return { winner: 'Draw', line: [] };
  }
  return null;
}

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(board);
  const winner = result?.winner;
  const winningLine = result?.line || [];

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner === 'Draw') {
    status = "It's a Draw!";
  } else if (winner) {
    status = `Winner: ${winner}`;
  } else {
    status = `Next player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center font-sans text-slate-100 p-4">
      <div className="max-w-md w-full p-8 bg-slate-800 rounded-3xl shadow-xl border border-slate-700">
        <h1 className="text-3xl font-light text-center mb-8 tracking-wider text-emerald-400">TIC TAC TOE</h1>
        
        <div className="mb-8 flex justify-center">
          <div className={`px-6 py-2.5 rounded-full text-sm font-medium transition-colors tracking-wide ${winner && winner !== 'Draw' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-300'}`}>
            {status}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-10">
          {board.map((cell, index) => {
            const isWinningCell = winningLine.includes(index);
            return (
               <button
                key={index}
                onClick={() => handleClick(index)}
                disabled={cell !== null || !!winner}
                className={`h-24 sm:h-28 rounded-2xl text-4xl sm:text-5xl font-light transition-all duration-300 flex items-center justify-center
                  ${cell === null && !winner ? 'hover:bg-slate-600 bg-slate-700 cursor-pointer' : 'cursor-default'}
                  ${cell !== null && !isWinningCell ? 'bg-slate-700/80 shadow-inner' : ''}
                  ${isWinningCell ? 'bg-emerald-500 text-white shadow-lg scale-105 ring-4 ring-emerald-500/30' : ''}
                  ${cell === 'X' && !isWinningCell ? 'text-emerald-400' : ''}
                  ${cell === 'O' && !isWinningCell ? 'text-slate-400' : ''}
                `}
              >
                {cell}
              </button>
            );
          })}
        </div>

        <div className="flex justify-center">
          <button
            onClick={resetGame}
            className="w-full sm:w-auto px-10 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-medium tracking-wide transition-all duration-200 hover:shadow-lg active:scale-95"
          >
            Restart Game
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "@radix-ui/react-separator";


type PlayerSymbol = "X" | "O";
type Cell = PlayerSymbol | null;

interface PlayerNames {
  X: string;
  O: string;
}

interface Scores {
  X: number;
  O: number;
  draws: number;
}

interface GameHistoryEntry {
  winner: PlayerSymbol | "draw";
  players: PlayerNames;
  timestamp: string;
}

interface ValidationResult {
  isValid: boolean;
  error: string | null;
}


const validatePlayerName = (name: string): ValidationResult => {
  const trimmedName = name.trim();

  if (!trimmedName) {
    return { isValid: false, error: "Player name is required" };
  }

  if (trimmedName.length < 2) {
    return { isValid: false, error: "Name must be at least 2 characters" };
  }

  if (trimmedName.length > 20) {
    return { isValid: false, error: "Name must be less than 20 characters" };
  }

  if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
    return { isValid: false, error: "Name can only contain letters and spaces" };
  }

  return { isValid: true, error: null };
};

function ModernTicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState<PlayerSymbol | "draw" | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [playerNames, setPlayerNames] = useState<PlayerNames>({ X: "", O: "" });
  const [playersSet, setPlayersSet] = useState(false);

  const [error, setError] = useState("");
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0, draws: 0 });
  const [gameHistory, setGameHistory] = useState<GameHistoryEntry[]>([]);

  
  const winningCombos: number[][] = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  const validatePlayers = (): boolean => {
    setError("");

    const player1Validation = validatePlayerName(player1);
    const player2Validation = validatePlayerName(player2);

    if (!player1Validation.isValid) {
      setError(player1Validation.error || "");
      return false;
    }

    if (!player2Validation.isValid) {
      setError(player2Validation.error || "");
      return false;
    }

    if (player1.trim().toLowerCase() === player2.trim().toLowerCase()) {
      setError("Players must have different names");
      return false;
    }

    return true;
  };

  const handleSetPlayers = () => {
    if (validatePlayers()) {
      setPlayerNames({
        X: player1.trim(),
        O: player2.trim()
      });
      setPlayersSet(true);
      setGameStarted(true);
      setError("");
    }
  };

  const checkWinner = (squares: Cell[]): PlayerSymbol | "draw" | null => {
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (squares.every(square => square !== null)) {
      return "draw";
    }
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || !gameStarted) return;

    const newBoard = [...board];
    const currentSymbol: PlayerSymbol = isXTurn ? "X" : "O";
    newBoard[index] = currentSymbol;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);

  
      const newScores = { ...scores };
      if (gameWinner === "draw") {
        newScores.draws++;
      } else {
        newScores[gameWinner]++;
      }
      setScores(newScores);

      setGameHistory(prev => [
        ...prev,
        {
          winner: gameWinner,
          players: playerNames,
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } else {
      setIsXTurn(!isXTurn);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
    setWinner(null);
  };

  const resetAll = () => {
    resetGame();
    setGameStarted(false);
    setPlayersSet(false);
    setPlayer1("");
    setPlayer2("");
    setPlayerNames({ X: "", O: "" });
    setScores({ X: 0, O: 0, draws: 0 });
    setGameHistory([]);
    setError("");
  };

  const editPlayers = () => {
    setPlayersSet(false);
    setGameStarted(false);
    resetGame();
    setError("");
  };

  const getCellContent = (cell: Cell) => {
    if (cell === "X")
      return <span className="text-red-500 text-4xl font-bold">✕</span>;
    if (cell === "O")
      return <span className="text-blue-500 text-4xl font-bold">○</span>;
    return null;
  };

  const getWinnerMessage = (): string | null => {
    if (winner === "draw") return "It's a Draw!";
    if (winner) return `${playerNames[winner]} Wins!`;
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        <Card className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-4xl font-bold">Tic Tac Toe</CardTitle>
            <p className="text-lg text-blue-100">Challenge Your Friends!</p>
          </CardHeader>
        </Card>

        {!playersSet && (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle className="text-center">Enter Player Names</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Player 1 (X)</label>
                <Input
                  type="text"
                  value={player1}
                  onChange={(e) => setPlayer1(e.target.value)}
                  placeholder="Enter first player name..."
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Player 2 (O)</label>
                <Input
                  type="text"
                  value={player2}
                  onChange={(e) => setPlayer2(e.target.value)}
                  placeholder="Enter second player name..."
                  className="w-full"
                />
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleSetPlayers}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              >
                Start Game
              </Button>
            </CardContent>
          </Card>
        )}

        {gameStarted && (
          <div className="grid lg:grid-cols-3 gap-6">
         
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Game Status</CardTitle>
                </CardHeader>
                <CardContent>
                  {winner ? (
                    <div className="text-center space-y-2">
                      <div className="text-2xl">
                        {winner === "draw" ? "🤝" : "🎉"}
                      </div>
                      <p className="font-semibold text-lg">
                        {getWinnerMessage()}
                      </p>
                    </div>
                  ) : (
                    <div className="text-center space-y-2">
                      <div className="text-2xl">{isXTurn ? "✕" : "○"}</div>
                      <p className="font-semibold">
                        {playerNames[isXTurn ? "X" : "O"]}'s Turn
                      </p>
                      <Badge variant="secondary">
                        Playing as {isXTurn ? "X" : "O"}
                      </Badge>
                    </div>
                  )}
                </CardContent>
              </Card>

             
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Scoreboard</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span>{playerNames.X} (X)</span>
                    <Badge className="bg-red-500">{scores.X}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{playerNames.O} (O)</span>
                    <Badge className="bg-blue-500">{scores.O}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Draws</span>
                    <Badge variant="secondary">{scores.draws}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

         
            <div className="flex flex-col items-center space-y-4">
              <Card className="p-6">
                <div className="grid grid-cols-3 gap-2 w-72 h-72">
                  {board.map((cell, index) => (
                    <Button
                      key={index}
                      onClick={() => handleCellClick(index)}
                      disabled={cell !== null || winner !== null}
                      variant="outline"
                      className="h-24 w-24 border-2 hover:bg-slate-50 disabled:opacity-100"
                    >
                      {getCellContent(cell)}
                    </Button>
                  ))}
                </div>
              </Card>

      
              <div className="flex gap-2 flex-wrap justify-center">
                <Button
                  onClick={resetGame}
                  variant="outline"
                  className="bg-yellow-500 hover:bg-yellow-600 text-white border-0"
                >
                  New Round
                </Button>
                <Button
                  onClick={editPlayers}
                  variant="outline"
                  className="bg-purple-500 hover:bg-purple-600 text-white border-0"
                >
                  Edit Players
                </Button>
                <Button
                  onClick={resetAll}
                  variant="outline"
                  className="bg-red-500 hover:bg-red-600 text-white border-0"
                >
                  Reset All
                </Button>
              </div>
            </div>

            
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Games</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {gameHistory.length === 0 ? (
                      <p className="text-slate-500 text-center py-4">
                        No games played yet
                      </p>
                    ) : (
                      gameHistory
                        .slice(-10)
                        .reverse()
                        .map((game, index) => (
                          <div
                            key={index}
                            className="border rounded-lg p-3 space-y-1"
                          >
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-slate-600">
                                {game.timestamp}
                              </span>
                              <Badge
                                variant={
                                  game.winner === "draw" ? "secondary" : "default"
                                }
                              >
                                {game.winner === "draw"
                                  ? "Draw"
                                  : `${game.players[game.winner]} Won`}
                              </Badge>
                            </div>
                            <Separator />
                            <p className="text-xs text-slate-500">
                              {game.players.X} vs {game.players.O}
                            </p>
                          </div>
                        ))
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ModernTicTacToe;

import { useMemo, useState } from "react";

import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import GameOver from "./components/GameOver";
import {
  deriveActivePlayer,
  deriveGameBoard,
  deriveWinner,
  deriveGameDraw,
} from "./utils/gameLogic";

const INITIAL_PLAYERS = {
  X: "player1",
  O: "player2",
};

function App() {
  const [players, setPlayers] = useState(INITIAL_PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);

  const gameBoard = useMemo(() => deriveGameBoard(gameTurns), [gameTurns]);

  const winner = useMemo(
    () => deriveWinner(gameBoard, players),
    [gameBoard, players],
  );

  const hasDraw = deriveGameDraw(gameTurns, winner);
  const isGameOver = Boolean(winner || hasDraw);

  // انتخاب خانه
  function handleSelectSquare(rowIndex, colIndex) {
    if (isGameOver || gameBoard[rowIndex][colIndex] !== null) {
      return;
    }

    setGameTurns((prevTurns) => [
      {
        square: { row: rowIndex, col: colIndex },
        player: deriveActivePlayer(prevTurns),
      },
      ...prevTurns,
    ]);
  }

  // شروع مجدد بازی
  function handleRestart() {
    setGameTurns([]);
  }

  // تغییر نام بازیکن
  function handlePlayerNameChange(symbol, newName) {
    setPlayers((prevPlayers) => ({
      ...prevPlayers,
      [symbol]: newName,
    }));
  }

  return (
    <main>
      <header>
        <img
          src={`${import.meta.env.BASE_URL}game-logo.png`}
          alt="Tic Tac Toe"
        />{" "}
        <h1>Tic-tac-toe</h1>
      </header>

      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName="player1"
            symbol="X"
            isActive={activePlayer === "X" && !isGameOver}
            onChangeName={handlePlayerNameChange}
          />

          <Player
            initialName="player2"
            symbol="O"
            isActive={activePlayer === "O" && !isGameOver}
            onChangeName={handlePlayerNameChange}
          />
        </ol>

        {isGameOver && <GameOver winner={winner} onRestart={handleRestart} />}

        <GameBoard onSelect={handleSelectSquare} board={gameBoard} />
      </div>

      <Log turns={gameTurns} />
    </main>
  );
}

export default App;

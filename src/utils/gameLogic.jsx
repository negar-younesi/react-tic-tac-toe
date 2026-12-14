import { winningCombinations } from "../components/Winning-combinations";

const INITIAL_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

// تعیین بازیکن فعال
export function deriveActivePlayer(gameTurns) {
  return gameTurns.length % 2 === 0 ? "X" : "O";
}

// ساخت صفحه بازی
export function deriveGameBoard(gameTurns) {
  const board = INITIAL_BOARD.map((row) => [...row]);

  for (const { square, player } of gameTurns) {
    const { row, col } = square;
    board[row][col] = player;
  }

  return board;
}

// تشخیص برنده
export function deriveWinner(board, players) {
  const winningCombination = winningCombinations.find(
    ([first, second, third]) => {
      const symbol = board[first.row][first.column];

      return (
        symbol &&
        symbol === board[second.row][second.column] &&
        symbol === board[third.row][third.column]
      );
    },
  );

  if (!winningCombination) return null;

  const [firstSquare] = winningCombination;
  const winningSymbol = board[firstSquare.row][firstSquare.column];

  return players[winningSymbol];
}

// تشخیص مساوی شدن بازی
export function deriveGameDraw(gameTurns, winner) {
  return gameTurns.length === 9 && !winner;
}

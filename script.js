const Gameboard = (function () {
  let board = ["", "", "", "", "", "", "", "", ""];
  function getBoard() {
    return board;
  }
  function placeMark(index, mark) {
    if (board[index] !== "") {
      return false;
    } else {
      board[index] = mark;
      return true;
    }
  }
  function reset() {
    board = ["", "", "", "", "", "", "", "", ""];
  }
  function isFull() {
    return board.every((mark) => mark !== "");
  }
  return { getBoard, placeMark, reset, isFull };
})();

function player(name, mark) {
  return { name, mark };
}

const GameController = (function () {
  const player1 = player("Player One", "X");
  const player2 = player("Player Two", "O");
  let activePlayer = player1;

  function switchPlayerTurn() {
    activePlayer = activePlayer === player1 ? player2 : player1;
  }

  function getActivePlayer() {
    return activePlayer;
  }

  function checkWinner() {
    const winningCombos = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // columns
      [0, 4, 8],
      [2, 4, 6], // diagonals
    ];
    const board = Gameboard.getBoard();
    for (let combo of winningCombos) {
      const [a, b, c] = combo;
      if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
        return board[a];
      }
    }
    return null;
  }

  function playRound(index) {
    const moveSuccessful = Gameboard.placeMark(index, getActivePlayer().mark);
    if (!moveSuccessful) {
      return;
    }
    const winner = checkWinner();
    if (winner) {
      console.log(winner);
      return;
    } else {
      switchPlayerTurn();
    }
  }

  return { playRound, getActivePlayer, checkWinner };
})();

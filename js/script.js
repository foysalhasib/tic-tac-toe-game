
    const cells = document.querySelectorAll('.cell');
    const statusText = document.getElementById('status');
    let currentPlayer = 'X';
    let board = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;

    const winConditions = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    function handleClick(e) {
      const cell = e.target;
      const index = cell.getAttribute('data-index');

      if (board[index] !== '' || !gameActive) return;

      board[index] = currentPlayer;
      cell.textContent = currentPlayer;
      checkResult();
    }

    function checkResult() {
      let roundWon = false;

      for (let condition of winConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
          roundWon = true;
          highlightWinnerCells([a, b, c]);
          break;
        }
      }

      if (roundWon) {
        statusText.textContent = `Player ${currentPlayer} wins! 🎉`;
        gameActive = false;
        return;
      }

      if (!board.includes('')) {
        statusText.textContent = "It's a draw! 🤝";
        gameActive = false;
        return;
      }

      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      statusText.textContent = `Player ${currentPlayer}'s turn`;
    }

    function highlightWinnerCells(indices) {
      indices.forEach(i => {
        cells[i].classList.add('winner');
      });
    }

    function resetGame() {
      board = ['', '', '', '', '', '', '', '', ''];
      gameActive = true;
      currentPlayer = 'X';
      statusText.textContent = "Player X's turn";
      cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('winner');
      });
    }

    cells.forEach(cell => cell.addEventListener('click', handleClick));

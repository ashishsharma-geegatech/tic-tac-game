import './index.css';
import { useState } from 'react'
import Board from './components/Board'
import Status from './components/Status'
import NewGameButton from './components/NewGameButton'

type Player = 'X' | 'O'

export type SquareValue = Player | null

export interface BoardProps {
  squares: SquareValue[]
  onClick: (index: number) => void
}

export interface StatusProps {
  status: string
}

export interface NewGameButtonProps {
  onClick: () => void
}

function calculateWinner(squares: SquareValue[]): Player | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

export default function App(): JSX.Element {
  const [history, setHistory] = useState<SquareValue[][]>([Array(9).fill(null)])
  const [xIsNext, setXIsNext] = useState(true)

  const currentSquares = history[history.length - 1]
  const winner = calculateWinner(currentSquares)
  const isDraw = !winner && currentSquares.every((square) => square !== null)
  const status = winner
    ? `Player ${winner} wins!`
    : isDraw
    ? "It's a draw!"
    : `Player ${xIsNext ? 'X' : 'O'} turn`

  const handleClick = (index: number): void => {
    const squares = currentSquares.slice()
    if (winner || squares[index]) {
      return
    }
    squares[index] = xIsNext ? 'X' : 'O'
    setHistory([...history, squares])
    setXIsNext(!xIsNext)
  }

  const handleNewGame = (): void => {
    setHistory([Array(9).fill(null)])
    setXIsNext(true)
  }

  return (
    <div className="game">
      <h1 className="game-title">Tic Tac Toe</h1>
      <div className="game-board">
        <Board squares={currentSquares} onClick={handleClick} />
      </div>
      <div className="game-info">
        <Status status={status} />
        <NewGameButton onClick={handleNewGame} />
      </div>
    </div>
  )
}

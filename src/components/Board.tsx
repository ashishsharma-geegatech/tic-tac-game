import type { SquareValue } from '../App'

export interface BoardProps {
  squares: SquareValue[]
  onClick: (index: number) => void
}

const Square: React.FC<{
  value: SquareValue
  onClick: () => void
  index: number
}> = ({ value, onClick, index }) => {
  return (
    <button
      className="square"
      data-testid={`cell-${index}`}
      onClick={onClick}
      disabled={value !== null}
    >
      {value}
    </button>
  )
}

export default function Board({ squares, onClick }: BoardProps): JSX.Element {
  return (
    <div className="board">
      {squares.map((square, index) => (
        <Square key={index} value={square} index={index} onClick={() => onClick(index)} />
      ))}
    </div>
  )
}

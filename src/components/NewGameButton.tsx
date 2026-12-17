export interface NewGameButtonProps {
  onClick: () => void
}

export default function NewGameButton({ onClick }: NewGameButtonProps): JSX.Element {
  return <button className="new-game" onClick={onClick}>New Game</button>
}
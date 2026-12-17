import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Tic Tac Toe Game', () => {
  beforeEach(() => {
    render(<App />);
  });

  it('renders the game board and status', () => {
    expect(screen.getByText(/Tic Tac Toe/i)).toBeInTheDocument();
    expect(screen.getByText(/Player X's turn/i)).toBeInTheDocument();
  });

  it('alternates turns between X and O', () => {
    const cell0 = screen.getByTestId('cell-0');
    const cell1 = screen.getByTestId('cell-1');

    fireEvent.click(cell0);
    expect(screen.getByText(/Player O's turn/i)).toBeInTheDocument();

    fireEvent.click(cell1);
    expect(screen.getByText(/Player X's turn/i)).toBeInTheDocument();
  });

  it('rejects clicks on occupied cells', () => {
    const cell0 = screen.getByTestId('cell-0');
    fireEvent.click(cell0);
    expect(cell0).toHaveTextContent('X');

    fireEvent.click(cell0);
    expect(screen.getByText(/Player O's turn/i)).toBeInTheDocument();
    expect(cell0).toHaveTextContent('X');
  });

  it('detects a win across a row', () => {
    fireEvent.click(screen.getByTestId('cell-0'));
    fireEvent.click(screen.getByTestId('cell-3'));
    fireEvent.click(screen.getByTestId('cell-1'));
    fireEvent.click(screen.getByTestId('cell-4'));
    fireEvent.click(screen.getByTestId('cell-2'));

    expect(screen.getByText(/Player X wins!/i)).toBeInTheDocument();
  });

  it('detects a win across a column', () => {
    fireEvent.click(screen.getByTestId('cell-0'));
    fireEvent.click(screen.getByTestId('cell-1'));
    fireEvent.click(screen.getByTestId('cell-3'));
    fireEvent.click(screen.getByTestId('cell-4'));
    fireEvent.click(screen.getByTestId('cell-6'));

    expect(screen.getByText(/Player X wins!/i)).toBeInTheDocument();
  });

  it('detects a win across a diagonal', () => {
    fireEvent.click(screen.getByTestId('cell-0'));
    fireEvent.click(screen.getByTestId('cell-1'));
    fireEvent.click(screen.getByTestId('cell-4'));
    fireEvent.click(screen.getByTestId('cell-2'));
    fireEvent.click(screen.getByTestId('cell-8'));

    expect(screen.getByText(/Player X wins!/i)).toBeInTheDocument();
  });

  it('detects a draw when board is full with no winner', () => {
    const moves = [0, 1, 2, 4, 5, 3, 6, 7, 8];
    moves.forEach((index) => {
      fireEvent.click(screen.getByTestId(`cell-${index}`));
    });

    expect(screen.getByText(/It's a draw!/i)).toBeInTheDocument();
  });

  it('resets the game on New Game', () => {
    fireEvent.click(screen.getByTestId('cell-0'));
    expect(screen.getByText(/Player O's turn/i)).toBeInTheDocument();

    fireEvent.click(screen.getByText(/New Game/i));
    expect(screen.getByText(/Player X's turn/i)).toBeInTheDocument();
    expect(screen.getByTestId('cell-0')).not.toHaveTextContent('X');
  });
});
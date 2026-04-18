import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddCard from './AddCard';

const mockTasks = [
  { id: '1', name: 'Task One', description: '' },
  { id: '2', name: 'Task Two', description: '' },
];

describe('AddCard (backlog type)', () => {
  it('shows Add card button initially', () => {
    render(<AddCard type="backlog" onAdd={jest.fn()} />);
    expect(screen.getByText('+ Add card')).toBeInTheDocument();
  });

  it('shows input and Submit button after clicking Add card', () => {
    render(<AddCard type="backlog" onAdd={jest.fn()} />);
    fireEvent.click(screen.getByText('+ Add card'));
    expect(screen.getByPlaceholderText('New task title...')).toBeInTheDocument();
    expect(screen.getByText('Submit')).toBeInTheDocument();
  });

  it('calls onAdd with the entered value on Submit click', () => {
    const onAdd = jest.fn();
    render(<AddCard type="backlog" onAdd={onAdd} />);
    fireEvent.click(screen.getByText('+ Add card'));
    const input = screen.getByPlaceholderText('New task title...');
    fireEvent.change(input, { target: { value: 'New task' } });
    fireEvent.click(screen.getByText('Submit'));
    expect(onAdd).toHaveBeenCalledWith('New task');
  });

  it('does not call onAdd when input is empty', () => {
    const onAdd = jest.fn();
    render(<AddCard type="backlog" onAdd={onAdd} />);
    fireEvent.click(screen.getByText('+ Add card'));
    fireEvent.click(screen.getByText('Submit'));
    expect(onAdd).not.toHaveBeenCalled();
  });
});

describe('AddCard (dropdown type)', () => {
  it('renders disabled Add card button when disabled=true', () => {
    render(
      <AddCard type="dropdown" sourceTasks={[]} onAdd={jest.fn()} disabled={true} />
    );
    const btn = screen.getByText('+ Add card');
    expect(btn).toBeDisabled();
  });

  it('renders enabled Add card button when not disabled', () => {
    render(
      <AddCard type="dropdown" sourceTasks={mockTasks} onAdd={jest.fn()} disabled={false} />
    );
    const btn = screen.getByText('+ Add card');
    expect(btn).not.toBeDisabled();
  });
});

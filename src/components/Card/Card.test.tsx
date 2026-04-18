import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Card from './Card';

const mockTask = { id: 'abc123', name: 'Test task', description: 'Some description' };

describe('Card', () => {
  it('renders task name', () => {
    render(
      <MemoryRouter>
        <Card task={mockTask} />
      </MemoryRouter>
    );
    expect(screen.getByText('Test task')).toBeInTheDocument();
  });

  it('renders a clickable button', () => {
    render(
      <MemoryRouter>
        <Card task={mockTask} />
      </MemoryRouter>
    );
    const btn = screen.getByRole('button');
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveTextContent('Test task');
  });
});

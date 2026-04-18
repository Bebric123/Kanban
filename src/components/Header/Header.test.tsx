import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from './Header';

describe('Header', () => {
  it('renders the board title', () => {
    render(<Header />);
    expect(screen.getByText('Awesome Kanban Board')).toBeInTheDocument();
  });

  it('opens dropdown menu on avatar click', () => {
    render(<Header />);
    expect(screen.queryByText('Profile')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText('Profile')).toBeInTheDocument();
    expect(screen.getByText('Log Out')).toBeInTheDocument();
  });

  it('closes dropdown menu on second avatar click', () => {
    render(<Header />);
    const btn = screen.getByRole('button');
    fireEvent.click(btn);
    expect(screen.getByText('Profile')).toBeInTheDocument();
    fireEvent.click(btn);
    expect(screen.queryByText('Profile')).not.toBeInTheDocument();
  });
});

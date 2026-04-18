import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  it('displays active tasks count', () => {
    render(<Footer activeTasks={3} finishedTasks={5} />);
    expect(screen.getByText('Active tasks: 3')).toBeInTheDocument();
  });

  it('displays finished tasks count', () => {
    render(<Footer activeTasks={3} finishedTasks={5} />);
    expect(screen.getByText('Finished tasks: 5')).toBeInTheDocument();
  });
});

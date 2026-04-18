import React from 'react';
import { BoardState, Task, ColumnId } from '../../types';
import Column from '../Column/Column';
import styles from './Board.module.css';

interface BoardProps {
  board: BoardState;
  onAddToBacklog: (name: string) => void;
  onMoveTask: (task: Task, toColumnId: ColumnId) => void;
}

const COLUMN_SOURCE_MAP: Record<string, ColumnId | null> = {
  backlog: null,
  ready: 'backlog',
  inProgress: 'ready',
  finished: 'inProgress',
};

const Board: React.FC<BoardProps> = ({ board, onAddToBacklog, onMoveTask }) => {
  const getSourceColumn = (toColumnId: ColumnId) => {
    const sourceId = COLUMN_SOURCE_MAP[toColumnId];
    if (!sourceId) return undefined;
    return board.find((col) => col.id === sourceId);
  };

  return (
    <main className={styles.board}>
      {board.map((column) => (
        <Column
          key={column.id}
          column={column}
          sourceColumn={getSourceColumn(column.id)}
          onAddFromBacklog={column.id === 'backlog' ? onAddToBacklog : undefined}
          onMoveTask={onMoveTask}
        />
      ))}
    </main>
  );
};

export default Board;

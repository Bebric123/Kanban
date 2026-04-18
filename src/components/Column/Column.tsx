import React from 'react';
import { Column as ColumnType, Task, ColumnId } from '../../types';
import Card from '../Card/Card';
import AddCard from '../AddCard/AddCard';
import styles from './Column.module.css';

interface ColumnProps {
  column: ColumnType;
  sourceColumn?: ColumnType;
  onAddFromBacklog?: (name: string) => void;
  onMoveTask?: (task: Task, toColumnId: ColumnId) => void;
}

const Column: React.FC<ColumnProps> = ({
  column,
  sourceColumn,
  onAddFromBacklog,
  onMoveTask,
}) => {
  const isBacklog = column.id === 'backlog';

  const handleDropdownAdd = (task: Task) => {
    if (onMoveTask) {
      onMoveTask(task, column.id);
    }
  };

  return (
    <section className={styles.column}>
      <h2 className={styles.columnTitle}>{column.title}</h2>
      <div className={styles.taskList}>
        {column.tasks.map((task) => (
          <Card key={task.id} task={task} />
        ))}
      </div>
      {isBacklog && onAddFromBacklog ? (
        <AddCard type="backlog" onAdd={onAddFromBacklog} />
      ) : (
        <AddCard
          type="dropdown"
          sourceTasks={sourceColumn ? sourceColumn.tasks : []}
          onAdd={handleDropdownAdd}
          disabled={!sourceColumn || sourceColumn.tasks.length === 0}
        />
      )}
    </section>
  );
};

export default Column;

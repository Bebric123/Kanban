import React, { useState } from 'react';
import { Task } from '../../types';
import styles from './AddCard.module.css';

interface AddCardBacklogProps {
  type: 'backlog';
  onAdd: (name: string) => void;
}

interface AddCardDropdownProps {
  type: 'dropdown';
  sourceTasks: Task[];
  onAdd: (task: Task) => void;
  disabled: boolean;
}

type AddCardProps = AddCardBacklogProps | AddCardDropdownProps;

const AddCard: React.FC<AddCardProps> = (props) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');

  if (props.type === 'backlog') {
    const handleSubmit = () => {
      if (inputValue.trim()) {
        props.onAdd(inputValue.trim());
        setInputValue('');
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') handleSubmit();
      if (e.key === 'Escape') {
        setIsOpen(false);
        setInputValue('');
      }
    };

    return (
      <div className={styles.addCard}>
        {isOpen && (
          <input
            className={styles.input}
            type="text"
            placeholder="New task title..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        )}
        {isOpen ? (
          <button className={styles.submitBtn} onClick={handleSubmit}>
            Submit
          </button>
        ) : (
          <button className={styles.addBtn} onClick={() => setIsOpen(true)}>
            + Add card
          </button>
        )}
      </div>
    );
  }

  const { sourceTasks, onAdd, disabled } = props;

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    if (!selectedId) return;
    const task = sourceTasks.find((t) => t.id === selectedId);
    if (task) {
      onAdd(task);
      setIsOpen(false);
    }
  };

  return (
    <div className={styles.addCard}>
      {isOpen && sourceTasks.length > 0 && (
        <select className={styles.select} defaultValue="" onChange={handleSelect} size={1} autoFocus>
          <option value="" disabled>Select a task...</option>
          {sourceTasks.map((task) => (
            <option key={task.id} value={task.id}>
              {task.name}
            </option>
          ))}
        </select>
      )}
      <button
        className={`${styles.addBtn} ${disabled ? styles.disabled : ''}`}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        disabled={disabled}
      >
        + Add card
      </button>
    </div>
  );
};

export default AddCard;

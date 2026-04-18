import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { BoardState } from '../../types';
import styles from './TaskPage.module.css';

interface TaskPageProps {
  board: BoardState;
  onUpdateDescription: (taskId: string, description: string) => void;
}

const TaskPage: React.FC<TaskPageProps> = ({ board, onUpdateDescription }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const allTasks = board.flatMap((col) => col.tasks);
  const task = allTasks.find((t) => t.id === id);

  const [editing, setEditing] = useState(false);
  const [descValue, setDescValue] = useState(task?.description ?? '');

  if (!task) {
    return (
      <div className={styles.notFound}>
        <p>Task not found.</p>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          Back to board
        </button>
      </div>
    );
  }

  const handleSave = () => {
    onUpdateDescription(task.id, descValue);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') {
      setDescValue(task.description);
      setEditing(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          className={styles.closeBtn}
          onClick={() => navigate('/')}
          aria-label="Close"
        >
          &#10005;
        </button>
        <h2 className={styles.taskName}>{task.name}</h2>
        <div className={styles.descriptionBlock}>
          {editing ? (
            <>
              <textarea
                className={styles.textarea}
                value={descValue}
                onChange={(e) => setDescValue(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={6}
                autoFocus
              />
              <div className={styles.editActions}>
                <button className={styles.saveBtn} onClick={handleSave}>
                  Save
                </button>
                <button
                  className={styles.cancelBtn}
                  onClick={() => {
                    setDescValue(task.description);
                    setEditing(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <p
              className={styles.description}
              onClick={() => {
                setDescValue(task.description);
                setEditing(true);
              }}
              title="Click to edit"
            >
              {task.description || 'This task has no description'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskPage;

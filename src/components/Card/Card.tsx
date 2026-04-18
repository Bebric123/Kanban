import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Task } from '../../types';
import styles from './Card.module.css';

interface CardProps {
  task: Task;
}

const Card: React.FC<CardProps> = ({ task }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className={styles.card}>
      <button className={styles.taskName} onClick={handleClick}>
        {task.name}
      </button>
    </div>
  );
};

export default Card;

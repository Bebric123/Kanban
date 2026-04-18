import React from 'react';
import styles from './Footer.module.css';

interface FooterProps {
  activeTasks: number;
  finishedTasks: number;
}

const Footer: React.FC<FooterProps> = ({ activeTasks, finishedTasks }) => {
  return (
    <footer className={styles.footer}>
      <div className={styles.stats}>
        <span className={styles.stat}>Active tasks: {activeTasks}</span>
        <span className={styles.stat}>Finished tasks: {finishedTasks}</span>
      </div>
      <span className={styles.copyright}>Kanban board by Student, 2026</span>
    </footer>
  );
};

export default Footer;

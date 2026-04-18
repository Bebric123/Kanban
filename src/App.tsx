import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BoardState, Task, ColumnId } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Board from './components/Board/Board';
import TaskPage from './pages/TaskPage/TaskPage';
import styles from './App.module.css';

const INITIAL_BOARD: BoardState = [
  {
    id: 'backlog',
    title: 'Backlog',
    tasks: [
      { id: '1', name: 'Main page – performance issues', description: '' },
      { id: '2', name: 'Main page bugfix', description: '' },
    ],
  },
  {
    id: 'ready',
    title: 'Ready',
    tasks: [],
  },
  {
    id: 'inProgress',
    title: 'In Progress',
    tasks: [],
  },
  {
    id: 'finished',
    title: 'Finished',
    tasks: [],
  },
];

const generateId = (): string =>
  Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

const App: React.FC = () => {
  const [board, setBoard] = useLocalStorage<BoardState>('kanban-board', INITIAL_BOARD);

  const handleAddToBacklog = (name: string) => {
    const newTask: Task = { id: generateId(), name, description: '' };
    setBoard(
      board.map((col) =>
        col.id === 'backlog' ? { ...col, tasks: [...col.tasks, newTask] } : col
      )
    );
  };

  const handleMoveTask = (task: Task, toColumnId: ColumnId) => {
    const sourceMap: Record<ColumnId, ColumnId | null> = {
      backlog: null,
      ready: 'backlog',
      inProgress: 'ready',
      finished: 'inProgress',
    };
    const fromColumnId = sourceMap[toColumnId];
    if (!fromColumnId) return;

    setBoard(
      board.map((col) => {
        if (col.id === fromColumnId) {
          return { ...col, tasks: col.tasks.filter((t) => t.id !== task.id) };
        }
        if (col.id === toColumnId) {
          return { ...col, tasks: [...col.tasks, task] };
        }
        return col;
      })
    );
  };

  const handleUpdateDescription = (taskId: string, description: string) => {
    setBoard(
      board.map((col) => ({
        ...col,
        tasks: col.tasks.map((t) =>
          t.id === taskId ? { ...t, description } : t
        ),
      }))
    );
  };

  const backlogColumn = board.find((col) => col.id === 'backlog');
  const finishedColumn = board.find((col) => col.id === 'finished');
  const activeTasks = backlogColumn?.tasks.length ?? 0;
  const finishedTasks = finishedColumn?.tasks.length ?? 0;

  return (
    <BrowserRouter>
      <div className={styles.app}>
        <Header />
        <Board
          board={board}
          onAddToBacklog={handleAddToBacklog}
          onMoveTask={handleMoveTask}
        />
        <Routes>
          <Route
            path="/tasks/:id"
            element={
              <TaskPage
                board={board}
                onUpdateDescription={handleUpdateDescription}
              />
            }
          />
        </Routes>
        <Footer activeTasks={activeTasks} finishedTasks={finishedTasks} />
      </div>
    </BrowserRouter>
  );
};

export default App;

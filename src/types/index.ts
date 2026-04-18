export interface Task {
  id: string;
  name: string;
  description: string;
}

export type ColumnId = 'backlog' | 'ready' | 'inProgress' | 'finished';

export interface Column {
  id: ColumnId;
  title: string;
  tasks: Task[];
}

export type BoardState = Column[];

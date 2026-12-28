import type { Task, TaskStatus } from './types.js';

export class TaskQueue {
  private tasks: Map<string, Task> = new Map();

  add(task: Task): void {
    this.tasks.set(task.id, task);
  }

  update(task: Task): void {
    this.tasks.set(task.id, task);
  }

  get(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  getReady(): Task[] {
    return [...this.tasks.values()].filter(t =>
      t.status === 'pending' &&
      t.dependencies.every(depId => {
        const dep = this.tasks.get(depId);
        return dep?.status === 'done';
      })
    );
  }

  hasPending(): boolean {
    return [...this.tasks.values()].some(
      t => t.status === 'pending' || t.status === 'running'
    );
  }

  size(): number {
    return this.tasks.size;
  }

  countByStatus(status: TaskStatus): number {
    return [...this.tasks.values()].filter(t => t.status === status).length;
  }

  getAll(): Task[] {
    return [...this.tasks.values()];
  }
}

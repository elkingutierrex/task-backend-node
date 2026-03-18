import { Task, CreateTaskDTO, UpdateTaskDTO } from '../models/task.model';
import { randomUUID } from 'crypto';

export interface ITaskRepository {
  findAll(): Promise<Task[]>;
  findById(id: string): Promise<Task | null>;
  create(task: CreateTaskDTO): Promise<Task>;
  update(id: string, task: UpdateTaskDTO): Promise<Task | null>;
  delete(id: string): Promise<boolean>;
}

export class InMemoryTaskRepository implements ITaskRepository {
  private tasks: Task[] = [];

  async findAll(): Promise<Task[]> {
    return this.tasks;
  }

  async findById(id: string): Promise<Task | null> {
    const task = this.tasks.find((t) => t.id === id);
    return task || null;
  }

  async create(data: CreateTaskDTO): Promise<Task> {
    const newTask: Task = {
      id: randomUUID(),
      title: data.title,
      description: data.description,
      completed: data.completed || false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.tasks.push(newTask);
    return newTask;
  }

  async update(id: string, data: UpdateTaskDTO): Promise<Task | null> {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    const updatedTask = {
      ...this.tasks[index],
      ...data,
      updatedAt: new Date(),
    };

    this.tasks[index] = updatedTask;
    return updatedTask;
  }

  async delete(id: string): Promise<boolean> {
    const index = this.tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;

    this.tasks.splice(index, 1);
    return true;
  }
}

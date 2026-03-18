import { Task, CreateTaskDTO, UpdateTaskDTO } from '../models/task.model';
import { ITaskRepository } from '../repositories/task.repository';

export class TaskService {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.findAll();
  }

  async getTaskById(id: string): Promise<Task | null> {
    return await this.taskRepository.findById(id);
  }

  async createTask(data: CreateTaskDTO): Promise<Task> {
    // Basic validation can be added here or in a middleware layer
    if (!data.title) {
        throw new Error("Title is required");
    }
    return await this.taskRepository.create(data);
  }

  async updateTask(id: string, data: UpdateTaskDTO): Promise<Task | null> {
    return await this.taskRepository.update(id, data);
  }

  async deleteTask(id: string): Promise<boolean> {
    return await this.taskRepository.delete(id);
  }
}

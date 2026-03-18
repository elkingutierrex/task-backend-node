import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';
import { CreateTaskDTO, UpdateTaskDTO } from '../models/task.model';

export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  getAllTasks = async (req: Request, res: Response): Promise<void> => {
    try {
      const tasks = await this.taskService.getAllTasks();
      res.status(200).json(tasks);
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };

  getTaskById = async (req: Request, res: Response): Promise<void> => {
    try {
      const task = await this.taskService.getTaskById(req.params.id as string);
      if (!task) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }
      res.status(200).json(task);
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };

  createTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const taskData: CreateTaskDTO = req.body;
      const newTask = await this.taskService.createTask(taskData);
      res.status(201).json(newTask);
    } catch (error: any) {
      res.status(400).json({ error: error.message || 'Bad Request' });
    }
  };

  updateTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const taskData: UpdateTaskDTO = req.body;
      const updatedTask = await this.taskService.updateTask(req.params.id as string, taskData);
      
      if (!updatedTask) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }
      res.status(200).json(updatedTask);
    } catch (error: any) {
      res.status(400).json({ error: error.message || 'Bad Request' });
    }
  };

  deleteTask = async (req: Request, res: Response): Promise<void> => {
    try {
      const success = await this.taskService.deleteTask(req.params.id as string);
      if (!success) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  };
}

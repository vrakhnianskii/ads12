import { Request, Response } from 'express';
import { AppDataSource } from '../db';
import { Project } from '../entities/Project';
import { AppError } from '../middleware/errorHandler';

export class ProjectController {
  private projectRepository = AppDataSource.getRepository(Project);

  async getAll(req: Request, res: Response) {
    const { userId } = req.query;
    const where = userId ? { userId: parseInt(userId as string) } : {};
    
    const projects = await this.projectRepository.find({
      where,
      order: { createdAt: 'DESC' }
    });
    res.json(projects);
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['reports', 'notes']
    });

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    res.json(project);
  }

  async create(req: Request, res: Response) {
    const project = this.projectRepository.create(req.body);
    const savedProject = await this.projectRepository.save(project);
    res.status(201).json(savedProject);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const project = await this.projectRepository.findOne({ where: { id } });

    if (!project) {
      throw new AppError('Project not found', 404);
    }

    this.projectRepository.merge(project, req.body);
    const updatedProject = await this.projectRepository.save(project);
    res.json(updatedProject);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.projectRepository.delete(id);

    if (result.affected === 0) {
      throw new AppError('Project not found', 404);
    }

    res.status(204).send();
  }
}

import { Request, Response } from 'express';
import { AppDataSource } from '../db';
import { User } from '../entities/User';
import { AppError } from '../middleware/errorHandler';

export class UserController {
  private userRepository = AppDataSource.getRepository(User);

  async getAll(req: Request, res: Response) {
    const users = await this.userRepository.find({
      select: ['id', 'email', 'name', 'role', 'avatar', 'theme', 'language', 'notificationsEnabled', 'createdAt', 'updatedAt']
    });
    res.json(users);
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const user = await this.userRepository.findOne({
      where: { id: parseInt(id) },
      select: ['id', 'email', 'name', 'role', 'avatar', 'theme', 'language', 'notificationsEnabled', 'createdAt', 'updatedAt']
    });

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.json(user);
  }

  async create(req: Request, res: Response) {
    const user = this.userRepository.create(req.body);
    const savedUser = await this.userRepository.save(user);
    res.status(201).json(savedUser);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const user = await this.userRepository.findOne({ where: { id: parseInt(id) } });

    if (!user) {
      throw new AppError('User not found', 404);
    }

    this.userRepository.merge(user, req.body);
    const updatedUser = await this.userRepository.save(user);
    res.json(updatedUser);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.userRepository.delete(parseInt(id));

    if (result.affected === 0) {
      throw new AppError('User not found', 404);
    }

    res.status(204).send();
  }
}

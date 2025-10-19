import { Request, Response } from 'express';
import { AppDataSource } from '../db';
import { AdAccount } from '../entities/AdAccount';
import { AppError } from '../middleware/errorHandler';

export class AdAccountController {
  private adAccountRepository = AppDataSource.getRepository(AdAccount);

  async getAll(req: Request, res: Response) {
    const { userId } = req.query;
    const where = userId ? { userId: parseInt(userId as string) } : {};
    
    const accounts = await this.adAccountRepository.find({
      where,
      order: { createdAt: 'DESC' }
    });
    res.json(accounts);
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const account = await this.adAccountRepository.findOne({
      where: { id }
    });

    if (!account) {
      throw new AppError('Ad account not found', 404);
    }

    res.json(account);
  }

  async create(req: Request, res: Response) {
    const account = this.adAccountRepository.create(req.body);
    const savedAccount = await this.adAccountRepository.save(account);
    res.status(201).json(savedAccount);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const account = await this.adAccountRepository.findOne({ where: { id } });

    if (!account) {
      throw new AppError('Ad account not found', 404);
    }

    this.adAccountRepository.merge(account, req.body);
    const updatedAccount = await this.adAccountRepository.save(account);
    res.json(updatedAccount);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.adAccountRepository.delete(id);

    if (result.affected === 0) {
      throw new AppError('Ad account not found', 404);
    }

    res.status(204).send();
  }
}

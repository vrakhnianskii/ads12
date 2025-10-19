import { Request, Response } from 'express';
import { AppDataSource } from '../db';
import { Report } from '../entities/Report';
import { AppError } from '../middleware/errorHandler';

export class ReportController {
  private reportRepository = AppDataSource.getRepository(Report);

  async getAll(req: Request, res: Response) {
    const { projectId } = req.query;
    const where = projectId ? { projectId: projectId as string } : {};
    
    const reports = await this.reportRepository.find({
      where,
      order: { createdAt: 'DESC' }
    });
    res.json(reports);
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const report = await this.reportRepository.findOne({
      where: { id }
    });

    if (!report) {
      throw new AppError('Report not found', 404);
    }

    res.json(report);
  }

  async create(req: Request, res: Response) {
    const report = this.reportRepository.create(req.body);
    const savedReport = await this.reportRepository.save(report);
    res.status(201).json(savedReport);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const report = await this.reportRepository.findOne({ where: { id } });

    if (!report) {
      throw new AppError('Report not found', 404);
    }

    this.reportRepository.merge(report, req.body);
    const updatedReport = await this.reportRepository.save(report);
    res.json(updatedReport);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.reportRepository.delete(id);

    if (result.affected === 0) {
      throw new AppError('Report not found', 404);
    }

    res.status(204).send();
  }
}

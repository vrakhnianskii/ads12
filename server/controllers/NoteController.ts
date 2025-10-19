import { Request, Response } from 'express';
import { AppDataSource } from '../db';
import { Note } from '../entities/Note';
import { AppError } from '../middleware/errorHandler';

export class NoteController {
  private noteRepository = AppDataSource.getRepository(Note);

  async getAll(req: Request, res: Response) {
    const { projectId, userId, type, status } = req.query;
    const where: any = {};
    
    if (projectId) where.projectId = projectId as string;
    if (userId) where.userId = parseInt(userId as string);
    if (type) where.type = type as string;
    if (status) where.status = status as string;
    
    const notes = await this.noteRepository.find({
      where,
      order: { createdAt: 'DESC' }
    });
    res.json(notes);
  }

  async getById(req: Request, res: Response) {
    const { id } = req.params;
    const note = await this.noteRepository.findOne({
      where: { id }
    });

    if (!note) {
      throw new AppError('Note not found', 404);
    }

    res.json(note);
  }

  async create(req: Request, res: Response) {
    const note = this.noteRepository.create(req.body);
    const savedNote = await this.noteRepository.save(note);
    res.status(201).json(savedNote);
  }

  async update(req: Request, res: Response) {
    const { id } = req.params;
    const note = await this.noteRepository.findOne({ where: { id } });

    if (!note) {
      throw new AppError('Note not found', 404);
    }

    this.noteRepository.merge(note, req.body);
    const updatedNote = await this.noteRepository.save(note);
    res.json(updatedNote);
  }

  async delete(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.noteRepository.delete(id);

    if (result.affected === 0) {
      throw new AppError('Note not found', 404);
    }

    res.status(204).send();
  }
}

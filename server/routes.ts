import type { Express } from "express";
import { createServer, type Server } from "http";
import { UserController } from "./controllers/UserController";
import { ProjectController } from "./controllers/ProjectController";
import { ReportController } from "./controllers/ReportController";
import { NoteController } from "./controllers/NoteController";
import { AdAccountController } from "./controllers/AdAccountController";
import { errorHandler, asyncHandler } from "./middleware/errorHandler";
import { validateRequest } from "./middleware/validateRequest";
import { 
  createUserSchema, 
  updateUserSchema, 
  createProjectSchema, 
  updateProjectSchema,
  createNoteSchema,
  updateNoteSchema,
  createReportSchema,
  updateReportSchema,
  createAdAccountSchema,
  updateAdAccountSchema
} from "./validation/schemas";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize controllers
  const userController = new UserController();
  const projectController = new ProjectController();
  const reportController = new ReportController();
  const noteController = new NoteController();
  const adAccountController = new AdAccountController();

  // User routes
  app.get('/api/users', asyncHandler(userController.getAll.bind(userController)));
  app.get('/api/users/:id', asyncHandler(userController.getById.bind(userController)));
  app.post('/api/users', validateRequest(createUserSchema), asyncHandler(userController.create.bind(userController)));
  app.put('/api/users/:id', validateRequest(updateUserSchema), asyncHandler(userController.update.bind(userController)));
  app.delete('/api/users/:id', asyncHandler(userController.delete.bind(userController)));

  // Project routes
  app.get('/api/projects', asyncHandler(projectController.getAll.bind(projectController)));
  app.get('/api/projects/:id', asyncHandler(projectController.getById.bind(projectController)));
  app.post('/api/projects', validateRequest(createProjectSchema), asyncHandler(projectController.create.bind(projectController)));
  app.put('/api/projects/:id', validateRequest(updateProjectSchema), asyncHandler(projectController.update.bind(projectController)));
  app.delete('/api/projects/:id', asyncHandler(projectController.delete.bind(projectController)));

  // Report routes
  app.get('/api/reports', asyncHandler(reportController.getAll.bind(reportController)));
  app.get('/api/reports/:id', asyncHandler(reportController.getById.bind(reportController)));
  app.post('/api/reports', validateRequest(createReportSchema), asyncHandler(reportController.create.bind(reportController)));
  app.put('/api/reports/:id', validateRequest(updateReportSchema), asyncHandler(reportController.update.bind(reportController)));
  app.delete('/api/reports/:id', asyncHandler(reportController.delete.bind(reportController)));

  // Note routes
  app.get('/api/notes', asyncHandler(noteController.getAll.bind(noteController)));
  app.get('/api/notes/:id', asyncHandler(noteController.getById.bind(noteController)));
  app.post('/api/notes', validateRequest(createNoteSchema), asyncHandler(noteController.create.bind(noteController)));
  app.put('/api/notes/:id', validateRequest(updateNoteSchema), asyncHandler(noteController.update.bind(noteController)));
  app.delete('/api/notes/:id', asyncHandler(noteController.delete.bind(noteController)));

  // Ad Account routes
  app.get('/api/ad-accounts', asyncHandler(adAccountController.getAll.bind(adAccountController)));
  app.get('/api/ad-accounts/:id', asyncHandler(adAccountController.getById.bind(adAccountController)));
  app.post('/api/ad-accounts', validateRequest(createAdAccountSchema), asyncHandler(adAccountController.create.bind(adAccountController)));
  app.put('/api/ad-accounts/:id', validateRequest(updateAdAccountSchema), asyncHandler(adAccountController.update.bind(adAccountController)));
  app.delete('/api/ad-accounts/:id', asyncHandler(adAccountController.delete.bind(adAccountController)));

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Error handling middleware (must be last)
  app.use(errorHandler);

  const httpServer = createServer(app);
  return httpServer;
}

import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertServiceSchema, insertProjectSchema, insertMilestoneSchema, insertMessageSchema, insertReviewSchema } from "@shared/schema";
import { paypalClient } from "./paypal";
import { OrdersController } from "@paypal/paypal-server-sdk";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // ============ AUTH ROUTES ============
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUserById(userId);
      res.json(user);
    } catch (error: any) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // ============ PROFILE ROUTES ============
  app.patch("/api/profile", isAuthenticated, async (req: any, res: Response) => {
    const userId = req.user.claims.sub;
    try {
      const { firstName, lastName, bio, role, skills } = req.body;
      const updated = await storage.updateUser(userId, {
        firstName,
        lastName,
        bio,
        role,
        skills,
      });
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ SERVICES ROUTES ============
  app.get("/api/services", async (req: any, res: Response) => {
    try {
      const { category } = req.query;
      const services = await storage.getServices(category as string);
      res.json(services);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/services/recent", async (req: any, res: Response) => {
    try {
      const services = await storage.getRecentServices(10);
      res.json(services);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/services/:id", async (req: any, res: Response) => {
    try {
      const service = await storage.getServiceById(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      res.json(service);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/services", isAuthenticated, async (req: any, res: Response) => {
    try {
      const validated = insertServiceSchema.parse({
        ...req.body,
        providerId: req.user.claims.sub,
      });
      const service = await storage.createService(validated);
      res.status(201).json(service);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/services/:id", isAuthenticated, async (req: any, res: Response) => {
    try {
      const service = await storage.getServiceById(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      if (service.providerId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Forbidden" });
      }
      const updated = await storage.updateService(req.params.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/services/:id", isAuthenticated, async (req: any, res: Response) => {
    try {
      const service = await storage.getServiceById(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      if (service.providerId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Forbidden" });
      }
      await storage.deleteService(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ PROJECTS ROUTES ============
  app.get("/api/projects", isAuthenticated, async (req: any, res: Response) => {
    try {
      const projects = await storage.getProjects(req.user.claims.sub);
      res.json(projects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/projects/:id", isAuthenticated, async (req: any, res: Response) => {
    try {
      const project = await storage.getProjectById(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      if (project.clientId !== req.user.claims.sub && project.developerId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Forbidden" });
      }
      res.json(project);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/projects", isAuthenticated, async (req: any, res: Response) => {
    try {
      const validated = insertProjectSchema.parse({
        ...req.body,
        clientId: req.user.claims.sub,
        escrowAmount: req.body.totalAmount,
      });
      const project = await storage.createProject(validated);
      res.status(201).json(project);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/projects/:id", isAuthenticated, async (req: any, res: Response) => {
    try {
      const project = await storage.getProjectById(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      if (project.clientId !== req.user.claims.sub && project.developerId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Forbidden" });
      }
      const updated = await storage.updateProject(req.params.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ MILESTONES ROUTES ============
  app.get("/api/projects/:projectId/milestones", isAuthenticated, async (req: any, res: Response) => {
    try {
      const project = await storage.getProjectById(req.params.projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      if (project.clientId !== req.user.claims.sub && project.developerId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Forbidden" });
      }
      const milestones = await storage.getMilestonesByProject(req.params.projectId);
      res.json(milestones);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/projects/:projectId/milestones", isAuthenticated, async (req: any, res: Response) => {
    try {
      const project = await storage.getProjectById(req.params.projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      if (project.clientId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Only client can create milestones" });
      }
      const validated = insertMilestoneSchema.parse({
        ...req.body,
        projectId: req.params.projectId,
      });
      const milestone = await storage.createMilestone(validated);
      res.status(201).json(milestone);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.patch("/api/milestones/:id", isAuthenticated, async (req: any, res: Response) => {
    try {
      const updated = await storage.updateMilestone(req.params.id, req.body);
      res.json(updated);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ MESSAGES ROUTES ============
  app.get("/api/messages/conversations", isAuthenticated, async (req: any, res: Response) => {
    try {
      const conversations = await storage.getConversations(req.user.claims.sub);
      res.json(conversations);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/messages/:projectId", isAuthenticated, async (req: any, res: Response) => {
    try {
      const project = await storage.getProjectById(req.params.projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      if (project.clientId !== req.user.claims.sub && project.developerId !== req.user.claims.sub) {
        return res.status(403).json({ error: "Forbidden" });
      }
      const messages = await storage.getMessagesByProject(req.params.projectId);
      await storage.markMessagesAsRead(req.params.projectId, req.user.claims.sub);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/messages", isAuthenticated, async (req: any, res: Response) => {
    try {
      const validated = insertMessageSchema.parse({
        ...req.body,
        senderId: req.user.claims.sub,
      });
      const message = await storage.createMessage(validated);
      res.status(201).json(message);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // ============ TRANSACTIONS ROUTES ============
  app.get("/api/transactions", isAuthenticated, async (req: any, res: Response) => {
    try {
      const transactions = await storage.getTransactionsByUser(req.user.claims.sub);
      res.json(transactions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // ============ PAYPAL ROUTES ============
  app.post("/api/paypal/create-order", isAuthenticated, async (req: any, res: Response) => {
    try {
      const { amount, projectId } = req.body;
      
      const ordersController = new OrdersController(paypalClient);
      const collect = {
        body: {
          intent: "CAPTURE" as const,
          purchaseUnits: [
            {
              amount: {
                currencyCode: "USD" as const,
                value: amount.toString(),
              },
              referenceId: projectId,
            },
          ],
        },
      };

      const { body } = await ordersController.ordersCreate(collect);
      
      await storage.createTransaction({
        userId: req.user.claims.sub,
        projectId,
        type: "deposit",
        amount,
        paypalOrderId: body.id,
        status: "pending",
        description: "PayPal deposit",
      });

      res.json({ orderId: body.id });
    } catch (error: any) {
      console.error("PayPal Create Order Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/paypal/capture-order", isAuthenticated, async (req: any, res: Response) => {
    try {
      const { orderId, projectId } = req.body;
      
      const ordersController = new OrdersController(paypalClient);
      const collect = {
        id: orderId,
      };

      const { body } = await ordersController.ordersCapture(collect);
      
      if (body.status === "COMPLETED") {
        const captureId = body.purchaseUnits?.[0]?.payments?.captures?.[0]?.id;
        const amount = body.purchaseUnits?.[0]?.amount?.value;

        await storage.createTransaction({
          userId: req.user.claims.sub,
          projectId,
          type: "escrow_hold",
          amount,
          paypalOrderId: orderId,
          paypalCaptureId: captureId,
          status: "completed",
          description: "Payment captured and held in escrow",
        });

        const project = await storage.getProjectById(projectId);
        if (project) {
          await storage.updateProject(projectId, {
            status: "active",
            startDate: new Date(),
          });
        }

        res.json({ success: true, captureId });
      } else {
        res.status(400).json({ error: "Payment not completed" });
      }
    } catch (error: any) {
      console.error("PayPal Capture Order Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/paypal/release-milestone", isAuthenticated, async (req: any, res: Response) => {
    try {
      const { milestoneId } = req.body;
      
      const milestone = await storage.updateMilestone(milestoneId, {
        status: "paid",
        paidAt: new Date(),
      });

      if (milestone) {
        const project = await storage.getProjectById(milestone.projectId);
        if (project) {
          await storage.createTransaction({
            userId: project.developerId,
            projectId: project.id,
            milestoneId,
            type: "milestone_payment",
            amount: milestone.amount,
            status: "completed",
            description: `Milestone payment: ${milestone.title}`,
          });

          const currentBalance = Number(project.developerId);
          const developer = await storage.getUserById(project.developerId);
          if (developer) {
            const newBalance = Number(developer.balance || 0) + Number(milestone.amount);
            await storage.updateUser(developer.id, {
              balance: newBalance.toString(),
            });
          }
        }
      }

      res.json({ success: true });
    } catch (error: any) {
      console.error("Release Milestone Error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // ============ REVIEWS ROUTES ============
  app.get("/api/services/:serviceId/reviews", async (req: any, res: Response) => {
    try {
      const reviews = await storage.getReviewsByService(req.params.serviceId);
      res.json(reviews);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/reviews", isAuthenticated, async (req: any, res: Response) => {
    try {
      const validated = insertReviewSchema.parse({
        ...req.body,
        reviewerId: req.user.claims.sub,
      });
      const review = await storage.createReview(validated);
      res.status(201).json(review);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

import { db } from "./db";
import { eq, and, or, desc } from "drizzle-orm";
import type {
  User,
  UpsertUser,
  Service,
  InsertService,
  Project,
  InsertProject,
  Milestone,
  InsertMilestone,
  Message,
  InsertMessage,
  Review,
  InsertReview,
  Transaction,
} from "@shared/schema";
import {
  users,
  services,
  projects,
  milestones,
  messages,
  reviews,
  transactions,
} from "@shared/schema";

export interface IStorage {
  // Users
  upsertUser(user: UpsertUser): Promise<User>;
  getUserById(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  updateUser(id: string, data: Partial<User>): Promise<User | undefined>;

  // Services
  createService(service: InsertService): Promise<Service>;
  getServices(category?: string): Promise<Service[]>;
  getServiceById(id: string): Promise<Service | undefined>;
  getRecentServices(limit: number): Promise<Service[]>;
  updateService(id: string, data: Partial<Service>): Promise<Service | undefined>;
  deleteService(id: string): Promise<void>;

  // Projects
  createProject(project: InsertProject): Promise<Project>;
  getProjects(userId: string): Promise<Project[]>;
  getProjectById(id: string): Promise<Project | undefined>;
  updateProject(id: string, data: Partial<Project>): Promise<Project | undefined>;

  // Milestones
  createMilestone(milestone: InsertMilestone): Promise<Milestone>;
  getMilestonesByProject(projectId: string): Promise<Milestone[]>;
  updateMilestone(id: string, data: Partial<Milestone>): Promise<Milestone | undefined>;

  // Messages
  createMessage(message: InsertMessage): Promise<Message>;
  getMessagesByProject(projectId: string): Promise<Message[]>;
  getConversations(userId: string): Promise<any[]>;
  markMessagesAsRead(projectId: string, userId: string): Promise<void>;

  // Reviews
  createReview(review: InsertReview): Promise<Review>;
  getReviewsByService(serviceId: string): Promise<Review[]>;
  getReviewsByUser(userId: string): Promise<Review[]>;

  // Transactions
  createTransaction(transaction: any): Promise<Transaction>;
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
  updateTransaction(id: string, data: Partial<Transaction>): Promise<Transaction | undefined>;
}

export class DBStorage implements IStorage {
  // Users
  async upsertUser(user: UpsertUser): Promise<User> {
    const existing = user.id ? await this.getUserById(user.id) : undefined;
    
    if (existing) {
      const [updated] = await db
        .update(users)
        .set({ ...user, updatedAt: new Date() })
        .where(eq(users.id, user.id!))
        .returning();
      return updated;
    }
    
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async updateUser(id: string, data: Partial<User>): Promise<User | undefined> {
    const [updated] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updated;
  }

  // Services
  async createService(service: InsertService): Promise<Service> {
    const [newService] = await db.insert(services).values(service).returning();
    return newService;
  }

  async getServices(category?: string): Promise<Service[]> {
    if (category) {
      return await db
        .select()
        .from(services)
        .where(and(eq(services.category, category as any), eq(services.isActive, true)))
        .orderBy(desc(services.rating));
    }
    return await db
      .select()
      .from(services)
      .where(eq(services.isActive, true))
      .orderBy(desc(services.rating));
  }

  async getServiceById(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async getRecentServices(limit: number): Promise<Service[]> {
    return await db
      .select()
      .from(services)
      .where(eq(services.isActive, true))
      .orderBy(desc(services.createdAt))
      .limit(limit);
  }

  async updateService(id: string, data: Partial<Service>): Promise<Service | undefined> {
    const [updated] = await db
      .update(services)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(services.id, id))
      .returning();
    return updated;
  }

  async deleteService(id: string): Promise<void> {
    await db.delete(services).where(eq(services.id, id));
  }

  // Projects
  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }

  async getProjects(userId: string): Promise<Project[]> {
    return await db
      .select()
      .from(projects)
      .where(or(eq(projects.clientId, userId), eq(projects.developerId, userId)))
      .orderBy(desc(projects.createdAt));
  }

  async getProjectById(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async updateProject(id: string, data: Partial<Project>): Promise<Project | undefined> {
    const [updated] = await db
      .update(projects)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updated;
  }

  // Milestones
  async createMilestone(milestone: InsertMilestone): Promise<Milestone> {
    const [newMilestone] = await db.insert(milestones).values(milestone).returning();
    return newMilestone;
  }

  async getMilestonesByProject(projectId: string): Promise<Milestone[]> {
    return await db
      .select()
      .from(milestones)
      .where(eq(milestones.projectId, projectId))
      .orderBy(milestones.order);
  }

  async updateMilestone(id: string, data: Partial<Milestone>): Promise<Milestone | undefined> {
    const [updated] = await db
      .update(milestones)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(milestones.id, id))
      .returning();
    return updated;
  }

  // Messages
  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  async getMessagesByProject(projectId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.projectId, projectId))
      .orderBy(messages.createdAt);
  }

  async getConversations(userId: string): Promise<any[]> {
    // Get all projects where user is involved
    const userProjects = await db
      .select()
      .from(projects)
      .where(or(eq(projects.clientId, userId), eq(projects.developerId, userId)));

    const conversations = await Promise.all(
      userProjects.map(async (project) => {
        const otherUserId = project.clientId === userId ? project.developerId : project.clientId;
        const otherUser = await this.getUserById(otherUserId);
        
        const projectMessages = await this.getMessagesByProject(project.id);
        const lastMessage = projectMessages[projectMessages.length - 1];
        const unreadCount = projectMessages.filter(
          m => m.recipientId === userId && !m.isRead
        ).length;

        return {
          id: project.id,
          projectId: project.id,
          projectTitle: project.title,
          otherUser,
          lastMessage: lastMessage?.content || '',
          lastMessageAt: lastMessage?.createdAt,
          unreadCount,
        };
      })
    );

    return conversations.filter(c => c.otherUser).sort((a, b) => {
      const dateA = a.lastMessageAt ? new Date(a.lastMessageAt).getTime() : 0;
      const dateB = b.lastMessageAt ? new Date(b.lastMessageAt).getTime() : 0;
      return dateB - dateA;
    });
  }

  async markMessagesAsRead(projectId: string, userId: string): Promise<void> {
    await db
      .update(messages)
      .set({ isRead: true })
      .where(and(eq(messages.projectId, projectId), eq(messages.recipientId, userId)));
  }

  // Reviews
  async createReview(review: InsertReview): Promise<Review> {
    const [newReview] = await db.insert(reviews).values(review).returning();
    return newReview;
  }

  async getReviewsByService(serviceId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.serviceId, serviceId))
      .orderBy(desc(reviews.createdAt));
  }

  async getReviewsByUser(userId: string): Promise<Review[]> {
    return await db
      .select()
      .from(reviews)
      .where(eq(reviews.revieweeId, userId))
      .orderBy(desc(reviews.createdAt));
  }

  // Transactions
  async createTransaction(transaction: any): Promise<Transaction> {
    const [newTransaction] = await db.insert(transactions).values(transaction).returning();
    return newTransaction;
  }

  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async updateTransaction(id: string, data: Partial<Transaction>): Promise<Transaction | undefined> {
    const [updated] = await db
      .update(transactions)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(transactions.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DBStorage();

import { type User, type InsertUser, type ListingAgreement, type InsertListingAgreement } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Listing Agreement CRUD
  createListingAgreement(agreement: InsertListingAgreement): Promise<ListingAgreement>;
  getListingAgreement(id: string): Promise<ListingAgreement | undefined>;
  updateListingAgreement(id: string, agreement: Partial<InsertListingAgreement>): Promise<ListingAgreement | undefined>;
  getAllListingAgreements(): Promise<ListingAgreement[]>;
  deleteListingAgreement(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private listingAgreements: Map<string, ListingAgreement>;

  constructor() {
    this.users = new Map();
    this.listingAgreements = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createListingAgreement(agreement: InsertListingAgreement): Promise<ListingAgreement> {
    const id = randomUUID();
    const createdAt = new Date().toISOString().split('T')[0];
    const listingAgreement: ListingAgreement = { 
      ...agreement, 
      id, 
      createdAt,
      // Convert string dates to proper date format
      signedDate: agreement.signedDate || "",
      signInstallDate: agreement.signInstallDate || "",
      photographerDate: agreement.photographerDate || "",
      comingSoonDate: agreement.comingSoonDate || "",
      cancellationDate: agreement.cancellationDate || "",
      // Ensure null fields are properly typed - convert undefined to null for schema compatibility
      primaryAgentId: agreement.primaryAgentId || null,
      agentAssistant: agreement.agentAssistant || null,
      secondAgentFirstName: agreement.secondAgentFirstName || null,
      secondAgentLastName: agreement.secondAgentLastName || null,
      secondAgentSplitAmount: agreement.secondAgentSplitAmount || null,
      transactionCoordinatorId: agreement.transactionCoordinatorId || "",
      goesBy: agreement.goesBy || null,
      entityName: agreement.entityName || null,
      coachName: agreement.coachName || "",
      coachPercentage: agreement.coachPercentage || null,
      hasSecondSeller: agreement.hasSecondSeller ?? false,
      vacant: agreement.vacant ?? false,
      additionalEmails: (agreement.additionalEmails as string[]) || null,
    };
    this.listingAgreements.set(id, listingAgreement);
    return listingAgreement;
  }

  async getListingAgreement(id: string): Promise<ListingAgreement | undefined> {
    return this.listingAgreements.get(id);
  }

  async updateListingAgreement(id: string, agreement: Partial<InsertListingAgreement>): Promise<ListingAgreement | undefined> {
    const existing = this.listingAgreements.get(id);
    if (!existing) return undefined;
    
    const updated: ListingAgreement = { 
      ...existing, 
      ...agreement,
      // Ensure additionalEmails is properly typed
      additionalEmails: Array.isArray(agreement.additionalEmails) ? agreement.additionalEmails as string[] : existing.additionalEmails 
    };
    this.listingAgreements.set(id, updated);
    return updated;
  }

  async getAllListingAgreements(): Promise<ListingAgreement[]> {
    return Array.from(this.listingAgreements.values());
  }

  async deleteListingAgreement(id: string): Promise<boolean> {
    return this.listingAgreements.delete(id);
  }
}

export const storage = new MemStorage();

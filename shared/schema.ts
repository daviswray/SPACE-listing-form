import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, date, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const listingAgreements = pgTable("listing_agreements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  // Contact Info
  leadFirstName: text("lead_first_name").notNull(),
  leadLastName: text("lead_last_name").notNull(),
  leadEmail: text("lead_email").notNull(),
  leadPhone: text("lead_phone").notNull(),
  primaryAgentId: text("primary_agent_id").default(""),
  agentAssistant: text("agent_assistant").default(""),
  secondAgentFirstName: text("second_agent_first_name").default(""),
  secondAgentLastName: text("second_agent_last_name").default(""),
  secondAgentSplitAmount: decimal("second_agent_split_amount", { precision: 5, scale: 2 }).default("0"),
  transactionCoordinatorId: text("transaction_coordinator_id").notNull(),
  goesBy: text("goes_by").default(""),
  entityName: text("entity_name").default(""),
  coachName: text("coach_name").notNull(),
  coachPercentage: decimal("coach_percentage", { precision: 5, scale: 2 }).default("0"),
  
  // Second Seller Info
  hasSecondSeller: boolean("has_second_seller").default(false),
  secondSellerFirstName: text("second_seller_first_name").default(""),
  secondSellerLastName: text("second_seller_last_name").default(""),
  secondSellerPhone: text("second_seller_phone").default(""),
  secondSellerEmail: text("second_seller_email").default(""),
  additionalEmails: jsonb("additional_emails").$type<string[]>(),
  
  // Property Info
  postalCode: text("postal_code").default(""),
  propertyAddress: text("property_address").default(""),
  propertyCity: text("property_city").default(""),
  propertyState: text("property_state").default(""),
  propertyType: text("property_type").default(""),
  vacant: boolean("vacant").default(false),
  yearBuilt: text("year_built").default(""),
  gateCode: text("gate_code").default(""),
  mechanicalBoxCode: text("mechanical_box_code").default(""),
  doorCode: text("door_code").default(""),
  mlsNumber: text("mls_number").default(""),
  
  // SkySlope Integration Fields
  // Address/Property (Required for SkySlope)
  streetNo: text("street_no").default(""),
  streetName: text("street_name").default(""),
  
  // People (Required for SkySlope)
  sellerFirstName: text("seller_first_name").default(""),
  sellerLastName: text("seller_last_name").default(""),
  listingAgentName: text("listing_agent_name").default(""),
  
  // Listing/Office (Required for SkySlope)
  listPrice: decimal("list_price", { precision: 12, scale: 2 }).default("0"),
  office: text("office").default(""),
  listingType: text("listing_type").default(""),
  source: text("source").default(""),
  
  // Dates & Commission (Required for SkySlope)
  listingDate: date("listing_date"),
  expirationDate: date("expiration_date"),
  listingCommission: decimal("listing_commission", { precision: 5, scale: 2 }).default("0"),
  
  // Additional Commission Breakdown (Custom for SkySlope)
  additionalCommissionBreakdown: text("additional_commission_breakdown").default(""),
  
  // Dates
  signedDate: date("signed_date").notNull(),
  signInstallDate: date("sign_install_date").default(""),
  photographerDate: date("photographer_date").default(""),
  comingSoonDate: date("coming_soon_date").default(""),
  cancellationDate: date("cancellation_date").default(""),
  
  // Financial
  commissionRate: decimal("commission_rate", { precision: 5, scale: 2 }).default("0"),
  lacPercentage: decimal("lac_percentage", { precision: 5, scale: 2 }).default("0"),
  lacDollar: decimal("lac_dollar", { precision: 10, scale: 2 }).default("0"),
  lptFeeAmount: decimal("lpt_fee_amount", { precision: 10, scale: 2 }).default("0"),
  
  // Other
  transactionStage: text("transaction_stage").default(""),
  mlsInstructions: text("mls_instructions").default(""),
  handoffNotes: text("handoff_notes").default(""),
  zillowLeadLink: text("zillow_lead_link").default(""),
  zillowReviewLink: text("zillow_review_link").default(""),
  
  // Document
  listingAgreementPdfPath: text("listing_agreement_pdf_path").default(""),
  
  createdAt: date("created_at").default(sql`CURRENT_DATE`),
});

export const insertListingAgreementSchema = createInsertSchema(listingAgreements).omit({
  id: true,
  createdAt: true,
}).extend({
  leadEmail: z.string().email("Invalid email format"),
  leadPhone: z.string().min(10, "Phone number must be at least 10 digits"),
  signedDate: z.string().refine((date) => !isNaN(Date.parse(date)), "Invalid date format"),
  commissionRate: z.string().optional().refine((val) => !val || (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100), "Commission rate must be between 0 and 100"),
  lacPercentage: z.string().optional().refine((val) => !val || (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100), "LAC percentage must be between 0 and 100"),
  secondAgentSplitAmount: z.string().optional().refine((val) => !val || (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100), "Split amount must be between 0 and 100"),
  coachPercentage: z.string().optional().refine((val) => !val || (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100), "Coach percentage must be between 0 and 100"),
  // SkySlope required field validations
  postalCode: z.string().min(1, "Postal code is required for SkySlope integration"),
  streetNo: z.string().min(1, "Street number is required for SkySlope integration"),
  streetName: z.string().min(1, "Street name is required for SkySlope integration"),
  sellerFirstName: z.string().min(1, "Seller's first name is required for SkySlope integration"),
  sellerLastName: z.string().min(1, "Seller's last name is required for SkySlope integration"),
  listingAgentName: z.string().min(1, "Listing agent name is required for SkySlope integration"),
  listPrice: z.string().min(1, "List price is required for SkySlope integration").refine((val) => !isNaN(Number(val)) && Number(val) > 0, "List price must be a positive number"),
  office: z.string().min(1, "Office is required for SkySlope integration"),
  listingType: z.string().min(1, "Listing type is required for SkySlope integration"),
  source: z.string().min(1, "Source is required for SkySlope integration"),
  listingDate: z.string().min(1, "Listing date is required for SkySlope integration").refine((val) => !isNaN(Date.parse(val)), "Invalid listing date format"),
  expirationDate: z.string().min(1, "Expiration date is required for SkySlope integration").refine((val) => !isNaN(Date.parse(val)), "Invalid expiration date format"),
  listingCommission: z.string().min(1, "Listing commission is required for SkySlope integration").refine((val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100, "Listing commission must be between 0 and 100"),
});

export type InsertListingAgreement = z.infer<typeof insertListingAgreementSchema>;
export type ListingAgreement = typeof listingAgreements.$inferSelect;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

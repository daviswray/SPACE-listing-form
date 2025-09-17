import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertListingAgreementSchema } from "@shared/schema";
import { fubApiService } from "./fub-api";
import { skyslopeApiService } from "./skyslope-api";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadsDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const upload = multer({
  dest: uploadsDir,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create a new listing agreement
  app.post("/api/listing-agreements", upload.single('listingAgreementPdf'), async (req, res) => {
    try {
      const data = req.body;
      
      // Handle file upload
      if (req.file) {
        const filename = `${Date.now()}-${req.file.originalname}`;
        const filepath = path.join(uploadsDir, filename);
        fs.renameSync(req.file.path, filepath);
        data.listingAgreementPdfPath = filename;
      }

      // Parse additional emails if provided
      if (data.additionalEmails && typeof data.additionalEmails === 'string') {
        try {
          data.additionalEmails = JSON.parse(data.additionalEmails);
        } catch {
          data.additionalEmails = [];
        }
      }

      // Convert boolean strings to actual booleans
      if (data.hasSecondSeller === 'true') data.hasSecondSeller = true;
      if (data.hasSecondSeller === 'false') data.hasSecondSeller = false;
      if (data.vacant === 'true') data.vacant = true;
      if (data.vacant === 'false') data.vacant = false;

      const validatedData = insertListingAgreementSchema.parse(data);
      const agreement = await storage.createListingAgreement(validatedData);
      
      // Create SkySlope listing transaction in background
      let skyslapeResult = null;
      try {
        console.log('Creating SkySlope listing transaction...');
        const skyslopeTransaction = await skyslopeApiService.createListingTransaction(validatedData);
        console.log('SkySlope transaction created:', skyslopeTransaction.id);
        
        // Upload PDF document if present
        if (req.file && data.listingAgreementPdfPath) {
          console.log('Uploading document to SkySlope...');
          const filePath = path.join(uploadsDir, data.listingAgreementPdfPath);
          const skyslopeDocument = await skyslopeApiService.uploadDocument(
            skyslopeTransaction.transactionId,
            filePath,
            `${agreement.id}-listing-agreement.pdf`
          );
          console.log('Document uploaded to SkySlope:', skyslopeDocument.fileId);
          
          skyslapeResult = {
            transaction: skyslopeTransaction,
            document: skyslopeDocument
          };
        } else {
          skyslapeResult = {
            transaction: skyslopeTransaction
          };
        }
      } catch (skyslapeError) {
        // Log SkySlope errors but don't fail the entire request
        // The listing agreement was created successfully in our system
        console.error('SkySlope integration error (non-fatal):', skyslapeError);
        skyslapeResult = {
          error: skyslapeError instanceof Error ? skyslapeError.message : 'Unknown SkySlope error'
        };
      }
      
      res.json({
        ...agreement,
        skyslope: skyslapeResult
      });
    } catch (error: any) {
      console.error('Error creating listing agreement:', error);
      res.status(400).json({ 
        message: error.message || "Failed to create listing agreement",
        errors: error.errors || []
      });
    }
  });

  // Get all listing agreements
  app.get("/api/listing-agreements", async (req, res) => {
    try {
      const agreements = await storage.getAllListingAgreements();
      res.json(agreements);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch listing agreements" });
    }
  });

  // Get a specific listing agreement
  app.get("/api/listing-agreements/:id", async (req, res) => {
    try {
      const agreement = await storage.getListingAgreement(req.params.id);
      if (!agreement) {
        return res.status(404).json({ message: "Listing agreement not found" });
      }
      res.json(agreement);
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to fetch listing agreement" });
    }
  });

  // Update a listing agreement
  app.patch("/api/listing-agreements/:id", upload.single('listingAgreementPdf'), async (req, res) => {
    try {
      const data = req.body;
      
      // Handle file upload
      if (req.file) {
        const filename = `${Date.now()}-${req.file.originalname}`;
        const filepath = path.join(uploadsDir, filename);
        fs.renameSync(req.file.path, filepath);
        data.listingAgreementPdfPath = filename;
      }

      // Parse additional emails if provided
      if (data.additionalEmails && typeof data.additionalEmails === 'string') {
        try {
          data.additionalEmails = JSON.parse(data.additionalEmails);
        } catch {
          data.additionalEmails = [];
        }
      }

      const agreement = await storage.updateListingAgreement(req.params.id, data);
      if (!agreement) {
        return res.status(404).json({ message: "Listing agreement not found" });
      }
      
      res.json(agreement);
    } catch (error: any) {
      res.status(400).json({ message: error.message || "Failed to update listing agreement" });
    }
  });

  // Delete a listing agreement
  app.delete("/api/listing-agreements/:id", async (req, res) => {
    try {
      const success = await storage.deleteListingAgreement(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Listing agreement not found" });
      }
      res.json({ message: "Listing agreement deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message || "Failed to delete listing agreement" });
    }
  });

  // Serve uploaded files (secure against path traversal)
  app.get("/api/uploads/:filename", (req, res) => {
    try {
      const filename = req.params.filename;
      
      // Prevent path traversal attacks
      if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
        return res.status(400).json({ message: "Invalid filename" });
      }
      
      // Use sendFile with root option for security
      res.sendFile(filename, { 
        root: uploadsDir,
        dotfiles: 'deny' // Prevent access to hidden files
      }, (err) => {
        if (err) {
          res.status(404).json({ message: "File not found" });
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // FUB API routes for auto-population
  app.get("/api/fub/contact/:id", async (req, res) => {
    try {
      const contact = await fubApiService.getContact(req.params.id);
      if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
      }
      res.json(contact);
    } catch (error: any) {
      console.error('Error fetching FUB contact:', error);
      res.status(500).json({ message: error.message || "Failed to fetch contact" });
    }
  });

  app.get("/api/fub/contact-form-data/:id", async (req, res) => {
    try {
      const contact = await fubApiService.getContact(req.params.id);
      if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
      }
      
      const formData = fubApiService.extractFormData(contact);
      res.json(formData);
    } catch (error: any) {
      console.error('Error fetching FUB contact form data:', error);
      res.status(500).json({ message: error.message || "Failed to fetch contact data" });
    }
  });

  app.get("/api/fub/search", async (req, res) => {
    try {
      const { email, phone, firstName, lastName } = req.query;
      
      const searchParams: any = {};
      if (email) searchParams.email = email as string;
      if (phone) searchParams.phone = phone as string;
      if (firstName) searchParams.firstName = firstName as string;
      if (lastName) searchParams.lastName = lastName as string;

      const contacts = await fubApiService.searchContacts(searchParams);
      res.json(contacts);
    } catch (error: any) {
      console.error('Error searching FUB contacts:', error);
      res.status(500).json({ message: error.message || "Failed to search contacts" });
    }
  });

  app.get("/api/fub/lead/:contactId", async (req, res) => {
    try {
      const lead = await fubApiService.getLeadByContactId(req.params.contactId);
      if (!lead) {
        return res.status(404).json({ message: "Lead not found" });
      }
      res.json(lead);
    } catch (error: any) {
      console.error('Error fetching FUB lead:', error);
      res.status(500).json({ message: error.message || "Failed to fetch lead" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

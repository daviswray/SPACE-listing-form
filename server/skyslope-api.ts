import { createHmac } from 'crypto';
import { Buffer } from 'buffer';
import type { InsertListingAgreement } from '@shared/schema';
import fs from 'fs';

export interface SkySlapeListingTransaction {
  id: string;
  transactionId: string;
  status: string;
  createdAt: string;
}

export interface SkySlapeDocument {
  id: string;
  fileId: string;
  fileName: string;
  uploadUrl: string;
}

export interface SkySlapeTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
}

class SkySlapeApiService {
  private readonly baseUrl = 'https://api.skyslope.com';
  private readonly clientId: string;
  private readonly clientSecret: string;
  private readonly accessKey: string;
  private readonly secretKey: string;
  
  private cachedToken: string | null = null;
  private tokenExpiresAt: number = 0;

  constructor() {
    this.clientId = process.env.SKYSLOPE_CLIENT_ID || '';
    this.clientSecret = process.env.SKYSLOPE_CLIENT_SECRET || '';
    this.accessKey = process.env.SKYSLOPE_ACCESS_KEY || '';
    this.secretKey = process.env.SKYSLOPE_SECRET_KEY || '';

    if (!this.clientId || !this.clientSecret || !this.accessKey || !this.secretKey) {
      throw new Error('Missing required SkySlape API credentials');
    }
  }

  private async getAccessToken(): Promise<string> {
    // Return cached token if valid
    if (this.cachedToken && Date.now() < this.tokenExpiresAt) {
      return this.cachedToken;
    }

    try {
      const authString = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
      
      const response = await fetch(`${this.baseUrl}/oauth/token`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${authString}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: 'grant_type=client_credentials&scope=read write'
      });

      if (!response.ok) {
        throw new Error(`OAuth error: ${response.status} ${response.statusText}`);
      }

      const tokenData: SkySlapeTokenResponse = await response.json();
      
      // Cache the token (expires in 1 hour typically, subtract buffer)
      this.cachedToken = tokenData.access_token;
      this.tokenExpiresAt = Date.now() + (tokenData.expires_in - 300) * 1000; // 5min buffer
      
      return this.cachedToken;
    } catch (error) {
      console.error('Error getting SkySlape access token:', error);
      throw error;
    }
  }

  private createHmacSignature(method: string, path: string, body: string = ''): string {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const nonce = Math.random().toString(36).substring(2, 15);
    
    const signatureBase = `${method.toUpperCase()}\n${path}\n${this.accessKey}\n${timestamp}\n${nonce}\n${body}`;
    const signature = createHmac('sha256', this.secretKey)
      .update(signatureBase)
      .digest('base64');
    
    return `SKYSLOPE-HMAC-SHA256 AccessKey=${this.accessKey},Signature=${signature},Nonce=${nonce},Timestamp=${timestamp}`;
  }

  private async getAuthHeaders(method: string = 'GET', path: string = '', body: string = ''): Promise<Record<string, string>> {
    const token = await this.getAccessToken();
    const hmacAuth = this.createHmacSignature(method, path, body);
    
    return {
      'Authorization': `Bearer ${token}`,
      'X-SkySlape-Authorization': hmacAuth,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
  }

  async createListingTransaction(listingData: InsertListingAgreement): Promise<SkySlapeListingTransaction> {
    try {
      // Map our form data to SkySlape listing transaction format
      const skyslapeData = {
        address: {
          streetNumber: listingData.streetNo,
          streetName: listingData.streetName,
          city: listingData.propertyCity,
          state: listingData.propertyState,
          postalCode: listingData.postalCode
        },
        listing: {
          listPrice: parseFloat(listingData.listPrice || '0'),
          listingDate: listingData.listingDate,
          expirationDate: listingData.expirationDate,
          commission: parseFloat(listingData.listingCommission || '0'),
          type: listingData.listingType,
          source: listingData.source
        },
        seller: {
          firstName: listingData.sellerFirstName,
          lastName: listingData.sellerLastName
        },
        agent: {
          name: listingData.listingAgentName
        },
        office: listingData.office,
        commissionBreakdown: listingData.additionalCommissionBreakdown,
        // Add any additional fields needed by SkySlape
        customFields: {
          mlsNumber: listingData.mlsNumber,
          transactionStage: listingData.transactionStage,
          propertyType: listingData.propertyType,
          leadSource: 'listing_form'
        }
      };

      const body = JSON.stringify(skyslapeData);
      const path = '/v1/transactions/listing';
      const headers = await this.getAuthHeaders('POST', path, body);

      const response = await fetch(`${this.baseUrl}${path}`, {
        method: 'POST',
        headers,
        body
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`SkySlope API error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const transaction: SkySlapeListingTransaction = await response.json();
      return transaction;
    } catch (error) {
      console.error('Error creating SkySlope listing transaction:', error);
      throw error;
    }
  }

  async uploadDocument(transactionId: string, filePath: string, fileName: string): Promise<SkySlapeDocument> {
    try {
      // Step 1: Get upload URL from SkySlape File API
      const uploadUrlPath = `/v1/file/upload-url`;
      const uploadUrlBody = JSON.stringify({
        fileName,
        contentType: 'application/pdf',
        transactionId
      });
      
      const uploadUrlHeaders = await this.getAuthHeaders('POST', uploadUrlPath, uploadUrlBody);
      
      const uploadUrlResponse = await fetch(`${this.baseUrl}${uploadUrlPath}`, {
        method: 'POST',
        headers: uploadUrlHeaders,
        body: uploadUrlBody
      });

      if (!uploadUrlResponse.ok) {
        throw new Error(`Failed to get upload URL: ${uploadUrlResponse.status} ${uploadUrlResponse.statusText}`);
      }

      const uploadInfo = await uploadUrlResponse.json();
      const { uploadUrl, fileId } = uploadInfo;

      // Step 2: Upload file to the provided URL
      const fileBuffer = fs.readFileSync(filePath);
      
      const uploadResponse = await fetch(uploadUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/pdf'
        },
        body: fileBuffer
      });

      if (!uploadResponse.ok) {
        throw new Error(`File upload failed: ${uploadResponse.status} ${uploadResponse.statusText}`);
      }

      // Step 3: Confirm upload with SkySlape
      const confirmPath = `/v1/file/confirm-upload`;
      const confirmBody = JSON.stringify({
        fileId,
        transactionId,
        fileName,
        category: 'listing_agreement'
      });
      
      const confirmHeaders = await this.getAuthHeaders('POST', confirmPath, confirmBody);
      
      const confirmResponse = await fetch(`${this.baseUrl}${confirmPath}`, {
        method: 'POST', 
        headers: confirmHeaders,
        body: confirmBody
      });

      if (!confirmResponse.ok) {
        throw new Error(`Failed to confirm upload: ${confirmResponse.status} ${confirmResponse.statusText}`);
      }

      const document: SkySlapeDocument = await confirmResponse.json();
      return {
        ...document,
        fileId,
        fileName,
        uploadUrl
      };
    } catch (error) {
      console.error('Error uploading document to SkySlope:', error);
      throw error;
    }
  }

  async getTransactionStatus(transactionId: string): Promise<any> {
    try {
      const path = `/v1/transactions/${transactionId}`;
      const headers = await this.getAuthHeaders('GET', path);

      const response = await fetch(`${this.baseUrl}${path}`, {
        method: 'GET',
        headers
      });

      if (!response.ok) {
        throw new Error(`Failed to get transaction status: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting transaction status:', error);
      throw error;
    }
  }
}

export const skyslopeApiService = new SkySlapeApiService();
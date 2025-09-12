import { Buffer } from 'buffer';

export interface FUBContact {
  id: string;
  firstName?: string;
  lastName?: string;
  emails?: Array<{ value: string; label?: string }>;
  phones?: Array<{ value: string; label?: string }>;
  addresses?: Array<{
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    label?: string;
  }>;
}

export interface FUBLead {
  id: string;
  person: FUBContact;
  source?: string;
  type?: string;
  message?: string;
  createdDate?: string;
}

class FUBApiService {
  private readonly baseUrl = 'https://api.followupboss.com/v1';
  private readonly apiKey: string;
  private readonly systemName: string;
  private readonly systemKey: string;

  constructor() {
    this.apiKey = process.env.FUB_API_KEY || '';
    this.systemName = process.env.FUB_SYSTEM_NAME || '';
    this.systemKey = process.env.FUB_SYSTEM_KEY || '';

    if (!this.apiKey || !this.systemName || !this.systemKey) {
      throw new Error('Missing required FUB API credentials');
    }
  }

  private getAuthHeaders() {
    const auth = Buffer.from(`${this.apiKey}:`).toString('base64');
    return {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json',
      'X-System': this.systemName,
      'X-System-Key': this.systemKey,
    };
  }

  async getContact(contactId: string): Promise<FUBContact | null> {
    try {
      const response = await fetch(`${this.baseUrl}/people/${contactId}`, {
        headers: this.getAuthHeaders(),
      });

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new Error(`FUB API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching FUB contact:', error);
      throw error;
    }
  }

  async searchContacts(searchParams: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
  }): Promise<FUBContact[]> {
    try {
      const queryParams = new URLSearchParams();
      
      if (searchParams.email) queryParams.append('email', searchParams.email);
      if (searchParams.phone) queryParams.append('phone', searchParams.phone);
      if (searchParams.firstName) queryParams.append('firstName', searchParams.firstName);
      if (searchParams.lastName) queryParams.append('lastName', searchParams.lastName);

      const response = await fetch(`${this.baseUrl}/people?${queryParams.toString()}`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        throw new Error(`FUB API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error('Error searching FUB contacts:', error);
      throw error;
    }
  }

  async getLeadByContactId(contactId: string): Promise<FUBLead | null> {
    try {
      // Get events/leads for this contact
      const response = await fetch(`${this.baseUrl}/events?personId=${contactId}`, {
        headers: this.getAuthHeaders(),
      });

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new Error(`FUB API error: ${response.status} ${response.statusText}`);
      }

      const events = await response.json();
      
      // Return the most recent lead event if available
      if (Array.isArray(events) && events.length > 0) {
        const latestEvent = events[0]; // Assuming events are sorted by date desc
        return {
          id: latestEvent.id,
          person: latestEvent.person || await this.getContact(contactId),
          source: latestEvent.source,
          type: latestEvent.type,
          message: latestEvent.message,
          createdDate: latestEvent.createdDate,
        };
      }

      return null;
    } catch (error) {
      console.error('Error fetching FUB lead:', error);
      throw error;
    }
  }

  // Extract contact data in a format suitable for form auto-population
  extractFormData(contact: FUBContact): {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
  } {
    const primaryEmail = contact.emails?.find(e => e.label === 'primary') || contact.emails?.[0];
    const primaryPhone = contact.phones?.find(p => p.label === 'primary') || contact.phones?.[0];
    const primaryAddress = contact.addresses?.find(a => a.label === 'primary') || contact.addresses?.[0];

    return {
      firstName: contact.firstName,
      lastName: contact.lastName,
      email: primaryEmail?.value,
      phone: primaryPhone?.value,
      address: primaryAddress?.street,
      city: primaryAddress?.city,
      state: primaryAddress?.state,
      postalCode: primaryAddress?.postalCode,
    };
  }
}

export const fubApiService = new FUBApiService();
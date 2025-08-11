import type { ZAFClient, TicketData } from '../types';

class ZendeskService {
  private client: ZAFClient | null = null;

  async initialize(): Promise<ZAFClient> {
    if (this.client) {
      return this.client;
    }

    if (typeof window === 'undefined' || !window.ZAFClient) {
      console.warn('🔧 ZAF Client not available - running in development mode');
      throw new Error('ZAF Client not available. Running in development mode.');
    }

    try {
      console.log('🎫 Initializing ZAF Client...');
      this.client = await window.ZAFClient.init();
      
      // Validate that the client has the required methods
      if (!this.client || typeof this.client.get !== 'function') {
        throw new Error('ZAF Client initialized but missing required methods');
      }
      
      console.log('✅ ZAF Client initialized successfully');
      console.log('🔍 ZAF Client methods:', Object.keys(this.client));
      
      return this.client;
    } catch (error) {
      console.error('❌ ZAF Client initialization failed:', error);
      throw new Error(`Failed to initialize ZAF Client: ${error}`);
    }
  }

  async getTicketData(): Promise<TicketData> {
    const client = await this.initialize();
    
    try {
      console.log('📋 Fetching ticket data from Zendesk...');
      const data = await client.get([
        'ticket.requester.email',
        'ticket.subject',
        'ticket.description'
      ]);

      console.log('📊 Raw ZAF data received:', data);

      // Transform the ZAF response to our expected format
      const ticketData: TicketData = {
        requester: {
          email: data['ticket.requester.email'] || ''
        },
        subject: data['ticket.subject'] || '',
        description: data['ticket.description'] || ''
      };

      console.log('✅ Processed ticket data:', {
        email: ticketData.requester.email,
        subject: ticketData.subject,
        descriptionLength: ticketData.description.length
      });

      // Validate that we have the required data
      if (!ticketData.requester.email) {
        throw new Error('No requester email found in ticket data');
      }

      return ticketData;
    } catch (error) {
      console.error('❌ Failed to fetch ticket data:', error);
      throw new Error(`Failed to fetch ticket data: ${error}`);
    }
  }

  // Mock data for development/testing when ZAF is not available
  getMockTicketData(): TicketData {
    // Simulate different test scenarios
    const testScenarios = [
      {
        email: 'Sincere@april.biz',
        subject: 'Having trouble with login functionality',
        description: 'I\'ve been trying to log into my account but keep getting an error message. This started happening yesterday after the system update.'
      },
      {
        email: 'Shanna@melissa.tv',
        subject: 'Payment processing error',
        description: 'Our payment gateway is returning errors when customers try to checkout. This is affecting our sales significantly.'
      },
      {
        email: 'Nathan@yesenia.net',
        subject: 'API integration not working',
        description: 'The webhook endpoints are not receiving data properly. We need urgent assistance to resolve this integration issue.'
      },
      {
        email: 'notfound@test.com',
        subject: 'General inquiry about services',
        description: 'I would like to know more about your premium features and pricing options for enterprise customers.'
      }
    ];

    // Randomly select a scenario (or cycle through them)
    const randomIndex = Math.floor(Math.random() * testScenarios.length);
    const scenario = testScenarios[randomIndex];
    
    console.log(`🎲 Mock Scenario ${randomIndex + 1}: ${scenario.email}`);
    
    return {
      requester: {
        email: scenario.email
      },
      subject: scenario.subject,
      description: scenario.description
    };
  }

  // Check if we're in development mode (no ZAF client available)
  isDevelopmentMode(): boolean {
    return typeof window === 'undefined' || !window.ZAFClient || 
           (window.location && !window.location.hostname.includes('zendesk'));
  }

  // Check if ZAF client is properly loaded
  isZAFAvailable(): boolean {
    return typeof window !== 'undefined' && 
           !!window.ZAFClient && 
           typeof window.ZAFClient.init === 'function';
  }
}

export const zendeskService = new ZendeskService();

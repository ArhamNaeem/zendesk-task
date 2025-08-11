import type { TicketData, User, Post, ReplyTone } from '../types';

export class ReplyGenerator {
  private getRandomGreeting(): string {
    const greetings = [
      'Hi',
      'Hello',
      'Good day',
      'Thank you for reaching out',
      'Thanks for contacting us'
    ];
    return greetings[Math.floor(Math.random() * greetings.length)];
  }

  private getRandomClosing(): string {
    const closings = [
      'Please let me know if you need any additional assistance.',
      'Feel free to reach out if you have any other questions.',
      'I\'m here to help if you need anything else.',
      'Don\'t hesitate to contact us if you need further support.',
      'Please confirm any extra details so I can proceed.'
    ];
    return closings[Math.floor(Math.random() * closings.length)];
  }

  private getRandomTransition(): string {
    const transitions = [
      'I\'ve reviewed your message and',
      'After looking into your request,',
      'Based on your inquiry,',
      'I understand your concern and',
      'I\'ve taken a look at your situation and'
    ];
    return transitions[Math.floor(Math.random() * transitions.length)];
  }

  private truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  }

  private generateFriendlyReply(
    ticket: TicketData,
    customer: User | null,
    posts: Post[]
  ): string {
    const greeting = this.getRandomGreeting();
    const transition = this.getRandomTransition();
    const closing = this.getRandomClosing();
    
    const customerName = customer?.name || 'there';
    const subject = this.truncateText(ticket.subject, 50);
    const company = customer?.company?.name || 'your organization';
    const city = customer?.address?.city || 'your location';

    let reply = `${greeting} ${customerName},\n\n`;
    reply += `Thanks for reaching out about "${subject}". `;
    
    if (customer) {
      reply += `${transition} I can see you're with ${company} in ${city}. `;
      
      if (posts.length > 0) {
        reply += `I notice you've been active with us recently (${posts.length} recent posts), which helps me understand your needs better. `;
      }
      
      if (customer.website) {
        reply += `I see you're also connected with ${customer.website}. `;
      }
    } else {
      reply += `${transition} I'm here to help you resolve this matter. `;
    }

    reply += `Here's what I can do to help:\n\n`;
    
    // Customize action items based on ticket content
    if (ticket.subject.toLowerCase().includes('login')) {
      reply += `• I'll check your account settings and authentication status\n`;
      reply += `• I'll verify if there are any recent security updates affecting login\n`;
      reply += `• I'll provide step-by-step login troubleshooting instructions\n\n`;
    } else if (ticket.subject.toLowerCase().includes('payment') || ticket.subject.toLowerCase().includes('billing')) {
      reply += `• I'll review your billing account and payment history\n`;
      reply += `• I'll check for any processing issues or declined transactions\n`;
      reply += `• I'll ensure your payment method is properly configured\n\n`;
    } else if (ticket.subject.toLowerCase().includes('api') || ticket.subject.toLowerCase().includes('integration')) {
      reply += `• I'll examine your API credentials and endpoint configurations\n`;
      reply += `• I'll check our service status and any recent API changes\n`;
      reply += `• I'll provide updated integration documentation if needed\n\n`;
    } else {
      reply += `• I'll investigate the issue you've described in detail\n`;
      reply += `• I'll check our recent updates that might be related\n`;
      reply += `• I'll provide you with a comprehensive solution\n\n`;
    }
    
    reply += `${closing}\n\n`;
    reply += `Best regards,\n`;
    reply += `Customer Support Team`;

    return reply;
  }

  private generateConciseReply(
    ticket: TicketData,
    customer: User | null,
    posts: Post[]
  ): string {
    const customerName = customer?.name || 'Customer';
    const subject = this.truncateText(ticket.subject, 40);
    const company = customer?.company?.name || 'your company';

    let reply = `Hello ${customerName},\n\n`;
    reply += `Re: "${subject}"\n\n`;
    reply += `I've reviewed your request for ${company}. `;

    if (posts.length > 0) {
      reply += `Based on your account history, `;
    }

    reply += `I will:\n\n`;
    reply += `1. Investigate the reported issue\n`;
    reply += `2. Check system logs and recent changes\n`;
    reply += `3. Provide resolution steps\n\n`;
    reply += `I'll update you within 24 hours.\n\n`;
    reply += `Support Team`;

    return reply;
  }

  generateReply(
    ticket: TicketData,
    customer: User | null,
    posts: Post[],
    tone: ReplyTone = 'friendly'
  ): string {
    if (!ticket) {
      return 'Unable to generate reply: Missing ticket information.';
    }

    try {
      if (tone === 'concise') {
        return this.generateConciseReply(ticket, customer, posts);
      } else {
        return this.generateFriendlyReply(ticket, customer, posts);
      }
    } catch (error) {
      console.error('Error generating reply:', error);
      return 'Unable to generate reply at this time. Please try again.';
    }
  }

  generateFallbackReply(ticket: TicketData, tone: ReplyTone = 'friendly'): string {
    const subject = ticket?.subject ? this.truncateText(ticket.subject, 50) : 'your inquiry';
    
    if (tone === 'concise') {
      return `Hello,\n\nRe: "${subject}"\n\nI've received your request and will investigate the issue. I'll provide an update within 24 hours.\n\nSupport Team`;
    } else {
      return `Hello,\n\nThank you for reaching out about "${subject}". I've received your message and will look into this matter for you. I'll make sure to provide you with a thorough response and solution as soon as possible.\n\nPlease let me know if you have any additional details that might help me assist you better.\n\nBest regards,\nCustomer Support Team`;
    }
  }
}

export const replyGenerator = new ReplyGenerator();

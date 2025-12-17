'use server';
/**
 * @fileOverview A flow to handle user project quote requests.
 *
 * - requestQuote - A function that processes a quote request.
 * - QuoteRequestInput - The input type for the requestQuote function.
 * - QuoteRequestOutput - The return type for the requestQuote function.
 */

export interface QuoteRequestInput {
  name: string;
  email: string;
  description: string;
}

export interface QuoteRequestOutput {
  confirmationMessage: string;
}

export async function requestQuote(input: QuoteRequestInput): Promise<QuoteRequestOutput> {
  // Simple confirmation message without AI
  const confirmationMessage = `Thank you, ${input.name}! We've received your project request and will review the details carefully. We'll get back to you at ${input.email} within 2-3 business days with a detailed quote. We appreciate your interest and look forward to potentially working together!`;
  
  // In a real application, you might save this to a database or send an email here.
  
  return {
    confirmationMessage
  };
}

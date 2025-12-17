'use server';

import {z} from 'zod';
import { requestQuote } from '@/ai/flows/quote-request-flow';
import { recordVisit, getAnalyticsData, saveLead, getLeadsData } from '@/lib/data';

export async function getBackgroundAnimation(pageContent: string) {
  // Simple random background selector - no AI needed
  const animations = ['stars', 'particles', 'gradient'];
  
  // Use a deterministic selection based on page content length for consistency
  // Or just return a default that works well for AI portfolios
  return 'particles'; // Best for AI/tech portfolios
}

const quoteRequestSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    description: z.string().min(10, 'Please provide a brief project description.'),
});

export async function handleQuoteRequest(prevState: any, formData: FormData) {
    const validatedFields = quoteRequestSchema.safeParse(
        Object.fromEntries(formData.entries())
    );

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.name?.[0] ||
                   validatedFields.error.flatten().fieldErrors.email?.[0] ||
                   validatedFields.error.flatten().fieldErrors.description?.[0] ||
                   'Invalid input.',
        };
    }

    try {
        const result = await requestQuote(validatedFields.data);
        return { success: true, message: result.confirmationMessage };
    } catch (error) {
        console.error('Error handling quote request:', error);
        return {
            error: 'An unexpected error occurred. Please try again later.',
        };
    }
}

const leadSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().optional(),
});

export async function handleLeadCapture(prevState: any, formData: FormData) {
    const validatedFields = leadSchema.safeParse(
        Object.fromEntries(formData.entries())
    );

    if (!validatedFields.success) {
        return {
            error: validatedFields.error.flatten().fieldErrors.name?.[0] ||
                   validatedFields.error.flatten().fieldErrors.email?.[0] ||
                   'Invalid input.',
        };
    }

    try {
        await saveLead(validatedFields.data);
        return { success: true, message: "Thank you! We'll be in touch." };
    } catch (error) {
        console.error('Error saving lead:', error);
        return {
            error: 'An unexpected error occurred. Please try again later.',
        };
    }
}


export async function trackVisit() {
    try {
        await recordVisit();
    } catch (error) {
        // Log the error but don't block the user
        console.error('Failed to record visit:', error);
    }
}

export async function downloadAnalyticsCsv() {
    const data = await getAnalyticsData();
    if (data.length === 0) {
        return "timestamp\n";
    }
    const headers = Object.keys(data[0]);
    const csvRows = [
        headers.join(','), 
        ...data.map(row => headers.map(header => row[header as keyof typeof row]).join(','))
    ];
    return csvRows.join('\n');
}

export async function downloadLeadsCsv() {
    const data = await getLeadsData();
    if (data.length === 0) {
        return "timestamp,name,email,phone\n";
    }
    const headers = Object.keys(data[0]);
    const csvRows = [
        headers.join(','),
        ...data.map(row => 
            headers.map(header => `"${row[header as keyof typeof row].replace(/"/g, '""')}"`).join(',')
        )
    ];
    return csvRows.join('\n');
}

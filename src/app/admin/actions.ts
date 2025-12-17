'use server';

import { downloadAnalyticsCsv as downloadCsv, downloadLeadsCsv as downloadLeads } from '@/app/actions';

export async function downloadAnalyticsCsv() {
    return await downloadCsv();
}

export async function downloadLeadsCsv() {
    return await downloadLeads();
}

'use client';

import { useState } from 'react';
import type { AnalyticsData } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChartContainer, ChartConfig, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { downloadAnalyticsCsv } from '@/app/09087801/actions';
import { Download, TrendingUp } from 'lucide-react';
import { subDays, format } from 'date-fns';

function processAnalyticsData(data: AnalyticsData[]) {
    const last7Days: { [key: string]: number } = {};
    for (let i = 0; i < 7; i++) {
        const date = subDays(new Date(), i);
        last7Days[format(date, 'MMM d')] = 0;
    }

    data.forEach(visit => {
        const visitDate = new Date(visit.timestamp);
        if (visitDate >= subDays(new Date(), 7)) {
            const day = format(visitDate, 'MMM d');
            if (last7Days[day] !== undefined) {
                last7Days[day]++;
            }
        }
    });

    return Object.entries(last7Days).map(([date, visits]) => ({ date, visits })).reverse();
}

const chartConfig = {
  visits: {
    label: "Visits",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

interface AnalyticsDashboardProps {
    data: AnalyticsData[];
}

export function AnalyticsDashboard({ data }: AnalyticsDashboardProps) {
    const [isDownloading, setIsDownloading] = useState(false);
    const chartData = processAnalyticsData(data);

    const handleDownload = async () => {
        setIsDownloading(true);
        try {
            const csvContent = await downloadAnalyticsCsv();
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', 'analytics.csv');
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('Failed to download CSV', error);
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Portfolio Analytics
                </CardTitle>
                <CardDescription>
                    Visits over the last 7 days.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                         <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis allowDecimals={false} />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Bar dataKey="visits" fill="var(--color-visits)" radius={4} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
            <CardFooter>
                 <Button onClick={handleDownload} disabled={isDownloading}>
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? 'Downloading...' : 'Download CSV'}
                 </Button>
            </CardFooter>
        </Card>
    );
}

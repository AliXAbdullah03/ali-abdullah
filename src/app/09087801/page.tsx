import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getProjects, getAnalyticsData, getLeadsData } from '@/lib/data';
import { FolderKanban, Star, Users, Handshake } from 'lucide-react';
import Link from 'next/link';
import { AnalyticsDashboard } from '@/components/analytics-dashboard';
import { LeadsTable } from '@/components/leads-table';

export default async function AdminDashboardPage() {
  const projects = await getProjects();
  const analyticsData = await getAnalyticsData();
  const leadsData = await getLeadsData();
  const featuredProject = projects[0];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Dashboard</h1>
      <p className="text-muted-foreground">Welcome back! Here's a summary of your portfolio.</p>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Visits
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.length}</div>
            <p className="text-xs text-muted-foreground">
              Total portfolio visits recorded
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Projects
            </CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">
              projects are currently showcased
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Featured Skill
            </CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{featuredProject?.tags[0] ?? 'N/A'}</div>
            <p className="text-xs text-muted-foreground">
              in your most recent project
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Leads Captured
            </CardTitle>
            <Handshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leadsData.length}</div>
            <p className="text-xs text-muted-foreground">
              potential leads from visitors
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <AnalyticsDashboard data={analyticsData} />
        <LeadsTable leads={leadsData} />
      </div>

    </div>
  );
}

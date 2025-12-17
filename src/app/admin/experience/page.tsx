import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Building2, Plus, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { getExperiences, getProfileData } from '@/lib/data';
import { DeleteExperienceButton } from '@/components/delete-experience-button';

function formatPeriod(startDate: string, endDate: string) {
  const start = new Date(startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const end = endDate ? new Date(endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present';
  return `${start} - ${end}`;
}

export default async function ExperienceAdminPage() {
  const experiencesData = await getExperiences();
  const profileData = await getProfileData();
  
  // Sort experiences by date (most recent first)
  const experiences = [...experiencesData].sort((a, b) => {
    // Current positions (no endDate) come first
    if (!a.endDate && b.endDate) return -1;
    if (a.endDate && !b.endDate) return 1;
    
    // Compare end dates (or start dates if both are current)
    const dateA = new Date(a.endDate || a.startDate);
    const dateB = new Date(b.endDate || b.startDate);
    return dateB.getTime() - dateA.getTime();
  });
  
  // Calculate statistics
  const companiesCount = new Set(experiences.map(exp => exp.company)).size;
  const allTechnologies = new Set(experiences.flatMap(exp => exp.technologies));
  const technologiesCount = allTechnologies.size;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Experience Management</h1>
          <p className="text-muted-foreground">Manage your professional experience timeline</p>
        </div>
        <Button asChild>
          <Link href="/admin/experience/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Experience
          </Link>
        </Button>
      </div>

      <div className="space-y-4">
        {experiences.map((exp, index) => (
          <Card key={exp.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-5 w-5 text-primary" />
                    <CardTitle className="text-xl">{exp.title}</CardTitle>
                  </div>
                  <div className="text-lg font-semibold text-primary">{exp.company}</div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatPeriod(exp.startDate, exp.endDate)}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                    <Badge variant="secondary">{exp.type}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/experience/edit/${exp.id}`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                  <DeleteExperienceButton experienceId={exp.id} />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">Key Achievements</h4>
                <ul className="space-y-1">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Experience Statistics</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/profile">
                <Edit className="mr-2 h-4 w-4" />
                Edit Stats
              </Link>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {profileData.statistics?.yearsExperience || '0'}
              </div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{companiesCount}</div>
              <div className="text-sm text-muted-foreground">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {profileData.statistics?.teamMembersLed || '0'}
              </div>
              <div className="text-sm text-muted-foreground">Team Members Led</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{technologiesCount}</div>
              <div className="text-sm text-muted-foreground">Technologies Used</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getProfileData } from '@/lib/data';
import { Brain, Code, Wrench, Database, Plus, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default async function SkillsAdminPage() {
  const profileData = await getProfileData();
  
  const skillCategories = [
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: profileData.skills.ai_ml || [],
      color: 'from-blue-500 to-purple-600',
      category: 'ai_ml'
    },
    {
      title: 'Programming Languages',
      icon: Code,
      skills: profileData.skills.programming || [],
      color: 'from-green-500 to-emerald-600',
      category: 'programming'
    },
    {
      title: 'Frameworks & Libraries',
      icon: Wrench,
      skills: profileData.skills.frameworks || [],
      color: 'from-orange-500 to-red-600',
      category: 'frameworks'
    },
    {
      title: 'Tools & Technologies',
      icon: Database,
      skills: profileData.skills.tools || [],
      color: 'from-purple-500 to-pink-600',
      category: 'tools'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Skills Management</h1>
          <p className="text-muted-foreground">Manage your technical skills and expertise categories</p>
        </div>
        <Button asChild>
          <Link href="/admin/skills/edit">
            <Plus className="mr-2 h-4 w-4" />
            Add Skill
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category) => (
          <Card key={category.category}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                    <category.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/admin/skills/edit?category=${category.category}`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
                {category.skills.length === 0 && (
                  <p className="text-muted-foreground text-sm">No skills added yet</p>
                )}
                <div className="text-sm text-muted-foreground">
                  {category.skills.length} skills in this category
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Competencies</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-4">
            {[
              'Agile Development', 'DevOps', 'Microservices', 'API Design',
              'Data Engineering', 'MLOps', 'Cloud Architecture', 'Security',
              'Performance Optimization', 'System Design', 'Leadership',
              'Technical Writing', 'Mentoring', 'Research'
            ].map((skill) => (
              <Badge key={skill} variant="outline" className="text-sm">
                {skill}
              </Badge>
            ))}
          </div>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit Additional Skills
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

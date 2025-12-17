'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Plus, X, Save } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SkillsEditPage() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('ai_ml');
  const [skills, setSkills] = useState({
    ai_ml: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing'],
    programming: ['Python', 'JavaScript/TypeScript', 'Java', 'C++'],
    frameworks: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV'],
    tools: ['Docker', 'Kubernetes', 'AWS', 'Google Cloud']
  });
  const [newSkill, setNewSkill] = useState('');
  const [additionalSkills, setAdditionalSkills] = useState([
    'Agile Development', 'DevOps', 'Microservices', 'API Design',
    'Data Engineering', 'MLOps', 'Cloud Architecture', 'Security'
  ]);
  const [newAdditionalSkill, setNewAdditionalSkill] = useState('');

  const categories = [
    { value: 'ai_ml', label: 'AI & Machine Learning' },
    { value: 'programming', label: 'Programming Languages' },
    { value: 'frameworks', label: 'Frameworks & Libraries' },
    { value: 'tools', label: 'Tools & Technologies' }
  ];

  const addSkill = () => {
    if (newSkill.trim() && !skills[selectedCategory as keyof typeof skills].includes(newSkill.trim())) {
      setSkills(prev => ({
        ...prev,
        [selectedCategory]: [...prev[selectedCategory as keyof typeof skills], newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(prev => ({
      ...prev,
      [selectedCategory]: prev[selectedCategory as keyof typeof skills].filter(skill => skill !== skillToRemove)
    }));
  };

  const addAdditionalSkill = () => {
    if (newAdditionalSkill.trim() && !additionalSkills.includes(newAdditionalSkill.trim())) {
      setAdditionalSkills(prev => [...prev, newAdditionalSkill.trim()]);
      setNewAdditionalSkill('');
    }
  };

  const removeAdditionalSkill = (skillToRemove: string) => {
    setAdditionalSkills(prev => prev.filter(skill => skill !== skillToRemove));
  };

  const handleSave = async () => {
    // Here you would save the skills data
    console.log('Saving skills:', { skills, additionalSkills });
    router.push('/admin/skills');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/admin/skills">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-headline font-bold">Edit Skills</h1>
          <p className="text-muted-foreground">Manage your technical skills and expertise</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Main Skills Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Skills by Category</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="category">Select Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skill">Add New Skill</Label>
              <div className="flex gap-2">
                <Input
                  id="skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  placeholder="Enter skill name"
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                />
                <Button onClick={addSkill} disabled={!newSkill.trim()}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Current Skills</Label>
              <div className="flex flex-wrap gap-2 min-h-[100px] p-3 border rounded-md">
                {skills[selectedCategory as keyof typeof skills].map((skill, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center gap-1">
                    {skill}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => removeSkill(skill)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
                {skills[selectedCategory as keyof typeof skills].length === 0 && (
                  <p className="text-muted-foreground text-sm">No skills in this category</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Competencies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="additional-skill">Add Additional Skill</Label>
              <div className="flex gap-2">
                <Input
                  id="additional-skill"
                  value={newAdditionalSkill}
                  onChange={(e) => setNewAdditionalSkill(e.target.value)}
                  placeholder="Enter competency name"
                  onKeyPress={(e) => e.key === 'Enter' && addAdditionalSkill()}
                />
                <Button onClick={addAdditionalSkill} disabled={!newAdditionalSkill.trim()}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Current Competencies</Label>
              <div className="flex flex-wrap gap-2 min-h-[200px] p-3 border rounded-md">
                {additionalSkills.map((skill, index) => (
                  <Badge key={index} variant="outline" className="flex items-center gap-1">
                    {skill}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => removeAdditionalSkill(skill)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline" asChild>
          <Link href="/admin/skills">Cancel</Link>
        </Button>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}

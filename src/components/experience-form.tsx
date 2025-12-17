'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { saveExperienceAction } from '@/app/admin/experience/actions';
import type { Experience } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Link from 'next/link';
import { Save } from 'lucide-react';
import { useState } from 'react';

function SubmitButton({ isEditing }: { isEditing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      <Save className="mr-2 h-4 w-4" />
      {pending ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Experience' : 'Save Experience')}
    </Button>
  );
}

interface ExperienceFormProps {
  experience?: Experience;
}

export function ExperienceForm({ experience }: ExperienceFormProps) {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useFormState(saveExperienceAction, initialState);
  const isEditing = !!experience;

  const [employmentType, setEmploymentType] = useState(experience?.type || 'Full-time');

  return (
    <form action={dispatch}>
      <input type="hidden" name="id" defaultValue={experience?.id} />
      
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                name="title"
                defaultValue={experience?.title}
                placeholder="e.g., Senior AI Engineer"
              />
              {state.errors?.title && <p className="text-sm text-destructive">{state.errors.title.join(', ')}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Company *</Label>
              <Input
                id="company"
                name="company"
                defaultValue={experience?.company}
                placeholder="e.g., TechCorp Solutions"
              />
              {state.errors?.company && <p className="text-sm text-destructive">{state.errors.company.join(', ')}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                name="location"
                defaultValue={experience?.location}
                placeholder="e.g., San Francisco, CA"
              />
              {state.errors?.location && <p className="text-sm text-destructive">{state.errors.location.join(', ')}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <Input
                  id="startDate"
                  name="startDate"
                  type="month"
                  defaultValue={experience?.startDate}
                />
                {state.errors?.startDate && <p className="text-sm text-destructive">{state.errors.startDate.join(', ')}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date</Label>
                <Input
                  id="endDate"
                  name="endDate"
                  type="month"
                  defaultValue={experience?.endDate}
                  placeholder="Leave empty if current"
                />
                <p className="text-xs text-muted-foreground">Leave empty if currently working here</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Employment Type</Label>
              <input type="hidden" name="type" value={employmentType} />
              <Select value={employmentType} onValueChange={setEmploymentType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Freelance">Freelance</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Job Description *</Label>
              <Textarea
                id="description"
                name="description"
                defaultValue={experience?.description}
                placeholder="Describe your role and responsibilities..."
                rows={4}
              />
              {state.errors?.description && <p className="text-sm text-destructive">{state.errors.description.join(', ')}</p>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Achievements & Technologies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div>
                <Label htmlFor="achievements">Key Achievements *</Label>
                <p className="text-xs text-muted-foreground mb-2">One achievement per line</p>
              </div>
              <Textarea
                id="achievements"
                name="achievements"
                defaultValue={experience?.achievements.join('\n')}
                placeholder="Enter each achievement on a new line..."
                rows={8}
              />
              {state.errors?.achievements && <p className="text-sm text-destructive">{state.errors.achievements.join(', ')}</p>}
            </div>

            <div className="space-y-3">
              <div>
                <Label htmlFor="technologies">Technologies Used *</Label>
                <p className="text-xs text-muted-foreground mb-2">Comma-separated list</p>
              </div>
              <Textarea
                id="technologies"
                name="technologies"
                defaultValue={experience?.technologies.join(', ')}
                placeholder="e.g., Python, PyTorch, AWS, Kubernetes, Docker"
                rows={4}
              />
              {state.errors?.technologies && <p className="text-sm text-destructive">{state.errors.technologies.join(', ')}</p>}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <Button variant="outline" asChild>
          <Link href="/admin/experience">Cancel</Link>
        </Button>
        <SubmitButton isEditing={isEditing} />
      </div>

      {state.message && (
        <p className="text-sm text-destructive mt-4">{state.message}</p>
      )}
    </form>
  );
}


'use client';

import { useActionState, useEffect } from 'react';
import { saveProfile } from '@/app/admin/profile/actions';
import type { Profile } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { SubmitButton } from '@/components/submit-button';
import { useToast } from '@/hooks/use-toast';


interface ProfileFormProps {
  // The form only needs the serializable data, not the icon components.
  profile: Omit<Profile, 'socials'> & { 
    socials: { name: string; url: string; icon?: string }[];
    skills: {
      ai_ml: string[];
      programming: string[];
      frameworks: string[];
      tools: string[];
    } | string[];
  };
}

export function ProfileForm({ profile }: ProfileFormProps) {
  const initialState = { message: null, errors: {}, success: false };
  const [state, dispatch] = useActionState(saveProfile, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success) {
      toast({
        title: 'Success!',
        description: state.message,
      });
    } else if (state.message && !state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch}>
      <Card>
        <CardHeader>
          <CardTitle>Your Information</CardTitle>
          <CardDescription>This information will be displayed on your public portfolio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" placeholder="e.g., Ali Abdullah" defaultValue={profile?.name} />
              {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(', ')}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="title">Professional Title</Label>
              <Input id="title" name="title" placeholder="e.g., Senior AI Engineer & Software Architect" defaultValue={profile?.title} />
              {state.errors?.title && <p className="text-sm text-destructive">{state.errors.title.join(', ')}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email">Contact Email</Label>
              <Input id="email" name="email" type="email" placeholder="e.g., ali.abdullah@example.com" defaultValue={profile?.contact.email} />
              {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(', ')}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" name="phone" placeholder="e.g., +1 (555) 123-4567" defaultValue={profile?.contact.phone} />
              {state.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone.join(', ')}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience</Label>
              <Input id="experience" name="experience" placeholder="e.g., 7+ Years" defaultValue={profile?.experience} />
              {state.errors?.experience && <p className="text-sm text-destructive">{state.errors.experience.join(', ')}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" placeholder="e.g., Remote / Global" defaultValue={profile?.location} />
              {state.errors?.location && <p className="text-sm text-destructive">{state.errors.location.join(', ')}</p>}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea id="bio" name="bio" placeholder="A brief and engaging bio about yourself." defaultValue={profile?.bio} rows={4} />
            {state.errors?.bio && <p className="text-sm text-destructive">{state.errors.bio.join(', ')}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <Input 
              id="skills" 
              name="skills" 
              placeholder="e.g., Next.js, TypeScript, Generative AI" 
              defaultValue={
                Array.isArray(profile?.skills) 
                  ? profile.skills.join(', ')
                  : Object.values(profile?.skills || {}).flat().join(', ')
              } 
            />
            {state.errors?.skills && <p className="text-sm text-destructive">{state.errors.skills.join(', ')}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="achievements">Key Achievements (one per line)</Label>
            <Textarea 
              id="achievements" 
              name="achievements" 
              placeholder="Enter your key achievements, one per line..."
              defaultValue={profile?.achievements?.join('\n') || ''}
              rows={4} 
            />
            {state.errors?.achievements && <p className="text-sm text-destructive">{state.errors.achievements.join(', ')}</p>}
          </div>

          <p className="text-sm text-muted-foreground">
            💡 <strong>Pro Tip:</strong> For detailed skills management, use the Skills section in the admin menu. 
            For social links, please update the `profile.json` file directly.
          </p>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Portfolio Statistics</CardTitle>
          <CardDescription>These stats will be displayed on your experience page</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="yearsExperience">Years of Experience</Label>
              <Input 
                id="yearsExperience" 
                name="yearsExperience" 
                placeholder="e.g., 7+" 
                defaultValue={profile?.statistics?.yearsExperience} 
              />
              <p className="text-xs text-muted-foreground">Display format (e.g., 3+, 5+)</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="teamMembersLed">Team Members Led</Label>
              <Input 
                id="teamMembersLed" 
                name="teamMembersLed" 
                placeholder="e.g., 50+" 
                defaultValue={profile?.statistics?.teamMembersLed} 
              />
              <p className="text-xs text-muted-foreground">Total people managed</p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Note: Companies count and Technologies count are calculated automatically from your experience data.
          </p>
        </CardContent>
        <CardFooter className="flex justify-end gap-4">
            <SubmitButton buttonText="Save Changes" />
        </CardFooter>
      </Card>
    </form>
  );
}

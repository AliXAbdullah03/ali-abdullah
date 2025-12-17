import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ExperienceForm } from '@/components/experience-form';

export default function NewExperiencePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/admin/experience">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-headline font-bold">Add New Experience</h1>
          <p className="text-muted-foreground">Add a new professional experience to your timeline</p>
        </div>
      </div>

      <ExperienceForm />
    </div>
  );
}

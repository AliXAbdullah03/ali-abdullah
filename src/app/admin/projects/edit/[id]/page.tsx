import { ProjectForm } from '@/components/project-form';
import { getProjectById } from '@/lib/data';
import { notFound } from 'next/navigation';

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-bold">Edit Project</h1>
      <ProjectForm project={project} />
    </div>
  );
}

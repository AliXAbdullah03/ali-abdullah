'use server';

import { z } from 'zod';
import { saveExperience as save, deleteExperienceById as del } from '@/lib/data';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

const experienceSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required'),
  company: z.string().min(1, 'Company is required'),
  location: z.string().min(1, 'Location is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  type: z.string().min(1, 'Employment type is required'),
  description: z.string().min(1, 'Description is required'),
  achievements: z.string(),
  technologies: z.string(),
});

export async function saveExperienceAction(prevState: any, formData: FormData) {
  const validatedFields = experienceSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check your input.',
    };
  }

  const { achievements, technologies, ...experienceData } = validatedFields.data;

  const experienceToSave = {
    ...experienceData,
    endDate: experienceData.endDate || '',
    achievements: achievements.split('\n').map(achievement => achievement.trim()).filter(Boolean),
    technologies: technologies.split(',').map(tech => tech.trim()).filter(Boolean),
  };
  
  try {
    await save(experienceToSave);
  } catch (error) {
    return {
      message: 'Database Error: Failed to save experience.',
    };
  }
  
  revalidatePath('/admin/experience');
  revalidatePath('/');
  redirect('/admin/experience');
}

export async function deleteExperience(experienceId: string) {
    try {
        await del(experienceId);
        revalidatePath('/admin/experience');
        revalidatePath('/');
        return { message: 'Deleted Experience.' };
    } catch (error) {
        return { message: 'Database Error: Failed to Delete Experience.' };
    }
}


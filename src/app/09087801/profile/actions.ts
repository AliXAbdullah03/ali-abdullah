'use server';

import { z } from 'zod';
import { saveProfileData, getProfileData } from '@/lib/data';
import { revalidatePath } from 'next/cache';

const profileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  bio: z.string().min(1, 'Bio is required'),
  email: z.string().email('Must be a valid email'),
  skills: z.string().min(1, 'At least one skill is required'),
});

export async function saveProfile(prevState: any, formData: FormData) {
  const validatedFields = profileSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation Error: Please check your input.',
    };
  }

  const currentProfile = await getProfileData();
  const { name, bio, email, skills } = validatedFields.data;

  const profileToSave = {
    ...currentProfile,
    name,
    bio,
    contact: { email },
    skills: skills.split(',').map(skill => skill.trim()).filter(Boolean),
  };
  
  try {
    await saveProfileData(profileToSave);
  } catch (error) {
    return {
      message: 'Database Error: Failed to save profile.',
    };
  }
  
  revalidatePath('/09087801/profile');
  revalidatePath('/');
  
  return {
    success: true,
    message: 'Profile updated successfully!',
  };
}

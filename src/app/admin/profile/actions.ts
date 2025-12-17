'use server';

import { z } from 'zod';
import { saveProfileData, getProfileData } from '@/lib/data';
import { revalidatePath } from 'next/cache';

const profileSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  title: z.string().optional(),
  bio: z.string().min(1, 'Bio is required'),
  email: z.string().email('Must be a valid email'),
  phone: z.string().optional(),
  experience: z.string().optional(),
  location: z.string().optional(),
  skills: z.string().min(1, 'At least one skill is required'),
  achievements: z.string().optional(),
  yearsExperience: z.string().optional(),
  teamMembersLed: z.string().optional(),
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
  const { name, title, bio, email, phone, experience, location, skills, achievements, yearsExperience, teamMembersLed } = validatedFields.data;

  const profileToSave = {
    ...currentProfile,
    name,
    title,
    bio,
    experience,
    location,
    contact: { 
      email, 
      phone: phone || currentProfile.contact.phone 
    },
    skills: skills.split(',').map(skill => skill.trim()).filter(Boolean),
    achievements: achievements ? achievements.split('\n').map(achievement => achievement.trim()).filter(Boolean) : currentProfile.achievements,
    statistics: {
      yearsExperience: yearsExperience || currentProfile.statistics?.yearsExperience || '',
      teamMembersLed: teamMembersLed || currentProfile.statistics?.teamMembersLed || '',
    },
  };
  
  try {
    await saveProfileData(profileToSave);
  } catch (error) {
    return {
      message: 'Database Error: Failed to save profile.',
    };
  }
  
  revalidatePath('/admin/profile');
  revalidatePath('/');
  
  return {
    success: true,
    message: 'Profile updated successfully!',
  };
}

import { Github, Linkedin, Mail, Instagram, type Icon as LucideIcon } from 'lucide-react';
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';

// Helper to map string names to Lucide icons
const iconMap: { [key: string]: LucideIcon } = {
  Github,
  Linkedin,
  Instagram,
  Mail,
};

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  hint: string;
  url: string;
  tags: string[];
}

// This interface is for the data as it's stored in JSON
interface ProfileData {
  name: string;
  title?: string;
  bio: string;
  experience?: string;
  location?: string;
  contact: {
    email: string;
    phone?: string;
  };
  skills: {
    ai_ml: string[];
    programming: string[];
    frameworks: string[];
    tools: string[];
  } | string[];
  achievements?: string[];
  socials: {
    name: string;
    url: string;
    icon?: string;
  }[];
  statistics?: {
    yearsExperience?: string;
    teamMembersLed?: string;
  };
}

// This interface is for the data used in the application, with Icon components
export interface Profile {
  name: string;
  title?: string;
  bio: string;
  experience?: string;
  location?: string;
  contact: {
    email: string;
    phone?: string;
  };
  skills: {
    ai_ml: string[];
    programming: string[];
    frameworks: string[];
    tools: string[];
  } | string[];
  achievements?: string[];
  socials: {
    name: string;
    url: string;
    icon: LucideIcon;
  }[];
  statistics?: {
    yearsExperience?: string;
    teamMembersLed?: string;
  };
}


export interface AnalyticsData {
  timestamp: string;
}

export interface Lead {
  timestamp: string;
  name: string;
  email: string;
  phone: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

const dataDir = path.join(process.cwd(), 'src/lib/data');
const projectsFilePath = path.join(dataDir, 'projects.json');
const analyticsFilePath = path.join(dataDir, 'analytics.json');
const profileFilePath = path.join(dataDir, 'profile.json');
const leadsCsvFilePath = path.join(dataDir, 'leads.csv');
const experiencesFilePath = path.join(dataDir, 'experiences.json');

async function ensureDataDirExists() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (error) {
    console.error("Could not create data directory", error);
  }
}

async function readJsonFile<T>(filePath: string): Promise<T> {
  try {
    await ensureDataDirExists();
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as T;
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
      // If the file doesn't exist, we should handle it gracefully.
      // For array-based files, we write an empty array.
      // For object-based files, we might need a default object.
      if (filePath.endsWith('.json')) {
        const emptyState = filePath.includes('projects') || filePath.includes('analytics') ? [] : {};
        await fs.writeFile(filePath, JSON.stringify(emptyState, null, 2));
        return emptyState as T;
      }
    }
    throw error;
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDataDirExists();
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

// Profile Data
export async function getProfileData(): Promise<Profile> {
  const profileData = await readJsonFile<ProfileData>(profileFilePath);
  
  // Map social names to actual Icon components
  const socialsWithIcons = profileData.socials.map(social => ({
    ...social,
    icon: iconMap[social.icon || social.name] || Mail // Fallback icon
  }));

  return { ...profileData, socials: socialsWithIcons };
}

export async function saveProfileData(profileData: Omit<Profile, 'socials'> & { socials: { name: string; url: string }[] }): Promise<void> {
    const dataToSave: ProfileData = {
        name: profileData.name,
        bio: profileData.bio,
        contact: profileData.contact,
        skills: profileData.skills,
        socials: profileData.socials.map(({ name, url }) => ({ name, url })),
        statistics: profileData.statistics,
    };
    await writeJsonFile<ProfileData>(profileFilePath, dataToSave);
}


// Projects
export async function getProjects(): Promise<Project[]> {
  return (await readJsonFile<Project[]>(projectsFilePath)) || [];
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find(p => p.id === id);
}

export async function saveProject(projectData: Omit<Project, 'id'> & { id?: string }): Promise<Project> {
  const projects = await getProjects();
  if (projectData.id) {
    const index = projects.findIndex(p => p.id === projectData.id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...projectData, id: projectData.id };
      await writeJsonFile<Project[]>(projectsFilePath, projects);
      return projects[index];
    }
    throw new Error('Project not found');
  } else {
    const newProject: Project = { ...projectData, id: randomUUID() };
    projects.unshift(newProject);
    await writeJsonFile<Project[]>(projectsFilePath, projects);
    return newProject;
  }
}

export async function deleteProjectById(id: string): Promise<void> {
  const projects = await getProjects();
  const updatedProjects = projects.filter(p => p.id !== id);
  await writeJsonFile<Project[]>(projectsFilePath, updatedProjects);
}

// Analytics
export async function getAnalyticsData(): Promise<AnalyticsData[]> {
    return (await readJsonFile<AnalyticsData[]>(analyticsFilePath)) || [];
}

export async function recordVisit(): Promise<void> {
    const visits = await getAnalyticsData();
    const newVisit: AnalyticsData = {
        timestamp: new Date().toISOString(),
    };
    visits.push(newVisit);
    await writeJsonFile<AnalyticsData[]>(analyticsFilePath, visits);
}

// Leads
export async function getLeadsData(): Promise<Lead[]> {
    await ensureDataDirExists();
    try {
        const csvData = await fs.readFile(leadsCsvFilePath, 'utf-8');
        const lines = csvData.trim().split('\n');
        if (lines.length <= 1) return [];
        
        const headers = lines[0].split(',').map(h => h.trim());
        return lines.slice(1).map(line => {
            const values = line.split(',');
            const leadObject: any = {};
            headers.forEach((header, index) => {
                leadObject[header] = values[index] ? values[index].replace(/"/g, '') : '';
            });
            return leadObject as Lead;
        });
    } catch (error) {
        if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
            await fs.writeFile(leadsCsvFilePath, 'timestamp,name,email,phone\n');
            return [];
        }
        throw error;
    }
}

export async function saveLead(leadData: { name: string; email: string; phone?: string }): Promise<void> {
    const leads = await getLeadsData(); // This also ensures file and headers exist
    const timestamp = new Date().toISOString();
    const newLead: Lead = {
        timestamp,
        name: leadData.name,
        email: leadData.email,
        phone: leadData.phone || '',
    };
    
    // Simple CSV row creation
    const csvRow = `\n"${newLead.timestamp}","${newLead.name}","${newLead.email}","${newLead.phone}"`;

    await fs.appendFile(leadsCsvFilePath, csvRow);
}

// Experiences
export async function getExperiences(): Promise<Experience[]> {
  return (await readJsonFile<Experience[]>(experiencesFilePath)) || [];
}

export async function getExperienceById(id: string): Promise<Experience | undefined> {
  const experiences = await getExperiences();
  return experiences.find(exp => exp.id === id);
}

export async function saveExperience(experienceData: Omit<Experience, 'id'> & { id?: string }): Promise<Experience> {
  const experiences = await getExperiences();
  if (experienceData.id) {
    const index = experiences.findIndex(exp => exp.id === experienceData.id);
    if (index !== -1) {
      experiences[index] = { ...experiences[index], ...experienceData, id: experienceData.id };
      await writeJsonFile<Experience[]>(experiencesFilePath, experiences);
      return experiences[index];
    }
    throw new Error('Experience not found');
  } else {
    const newExperience: Experience = { ...experienceData, id: randomUUID() } as Experience;
    experiences.unshift(newExperience);
    await writeJsonFile<Experience[]>(experiencesFilePath, experiences);
    return newExperience;
  }
}

export async function deleteExperienceById(id: string): Promise<void> {
  const experiences = await getExperiences();
  const updatedExperiences = experiences.filter(exp => exp.id !== id);
  await writeJsonFile<Experience[]>(experiencesFilePath, updatedExperiences);
}

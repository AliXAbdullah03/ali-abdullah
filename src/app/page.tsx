import { ProfileSection } from '@/components/profile-section';
import { ProjectsSection } from '@/components/projects-section';
import { SkillsSection } from '@/components/skills-section';
import { ExperienceSection } from '@/components/experience-section';
import { Navigation } from '@/components/navigation';
import { DynamicBackground } from '@/components/dynamic-background';
import { getProfileData, getProjects } from '@/lib/data';
import { PageViewTracker } from '@/components/page-view-tracker';
import { LeadCaptureModal } from '@/components/lead-capture-modal';
import { Button } from '@/components/ui/button';
import { BackToTopButton } from '@/components/back-to-top-button';
import { Mail, Github, Linkedin } from 'lucide-react';

export default async function Home() {
  const projectsData = await getProjects();
  const profileData = await getProfileData();

  const pageContent = `
    Profile: ${profileData.name}. ${profileData.bio}. Skills: ${Array.isArray(profileData.skills) 
      ? profileData.skills.join(', ')
      : Object.values(profileData.skills || {}).flat().join(', ')}.
    Projects: ${projectsData.map(p => `${p.title}: ${p.description}`).join('. ')}
  `;

  return (
    <>
      <PageViewTracker />
      <LeadCaptureModal />
      <Navigation />
      <DynamicBackground pageContent={pageContent} />
      
      <main className="relative z-10">
        <ProfileSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection projects={projectsData} />
      </main>

      {/* Back to Top Button */}
      <BackToTopButton />

      {/* Footer */}
      <footer className="relative z-10 py-16 bg-card/50 backdrop-blur-sm border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold gradient-text">{profileData.name}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {profileData.title || 'Senior AI Engineer & Software Architect'} with {profileData.statistics?.yearsExperience || profileData.experience || '4+'} years of experience 
                building cutting-edge intelligent systems that transform businesses.
              </p>
              <div className="flex items-center gap-3">
                {profileData.socials.map((social) => (
                  <Button key={social.name} asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                    <a href={social.url} target="_blank" aria-label={social.name}>
                      {social.name.toLowerCase() === 'github' && <Github className="h-5 w-5" />}
                      {social.name.toLowerCase() === 'linkedin' && <Linkedin className="h-5 w-5" />}
                      {(social.name.toLowerCase() === 'mail' || social.name.toLowerCase() === 'email') && <Mail className="h-5 w-5" />}
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
              <div className="space-y-2">
                <a href="#skills" className="block text-muted-foreground hover:text-primary transition-colors">Skills</a>
                <a href="#experience" className="block text-muted-foreground hover:text-primary transition-colors">Experience</a>
                <a href="#projects" className="block text-muted-foreground hover:text-primary transition-colors">Projects</a>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Get In Touch</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>Ready to discuss your next AI project?</p>
                <p>Let's build something amazing together.</p>
              </div>
              <Button asChild className="neon-glow">
                <a href={`mailto:${profileData.contact.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Start a Conversation
                </a>
              </Button>
            </div>
          </div>

          <div className="pt-8 border-t border-border/50 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
            <p className="mt-2 text-sm">Built with Next.js, TypeScript, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </>
  );
}

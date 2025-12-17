import type { Project } from '@/lib/data';
import { ProjectCard } from './project-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink, Star } from 'lucide-react';

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const featuredProjects = projects.slice(0, 3);
  const otherProjects = projects.slice(3);

  return (
    <section id="projects" className="py-20 relative scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore my portfolio of innovative AI and software engineering projects that demonstrate 
            expertise in cutting-edge technologies and real-world problem solving.
          </p>
          
          {/* Project Stats */}
          <div className="flex justify-center gap-8 mb-12">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">1M+</div>
              <div className="text-sm text-muted-foreground">Users Impacted</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Technologies Used</div>
            </div>
          </div>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <div 
              key={project.id}
              className="group relative"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <ProjectCard project={project} featured={true} />
            </div>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center mb-8">
              More <span className="text-primary">Projects</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <div 
                  key={project.id}
                  className="group relative"
                  style={{ animationDelay: `${(index + 3) * 150}ms` }}
                >
                  <ProjectCard project={project} featured={false} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50">
            <div className="text-left">
              <h3 className="font-bold text-foreground">Interested in collaborating?</h3>
              <p className="text-sm text-muted-foreground">Let's discuss your next AI project</p>
            </div>
            <Button size="lg" className="neon-glow">
              <Github className="mr-2 h-4 w-4" />
              View All Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

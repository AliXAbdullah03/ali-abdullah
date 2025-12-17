import type { Project } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, Star, Eye } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const getProjectStats = (title: string) => {
    switch (title) {
      case 'Real-time Accident Detection':
        return { stars: '2.3k', users: '50k+' };
      case 'Sales-Generating AI Chatbot':
        return { stars: '1.8k', users: '25k+' };
      case 'Custom Image Generator for Marketing':
        return { stars: '3.1k', users: '100k+' };
      case 'AI CV Maker & HR Consultancy':
        return { stars: '1.5k', users: '15k+' };
      case 'Speaking and Copying Avatar (TTS)':
        return { stars: '2.7k', users: '75k+' };
      default:
        return { stars: '1.2k', users: '10k+' };
    }
  };

  const stats = getProjectStats(project.title);

  if (featured) {
    return (
      <Dialog>
        <DialogTrigger asChild>
          <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-500 cursor-pointer hover:shadow-2xl hover:shadow-primary/20 animate-slide-up">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            {/* Featured Badge */}
            <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                <Star className="h-3 w-3 mr-1" />
                Featured
              </Badge>
            </div>

            <CardContent className="p-0 relative z-10">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={project.hint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Hover Overlay Content */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex gap-3">
                    <Button size="sm" variant="secondary" className="backdrop-blur-sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button size="sm" className="neon-glow">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <CardTitle className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Github className="h-4 w-4" />
                      {stats.stars}
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {stats.users}
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-primary hover:text-primary/80">
                    Learn More →
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[700px]">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold gradient-text">{project.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
                data-ai-hint={project.hint}
              />
            </div>
            <DialogDescription className="text-base text-foreground leading-relaxed">
              {project.description}
            </DialogDescription>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
            <div className="flex gap-3 pt-4">
              <Button className="flex-1 neon-glow">
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live Demo
              </Button>
              <Button variant="outline" className="flex-1">
                <Github className="mr-2 h-4 w-4" />
                View Source Code
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  // Regular project card
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-primary/10 animate-slide-up">
          <CardContent className="p-0">
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                data-ai-hint={project.hint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            <div className="p-4 space-y-3">
              <CardTitle className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground line-clamp-2">
                {project.description}
              </CardDescription>
              
              <div className="flex flex-wrap gap-1">
                {project.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {project.tags.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{project.tags.length - 3}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold gradient-text">{project.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative aspect-video rounded-md overflow-hidden">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              data-ai-hint={project.hint}
            />
          </div>
          <DialogDescription className="text-base text-foreground">
            {project.description}
          </DialogDescription>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
          <div className="flex gap-3 pt-4">
            <Button className="flex-1">
              <ExternalLink className="mr-2 h-4 w-4" />
              View Project
            </Button>
            <Button variant="outline" className="flex-1">
              <Github className="mr-2 h-4 w-4" />
              Source Code
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

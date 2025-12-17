import { getProfileData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Calendar, Github, Linkedin, Twitter, Instagram, Download } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { RequestQuoteDialog } from './request-quote-dialog';

export async function ProfileSection() {
  const profileData = await getProfileData();
  
  const getSocialIcon = (social: any) => {
    // Get the icon name from various possible sources
    let iconName = '';
    if (typeof social.icon === 'string') {
      iconName = social.icon.toLowerCase();
    } else if (social.icon?.name) {
      iconName = social.icon.name.toLowerCase();
    } else {
      iconName = social.name.toLowerCase();
    }
    
    switch (iconName) {
      case 'github':
        return <Github className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'mail':
      case 'email':
        return <Mail className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };
  
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 scroll-mt-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-pulse-slow delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile Info */}
          <div className="space-y-8 animate-slide-left">
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{profileData.experience} Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{profileData.location}</span>
                </div>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="gradient-text">{profileData.name}</span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-semibold text-primary">
                {profileData.title}
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {profileData.bio}
              </p>
            </div>

            {/* Key Achievements */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">Key Achievements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(profileData.achievements || []).slice(0, 4).map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-muted-foreground">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <RequestQuoteDialog />
              <Button asChild size="lg" className="neon-glow">
                <a href={`mailto:${profileData.contact.email}`}>
                  <Mail className="mr-2 h-4 w-4" /> Get In Touch
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/ML AND AI DUbai.pdf" download>
                  <Download className="mr-2 h-4 w-4" /> Download CV
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {profileData.socials.map((social) => (
                <Button key={social.name} asChild variant="ghost" size="icon" className="text-muted-foreground hover:text-primary hover:scale-110 transition-transform">
                  <Link href={social.url} target="_blank" aria-label={social.name}>
                    {getSocialIcon(social)}
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex justify-center animate-slide-right">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full blur-2xl opacity-30 animate-glow"></div>
              <Avatar className="w-96 h-96 border-4 border-primary/20 shadow-2xl relative z-10 overflow-hidden">
                <AvatarImage src="/profile.png" alt={profileData.name} className="object-cover object-[center_30%]" />
                <AvatarFallback className="text-7xl font-bold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {profileData.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full animate-float delay-1000"></div>
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-cyan-500 rounded-full animate-float delay-2000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

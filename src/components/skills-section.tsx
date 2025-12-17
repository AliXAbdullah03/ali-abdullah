import { getProfileData } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, Code, Wrench, Database } from 'lucide-react';

export async function SkillsSection() {
  const profileData = await getProfileData();
  
  // Handle both old array format and new object format
  const skillsData = Array.isArray(profileData.skills) 
    ? {
        ai_ml: profileData.skills.filter(skill => 
          ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Natural Language Processing', 'Generative AI', 'Large Language Models', 'Neural Networks', 'Reinforcement Learning'].includes(skill)
        ),
        programming: profileData.skills.filter(skill => 
          ['Python', 'JavaScript/TypeScript', 'Java', 'C++', 'Go', 'Rust'].includes(skill)
        ),
        frameworks: profileData.skills.filter(skill => 
          ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'LangChain', 'Hugging Face', 'Next.js', 'React', 'Node.js'].includes(skill)
        ),
        tools: profileData.skills.filter(skill => 
          ['Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'Azure', 'Git', 'CI/CD', 'MongoDB', 'PostgreSQL'].includes(skill)
        )
      }
    : profileData.skills;

  const skillCategories = [
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: skillsData.ai_ml || [],
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Programming Languages',
      icon: Code,
      skills: skillsData.programming || [],
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Frameworks & Libraries',
      icon: Wrench,
      skills: skillsData.frameworks || [],
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Tools & Technologies',
      icon: Database,
      skills: skillsData.tools || [],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const getSkillLevel = (skill: string) => {
    // Simulate skill levels based on common patterns
    if (['Python', 'Machine Learning', 'Deep Learning', 'PyTorch', 'TensorFlow'].includes(skill)) {
      return 95;
    }
    if (['JavaScript/TypeScript', 'React', 'Next.js', 'Computer Vision'].includes(skill)) {
      return 90;
    }
    if (['Java', 'C++', 'AWS', 'Docker', 'Git'].includes(skill)) {
      return 85;
    }
    if (['Go', 'Rust', 'Kubernetes', 'MongoDB'].includes(skill)) {
      return 80;
    }
    return 75;
  };

  return (
    <section id="skills" className="py-20 relative scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            With {profileData.statistics?.yearsExperience || profileData.experience || '4+'} years of experience, I've mastered a comprehensive range of technologies 
            spanning AI/ML, software development, and cloud infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={category.title}
              className="group relative p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${category.color} text-white`}>
                  <category.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => {
                  const level = getSkillLevel(skill);
                  return (
                    <div key={skill} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-foreground">{skill}</span>
                        <span className="text-sm text-muted-foreground">{level}%</span>
                      </div>
                      <Progress 
                        value={level} 
                        className="h-2 bg-secondary"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Additional Skills Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Additional Competencies</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Agile Development', 'DevOps', 'Microservices', 'API Design',
              'Data Engineering', 'MLOps', 'Cloud Architecture', 'Security',
              'Performance Optimization', 'System Design', 'Leadership',
              'Technical Writing', 'Mentoring', 'Research'
            ].map((skill) => (
              <Badge 
                key={skill} 
                variant="secondary" 
                className="px-4 py-2 text-sm hover:bg-primary/10 transition-colors cursor-default"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Palette, Type, Image, Globe, Edit } from 'lucide-react';
import Link from 'next/link';

export default function ContentAdminPage() {
  const contentSections = [
    {
      title: 'Site Appearance',
      description: 'Customize colors, fonts, and visual elements',
      icon: Palette,
      items: [
        { name: 'Color Scheme', status: 'Configured', badge: 'primary' },
        { name: 'Typography', status: 'Configured', badge: 'primary' },
        { name: 'Animations', status: 'Configured', badge: 'primary' },
        { name: 'Background Effects', status: 'Configured', badge: 'primary' }
      ]
    },
    {
      title: 'SEO & Metadata',
      description: 'Manage site metadata and search optimization',
      icon: Globe,
      items: [
        { name: 'Page Titles', status: 'Optimized', badge: 'secondary' },
        { name: 'Meta Descriptions', status: 'Optimized', badge: 'secondary' },
        { name: 'Keywords', status: 'Optimized', badge: 'secondary' },
        { name: 'Open Graph', status: 'Optimized', badge: 'secondary' }
      ]
    },
    {
      title: 'Navigation & Layout',
      description: 'Configure site navigation and layout settings',
      icon: Settings,
      items: [
        { name: 'Main Navigation', status: 'Active', badge: 'default' },
        { name: 'Footer Content', status: 'Active', badge: 'default' },
        { name: 'Page Layout', status: 'Active', badge: 'default' },
        { name: 'Responsive Design', status: 'Active', badge: 'default' }
      ]
    },
    {
      title: 'Media & Assets',
      description: 'Manage images, icons, and other media files',
      icon: Image,
      items: [
        { name: 'Profile Images', status: 'Uploaded', badge: 'outline' },
        { name: 'Project Images', status: 'Uploaded', badge: 'outline' },
        { name: 'Icons & Graphics', status: 'Uploaded', badge: 'outline' },
        { name: 'Background Assets', status: 'Uploaded', badge: 'outline' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Content Management</h1>
          <p className="text-muted-foreground">Manage site-wide content, appearance, and configuration</p>
        </div>
        <Button variant="outline">
          <Settings className="mr-2 h-4 w-4" />
          Site Settings
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {contentSections.map((section) => (
          <Card key={section.title}>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <section.icon className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-xl">{section.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {section.items.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={item.badge as any} className="text-xs">
                      {item.status}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Palette className="h-6 w-6" />
              <span>Customize Theme</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Type className="h-6 w-6" />
              <span>Edit Typography</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Image className="h-6 w-6" />
              <span>Manage Media</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Site Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Site Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">5</div>
              <div className="text-sm text-muted-foreground">Main Sections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">15+</div>
              <div className="text-sm text-muted-foreground">Components</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Responsive</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">A+</div>
              <div className="text-sm text-muted-foreground">Performance</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

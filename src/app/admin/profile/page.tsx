import { ProfileForm } from '@/components/profile-form';
import { getProfileData } from '@/lib/data';

export default async function ProfilePage() {
    const profileData = await getProfileData();

    // We only pass the serializable parts of the profile data to the client component.
    const plainProfileData = {
        name: profileData.name,
        title: profileData.title,
        bio: profileData.bio,
        experience: profileData.experience,
        location: profileData.location,
        contact: profileData.contact,
        skills: profileData.skills,
        achievements: profileData.achievements,
        socials: profileData.socials.map(s => ({ name: s.name, url: s.url, icon: s.icon.name })),
        statistics: profileData.statistics,
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-headline font-bold">Edit Profile</h1>
                <p className="text-muted-foreground">Update your personal information, contact details, and professional summary.</p>
            </div>
            <ProfileForm profile={plainProfileData} />
        </div>
    );
}

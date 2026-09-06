

import React from 'react';
import { UserProfile, Experience, Education, Project, Certification } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

// --- Reusable Components (Moved Outside Profile to prevent re-creation on render) ---

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const EditableField: React.FC<{
    isEditing: boolean;
    label: string;
    name: string;
    value: string | undefined | null;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    component?: 'input' | 'textarea';
    [key: string]: any;
}> = ({ isEditing, label, name, value, onChange, component = 'input', ...props }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
        {isEditing ? (
            React.createElement(component, {
                id: name,
                type: 'text',
                name,
                value: value ?? '', // Prevent uncontrolled component warning
                onChange,
                className: "mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                ...props
            })
        ) : (
            <p className="mt-1 text-md text-gray-800">{value || <span className="text-gray-500">Not provided</span>}</p>
        )}
    </div>
);

const ProfileSection = <T extends {id: string}>(
    { title, sectionName, items, fields, isEditing, onAdd, onRemove, onChange }: {
        title: string;
        sectionName: keyof UserProfile;
        items: T[];
        fields: { label: string; name: keyof T; component?: 'input' | 'textarea' }[];
        isEditing: boolean;
        onAdd: () => void;
        onRemove: (index: number) => void;
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, section: keyof UserProfile, index: number) => void;
    }
) => (
    <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
        <CardHeader className="flex flex-row justify-between items-center">
            <CardTitle>{title}</CardTitle>
            {isEditing && <Button size="sm" variant="outline" onClick={onAdd}><Icon name="Plus" className="h-4 w-4 mr-2" />Add</Button>}
        </CardHeader>
        <CardContent className="space-y-6">
            {items.length > 0 ? items.map((item, index) => (
                <div key={item.id} className="border-t pt-4 space-y-4 relative">
                     {isEditing && (
                        <Button variant="destructive" size="icon" className="absolute top-4 right-0 h-8 w-8" onClick={() => onRemove(index)}>
                            <Icon name="Trash2" className="h-4 w-4" />
                        </Button>
                    )}
                    {fields.map(field => (
                       <EditableField 
                            key={field.name as string} 
                            isEditing={isEditing}
                            label={field.label} 
                            name={field.name as string}
                            value={item[field.name] as string}
                            onChange={(e) => onChange(e, sectionName, index)}
                            component={field.component || 'input'}
                            rows={field.component === 'textarea' ? 3 : undefined}
                        />
                    ))}
                </div>
            )) : !isEditing && <p className="text-gray-600">No information provided.</p>}
             {items.length === 0 && isEditing && (
                <div className="text-center py-4">
                    <p className="text-gray-600">Click the "Add" button to add your first entry.</p>
                </div>
             )}
        </CardContent>
    </Card>
);

// --- Main Profile Component ---

const initialProfileState: UserProfile = {
    name: 'Alex Doe',
    headline: 'Software Engineer at TechCorp',
    email: 'alex.doe@example.com',
    profilePicture: null,
    socialLinks: { linkedin: '', github: '', portfolio: '' },
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    skills: [],
    otherInfo: '',
};

const Profile: React.FC = () => {
    const { user, updateUserProfile } = useAuth();
    const [profile, setProfile] = React.useState<UserProfile>(user?.profile || initialProfileState);
    const [profilePictureFile, setProfilePictureFile] = React.useState<File | null>(null);
    const [isEditing, setIsEditing] = React.useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const [newSkill, setNewSkill] = React.useState('');
    const [editingSkillIndex, setEditingSkillIndex] = React.useState<number | null>(null);
    const [editingSkillValue, setEditingSkillValue] = React.useState('');
    const [notification, setNotification] = React.useState<{ type: 'success' | 'error', message: string } | null>(null);

    React.useEffect(() => {
        if (user?.profile) {
            if (!isEditing) {
              setProfile(user.profile);
            }
        } else {
            setIsEditing(true);
        }
    }, [user, isEditing]);

    const showNotification = (type: 'success' | 'error', message: string) => {
        setNotification({ type, message });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleSave = () => {
        if(user) {
            updateUserProfile(profile, profilePictureFile || undefined);
            setIsEditing(false);
            showNotification('success', 'Profile updated successfully!');
        }
    };

    const handleCancel = () => {
        if (user?.profile) setProfile(user.profile);
        else setProfile(initialProfileState);
        setIsEditing(false);
        setEditingSkillIndex(null);
    }
    
    const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setProfilePictureFile(file);
        const reader = new FileReader();
        reader.onloadend = () => {
            setProfile(p => ({ ...p, profilePicture: reader.result as string }));
        };
        reader.readAsDataURL(file);
    };

    const handleRemovePicture = () => {
        setProfile(p => ({ ...p, profilePicture: null }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, section?: keyof UserProfile, index?: number) => {
        const { name, value } = e.target;
        setProfile(prev => {
            if (section) {
                if (index !== undefined) {
                    const sectionArray = [...(prev[section] as any[])];
                    sectionArray[index] = { ...sectionArray[index], [name]: value };
                    return { ...prev, [section]: sectionArray };
                } else {
                    return {...prev, [section]: { ...(prev[section] as object), [name]: value }};
                }
            } else {
                return { ...prev, [name]: value };
            }
        });
    };
    
    const addToArray = (section: keyof UserProfile) => {
        const newItem = 
            section === 'experience' ? { id: Date.now().toString(), role: '', company: '', duration: '', description: '' } :
            section === 'education' ? { id: Date.now().toString(), institution: '', degree: '', duration: '' } :
            section === 'projects' ? { id: Date.now().toString(), name: '', description: '', link: '' } :
            section === 'certifications' ? { id: Date.now().toString(), name: '', issuingOrganization: '', date: '' } :
            null;
       if (newItem) {
            setProfile(p => ({ ...p, [section]: [...(p[section] as any[]), newItem] }));
        }
    };

    const removeFromArray = (section: keyof UserProfile, index: number) => {
        setProfile(p => ({...p, [section]: (p[section] as any[]).filter((_, i) => i !== index)}));
    };
    
    const handleAddSkill = () => {
        if (!newSkill.trim()) return;
        if (profile.skills.length >= 20) {
            showNotification('error', 'You have reached the maximum of 20 skills.');
            return;
        }
        setProfile(p => ({ ...p, skills: [...p.skills, newSkill.trim()] }));
        setNewSkill('');
    };
    
    const handleEditSkill = (index: number) => {
        setEditingSkillIndex(index);
        setEditingSkillValue(profile.skills[index]);
    };
    
    const handleSaveSkillUpdate = (index: number) => {
        if (!editingSkillValue.trim()) return;
        setProfile(p => {
            const updatedSkills = [...p.skills];
            updatedSkills[index] = editingSkillValue.trim();
            return { ...p, skills: updatedSkills };
        });
        setEditingSkillIndex(null);
    };
    
    const handleRemoveSkill = (indexToRemove: number) => {
        setProfile(p => ({
            ...p,
            skills: p.skills.filter((_, index) => index !== indexToRemove),
        }));
    };

    return (
        <div className="space-y-6">
            {notification && (
                 <div className={`fixed top-20 right-5 z-50 p-4 rounded-lg shadow-lg text-white ${notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
                    {notification.message}
                </div>
            )}
            <Card className="opacity-0 animate-fadeInUp">
                <CardHeader className="flex-row justify-between items-center">
                    <div>
                        <CardTitle className="text-2xl">Your Professional Profile</CardTitle>
                        <CardDescription>This information will be visible to other members of the network.</CardDescription>
                    </div>
                     {isEditing ? (
                        <div className="flex space-x-2">
                            <Button onClick={handleSave}><Icon name="Save" className="h-4 w-4 mr-2" />Save Changes</Button>
                            <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
                        </div>
                    ) : (
                        <Button onClick={() => setIsEditing(true)}><Icon name="Pencil" className="h-4 w-4 mr-2" />Edit Profile</Button>
                    )}
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-6">
                    <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
                         <CardHeader>
                            <CardTitle>Profile Picture</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center space-y-4">
                             <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center ring-4 ring-white shadow-md">
                                {profile.profilePicture ? (
                                    <img src={profile.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <Icon name="User" className="w-20 h-20 text-gray-400" />
                                )}
                            </div>
                            {isEditing && (
                                <div className="flex space-x-2">
                                    <Button size="sm" variant="outline" onClick={() => fileInputRef.current?.click()}>
                                        <Icon name="Upload" className="h-4 w-4 mr-2" />
                                        Upload
                                    </Button>
                                    <input type="file" ref={fileInputRef} onChange={handlePictureChange} className="hidden" accept="image/*" />
                                    {profile.profilePicture && (
                                        <Button size="sm" variant="destructive" onClick={handleRemovePicture}>
                                            <Icon name="Trash2" className="h-4 w-4 mr-2" />
                                            Remove
                                        </Button>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
                        <CardHeader>
                            <CardTitle>Contact & Socials</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <EditableField isEditing={isEditing} label="Full Name" name="name" value={profile.name} onChange={handleInputChange} />
                            <EditableField isEditing={isEditing} label="Headline" name="headline" value={profile.headline} onChange={handleInputChange} />
                            <EditableField isEditing={isEditing} label="Email" name="email" value={profile.email} onChange={handleInputChange} />
                            <EditableField isEditing={isEditing} label="LinkedIn Profile" name="linkedin" value={profile.socialLinks?.linkedin} onChange={(e) => handleInputChange(e, "socialLinks")} />
                            <EditableField isEditing={isEditing} label="GitHub Profile" name="github" value={profile.socialLinks?.github} onChange={(e) => handleInputChange(e, "socialLinks")} />
                            <EditableField isEditing={isEditing} label="Portfolio Website" name="portfolio" value={profile.socialLinks?.portfolio} onChange={(e) => handleInputChange(e, "socialLinks")} />
                        </CardContent>
                    </Card>

                    <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
                        <CardHeader>
                            <CardTitle>Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {profile.skills.map((skill, index) => (
                                    <div key={index} className="flex items-center bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">
                                        {isEditing && editingSkillIndex === index ? (
                                            <>
                                                <input
                                                    type="text"
                                                    value={editingSkillValue}
                                                    onChange={(e) => setEditingSkillValue(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') handleSaveSkillUpdate(index);
                                                        if (e.key === 'Escape') setEditingSkillIndex(null);
                                                    }}
                                                    className="bg-transparent focus:outline-none w-24 text-xs"
                                                    autoFocus
                                                />
                                                <div className="ml-2 flex items-center space-x-1">
                                                    <button type="button" onClick={() => handleSaveSkillUpdate(index)} className="hover:text-green-600" aria-label="Save skill">
                                                        <Icon name="Check" className="h-4 w-4" />
                                                    </button>
                                                    <button type="button" onClick={() => setEditingSkillIndex(null)} className="hover:text-red-600" aria-label="Cancel edit">
                                                        <Icon name="X" className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <span>{skill}</span>
                                                {isEditing && (
                                                    <div className="ml-2 flex items-center space-x-1">
                                                        <button type="button" onClick={() => handleEditSkill(index)} className="p-0.5 rounded-full hover:bg-black/10" aria-label={`Edit skill ${skill}`}>
                                                            <Icon name="Pencil" className="h-4 w-4" />
                                                        </button>
                                                        <button type="button" onClick={() => handleRemoveSkill(index)} className="p-0.5 rounded-full hover:bg-black/10" aria-label={`Remove skill ${skill}`}>
                                                            <Icon name="Trash2" className="h-4 w-4 text-black" />
                                                        </button>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {isEditing && (
                                <div className="mt-4 flex gap-2">
                                    <input
                                        type="text"
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') handleAddSkill() }}
                                        placeholder="Add a new skill"
                                        className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                    />
                                    <Button size="sm" onClick={handleAddSkill}>Add</Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <ProfileSection<Experience>
                        title="Work Experience"
                        sectionName="experience"
                        items={profile.experience}
                        fields={[
                            { label: 'Role', name: 'role' },
                            { label: 'Company', name: 'company' },
                            { label: 'Duration', name: 'duration' },
                            { label: 'Description', name: 'description', component: 'textarea' },
                        ]}
                        isEditing={isEditing}
                        onAdd={() => addToArray('experience')}
                        onRemove={(index) => removeFromArray('experience', index)}
                        onChange={handleInputChange}
                    />
                    <ProfileSection<Education>
                        title="Education"
                        sectionName="education"
                        items={profile.education}
                        fields={[
                            { label: 'Institution', name: 'institution' },
                            { label: 'Degree', name: 'degree' },
                            { label: 'Duration', name: 'duration' },
                        ]}
                        isEditing={isEditing}
                        onAdd={() => addToArray('education')}
                        onRemove={(index) => removeFromArray('education', index)}
                        onChange={handleInputChange}
                    />
                    <ProfileSection<Project>
                        title="Projects"
                        sectionName="projects"
                        items={profile.projects}
                        fields={[
                            { label: 'Project Name', name: 'name' },
                            { label: 'Description', name: 'description', component: 'textarea' },
                            { label: 'Link', name: 'link' },
                        ]}
                        isEditing={isEditing}
                        onAdd={() => addToArray('projects')}
                        onRemove={(index) => removeFromArray('projects', index)}
                        onChange={handleInputChange}
                    />
                    <ProfileSection<Certification>
                        title="Certifications"
                        sectionName="certifications"
                        items={profile.certifications}
                        fields={[
                            { label: 'Certification Name', name: 'name' },
                            { label: 'Issuing Organization', name: 'issuingOrganization' },
                            { label: 'Date Issued', name: 'date' },
                        ]}
                        isEditing={isEditing}
                        onAdd={() => addToArray('certifications')}
                        onRemove={(index) => removeFromArray('certifications', index)}
                        onChange={handleInputChange}
                    />
                </div>
            </div>
        </div>
    );
};
export default Profile;
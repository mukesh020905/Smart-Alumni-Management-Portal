import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole, Experience, Education, UserProfile, Job, Resource, User, ResearchOpportunity } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import Button from '../components/ui/Button';
import CreateJobModal from '../components/CreateJobModal';
import JobDetailModal from '../components/JobDetailModal';
import ConfirmationModal from '../components/ConfirmationModal';
import CreateResearchModal from '../components/CreateResearchModal';
import ResearchDetailModal from '../components/ResearchDetailModal';


const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const inputStyle = "mt-1 block w-full rounded-md border border-gray-300 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 sm:text-sm px-3 py-2 text-gray-900";

const formatTimeAgo = (isoDate: string) => {
    const date = new Date(isoDate);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    let interval = seconds / 86400;
    if (interval > 1) return `${Math.floor(interval)}d ago`;
    interval = seconds / 3600;
    if (interval > 1) return `${Math.floor(interval)}h ago`;
    interval = seconds / 60;
    if (interval > 1) return `${Math.floor(interval)}m ago`;
    return `${Math.floor(seconds)}s ago`;
};


// Student View
const StudentCareer: React.FC = () => {
    const { user, jobs, resources, users, researchOpportunities, aiRecommendations, isGeneratingRecommendations, generateCareerRecommendations } = useAuth();
    const [filter, setFilter] = useState('Jobs');
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [selectedResearchOpp, setSelectedResearchOpp] = useState<ResearchOpportunity | null>(null);

    useEffect(() => {
        if (user?.role === UserRole.Student) {
            generateCareerRecommendations();
        }
    }, [user, generateCareerRecommendations]);
    
    const approvedJobs = useMemo(() => jobs.filter(j => j.status === 'approved'), [jobs]);

    const mentors = useMemo(() => {
        return users.filter(u => u.profile?.isMentor && u._id !== user?._id);
    }, [users, user]);
    
    const sortedJobs = useMemo(() => {
        if (!aiRecommendations) return approvedJobs;
        const recommendedIds = new Set(aiRecommendations.recommendedJobIds);
        return [...approvedJobs].sort((a, b) => {
            const aIsRecommended = recommendedIds.has(a._id);
            const bIsRecommended = recommendedIds.has(b._id);
            if (aIsRecommended && !bIsRecommended) return -1;
            if (!aIsRecommended && bIsRecommended) return 1;
            return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        });
    }, [approvedJobs, aiRecommendations]);
    
    const sortedMentors = useMemo(() => {
        if (!aiRecommendations) return mentors;
        const recommendedIds = new Set(aiRecommendations.recommendedMentorIds);
        return [...mentors].sort((a, b) => {
            const aIsRecommended = recommendedIds.has(a._id);
            const bIsRecommended = recommendedIds.has(b._id);
            if (aIsRecommended && !bIsRecommended) return -1;
            if (!aIsRecommended && bIsRecommended) return 1;
            return a.name.localeCompare(b.name);
        });
    }, [mentors, aiRecommendations]);
    
    const sortedResearchOpps = useMemo(() => {
        if (!researchOpportunities) return [];
        if (!aiRecommendations || !aiRecommendations.recommendedResearchIds) return researchOpportunities;
        const recommendedIds = new Set(aiRecommendations.recommendedResearchIds);
        return [...researchOpportunities].sort((a, b) => {
            const aIsRecommended = recommendedIds.has(a._id);
            const bIsRecommended = recommendedIds.has(b._id);
            if (aIsRecommended && !bIsRecommended) return -1;
            if (!aIsRecommended && bIsRecommended) return 1;
            return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
        });
    }, [researchOpportunities, aiRecommendations]);


    return (
        <>
            <JobDetailModal isOpen={!!selectedJob} onClose={() => setSelectedJob(null)} job={selectedJob} />
            <ResearchDetailModal isOpen={!!selectedResearchOpp} onClose={() => setSelectedResearchOpp(null)} opportunity={selectedResearchOpp} />
            <div className="space-y-6">
                <Card className="opacity-0 animate-fadeInUp bg-gradient-to-tr from-blue-50 via-white to-indigo-50" style={{animationDelay: '100ms'}}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Icon name="Sparkles" className="text-primary-500"/>AI-Powered Career Recommendations</CardTitle>
                        <CardDescription>Personalized suggestions based on your profile and interests.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-2 gap-4">
                       {isGeneratingRecommendations ? (
                            <>
                                <div className="border border-gray-200 p-4 rounded-lg animate-pulse bg-white/50">
                                    <div className="h-5 bg-gray-200 rounded w-1/2 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                                </div>
                                <div className="border border-gray-200 p-4 rounded-lg animate-pulse bg-white/50">
                                    <div className="h-5 bg-gray-200 rounded w-1/2 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                                </div>
                            </>
                        ) : aiRecommendations ? (
                             <>
                                <div className="border border-gray-200 p-4 rounded-lg bg-white/50">
                                    <h4 className="font-semibold flex items-center"><Icon name="Briefcase" className="h-4 w-4 mr-2 text-primary-600" />Suggested Role</h4>
                                    <p className="text-sm text-gray-700 mt-1">Based on your skills, a <span className="font-semibold text-primary-600">{aiRecommendations.suggestedRole}</span> role would be a great fit.</p>
                                </div>
                                <div className="border border-gray-200 p-4 rounded-lg bg-white/50">
                                    <h4 className="font-semibold flex items-center"><Icon name="Lightbulb" className="h-4 w-4 mr-2 text-primary-600" />Skill to Learn</h4>
                                    <p className="text-sm text-gray-700 mt-1">Learning <span className="font-semibold text-primary-600">{aiRecommendations.skillToLearn}</span> would significantly boost your profile.</p>
                                </div>
                            </>
                        ) : (
                             <>
                                <div className="border border-gray-200 p-4 rounded-lg bg-white/50">
                                    <h4 className="font-semibold flex items-center"><Icon name="Briefcase" className="h-4 w-4 mr-2" />Suggested Role</h4>
                                    <p className="text-sm text-gray-700 mt-1">Update your profile to get personalized role suggestions.</p>
                                </div>
                                <div className="border border-gray-200 p-4 rounded-lg bg-white/50">
                                    <h4 className="font-semibold flex items-center"><Icon name="Lightbulb" className="h-4 w-4 mr-2" />Skill to Learn</h4>
                                    <p className="text-sm text-gray-700 mt-1">Add your skills to find out what you should learn next.</p>
                                </div>
                            </>
                        )}
                    </CardContent>
                </Card>
                
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle>Opportunities & Resources</CardTitle>
                            <div className="flex space-x-2">
                            {['Jobs', 'Research', 'Mentors', 'Resources'].map(f => (
                                <Button key={f} variant={filter === f ? 'default' : 'outline'} size="sm" onClick={() => setFilter(f)}>{f}</Button>
                            ))}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {filter === 'Jobs' && (
                            sortedJobs.length > 0 ? (
                                <div className="space-y-4">
                                {sortedJobs.map(job => (
                                    <div key={job._id} className="p-4 border rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
                                        <div>
                                            <h4 className="font-semibold text-primary-700">{job.title}</h4>
                                            <p className="text-sm text-gray-700">{job.company} - {job.location}</p>
                                        </div>
                                        <div className="flex items-center justify-between sm:justify-end sm:flex-col sm:items-end sm:gap-1 w-full sm:w-auto">
                                            <div className="flex items-center gap-2">
                                                {aiRecommendations?.recommendedJobIds.includes(job._id) && (
                                                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-800 flex items-center gap-1">
                                                        <Icon name="Star" className="h-3 w-3" /> Recommended
                                                    </span>
                                                )}
                                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${job.type === 'Internship' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{job.type}</span>
                                                <p className="text-xs text-gray-600">{formatTimeAgo(job.postedDate)}</p>
                                            </div>
                                            <Button size="sm" variant="secondary" onClick={() => setSelectedJob(job)}>View Details</Button>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-600 py-4">No job openings available right now. Check back soon!</p>
                            )
                        )}
                        {filter === 'Research' && (
                            sortedResearchOpps.length > 0 ? (
                                <div className="space-y-4">
                                {sortedResearchOpps.map(opp => (
                                    <div key={opp._id} className="p-4 border rounded-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:bg-gray-50 transition-colors">
                                        <div>
                                            <h4 className="font-semibold text-teal-700">{opp.title}</h4>
                                            <p className="text-sm text-gray-700">{opp.fieldOfStudy} - Supervised by {opp.facultySupervisor.name}</p>
                                        </div>
                                        <div className="flex items-center justify-between sm:justify-end sm:flex-col sm:items-end sm:gap-1 w-full sm:w-auto">
                                            <div className="flex items-center gap-2">
                                                {aiRecommendations?.recommendedResearchIds?.includes(opp._id) && (
                                                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-800 flex items-center gap-1">
                                                        <Icon name="Star" className="h-3 w-3" /> Recommended
                                                    </span>
                                                )}
                                                <p className="text-xs text-gray-600">{formatTimeAgo(opp.postedDate)}</p>
                                            </div>
                                            <Button size="sm" variant="secondary" onClick={() => setSelectedResearchOpp(opp)}>View Details</Button>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            ) : (
                                <p className="text-center text-gray-600 py-4">No research opportunities available right now.</p>
                            )
                        )}
                        {filter === 'Mentors' && <div className="space-y-4">
                            {sortedMentors.map(mentor => (
                                <div key={mentor._id} className="p-4 border rounded-lg flex justify-between items-center hover:bg-gray-50 transition-colors">
                                    <div>
                                        <h4 className="font-semibold">{mentor.name}</h4>
                                        <p className="text-sm text-gray-700">{mentor.profile?.headline}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                    {aiRecommendations?.recommendedMentorIds.includes(mentor._id) && (
                                        <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-100 text-green-800 flex items-center gap-1">
                                            <Icon name="Star" className="h-3 w-3" /> Recommended
                                        </span>
                                    )}
                                    <Button size="sm">Request Session</Button>
                                    </div>
                                </div>
                            ))}
                        </div>}
                        {filter === 'Resources' && <div className="space-y-4">
                            {resources.length > 0 ? (
                                resources.map(resource => (
                                    <div key={resource._id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                        <a href={resource.link || '#'} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-700 hover:underline">{resource.title}</a>
                                        <p className="text-sm text-gray-700 mt-1">{resource.description}</p>
                                        <div className="text-xs text-gray-500 mt-2">
                                            Posted by {resource.postedBy.name} • {formatTimeAgo(resource.postedDate)}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-gray-600 py-4">No resources have been shared yet.</p>
                            )}
                        </div>}
                    </CardContent>
                </Card>
            </div>
        </>
    );
};

// Alumni View
const AlumniCareer: React.FC = () => {
    const { user, updateUserProfile, jobs, createJob, updateJob, deleteJob, resources, createResource, updateResource, deleteResource } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [localProfile, setLocalProfile] = useState<UserProfile | undefined>(user?.profile);
    const [isJobModalOpen, setIsJobModalOpen] = useState(false);
    const [editingJob, setEditingJob] = useState<Job | null>(null);
    const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

    // State for resource management
    const [resourceToDelete, setResourceToDelete] = useState<Resource | null>(null);
    const [editingResource, setEditingResource] = useState<Resource | null>(null);
    const [resourceTitle, setResourceTitle] = useState('');
    const [resourceDesc, setResourceDesc] = useState('');

    useEffect(() => {
        setLocalProfile(user?.profile);
    }, [user?.profile]);
    
    useEffect(() => {
        if (editingResource) {
            setResourceTitle(editingResource.title);
            setResourceDesc(editingResource.description);
        } else {
            setResourceTitle('');
            setResourceDesc('');
        }
    }, [editingResource]);

    if (!user || !localProfile) {
        return <div>Loading career journey...</div>;
    }

    const getStartYear = (duration: string = ''): number => {
        if (!duration) return 0;
        const yearMatch = duration.match(/\d{4}/);
        return yearMatch ? parseInt(yearMatch[0], 10) : 0;
    };

    const timelineItems = [
        ...(localProfile.experience || []).map(exp => ({ ...exp, type: 'experience' as const, startYear: getStartYear(exp.duration) })),
        ...(localProfile.education || []).map(edu => ({ ...edu, type: 'education' as const, startYear: getStartYear(edu.duration) }))
    ].sort((a, b) => {
        if (b.startYear === a.startYear) return 0;
        return b.startYear > a.startYear ? 1 : -1;
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, type: 'experience' | 'education', id: string) => {
        const { name, value } = e.target;
        setLocalProfile(prev => {
            if (!prev) return prev;
            const updatedItems = (prev[type] as any[]).map(item => {
                if (item.id === id) {
                    return { ...item, [name]: value };
                }
                return item;
            });
            return { ...prev, [type]: updatedItems };
        });
    };

    const handleAddItem = (type: 'experience' | 'education') => {
        const newItem = type === 'experience'
            ? { id: `exp-${Date.now()}`, role: '', company: '', duration: '', description: '' }
            : { id: `edu-${Date.now()}`, institution: '', degree: '', duration: '' };
        
        setLocalProfile(prev => {
            if (!prev) return prev;
            return { ...prev, [type]: [...prev[type], newItem] };
        });
    };

    const handleRemoveItem = (type: 'experience' | 'education', id: string) => {
        setLocalProfile(prev => {
            if (!prev) return prev;
            const filteredItems = (prev[type] as any[]).filter(item => item.id !== id);
            return { ...prev, [type]: filteredItems };
        });
    };

    const handleSave = () => {
        if (localProfile) {
            updateUserProfile(localProfile);
        }
        setIsEditing(false);
    };

    const handleCancel = () => {
        setLocalProfile(user.profile);
        setIsEditing(false);
    };

    const handleOpenCreateJobModal = () => {
        setEditingJob(null);
        setIsJobModalOpen(true);
    };

    const handleOpenEditJobModal = (job: Job) => {
        setEditingJob(job);
        setIsJobModalOpen(true);
    };

    const handleSaveJob = (jobData: Partial<Job>) => {
        if (editingJob) {
            updateJob(editingJob._id, jobData);
        } else {
            createJob(jobData);
        }
        setIsJobModalOpen(false);
        setEditingJob(null);
    };

    const handleDeleteJob = () => {
        if (jobToDelete) {
            deleteJob(jobToDelete._id);
            setJobToDelete(null);
        }
    };
    
    const myJobs = jobs.filter(job => job.postedBy._id === user?._id);
    const myResources = resources.filter(res => res.postedBy._id === user?._id);

    const handleResourceSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!resourceTitle || !resourceDesc) return;
        const resourceData = { title: resourceTitle, description: resourceDesc };
        if (editingResource) {
            updateResource(editingResource._id, resourceData);
        } else {
            createResource(resourceData);
        }
        setEditingResource(null);
    };

    const handleCancelEditResource = () => setEditingResource(null);

    const handleDeleteResource = () => {
        if (resourceToDelete) {
            deleteResource(resourceToDelete._id);
            setResourceToDelete(null);
        }
    };

    const getJobStatusChip = (status: 'pending' | 'approved' | 'rejected') => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
        };
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${styles[status]}`}>{status}</span>;
    };

    return (
        <>
            <CreateJobModal 
                isOpen={isJobModalOpen} 
                onClose={() => setIsJobModalOpen(false)} 
                job={editingJob}
                onSave={handleSaveJob}
            />
            <ConfirmationModal
                isOpen={!!jobToDelete}
                onClose={() => setJobToDelete(null)}
                onConfirm={handleDeleteJob}
                title="Delete Job Posting"
                message={<p>Are you sure you want to delete the job opening for <strong>{jobToDelete?.title}</strong>? This is irreversible.</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Delete Job"
            />
            <ConfirmationModal
                isOpen={!!resourceToDelete}
                onClose={() => setResourceToDelete(null)}
                onConfirm={handleDeleteResource}
                title="Delete Resource"
                message={<p>Are you sure you want to delete the resource "<strong>{resourceToDelete?.title}</strong>"?</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Delete"
            />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}>
                        <CardHeader className="flex flex-row justify-between items-center">
                            <CardTitle>Your Career Journey</CardTitle>
                            {isEditing ? (
                                <div className="flex space-x-2">
                                    <Button size="sm" onClick={handleSave}><Icon name="Save" className="h-4 w-4 mr-2" />Save</Button>
                                    <Button size="sm" variant="secondary" onClick={handleCancel}>Cancel</Button>
                                </div>
                            ) : (
                                <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}><Icon name="Pencil" className="h-4 w-4 mr-2" />Edit Journey</Button>
                            )}
                        </CardHeader>
                        <CardContent>
                            <div className="relative border-l-2 border-primary-300 pl-6 space-y-8">
                                {timelineItems.length === 0 && !isEditing && (
                                    <p className="text-gray-600">No career history added yet. Click 'Edit Journey' to begin.</p>
                                )}
                                {timelineItems.map((item) => {
                                    if (isEditing) {
                                        if (item.type === 'experience') {
                                            const exp = item as Experience;
                                            return (
                                                <div key={exp.id} className="relative p-4 border rounded-md space-y-2 bg-gray-50">
                                                    <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => handleRemoveItem('experience', exp.id)}><Icon name="Trash2" className="h-4 w-4" /></Button>
                                                    <h4 className="text-sm font-medium text-gray-500">Experience</h4>
                                                    <input type="text" name="role" value={exp.role} onChange={e => handleInputChange(e, 'experience', exp.id)} placeholder="Role" className={inputStyle} />
                                                    <input type="text" name="company" value={exp.company} onChange={e => handleInputChange(e, 'experience', exp.id)} placeholder="Company" className={inputStyle} />
                                                    <input type="text" name="duration" value={exp.duration} onChange={e => handleInputChange(e, 'experience', exp.id)} placeholder="Duration (e.g., 2020-Present)" className={inputStyle} />
                                                    <textarea name="description" value={exp.description} onChange={e => handleInputChange(e, 'experience', exp.id)} placeholder="Description" className={inputStyle} rows={2}></textarea>
                                                </div>
                                            );
                                        } else { // 'education'
                                            const edu = item as Education;
                                            return (
                                                <div key={edu.id} className="relative p-4 border rounded-md space-y-2 bg-gray-50">
                                                    <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => handleRemoveItem('education', edu.id)}><Icon name="Trash2" className="h-4 w-4" /></Button>
                                                    <h4 className="text-sm font-medium text-gray-500">Education</h4>
                                                    <input type="text" name="degree" value={edu.degree} onChange={e => handleInputChange(e, 'education', edu.id)} placeholder="Degree" className={inputStyle} />
                                                    <input type="text" name="institution" value={edu.institution} onChange={e => handleInputChange(e, 'education', edu.id)} placeholder="Institution" className={inputStyle} />
                                                    <input type="text" name="duration" value={edu.duration} onChange={e => handleInputChange(e, 'education', edu.id)} placeholder="Duration (e.g., 2016-2020)" className={inputStyle} />
                                                </div>
                                            );
                                        }
                                    } else {
                                        const title = item.type === 'experience' ? (item as Experience).role : (item as Education).degree;
                                        const subtitle = item.type === 'experience' ? (item as Experience).company : (item as Education).institution;
                                        const description = item.type === 'experience' ? (item as Experience).description : null;
                                        return (
                                            <div key={item.id} className="relative">
                                                <div className="absolute -left-[35px] top-1 h-4 w-4 rounded-full bg-primary-600 border-2 border-white"></div>
                                                <p className="absolute -top-1 right-0 text-sm text-gray-500">{item.duration}</p>
                                                <h4 className="font-semibold">{title}</h4>
                                                <p className="text-sm text-gray-700">{subtitle}</p>
                                                {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                            {isEditing && (
                                <div className="mt-6 flex gap-2 border-t pt-4">
                                    <Button variant="outline" onClick={() => handleAddItem('experience')}><Icon name="Plus" className="h-4 w-4 mr-2" />Add Experience</Button>
                                    <Button variant="outline" onClick={() => handleAddItem('education')}><Icon name="Plus" className="h-4 w-4 mr-2" />Add Education</Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                    {myResources.length > 0 && (
                        <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}>
                            <CardHeader><CardTitle>Your Posted Resources</CardTitle></CardHeader>
                            <CardContent className="space-y-3">
                                {myResources.map(res => (
                                    <div key={res._id} className="p-3 border rounded-lg">
                                        <p className="font-semibold">{res.title}</p>
                                        <p className="text-xs text-gray-600 line-clamp-2">{res.description}</p>
                                        <div className="mt-2 flex gap-2">
                                            <Button size="sm" variant="outline" onClick={() => setEditingResource(res)}><Icon name="Pencil" className="h-3 w-3 mr-1" />Edit</Button>
                                            <Button size="sm" variant="destructive" onClick={() => setResourceToDelete(res)}><Icon name="Trash2" className="h-3 w-3 mr-1" />Delete</Button>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </div>
                <div className="space-y-6">
                    <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}>
                        <CardHeader>
                            <CardTitle>Recruitment</CardTitle>
                            <CardDescription>Share opportunities from your company.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Button className="w-full" onClick={handleOpenCreateJobModal}>
                                <Icon name="PlusCircle" className="h-4 w-4 mr-2" />
                                Post a Job Opening
                            </Button>
                        </CardContent>
                    </Card>

                    {myJobs.length > 0 && (
                        <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '300ms'}}>
                            <CardHeader>
                                <CardTitle>Your Posted Jobs</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {myJobs.map(job => (
                                    <div key={job._id} className="p-3 border rounded-lg">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold">{job.title}</p>
                                                <p className="text-xs text-gray-600">{job.company} - {job.location}</p>
                                            </div>
                                            {getJobStatusChip(job.status)}
                                        </div>
                                        {job.status === 'pending' && (
                                             <div className="mt-2 flex gap-2">
                                                <Button size="sm" variant="outline" onClick={() => handleOpenEditJobModal(job)}>
                                                    <Icon name="Pencil" className="h-3 w-3 mr-1" />Edit
                                                </Button>
                                                <Button size="sm" variant="destructive" onClick={() => setJobToDelete(job)}>
                                                    <Icon name="Trash2" className="h-3 w-3 mr-1" />Delete
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                    <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '300ms'}}>
                        <CardHeader><CardTitle>Become a Mentor</CardTitle></CardHeader>
                        <CardContent className="text-center">
                            <Icon name="Users" className="h-10 w-10 mx-auto text-primary-500" />
                            <p className="text-sm text-gray-700 mt-2">Guide the next generation of professionals. Share your experience and expertise.</p>
                            <Button className="mt-4" variant="outline">Enroll as a Mentor</Button>
                        </CardContent>
                    </Card>
                     <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '400ms'}}>
                        <CardHeader>
                            <CardTitle>{editingResource ? 'Edit Resource' : 'Post Guidance'}</CardTitle>
                            <CardDescription>{editingResource ? 'Update the resource details.' : 'Share valuable advice with students.'}</CardDescription>
                        </CardHeader>
                        <CardContent>
                             <form className="space-y-4" onSubmit={handleResourceSubmit}>
                                <div>
                                    <label htmlFor="alumni-resource-title" className="block text-sm font-medium text-gray-700">Title</label>
                                    <input type="text" id="alumni-resource-title" className={inputStyle} value={resourceTitle} onChange={e => setResourceTitle(e.target.value)} required />
                                </div>
                                <div>
                                    <label htmlFor="alumni-resource-desc" className="block text-sm font-medium text-gray-700">Description or Link</label>
                                    <textarea id="alumni-resource-desc" className={inputStyle} value={resourceDesc} onChange={e => setResourceDesc(e.target.value)} required></textarea>
                                </div>
                                <div className="flex gap-2">
                                    <Button type="submit" className="w-full">{editingResource ? 'Update' : 'Post'}</Button>
                                    {editingResource && <Button type="button" variant="outline" onClick={handleCancelEditResource}>Cancel</Button>}
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
};

// Faculty View
const FacultyCareer: React.FC = () => {
    const { user, resources, createResource, updateResource, deleteResource, researchOpportunities, createResearchOpportunity, updateResearchOpportunity, deleteResearchOpportunity } = useAuth();
    
    // State for resource management
    const [editingResource, setEditingResource] = useState<Resource | null>(null);
    const [resourceToDelete, setResourceToDelete] = useState<Resource | null>(null);
    const [resourceTitle, setResourceTitle] = useState('');
    const [resourceDesc, setResourceDesc] = useState('');
    
    // State for research opportunity management
    const [isResearchModalOpen, setIsResearchModalOpen] = useState(false);
    const [editingResearchOpp, setEditingResearchOpp] = useState<ResearchOpportunity | null>(null);
    const [researchOppToDelete, setResearchOppToDelete] = useState<ResearchOpportunity | null>(null);

    useEffect(() => {
        if (editingResource) {
            setResourceTitle(editingResource.title);
            setResourceDesc(editingResource.description);
        } else {
            setResourceTitle('');
            setResourceDesc('');
        }
    }, [editingResource]);

    const handleResourceSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!resourceTitle || !resourceDesc) return;
        
        const resourceData = { title: resourceTitle, description: resourceDesc };
        if (editingResource) {
            updateResource(editingResource._id, resourceData);
        } else {
            createResource(resourceData);
        }
        
        setEditingResource(null);
    };

    const handleCancelEdit = () => {
        setEditingResource(null);
    };
    
    const handleDeleteResource = () => {
        if (resourceToDelete) {
            deleteResource(resourceToDelete._id);
            setResourceToDelete(null);
        }
    };
    
    const handleOpenCreateResearchModal = () => {
        setEditingResearchOpp(null);
        setIsResearchModalOpen(true);
    };

    const handleOpenEditResearchModal = (opp: ResearchOpportunity) => {
        setEditingResearchOpp(opp);
        setIsResearchModalOpen(true);
    };

    const handleSaveResearchOpp = (oppData: Partial<ResearchOpportunity>) => {
        if (editingResearchOpp) {
            updateResearchOpportunity(editingResearchOpp._id, oppData);
        } else {
            createResearchOpportunity(oppData);
        }
        setIsResearchModalOpen(false);
        setEditingResearchOpp(null);
    };

    const handleDeleteResearchOpp = () => {
        if (researchOppToDelete) {
            deleteResearchOpportunity(researchOppToDelete._id);
            setResearchOppToDelete(null);
        }
    };

    const myResources = resources.filter(res => res.postedBy._id === user?._id);
    const myOpportunities = researchOpportunities.filter(opp => opp.facultySupervisor._id === user?._id);

    return (
        <>
            <CreateResearchModal 
                isOpen={isResearchModalOpen}
                onClose={() => setIsResearchModalOpen(false)}
                opportunity={editingResearchOpp}
                onSave={handleSaveResearchOpp}
            />
            <ConfirmationModal
                isOpen={!!researchOppToDelete}
                onClose={() => setResearchOppToDelete(null)}
                onConfirm={handleDeleteResearchOpp}
                title="Delete Research Opportunity"
                message={<p>Are you sure you want to delete the opportunity "<strong>{researchOppToDelete?.title}</strong>"?</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Delete"
            />
             <ConfirmationModal
                isOpen={!!resourceToDelete}
                onClose={() => setResourceToDelete(null)}
                onConfirm={handleDeleteResource}
                title="Delete Resource"
                message={<p>Are you sure you want to delete the resource "<strong>{resourceToDelete?.title}</strong>"?</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Delete"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}>
                    <CardHeader>
                        <CardTitle>Academic & Research Opportunities</CardTitle>
                        <CardDescription>Post collaborations for students and other faculty.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {myOpportunities.length > 0 ? (
                            myOpportunities.map(opp => (
                                <div key={opp._id} className="p-4 border rounded-lg">
                                    <h4 className="font-semibold">{opp.title}</h4>
                                    <p className="text-sm text-gray-700">{opp.fieldOfStudy}</p>
                                     <span className="mt-2 inline-block text-xs font-semibold px-2 py-1 rounded-full bg-purple-100 text-purple-800">Deadline: {new Date(opp.applicationDeadline).toLocaleDateString()}</span>
                                    <div className="mt-2 flex gap-2">
                                        <Button size="sm" variant="outline" onClick={() => handleOpenEditResearchModal(opp)}><Icon name="Pencil" className="h-3 w-3 mr-1" />Edit</Button>
                                        <Button size="sm" variant="destructive" onClick={() => setResearchOppToDelete(opp)}><Icon name="Trash2" className="h-3 w-3 mr-1" />Delete</Button>
                                    </div>
                                </div>
                            ))
                        ) : (
                           <p className="text-sm text-gray-600 text-center py-4">You have not posted any research opportunities yet.</p>
                        )}
                        <Button className="w-full" variant="outline" onClick={handleOpenCreateResearchModal}>
                            <Icon name="PlusCircle" className="h-4 w-4 mr-2" />
                            Post New Opportunity
                        </Button>
                    </CardContent>
                </Card>
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}>
                    <CardHeader>
                        <CardTitle>{editingResource ? 'Edit Resource' : 'Post Guidance & Resources'}</CardTitle>
                        <CardDescription>{editingResource ? 'Update the details for your resource.' : 'Share valuable articles, links, or advice with students.'}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4" onSubmit={handleResourceSubmit}>
                            <div>
                                <label htmlFor="resource-title" className="block text-sm font-medium text-gray-700">Resource Title</label>
                                <input type="text" id="resource-title" placeholder="e.g., Guide to Academic Writing" className={inputStyle} value={resourceTitle} onChange={e => setResourceTitle(e.target.value)} required />
                            </div>
                            <div>
                                <label htmlFor="resource-desc" className="block text-sm font-medium text-gray-700">Description or Link</label>
                                <textarea id="resource-desc" placeholder="Enter a helpful description or a URL..." className={inputStyle} value={resourceDesc} onChange={e => setResourceDesc(e.target.value)} required></textarea>
                            </div>
                             <div className="flex gap-2">
                                <Button type="submit" className="w-full">{editingResource ? 'Update Resource' : 'Post Resource'}</Button>
                                {editingResource && <Button type="button" variant="outline" onClick={handleCancelEdit}>Cancel</Button>}
                            </div>
                        </form>
                    </CardContent>
                </Card>
                 {myResources.length > 0 && (
                    <Card className="lg:col-span-2 opacity-0 animate-fadeInUp" style={{animationDelay: '300ms'}}>
                        <CardHeader><CardTitle>Your Posted Resources</CardTitle></CardHeader>
                        <CardContent className="space-y-3">
                            {myResources.map(res => (
                                <div key={res._id} className="p-3 border rounded-lg">
                                    <p className="font-semibold">{res.title}</p>
                                    <p className="text-xs text-gray-600 line-clamp-2">{res.description}</p>
                                    <div className="mt-2 flex gap-2">
                                        <Button size="sm" variant="outline" onClick={() => setEditingResource(res)}><Icon name="Pencil" className="h-3 w-3 mr-1" />Edit</Button>
                                        <Button size="sm" variant="destructive" onClick={() => setResourceToDelete(res)}><Icon name="Trash2" className="h-3 w-3 mr-1" />Delete</Button>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </div>
        </>
    );
};


const Career: React.FC = () => {
    const { user } = useAuth();

    const renderContent = () => {
        switch (user?.role) {
            case UserRole.Student:
                return <StudentCareer />;
            case UserRole.Alumni:
                return <AlumniCareer />;
            case UserRole.Faculty:
                return <FacultyCareer />;
            case UserRole.Admin:
                 return <div className="text-center p-8 bg-white rounded-lg shadow-sm"><p>Admin career management features are in development.</p></div>
            default:
                return <StudentCareer />;
        }
    }

    return (
        <div className="space-y-6">
             <div className="opacity-0 animate-fadeInUp">
                <h1 className="text-3xl font-bold text-gray-900">Career Development</h1>
                <p className="mt-1 text-gray-600">
                    {
                        user?.role === UserRole.Student ? "Track your career progress and discover new opportunities." :
                        user?.role === UserRole.Alumni ? "Shape your career narrative and give back to the community." :
                        "Foster academic and professional growth for students."
                    }
                </p>
            </div>
            {renderContent()}
        </div>
    );
};

export default Career;
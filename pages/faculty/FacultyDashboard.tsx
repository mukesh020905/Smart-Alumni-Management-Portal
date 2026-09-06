import React, { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Page, User, Event, NotificationType, ResearchOpportunity } from '../../types';
import CreateEventModal from '../../components/CreateEventModal';
import ConfirmationModal from '../../components/ConfirmationModal';
import CreateResearchModal from '../../components/CreateResearchModal';


const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const StatCard: React.FC<{ title: string, value: string | number, icon: string, description?: string }> = ({ title, value, icon, description }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon name={icon} className="h-4 w-4 text-gray-500" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            {description && <p className="text-xs text-gray-600">{description}</p>}
        </CardContent>
    </Card>
);

const FacultyDashboard: React.FC<{ setActivePage: (page: Page) => void }> = ({ setActivePage }) => {
    const { 
        user, events, mentorships, notifications, researchOpportunities,
        deleteEvent, createEvent, updateEvent,
        deleteResearchOpportunity, createResearchOpportunity, updateResearchOpportunity 
    } = useAuth();
    
    // State for modals
    const [isEventModalOpen, setIsEventModalOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);
    const [eventToDelete, setEventToDelete] = useState<Event | null>(null);

    const [isResearchModalOpen, setIsResearchModalOpen] = useState(false);
    const [editingResearch, setEditingResearch] = useState<ResearchOpportunity | null>(null);
    const [researchToDelete, setResearchToDelete] = useState<ResearchOpportunity | null>(null);


    const myEvents = useMemo(() => events.filter(e => e.createdBy._id === user?._id), [events, user]);
    const myMentorshipRequests = useMemo(() => notifications.filter(n => n.type === NotificationType.MENTORING_REQUEST), [notifications]);
    const myActiveMentorships = useMemo(() => mentorships.filter(m => m.mentorId === user?._id && m.status === 'active'), [mentorships, user]);
    const myResearchOpps = useMemo(() => researchOpportunities.filter(opp => opp.facultySupervisor._id === user?._id), [researchOpportunities, user]);
    const totalAttendees = useMemo(() => myEvents.reduce((acc, event) => acc + event.participants.length, 0), [myEvents]);

    const handleCreateEventClick = () => {
        setEditingEvent(null);
        setIsEventModalOpen(true);
    };

    const handleEditEventClick = (event: Event) => {
        setEditingEvent(event);
        setIsEventModalOpen(true);
    };

    const handleEventSave = (eventData: Partial<Event>) => {
        if (editingEvent) {
            updateEvent(editingEvent._id, eventData);
        } else {
            createEvent(eventData);
        }
        setIsEventModalOpen(false);
    };

    const handleCreateResearchClick = () => {
        setEditingResearch(null);
        setIsResearchModalOpen(true);
    };

    const handleEditResearchClick = (opp: ResearchOpportunity) => {
        setEditingResearch(opp);
        setIsResearchModalOpen(true);
    };

    const handleResearchSave = (oppData: Partial<ResearchOpportunity>) => {
        if (editingResearch) {
            updateResearchOpportunity(editingResearch._id, oppData);
        } else {
            createResearchOpportunity(oppData);
        }
        setIsResearchModalOpen(false);
    };

    if (!user || !user.profile) return null;

    return (
        <>
            <CreateEventModal isOpen={isEventModalOpen} onClose={() => setIsEventModalOpen(false)} event={editingEvent} onSave={handleEventSave} />
            <ConfirmationModal 
                isOpen={!!eventToDelete}
                onClose={() => setEventToDelete(null)}
                onConfirm={() => { if(eventToDelete) deleteEvent(eventToDelete._id); setEventToDelete(null); }}
                title="Delete Event"
                message={<p>Are you sure you want to delete <strong>{eventToDelete?.title}</strong>? This is irreversible.</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Delete Event"
            />
             <CreateResearchModal isOpen={isResearchModalOpen} onClose={() => setIsResearchModalOpen(false)} opportunity={editingResearch} onSave={handleResearchSave} />
            <ConfirmationModal 
                isOpen={!!researchToDelete}
                onClose={() => setResearchToDelete(null)}
                onConfirm={() => { if(researchToDelete) deleteResearchOpportunity(researchToDelete._id); setResearchToDelete(null); }}
                title="Delete Research Opportunity"
                message={<p>Are you sure you want to delete <strong>{researchToDelete?.title}</strong>? This is irreversible.</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Delete"
            />
            <div className="space-y-6">
                <div className="opacity-0 animate-fadeInUp">
                    <h1 className="text-3xl font-bold text-gray-900">Faculty Dashboard</h1>
                    <p className="mt-1 text-gray-700">Welcome back, {user.name.split(' ')[0]}!</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
                    <StatCard title="Active Mentees" value={myActiveMentorships.length} icon="BookUser" description={`${myMentorshipRequests.length} new requests`} />
                    <StatCard title="Events Created" value={myEvents.length} icon="CalendarPlus" description="This semester" />
                    <StatCard title="Total Attendees" value={totalAttendees} icon="Users" description="Across all your events" />
                    <StatCard title="Research Posts" value={myResearchOpps.length} icon="FlaskConical" description="Active opportunities" />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
                            <CardHeader className="flex-row justify-between items-center">
                                <div>
                                    <CardTitle>My Events & Sessions</CardTitle>
                                    <CardDescription>Manage your workshops, webinars, and seminars.</CardDescription>
                                </div>
                                <Button onClick={handleCreateEventClick}><Icon name="Plus" className="h-4 w-4 mr-2"/>Create Event</Button>
                            </CardHeader>
                            <CardContent>
                                {myEvents.length > 0 ? (
                                    <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                                        {myEvents.map(event => (
                                            <div key={event._id} className="p-3 border rounded-lg flex items-center justify-between">
                                                <div>
                                                    <p className="font-semibold">{event.title}</p>
                                                    <p className="text-xs text-gray-600">{new Date(event.date).toLocaleDateString()} | {event.participants.length} registered</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button size="sm" variant="outline" onClick={() => handleEditEventClick(event)}>Edit</Button>
                                                    <Button size="sm" variant="destructive" onClick={() => setEventToDelete(event)}>Delete</Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-center text-gray-600 py-4">You have not created any events yet.</p>}
                            </CardContent>
                        </Card>

                        <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
                            <CardHeader className="flex-row justify-between items-center">
                                <div>
                                    <CardTitle>My Research & Collaborations</CardTitle>
                                    <CardDescription>Manage your posted opportunities for students.</CardDescription>
                                </div>
                                <Button onClick={handleCreateResearchClick}><Icon name="Plus" className="h-4 w-4 mr-2"/>Post Opportunity</Button>
                            </CardHeader>
                            <CardContent>
                                {myResearchOpps.length > 0 ? (
                                    <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                                        {myResearchOpps.map(opp => (
                                            <div key={opp._id} className="p-3 border rounded-lg flex items-center justify-between">
                                                <div>
                                                    <p className="font-semibold">{opp.title}</p>
                                                    <p className="text-xs text-gray-600">Field: {opp.fieldOfStudy} | Deadline: {new Date(opp.applicationDeadline).toLocaleDateString()}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button size="sm" variant="outline" onClick={() => handleEditResearchClick(opp)}>Edit</Button>
                                                    <Button size="sm" variant="destructive" onClick={() => setResearchToDelete(opp)}>Delete</Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : <p className="text-center text-gray-600 py-4">You have not posted any research opportunities.</p>}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
                            <CardHeader>
                                <CardTitle>Profile Snapshot</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <p><span className="font-semibold">Designation:</span> {user.profile.designation}</p>
                                <p><span className="font-semibold">Department:</span> {user.profile.department}</p>
                                <div>
                                    <p className="font-semibold mb-1">Research Areas:</p>
                                    <div className="flex flex-wrap gap-1">
                                        {user.profile.skills?.map(skill => <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full">{skill}</span>)}
                                    </div>
                                </div>
                                <div>
                                    <p className="font-semibold mb-1">Current Projects:</p>
                                    <ul className="list-disc list-inside text-xs text-gray-700">
                                        {user.profile.currentProjects?.map(proj => <li key={proj}>{proj}</li>)}
                                    </ul>
                                </div>
                                <Button variant="outline" className="w-full mt-2" onClick={() => setActivePage(Page.Profile)}>
                                    <Icon name="Edit" className="h-4 w-4 mr-2" />Update Profile
                                </Button>
                            </CardContent>
                        </Card>
                        
                        <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
                            <CardHeader>
                                <CardTitle>Recent Notifications</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {notifications.length > 0 ? (
                                    <ul className="space-y-3 text-sm">
                                        {notifications.slice(0, 4).map(n => (
                                            <li key={n._id} className="flex items-start space-x-2">
                                                <Icon name="Bell" className="h-4 w-4 mt-0.5 text-blue-500 flex-shrink-0" />
                                                <p className="text-gray-700"><span className="font-semibold">{n.fromUser.name}</span> {n.message}</p>
                                            </li>
                                        ))}
                                    </ul>
                                ) : <p className="text-center text-gray-600 py-4">No new notifications.</p>}
                                <Button variant="link" className="w-full mt-2" onClick={() => setActivePage(Page.Notifications)}>View All</Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FacultyDashboard;

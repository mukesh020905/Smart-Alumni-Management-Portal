import React, { useState, useEffect, useMemo } from 'react';
import { Event, UserRole } from '../types';
import CreateEventModal from '../components/CreateEventModal';
import EventDetailModal from '../components/EventDetailModal';
import Button from '../components/ui/Button';
import ConfirmationModal from '../components/ConfirmationModal';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';


const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

interface EventCardProps {
  event: Event;
  delay: number;
  onEdit: (event: Event) => void;
  onRsvp: (event: Event) => void;
  onUnregister: (event: Event) => void;
  onDeleteRequest: (event: Event) => void;
  onViewDetails: (event: Event) => void;
  isRsvpd: boolean;
  isCreator: boolean;
  userRole: UserRole;
}


const EventCard: React.FC<EventCardProps> = ({ event, delay, onEdit, isRsvpd, onRsvp, onUnregister, onDeleteRequest, isCreator, userRole, onViewDetails }) => {
    const eventDate = new Date(event.date);
    const day = eventDate.getDate();
    const month = eventDate.toLocaleString('default', { month: 'short' }).toUpperCase();
    const formattedTime = eventDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });


    const isStudent = userRole === UserRole.Student;
    const canPerformActions = event.status === 'upcoming';
    
    return (
        <div 
            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl opacity-0 animate-fadeInUp"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="relative">
                <img className="w-full h-40 object-cover" src={event.image || 'https://picsum.photos/400/200?random='+event._id} alt={event.title} />
                 <div className="absolute top-2 left-2 flex gap-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full text-white bg-primary-500 backdrop-blur-sm bg-opacity-70">{event.eventType}</span>
                    {event.status === 'pending' && (
                        <span className="text-xs font-semibold px-2 py-1 rounded-full text-white bg-yellow-500 backdrop-blur-sm bg-opacity-70">Pending Approval</span>
                    )}
                </div>
                 <div className="absolute top-2 right-2 bg-white rounded-lg text-center w-14 shadow-md">
                    <p className="text-xs font-bold bg-primary-600 text-white rounded-t-md py-0.5">{month}</p>
                    <p className="text-xl font-bold text-gray-800">{day}</p>
                </div>
            </div>
            <div className="p-4 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 line-clamp-2 flex-grow">{event.title}</h3>
                <div className="mt-2 text-sm text-gray-600 space-y-2">
                     <div className="flex items-center space-x-2">
                        <Icon name="Clock" className="h-4 w-4" />
                        <span>{formattedTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Icon name="MapPin" className="h-4 w-4" />
                        <span>{event.location}</span>
                    </div>
                     <div className="flex items-center space-x-2">
                        <Icon name="Users" className="h-4 w-4" />
                        <span>{event.participants.length}{event.capacity ? `/${event.capacity}`: ''} attending</span>
                    </div>
                </div>
            </div>
             <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-2 flex-wrap">
                <Button variant="outline" size="sm" onClick={() => onViewDetails(event)}>
                    <Icon name="Info" className="h-4 w-4 mr-2" />Details
                </Button>
                 
                 <div className="flex items-center gap-2">
                    {isStudent && (
                        <Button 
                            onClick={() => isRsvpd ? onUnregister(event) : onRsvp(event)}
                            disabled={!canPerformActions}
                            variant={isRsvpd ? 'secondary' : 'default'}
                            size="sm"
                        >
                            {isRsvpd ? <><Icon name="UserMinus" className="h-4 w-4 mr-2" />Unregister</> : <><Icon name="UserPlus" className="h-4 w-4 mr-2" />RSVP</>}
                        </Button>
                    )}
                    
                    {isCreator && (
                        <>
                            <Button variant="secondary" size="sm" onClick={() => onEdit(event)} disabled={!canPerformActions}><Icon name="Pencil" className="h-4 w-4 mr-2" />Edit</Button>
                            <Button variant="destructive" size="sm" onClick={() => onDeleteRequest(event)} disabled={!canPerformActions}><Icon name="Trash2" className="h-4 w-4 mr-2" />Delete</Button>
                        </>
                    )}
                 </div>
            </div>
        </div>
    );
};

const FilterSidebar: React.FC<{
    eventTypes: string[],
    typeFilters: string[],
    setTypeFilters: (filters: string[]) => void,
    audienceFilter: string,
    setAudienceFilter: (filter: string) => void,
}> = ({ eventTypes, typeFilters, setTypeFilters, audienceFilter, setAudienceFilter }) => {

    const handleTypeChange = (type: string) => {
        setTypeFilters(
            typeFilters.includes(type) 
                ? typeFilters.filter(t => t !== type) 
                : [...typeFilters, type]
        );
    };
    
    const clearFilters = () => {
        setTypeFilters([]);
        setAudienceFilter('All');
    }

    return (
        <Card className="sticky top-20 opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Filters</CardTitle>
                {(typeFilters.length > 0 || audienceFilter !== 'All') && (
                    <Button variant="ghost" size="sm" onClick={clearFilters}>Clear</Button>
                )}
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h4 className="font-semibold text-sm mb-2 text-gray-800">Event Type</h4>
                    <div className="space-y-2">
                        {eventTypes.map(type => (
                            <label key={type} className="flex items-center space-x-2 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={typeFilters.includes(type)}
                                    onChange={() => handleTypeChange(type)}
                                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" 
                                />
                                <span className="text-sm text-gray-700">{type}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="font-semibold text-sm mb-2 text-gray-800">Audience</h4>
                    <div className="space-y-2">
                        {['All', 'Student', 'Alumni', 'Faculty'].map(audience => (
                            <label key={audience} className="flex items-center space-x-2 cursor-pointer">
                                <input 
                                    type="radio" 
                                    name="audience"
                                    value={audience}
                                    checked={audienceFilter === audience}
                                    onChange={(e) => setAudienceFilter(e.target.value)}
                                    className="h-4 w-4 border-gray-300 text-primary-600 focus:ring-primary-500"
                                />
                                <span className="text-sm text-gray-700">{audience}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};


const Events: React.FC = () => {
    const { user, events, createEvent, updateEvent, deleteEvent, registerForEvent, unregisterFromEvent } = useAuth();
    const [activeTab, setActiveTab] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [detailModalEvent, setDetailModalEvent] = useState<Event | null>(null);
    const [confirmation, setConfirmation] = useState<{ isOpen: boolean; title: string; message: React.ReactNode; onConfirm?: () => void; confirmButtonVariant?: 'default' | 'destructive'; confirmButtonText?: string; }>({ isOpen: false, title: '', message: '' });

    // Filter state
    const [typeFilters, setTypeFilters] = useState<string[]>([]);
    const [audienceFilter, setAudienceFilter] = useState<string>('All');
    
    const eventTypes = useMemo(() => [...new Set(events.map(e => e.eventType))], [events]);


    const handleEditClick = (event: Event) => {
        setSelectedEvent(event);
        setIsCreateModalOpen(true);
    };
    
    const handleCreateClick = () => {
        setSelectedEvent(null);
        setIsCreateModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsCreateModalOpen(false);
        setSelectedEvent(null);
    };
    
    const handleViewDetails = (event: Event) => {
        setDetailModalEvent(event);
    };

    const handleSaveEvent = (eventData: Partial<Event>) => {
        if (selectedEvent) { // Editing existing event
            updateEvent(selectedEvent._id, eventData);
        } else { // Creating new event
            createEvent(eventData);
        }
        handleCloseModal();
    };
    
    const handleRsvp = (event: Event) => { registerForEvent(event._id); };
    const handleUnregister = (event: Event) => { unregisterFromEvent(event._id); };

    const handleDeleteRequest = (event: Event) => {
        setConfirmation({
            isOpen: true,
            title: 'Delete Event',
            message: <p>Are you sure you want to delete <strong>{event.title}</strong>? This action cannot be undone.</p>,
            onConfirm: () => {
                deleteEvent(event._id);
                setConfirmation({ isOpen: false, title: '', message: '' });
            },
            confirmButtonVariant: 'destructive',
            confirmButtonText: 'Delete Event'
        });
    };

    const displayedEvents = useMemo(() => {
        // For non-admins, filter out pending events immediately.
        let sourceEvents = (user?.role === UserRole.Admin) ? events : events.filter(e => e.status !== 'pending');
        let filtered = sourceEvents;

        if (activeTab === 'My Registered Events' && user) {
            filtered = sourceEvents.filter(e => e.participants.includes(user._id));
        } else if (activeTab === 'My Created Events' && user) {
            filtered = sourceEvents.filter(e => e.createdBy._id === user._id);
        }
        
        if (typeFilters.length > 0) {
            filtered = filtered.filter(e => typeFilters.includes(e.eventType));
        }
        if (audienceFilter !== 'All' && user) {
            filtered = filtered.filter(e => e.audience.includes(audienceFilter as 'Alumni' | 'Faculty' | 'Student') || e.audience.includes('All'));
        }

        return filtered.filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }, [events, activeTab, user, searchTerm, typeFilters, audienceFilter]);
    
    if (!user) return null; // Should not happen if page is protected
    const canCreateEvents = user.role === UserRole.Alumni || user.role === UserRole.Faculty || user.role === UserRole.Admin;


  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        <div className="lg:col-span-1">
             <FilterSidebar 
                eventTypes={eventTypes}
                typeFilters={typeFilters}
                setTypeFilters={setTypeFilters}
                audienceFilter={audienceFilter}
                setAudienceFilter={setAudienceFilter}
             />
        </div>
        <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 opacity-0 animate-fadeInUp">
                <div>
                <h1 className="text-3xl font-bold text-gray-900">Alumni Events</h1>
                <p className="mt-1 text-gray-600">Discover and join upcoming alumni events and activities.</p>
                </div>
                {canCreateEvents && (
                    <Button className="shadow-sm" onClick={handleCreateClick}>
                        <Icon name="Plus" className="h-5 w-5 mr-2" />
                        <span>Create Event</span>
                    </Button>
                )}
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}>
                <input 
                    type="text" 
                    placeholder="Search events by title..." 
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full pl-4 pr-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                />
            </div>
            
            <div className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}>
                <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button onClick={() => setActiveTab('All')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'All' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>All Events</button>
                    {user.role === UserRole.Student && <button onClick={() => setActiveTab('My Registered Events')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'My Registered Events' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>My Registered Events</button>}
                    {canCreateEvents && <button onClick={() => setActiveTab('My Created Events')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'My Created Events' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>My Created Events</button>}
                </nav>
                </div>
                <div className="mt-6">
                    {displayedEvents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {displayedEvents.map((event, index) => (
                                <EventCard 
                                key={event._id} 
                                event={event} 
                                delay={index * 100} 
                                onEdit={handleEditClick}
                                isRsvpd={event.participants.includes(user._id)}
                                onRsvp={handleRsvp}
                                onUnregister={handleUnregister}
                                onDeleteRequest={handleDeleteRequest}
                                isCreator={event.createdBy._id === user._id}
                                userRole={user.role}
                                onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 bg-white rounded-xl shadow-sm">
                            <h3 className="text-lg font-medium text-gray-900">No events found</h3>
                            <p className="mt-1 text-sm text-gray-600">There are no events matching your current filter.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
        <CreateEventModal
            isOpen={isCreateModalOpen}
            onClose={handleCloseModal}
            event={selectedEvent}
            onSave={handleSaveEvent}
        />
        <EventDetailModal
            isOpen={!!detailModalEvent}
            onClose={() => setDetailModalEvent(null)}
            event={detailModalEvent}
        />
        <ConfirmationModal
            isOpen={confirmation.isOpen}
            onClose={() => setConfirmation({ isOpen: false, title: '', message: '' })}
            onConfirm={confirmation.onConfirm || (() => {})}
            title={confirmation.title}
            message={confirmation.message}
            confirmButtonVariant={confirmation.confirmButtonVariant}
            confirmButtonText={confirmation.confirmButtonText}
        />
    </div>
  );
};

export default Events;
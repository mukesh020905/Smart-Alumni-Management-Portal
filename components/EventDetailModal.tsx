import React, { useState } from 'react';
import { Event, User } from '../types';
import Modal from './ui/Modal';
import { useAuth } from '../context/AuthContext';
import Button from './ui/Button';

interface EventDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
}

const Icon = ({ name, ...props }: { name: string, [key:string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const generateICS = (event: Event) => {
    const startDate = new Date(event.date).toISOString().replace(/-|:|\.\d\d\d/g, "");
    // Assuming 2 hour duration for simplicity
    const endDate = new Date(new Date(event.date).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d\d\d/g, "");

    const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "BEGIN:VEVENT",
        `UID:${event._id}@alumniconnect.com`,
        `DTSTAMP:${new Date().toISOString().replace(/-|:|\.\d\d\d/g, "")}`,
        `DTSTART:${startDate}`,
        `DTEND:${endDate}`,
        `SUMMARY:${event.title}`,
        `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
        `LOCATION:${event.location}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\n");

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${event.title}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

const formatTimeAgo = (isoDate: string) => {
    const date = new Date(isoDate);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    let interval = seconds / 31536000;
    if (interval > 1) return `${Math.floor(interval)} years ago`;
    interval = seconds / 2592000;
    if (interval > 1) return `${Math.floor(interval)} months ago`;
    interval = seconds / 86400;
    if (interval > 1) return `${Math.floor(interval)} days ago`;
    interval = seconds / 3600;
    if (interval > 1) return `${Math.floor(interval)} hours ago`;
    interval = seconds / 60;
    if (interval > 1) return `${Math.floor(interval)} minutes ago`;
    return `${Math.floor(seconds)} seconds ago`;
}


const StarRatingInput: React.FC<{ rating: number; setRating: (rating: number) => void }> = ({ rating, setRating }) => {
    const [hover, setHover] = useState(0);
    return (
        <div className="flex space-x-1">
            {[...Array(5)].map((_, index) => {
                const ratingValue = index + 1;
                return (
                    <button
                        type="button"
                        key={ratingValue}
                        onClick={() => setRating(ratingValue)}
                        onMouseEnter={() => setHover(ratingValue)}
                        onMouseLeave={() => setHover(0)}
                        className="transition-colors"
                    >
                        <Icon 
                            name="Star" 
                            className={`h-6 w-6 ${ratingValue <= (hover || rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                        />
                    </button>
                );
            })}
        </div>
    );
};


const EventDetailModal: React.FC<EventDetailModalProps> = ({ isOpen, onClose, event }) => {
    const { users, user: currentUser, registerForEvent, unregisterFromEvent, addEventFeedback } = useAuth();
    const [activeTab, setActiveTab] = useState('About');
    const [newRating, setNewRating] = useState(0);
    const [newComment, setNewComment] = useState('');
    const [feedbackError, setFeedbackError] = useState('');

    if (!event) return null;
    
    const handleFeedbackSubmit = () => {
        if (newRating === 0) {
            setFeedbackError('Please select a rating.');
            return;
        }
        if (!newComment.trim()) {
            setFeedbackError('Please enter a comment.');
            return;
        }
        addEventFeedback(event._id, { rating: newRating, comment: newComment });
        setNewRating(0);
        setNewComment('');
        setFeedbackError('');
    };

    const attendees = users.filter(u => event.participants.includes(u._id));
    const isRsvpd = currentUser ? event.participants.includes(currentUser._id) : false;
    const formattedDate = new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const formattedTime = new Date(event.date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const isPastEvent = new Date(event.date) < new Date();
    const didAttend = currentUser && event.participants.includes(currentUser._id);
    const hasSubmittedFeedback = didAttend && event.feedback?.some(f => f.userId === currentUser?._id);

    const TabButton: React.FC<{tabName: string}> = ({ tabName }) => (
         <button onClick={() => setActiveTab(tabName)} className={`py-2 px-4 text-sm font-medium rounded-t-lg transition-colors ${activeTab === tabName ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>
            {tabName}
         </button>
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="">
            <div>
                <div className="relative h-48 w-full">
                    <img src={event.image || 'https://picsum.photos/600/200'} alt={event.title} className="w-full h-full object-cover rounded-t-lg" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                        <h2 className="text-2xl font-bold text-white">{event.title}</h2>
                        <span className="text-sm text-white bg-black/50 px-2 py-1 rounded">{event.eventType}</span>
                    </div>
                </div>
                
                <div className="border-b border-gray-200 bg-gray-50 px-4 -mt-1">
                    <nav className="flex space-x-2">
                        <TabButton tabName="About" />
                        <TabButton tabName="Agenda & Speakers" />
                        <TabButton tabName="Attendees" />
                        {isPastEvent && <TabButton tabName="Feedback & Discussion" />}
                    </nav>
                </div>

                <div className="p-6 space-y-6">
                    {activeTab === 'About' && (
                        <div className="space-y-4 text-gray-700">
                           <p className="text-base leading-relaxed">{event.description}</p>
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
                                <div className="flex items-start space-x-3"><Icon name="Calendar" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Date & Time</h4><p>{formattedDate} at {formattedTime}</p></div></div>
                                <div className="flex items-start space-x-3"><Icon name="MapPin" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Location</h4><p>{event.location}</p></div></div>
                                <div className="flex items-start space-x-3"><Icon name="Users" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Attendees</h4><p>{event.participants.length}{event.capacity ? ` / ${event.capacity}` : ''}</p></div></div>
                                <div className="flex items-start space-x-3"><Icon name="UserCheck" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Audience</h4><p>{event.audience.join(', ')}</p></div></div>
                           </div>
                        </div>
                    )}
                    
                     {activeTab === 'Agenda & Speakers' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-lg font-bold mb-3">Agenda</h3>
                                <div className="relative border-l-2 border-blue-200 pl-6 space-y-6">
                                {event.agenda.map(item => (
                                    <div key={item.id} className="relative">
                                        <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-blue-500 border-2 border-white"></div>
                                        <p className="font-semibold text-blue-600">{item.time}</p>
                                        <h4 className="font-bold text-gray-800">{item.topic}</h4>
                                        {item.description && <p className="text-sm text-gray-600">{item.description}</p>}
                                    </div>
                                ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold mb-3">Speakers</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {event.speakers.map(speaker => (
                                    <div key={speaker.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                        <img src={speaker.imageUrl || 'https://i.pravatar.cc/80'} alt={speaker.name} className="h-12 w-12 rounded-full object-cover" />
                                        <div>
                                            <p className="font-semibold">{speaker.name}</p>
                                            <p className="text-xs text-gray-600">{speaker.title}</p>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Attendees' && (
                        <div>
                             <h3 className="text-lg font-bold mb-3">Attendees ({attendees.length})</h3>
                             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-60 overflow-y-auto">
                                {attendees.map(att => (
                                    <div key={att._id} className="flex items-center space-x-2">
                                        <img src={att.profilePhotoUrl || 'https://i.pravatar.cc/40'} alt={att.name} className="h-8 w-8 rounded-full" />
                                        <div>
                                            <p className="text-sm font-medium">{att.name}</p>
                                            <p className="text-xs text-gray-500">{att.role}</p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </div>
                    )}
                    
                    {activeTab === 'Feedback & Discussion' && (
                        <div className="space-y-6">
                             <h3 className="text-lg font-bold">Feedback & Discussion</h3>
                             {didAttend && !hasSubmittedFeedback && (
                                <div className="p-4 border rounded-lg bg-gray-50 space-y-3">
                                    <h4 className="font-semibold text-gray-800">Leave Your Feedback</h4>
                                    <div className="flex items-center space-x-2">
                                        <label className="text-sm font-medium">Your Rating:</label>
                                        <StarRatingInput rating={newRating} setRating={setNewRating} />
                                    </div>
                                    <div>
                                         <textarea
                                            value={newComment}
                                            onChange={(e) => setNewComment(e.target.value)}
                                            placeholder="Share your thoughts on the event..."
                                            rows={3}
                                            className="mt-1 block w-full rounded-md border border-gray-300 bg-white shadow-sm p-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        ></textarea>
                                    </div>
                                    {feedbackError && <p className="text-sm text-red-600">{feedbackError}</p>}
                                    <div className="text-right">
                                        <Button size="sm" onClick={handleFeedbackSubmit}>Submit Feedback</Button>
                                    </div>
                                </div>
                             )}
                              {hasSubmittedFeedback && (
                                <div className="p-3 text-center bg-green-50 text-green-800 rounded-lg text-sm">
                                    Thank you for your feedback!
                                </div>
                            )}
                            {!didAttend && (
                                 <div className="p-3 text-center bg-yellow-50 text-yellow-800 rounded-lg text-sm">
                                    You must attend the event to leave feedback.
                                </div>
                            )}
                             <div className="space-y-4 max-h-60 overflow-y-auto">
                                {event.feedback && event.feedback.length > 0 ? (
                                    event.feedback.map(fb => (
                                        <div key={fb.id} className="flex items-start space-x-3 p-3 border-b">
                                            <img src={fb.userImage || `https://i.pravatar.cc/40?u=${fb.userId}`} alt={fb.userName} className="h-10 w-10 rounded-full" />
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center">
                                                    <p className="font-semibold text-sm">{fb.userName}</p>
                                                    <p className="text-xs text-gray-500">{formatTimeAgo(fb.createdAt)}</p>
                                                </div>
                                                <div className="flex items-center space-x-1 my-1">
                                                     {[...Array(5)].map((_, i) => <Icon key={i} name="Star" className={`h-4 w-4 ${i < fb.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />)}
                                                </div>
                                                <p className="text-sm text-gray-700">{fb.comment}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-sm text-gray-500 py-4">No feedback yet. Be the first to share your thoughts!</p>
                                )}
                             </div>
                        </div>
                    )}
                </div>
                <div className="flex justify-end space-x-2 p-4 border-t bg-gray-50 rounded-b-lg">
                    <Button variant="secondary" onClick={() => generateICS(event)}>
                        <Icon name="CalendarPlus" className="h-4 w-4 mr-2" />
                        Add to Calendar
                    </Button>
                     <Button 
                        onClick={() => isRsvpd ? unregisterFromEvent(event._id) : registerForEvent(event._id)}
                        variant={isRsvpd ? 'destructive' : 'default'}
                        disabled={isPastEvent}
                    >
                        {isRsvpd ? <><Icon name="UserMinus" className="h-4 w-4 mr-2" />Unregister</> : <><Icon name="UserPlus" className="h-4 w-4 mr-2" />RSVP</>}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default EventDetailModal;
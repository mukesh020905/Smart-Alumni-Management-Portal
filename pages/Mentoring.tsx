import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { NotificationType, UserRole, Notification, User, Mentorship, MentorshipStatus } from '../types';
import ChatModal from '../components/ChatModal';
import ConfirmationModal from '../components/ConfirmationModal';
import Button from '../components/ui/Button';

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
    if (!window.lucide || !window.lucide[name]) return null;
    const LucideIcon = React.createElement(window.lucide[name], props);
    return LucideIcon;
};

const MentorshipCard: React.FC<{ 
    mentorship: Mentorship;
    onChat: (mentorship: Mentorship) => void;
    onEndRequest: (mentorship: Mentorship) => void;
}> = ({ mentorship, onChat, onEndRequest }) => {
    const { user: currentUser, users } = useAuth();
    if (!currentUser) return null;

    const otherUserId = currentUser._id === mentorship.mentorId ? mentorship.menteeId : mentorship.mentorId;
    const otherUser = users.find(u => u._id === otherUserId);
    const userRoleInSession = currentUser._id === mentorship.mentorId ? 'Mentor' : 'Mentee';

    if (!otherUser) return <div className="p-4 border rounded-lg text-red-500">Could not load user data.</div>;
    
    const formattedStartDate = new Date(mentorship.startDate).toLocaleDateString();
    const formattedEndDate = mentorship.endDate ? new Date(mentorship.endDate).toLocaleDateString() : '';

    return (
        <div className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
                <img className="h-16 w-16 rounded-full object-cover" src={otherUser.profilePhotoUrl || 'https://i.pravatar.cc/80'} alt={otherUser.name} />
                <div>
                    <div className="flex items-center gap-2">
                        <p className="text-lg font-semibold text-gray-800">{otherUser.name}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full text-white ${userRoleInSession === 'Mentor' ? 'bg-green-500' : 'bg-blue-500'}`}>
                            Your {userRoleInSession === 'Mentor' ? 'Mentee' : 'Mentor'}
                        </span>
                    </div>
                    <p className="text-sm text-gray-600">{otherUser.profile?.headline}</p>
                    <p className="text-xs text-gray-500 mt-1">
                        {mentorship.status === MentorshipStatus.Active 
                            ? `Started on ${formattedStartDate}`
                            : `Session from ${formattedStartDate} to ${formattedEndDate}`
                        }
                    </p>
                </div>
            </div>
            {mentorship.status === MentorshipStatus.Active && (
                <div className="flex space-x-2">
                    <Button onClick={() => onChat(mentorship)}><Icon name="MessageSquare" className="h-4 w-4 mr-2" />Chat</Button>
                    {userRoleInSession === 'Mentor' && (
                        <Button variant="destructive" onClick={() => onEndRequest(mentorship)}>End Session</Button>
                    )}
                </div>
            )}
        </div>
    );
};


const Mentoring: React.FC = () => {
  const { user, users, notifications, handleMentoringResponse, createNotification, toggleMentorStatus, mentorships, endMentorship } = useAuth();
  const [requestedMentors, setRequestedMentors] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState('Find a Mentor');
  
  const [selectedMentorship, setSelectedMentorship] = useState<Mentorship | null>(null);
  const [mentorshipToEnd, setMentorshipToEnd] = useState<Mentorship | null>(null);

  console.log("Mentoring component rendered");
  console.log("Users:", users);

  const incomingRequests = useMemo(() => {
    if (user && (user.role === UserRole.Alumni || user.role === UserRole.Faculty)) {
      return notifications.filter(n => 
        n.type === NotificationType.MENTORING_REQUEST &&
        n.userId === user._id
      );
    }
    return [];
  }, [notifications, user]);
  
  const activeMentorCount = users.filter(u => u.profile?.isMentor).length;
  
  const stats = [
    { name: 'Active Mentors', value: activeMentorCount.toString(), icon: ()=><svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21v-2a6 6 0 00-12 0v2" /></svg> },
    { name: 'Active Sessions', value: mentorships.filter(m => m.status === 'active').length.toString(), icon: ()=><svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
    { name: 'Completed Sessions', value: mentorships.filter(m => m.status === 'completed').length.toString(), icon: ()=><svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
    { name: 'Success Rate', value: '94%', icon: ()=><svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg> },
];

  const handleRequestSession = (mentor: User) => {
    if (!user) return;
    createNotification({
        userId: mentor._id, // The mentor receives the notification
        type: NotificationType.MENTORING_REQUEST,
        message: `has requested a mentoring session.`,
    });
    setRequestedMentors(prev => new Set(prev).add(mentor._id));
  };
  
  const handleConfirmEnd = () => {
    if (mentorshipToEnd) {
        endMentorship(mentorshipToEnd._id);
        setMentorshipToEnd(null);
    }
  };


  const isEligibleToMentor = user && (user.role === UserRole.Alumni || user.role === UserRole.Faculty);
  const isCurrentlyMentor = user?.profile?.isMentor;
  const mentors = users.filter(u => u.profile?.isMentor && u._id !== user?._id);

  const myMentorships = useMemo(() => {
    if (!user) return { active: [], completed: [] };
    const active = mentorships.filter(m => m.status === MentorshipStatus.Active && (m.mentorId === user._id || m.menteeId === user._id));
    const completed = mentorships.filter(m => m.status === MentorshipStatus.Completed && (m.mentorId === user._id || m.menteeId === user._id));
    return { active, completed };
  }, [mentorships, user]);

  return (
    <>
    <ChatModal isOpen={!!selectedMentorship} onClose={() => setSelectedMentorship(null)} mentorship={selectedMentorship} />
    <ConfirmationModal
        isOpen={!!mentorshipToEnd}
        onClose={() => setMentorshipToEnd(null)}
        onConfirm={handleConfirmEnd}
        title="End Mentorship Session"
        message={<p>Are you sure you want to end this mentorship session? This action cannot be undone.</p>}
        confirmButtonText="End Session"
        confirmButtonVariant="destructive"
    />
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 opacity-0 animate-fadeInUp">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mentoring Program</h1>
          <p className="mt-1 text-gray-700">Connect with mentors and mentees to grow your career and give back to the community.</p>
        </div>
        {isEligibleToMentor && (
            <button 
                onClick={toggleMentorStatus} 
                className={`text-white px-4 py-2 rounded-md font-medium flex items-center justify-center space-x-2 shadow-sm transition-colors ${
                    isCurrentlyMentor 
                    ? 'bg-red-600 hover:bg-red-700' 
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
            >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isCurrentlyMentor ? "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" : "M12 4v16m8-8H4"} />
                </svg>
                <span>{isCurrentlyMentor ? 'Withdraw from Mentorship' : 'Enroll as Mentor'}</span>
            </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={stat.name} 
            className="bg-white p-5 rounded-lg shadow-sm flex items-start space-x-4 opacity-0 animate-fadeInUp"
            style={{ animationDelay: `${100 + index * 100}ms` }}
          >
            <div className={`rounded-full p-3 ${['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500'][index % 4]}`}>
              <stat.icon />
            </div>
            <div>
              <p className="text-sm text-gray-600">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
      
      {isCurrentlyMentor && incomingRequests.length > 0 && (
        <div className="space-y-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
            <h2 className="text-2xl font-bold text-gray-800">Your Mentoring Requests</h2>
            <div className="bg-white p-4 rounded-lg shadow-sm space-y-4">
                {incomingRequests.map(req => (
                    <div key={req._id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-3">
                            <img className="h-10 w-10 rounded-full object-cover" src={req.fromUser.profilePhotoUrl || 'https://i.pravatar.cc/40'} alt={req.fromUser.name} />
                            <div>
                                <p className="text-sm font-semibold text-gray-800">{req.fromUser.name}</p>
                                <p className="text-xs text-gray-600">Requested a mentoring session</p>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button onClick={() => handleMentoringResponse(req, true)} className="px-3 py-1 text-sm font-medium text-white bg-green-500 rounded-md hover:bg-green-600 transition-colors">Accept</button>
                            <button onClick={() => handleMentoringResponse(req, false)} className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors">Reject</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      )}

       <div className="space-y-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {['Find a Mentor', 'Active Mentorships', 'History'].map(tab => (
                 <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                    {tab}
                 </button>
            ))}
          </nav>
        </div>
        
        {activeTab === 'Find a Mentor' && (
            <div className="space-y-4">
                 <div className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between">
                    <div className="relative flex-grow max-w-xs">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Icon name="Search" className="h-5 w-5 text-gray-400" />
                        </div>
                        <input type="text" placeholder="Search mentors..." className="w-full pl-10 pr-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"/>
                    </div>
                 </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {mentors.length > 0 ? (
                        mentors.map((mentor, index) => (
                            <div 
                                key={mentor._id} 
                                className="bg-white rounded-lg shadow-md overflow-hidden text-center p-6 transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
                            >
                                <div className="relative">
                                    <img className="w-24 h-24 rounded-full mx-auto object-cover" src={mentor.profile?.profilePicture || mentor.profilePhotoUrl || 'https://i.pravatar.cc/80?u='+mentor._id} alt={mentor.name}/>
                                    <span className="absolute top-0 right-10 text-xs font-semibold px-2 py-1 bg-blue-500 text-white rounded-full">Mentor</span>
                                </div>
                                <h3 className="mt-4 text-lg font-semibold text-gray-900">{mentor.name}</h3>
                                <p className="text-sm text-blue-600 h-10">{mentor.profile?.headline}</p>
                                <button 
                                    onClick={() => handleRequestSession(mentor)}
                                    disabled={requestedMentors.has(mentor._id)}
                                    className="mt-4 w-full bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                >
                                    {requestedMentors.has(mentor._id) ? 'Request Sent' : 'Request Session'}
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10 bg-white rounded-lg shadow-sm lg:col-span-4">
                            <h3 className="text-lg font-medium text-gray-900">No Mentors Found</h3>
                            <p className="mt-1 text-sm text-gray-600">There are no mentors available at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        )}

        {activeTab === 'Active Mentorships' && (
            <div className="space-y-4">
                {myMentorships.active.length > 0 ? (
                    myMentorships.active.map(m => (
                        <MentorshipCard 
                            key={m._id} 
                            mentorship={m}
                            onChat={setSelectedMentorship}
                            onEndRequest={setMentorshipToEnd}
                        />
                    ))
                ) : (
                    <div className="text-center py-10 bg-white rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium text-gray-900">No Active Mentorships</h3>
                        <p className="mt-1 text-sm text-gray-600">Find a mentor to get started!</p>
                    </div>
                )}
            </div>
        )}

        {activeTab === 'History' && (
             <div className="space-y-4">
                {myMentorships.completed.length > 0 ? (
                    myMentorships.completed.map(m => (
                        <MentorshipCard 
                            key={m._id} 
                            mentorship={m}
                            onChat={() => {}}
                            onEndRequest={() => {}}
                        />
                    ))
                ) : (
                    <div className="text-center py-10 bg-white rounded-lg shadow-sm">
                        <h3 className="text-lg font-medium text-gray-900">No Mentorship History</h3>
                        <p className="mt-1 text-sm text-gray-600">Completed mentorships will appear here.</p>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
    </>
  );
};

export default Mentoring;
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Page, User } from '../../types';

// A helper to create Lucide icons from the global object
const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

// --- Child Components for Dashboard Sections ---

const ProfileSnapshot: React.FC<{ user: User | null; onUpdateProfileClick: () => void }> = ({ user, onUpdateProfileClick }) => (
  <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}>
    <CardHeader>
      <CardTitle>Profile Snapshot</CardTitle>
    </CardHeader>
    <CardContent className="space-y-4">
      <div className="flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full bg-gray-200 mb-3 ring-4 ring-white shadow-md overflow-hidden">
          {user?.profile?.profilePicture ? (
            <img src={user.profile.profilePicture} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <Icon name="User" className="w-16 h-16 text-gray-400 m-auto mt-3" />
          )}
        </div>
        <h3 className="font-bold text-lg">{user?.name}</h3>
        <p className="text-sm text-gray-600">{user?.profile?.headline || 'No headline provided.'}</p>
      </div>
      <div className="border-t pt-4">
        <h4 className="font-semibold text-sm mb-2 text-gray-800">Skills & Expertise</h4>
        <div className="flex flex-wrap gap-2">
          {user?.profile?.skills && user.profile.skills.length > 0 ? (
            user.profile.skills.slice(0, 7).map(skill => (
              <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{skill}</span>
            ))
          ) : (
            <p className="text-xs text-gray-500">No skills added.</p>
          )}
        </div>
      </div>
      <Button variant="outline" className="w-full" onClick={onUpdateProfileClick}>
        <Icon name="Edit" className="h-4 w-4 mr-2" />
        Update Profile
      </Button>
    </CardContent>
  </Card>
);

const NetworkingDirectory: React.FC<{ suggestions: any[] }> = ({ suggestions }) => (
  <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '300ms'}}>
    <CardHeader>
      <CardTitle>Networking & Directory</CardTitle>
      <CardDescription>Connect with alumni from your batch or industry.</CardDescription>
    </CardHeader>
    <CardContent>
      <div className="relative mb-4">
        <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input type="text" placeholder="Search by name, company, skill..." className="w-full pl-9 pr-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500" />
      </div>
      <h4 className="font-semibold text-sm mb-2 text-gray-800">Suggested Connections</h4>
      <div className="space-y-3">
        {suggestions.map(person => (
          <div key={person.name} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <img src={person.img} alt={person.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="font-semibold text-sm">{person.name}</p>
                <p className="text-xs text-gray-600">{person.role}</p>
              </div>
            </div>
            <Button size="sm" variant="secondary"><Icon name="UserPlus" className="h-4 w-4 mr-2" />Connect</Button>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

const CareerOpportunities: React.FC<{ jobs: any[], internships: any[] }> = ({ jobs, internships }) => {
  const [tab, setTab] = React.useState('Jobs');
  return (
    <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '400ms'}}>
      <CardHeader>
        <CardTitle>Career Opportunities</CardTitle>
        <CardDescription>Exclusive job postings and career resources.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border-b mb-4">
          <nav className="-mb-px flex space-x-6">
            <button onClick={() => setTab('Jobs')} className={`py-2 px-1 border-b-2 font-medium text-sm ${tab === 'Jobs' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Jobs</button>
            <button onClick={() => setTab('Internships')} className={`py-2 px-1 border-b-2 font-medium text-sm ${tab === 'Internships' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Internships</button>
            <button onClick={() => setTab('Resources')} className={`py-2 px-1 border-b-2 font-medium text-sm ${tab === 'Resources' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Resources</button>
          </nav>
        </div>
        {tab === 'Jobs' && (
           <div className="space-y-3">
            {jobs.map(job => (
              <div key={job.title} className="flex justify-between items-center p-2 rounded-md hover:bg-gray-50">
                <div>
                  <p className="font-semibold text-sm text-blue-700">{job.title}</p>
                  <p className="text-xs text-gray-600">{job.company} - {job.location}</p>
                </div>
                <Button size="sm">Apply</Button>
              </div>
            ))}
          </div>
        )}
        {tab === 'Internships' && <p className="text-center text-sm text-gray-600 py-4">No new internships posted.</p>}
        {tab === 'Resources' && <p className="text-center text-sm text-gray-600 py-4">No new resources available.</p>}
      </CardContent>
    </Card>
  );
};

const MentorshipGuidance: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => (
    <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}>
        <CardHeader>
            <CardTitle>Mentorship & Guidance</CardTitle>
            <CardDescription>Share your expertise or find a mentor.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
            <Button className="w-full" onClick={onNavigate}>
                <Icon name="GraduationCap" className="h-4 w-4 mr-2" />
                Offer Mentorship to Students
            </Button>
            <Button variant="outline" className="w-full" onClick={onNavigate}>
                <Icon name="Search" className="h-4 w-4 mr-2" />
                Find a Mentor
            </Button>
             <div className="border-t pt-3 mt-2">
                <h4 className="font-semibold text-sm mb-2 text-gray-800">Upcoming Workshops</h4>
                <div className="text-sm text-gray-700">
                    <p>Leadership 101 - May 25th</p>
                    <p>Startup Funding - June 10th</p>
                </div>
            </div>
        </CardContent>
    </Card>
);

const EventsEngagement: React.FC<{ events: any[], onNavigate: () => void }> = ({ events, onNavigate }) => (
    <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '500ms'}}>
        <CardHeader>
            <CardTitle>Events & Engagement</CardTitle>
            <CardDescription>Join professional events, webinars, and reunions.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-3">
                {events.map(event => (
                    <div key={event.title} className="p-3 rounded-lg border flex items-start space-x-3">
                        <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-md flex flex-col items-center justify-center">
                            <span className="text-sm font-bold">{new Date(event.date).getDate()}</span>
                            <span className="text-xs uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                        </div>
                        <div>
                            <p className="font-semibold text-sm">{event.title}</p>
                            <p className="text-xs text-gray-600">{event.location}</p>
                        </div>
                    </div>
                ))}
            </div>
            <Button variant="link" className="w-full mt-4" onClick={onNavigate}>View All Events</Button>
        </CardContent>
    </Card>
);

const DonationsContributions: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => (
     <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '400ms'}}>
        <CardHeader>
            <CardTitle>Donations & Contributions</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
            <Icon name="HeartHandshake" className="h-10 w-10 mx-auto text-blue-500" />
            <p className="text-sm text-gray-700 mt-2">Your contribution supports scholarships, research, and campus development.</p>
            <Button className="mt-4" onClick={onNavigate}>Give Back</Button>
        </CardContent>
    </Card>
);

const dashboardData = {
    analytics: {
        connections: 42,
        mentees: 2,
    },
    networkingSuggestions: [
        { name: 'Rohan Verma', role: 'Data Scientist @ Spotify', img: 'https://picsum.photos/40/40?random=1' },
        { name: 'Sneha Reddy', role: 'UX Designer @ Figma', img: 'https://picsum.photos/40/40?random=2' },
    ],
    jobs: [
        { title: 'Senior Backend Engineer', company: 'Google', location: 'Remote' },
        { title: 'Marketing Lead', company: 'StartupX', location: 'Bangalore' },
    ],
    events: [
        { title: 'Annual Alumni Meet', location: 'University Auditorium', date: '2025-11-11T11:11:00' },
        { title: 'Tech Conference 2025', location: 'Virtual Event', date: '2025-09-30T11:11:00' },
    ],
};

const AlumniDashboard: React.FC<{setActivePage: (page: Page) => void}> = ({setActivePage}) => {
    const { user } = useAuth();

    return (
        <div className="space-y-6">
            <div className="opacity-0 animate-fadeInUp">
                <h1 className="text-3xl font-bold text-gray-900">Alumni Dashboard</h1>
                <p className="mt-1 text-gray-700">Welcome back, {user?.name.split(' ')[0]}!</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content Column */}
                <div className="lg:col-span-2 space-y-6">
                    <NetworkingDirectory suggestions={dashboardData.networkingSuggestions} />
                    <CareerOpportunities jobs={dashboardData.jobs} internships={[]} />
                    <EventsEngagement events={dashboardData.events} onNavigate={() => setActivePage(Page.Events)} />
                </div>

                {/* Sidebar Column */}
                <div className="lg:col-span-1 space-y-6">
                    <ProfileSnapshot user={user} onUpdateProfileClick={() => setActivePage(Page.Profile)} />
                    <MentorshipGuidance onNavigate={() => setActivePage(Page.Mentoring)} />
                    <DonationsContributions onNavigate={() => setActivePage(Page.Donations)} />
                </div>
            </div>
        </div>
    );
};

export default AlumniDashboard;

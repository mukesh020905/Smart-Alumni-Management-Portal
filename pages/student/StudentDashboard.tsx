import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import { Donation, Session, Page } from '../../types';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';


// Mock data
const sessions: Session[] = [
    { id: '1', title: 'Career Paths in AI', purpose: 'Workshop', date: '2024-05-15' },
    { id: '2', title: 'Networking 101', purpose: 'Seminar', date: '2024-04-22' },
    { id: '3', title: 'Intro to Quantum Computing', purpose: 'Lecture', date: '2024-03-10' },
];

const donations: Donation[] = [
    { id: '1', amount: 50, purpose: 'Scholarship Fund', date: '2024-01-20' },
];

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const StatCard: React.FC<{title: string, value: string, icon: string, description: string, delay: number}> = ({title, value, icon, description, delay}) => (
    <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: `${delay}ms`}}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon name={icon} className="h-4 w-4 text-gray-500" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-gray-600">{description}</p>
        </CardContent>
    </Card>
);

const StudentDashboard: React.FC<{setActivePage: (page: Page) => void}> = ({setActivePage}) => {
    const { user } = useAuth();

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 opacity-0 animate-fadeInUp">Welcome, {user?.name}!</h2>
            
            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard delay={100} title="Alumni Connections" value="78" icon="Users" description="+5 since last month" />
                <StatCard delay={200} title="Faculty Connections" value="12" icon="BookUser" description="+1 since last month" />
                <StatCard delay={300} title="Sessions Attended" value="3" icon="CalendarCheck" description="Keep up the learning!" />
                <StatCard delay={400} title="Mentorships" value="1" icon="Star" description="Active session with Dr. Smith" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Attended Sessions */}
                <div className="lg:col-span-2 opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Attended Sessions</CardTitle>
                            <CardDescription>A log of all the valuable sessions you've joined.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Purpose</TableHead>
                                        <TableHead className="text-right">Date</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sessions.map((session) => (
                                        <TableRow key={session.id}>
                                            <TableCell className="font-medium">{session.title}</TableCell>
                                            <TableCell>{session.purpose}</TableCell>
                                            <TableCell className="text-right">{session.date}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>

                {/* Side column */}
                <div className="space-y-6">
                     <div className="opacity-0 animate-fadeInUp" style={{ animationDelay: '600ms' }}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Profile Summary</CardTitle>
                                <CardDescription>A quick look at your professional skills.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {user?.profile?.profilePicture && (
                                     <img src={user.profile.profilePicture} alt="Profile" className="w-20 h-20 rounded-full mx-auto object-cover" />
                                )}
                                <div className="text-center">
                                    <h3 className="font-semibold text-lg">{user?.profile?.name}</h3>
                                    <p className="text-sm text-gray-600">{user?.profile?.headline}</p>
                                </div>
                                <div className="border-t pt-3">
                                    <h4 className="font-semibold text-sm mb-2">Your Skills:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {user?.profile?.skills && user.profile.skills.length > 0 ? (
                                            user.profile.skills.slice(0, 5).map(skill => (
                                                <span key={skill} className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{skill}</span>
                                            ))
                                        ) : (
                                            <p className="text-xs text-gray-500">No skills added yet.</p>
                                        )}
                                        {user?.profile?.skills && user.profile.skills.length > 5 && (
                                            <span className="text-xs font-medium text-gray-600 self-center">+ {user.profile.skills.length - 5} more</span>
                                        )}
                                    </div>
                                </div>
                                 <Button variant="outline" className="w-full mt-2" onClick={() => setActivePage(Page.Profile)}>
                                    <Icon name="User" className="h-4 w-4 mr-2" />
                                    Go to Profile
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                    {/* Donation Details */}
                    <div className="opacity-0 animate-fadeInUp" style={{ animationDelay: '700ms' }}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Donation History</CardTitle>
                                <CardDescription>Your contributions make a difference.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {donations.map(donation => (
                                    <div key={donation.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                                        <div>
                                            <p className="font-semibold text-green-800">${donation.amount}</p>
                                            <p className="text-sm text-green-700">{donation.purpose}</p>
                                        </div>
                                        <p className="text-xs text-gray-600">{donation.date}</p>
                                    </div>
                                ))}
                                <Button className="w-full mt-2" onClick={() => setActivePage(Page.Donations)}>
                                    <Icon name="HandCoins" className="h-4 w-4 mr-2" />
                                    Make a New Donation
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
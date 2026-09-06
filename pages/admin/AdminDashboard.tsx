import React, { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Page, User, UserRole, UserStatus, Event, Job, AuditLog } from '../../types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/Table';
import ConfirmationModal from '../../components/ConfirmationModal';
import EditUserModal from '../../components/EditUserModal';
import ViewUserModal from '../../components/ViewUserModal';


const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const StatCard: React.FC<{ title: string, value: string | number, icon: string, description?: string, delay: number }> = ({ title, value, icon, description, delay }) => (
    <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: `${delay}ms`}}>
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

const UserManagementPanel: React.FC = () => {
    const { user: adminUser, users, activateUser, deactivateUser, deleteUser, updateUserByAdmin } = useAuth();
    const [filterRole, setFilterRole] = useState<UserRole | 'All'>('All');
    const [filterStatus, setFilterStatus] = useState<UserStatus | 'All'>('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [userToDelete, setUserToDelete] = useState<User | null>(null);
    const [userToEdit, setUserToEdit] = useState<User | null>(null);
    const [userToView, setUserToView] = useState<User | null>(null);

    const [sortConfig, setSortConfig] = useState<{ key: keyof User; direction: 'ascending' | 'descending' } | null>({ key: 'name', direction: 'ascending' });

    const sortedAndFilteredUsers = useMemo(() => {
        let sortableUsers = [...users].filter(user => {
            const roleMatch = filterRole === 'All' || user.role === filterRole;
            const statusMatch = filterStatus === 'All' || user.status === filterStatus;
            const searchMatch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
            return roleMatch && statusMatch && searchMatch;
        });

        if (sortConfig !== null) {
            sortableUsers.sort((a, b) => {
                const aVal = a[sortConfig.key] || '';
                const bVal = b[sortConfig.key] || '';
                if (aVal < bVal) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (aVal > bVal) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }
        return sortableUsers;
    }, [users, filterRole, filterStatus, searchTerm, sortConfig]);

    const requestSort = (key: keyof User) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key: keyof User) => {
        if (!sortConfig || sortConfig.key !== key) return <Icon name="ChevronsUpDown" className="h-4 w-4 ml-2 text-gray-400" />;
        if (sortConfig.direction === 'ascending') return <Icon name="ChevronUp" className="h-4 w-4 ml-2" />;
        return <Icon name="ChevronDown" className="h-4 w-4 ml-2" />;
    };

    const getStatusChip = (status: UserStatus) => {
        switch (status) {
            case UserStatus.Active: return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Active</span>;
            case UserStatus.Deactivated: return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">Deactivated</span>;
        }
    };

    const handleSaveUser = (userId: string, data: { name: string; email: string; role: UserRole; status: UserStatus; }) => {
        updateUserByAdmin(userId, data);
        setUserToEdit(null);
    };
    
    return (
        <>
        <EditUserModal isOpen={!!userToEdit} onClose={() => setUserToEdit(null)} user={userToEdit} onSave={handleSaveUser} />
        <ViewUserModal isOpen={!!userToView} onClose={() => setUserToView(null)} user={userToView} />
        <ConfirmationModal 
            isOpen={!!userToDelete}
            onClose={() => setUserToDelete(null)}
            onConfirm={() => { if(userToDelete) deleteUser(userToDelete._id); setUserToDelete(null); }}
            title="Delete User"
            message={<p>Are you sure you want to delete <strong>{userToDelete?.name}</strong>? This action is permanent and cannot be undone.</p>}
            confirmButtonVariant="destructive"
            confirmButtonText="Delete User"
        />
        <Card>
            <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View, manage, and sort all users on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col md:flex-row gap-2 mb-4">
                    <input type="text" placeholder="Search by name or email..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full md:w-1/3 border-gray-300 rounded-md shadow-sm" />
                    <select value={filterRole} onChange={e => setFilterRole(e.target.value as any)} className="border-gray-300 rounded-md shadow-sm">
                        <option value="All">All Roles</option>
                        {Object.values(UserRole).map(role => <option key={role} value={role}>{role}</option>)}
                    </select>
                     <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)} className="border-gray-300 rounded-md shadow-sm">
                        <option value="All">All Statuses</option>
                        {Object.values(UserStatus).map(status => <option key={status} value={status}>{status}</option>)}
                    </select>
                </div>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead><button className="flex items-center" onClick={() => requestSort('name')}>Name {getSortIcon('name')}</button></TableHead>
                                <TableHead><button className="flex items-center" onClick={() => requestSort('role')}>Role {getSortIcon('role')}</button></TableHead>
                                <TableHead><button className="flex items-center" onClick={() => requestSort('email')}>Email {getSortIcon('email')}</button></TableHead>
                                <TableHead><button className="flex items-center" onClick={() => requestSort('status')}>Status {getSortIcon('status')}</button></TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedAndFilteredUsers.map((user, index) => (
                                <TableRow key={user._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    <TableCell className="font-medium">
                                        <button onClick={() => setUserToView(user)} className="hover:underline text-primary-600">
                                            {user.name}
                                        </button>
                                    </TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{getStatusChip(user.status)}</TableCell>
                                    <TableCell className="text-right space-x-1">
                                         <Button size="sm" variant="outline" onClick={() => setUserToEdit(user)}>Edit</Button>
                                         {user.status === UserStatus.Active && <Button size="sm" variant="secondary" onClick={() => deactivateUser(user._id)} disabled={user._id === adminUser?._id}>Deactivate</Button>}
                                         {user.status === UserStatus.Deactivated && <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white" onClick={() => activateUser(user._id)}>Activate</Button>}
                                        <Button size="sm" variant="destructive" onClick={() => setUserToDelete(user)} disabled={user._id === adminUser?._id}>Delete</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
        </>
    );
};

const ContentModerationPanel: React.FC = () => {
    const { events, approveEvent, rejectEvent, jobs, approveJob, rejectJob } = useAuth();
    const [eventToReject, setEventToReject] = useState<Event | null>(null);
    const [jobToReject, setJobToReject] = useState<Job | null>(null);

    const pendingEvents = useMemo(() => events.filter(e => e.status === 'pending'), [events]);
    const pendingJobs = useMemo(() => jobs.filter(j => j.status === 'pending'), [jobs]);

    return (
        <>
            <ConfirmationModal 
                isOpen={!!eventToReject}
                onClose={() => setEventToReject(null)}
                onConfirm={() => { if(eventToReject) rejectEvent(eventToReject._id); setEventToReject(null); }}
                title="Reject Event"
                message={<p>Are you sure you want to reject and delete the event <strong>"{eventToReject?.title}"</strong>?</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Reject & Delete"
            />
             <ConfirmationModal 
                isOpen={!!jobToReject}
                onClose={() => setJobToReject(null)}
                onConfirm={() => { if(jobToReject) rejectJob(jobToReject._id); setJobToReject(null); }}
                title="Reject Job Posting"
                message={<p>Are you sure you want to reject and delete the job posting <strong>"{jobToReject?.title}"</strong>?</p>}
                confirmButtonVariant="destructive"
                confirmButtonText="Reject & Delete"
            />
            <Card>
                <CardHeader>
                    <CardTitle>Content Moderation</CardTitle>
                    <CardDescription>Review and approve user-submitted content.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Pending Events ({pendingEvents.length})</h4>
                        {pendingEvents.length > 0 ? (
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                                {pendingEvents.map(event => (
                                    <div key={event._id} className="p-3 border rounded-lg flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold">{event.title}</p>
                                            <p className="text-xs text-gray-600">By: {event.createdBy.name} on {new Date(event.date).toLocaleDateString()}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50" onClick={() => approveEvent(event._id)}>Approve</Button>
                                            <Button size="sm" variant="destructive" onClick={() => setEventToReject(event)}>Reject</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : <p className="text-center text-gray-600 py-4">No events are currently pending approval.</p>}
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Pending Job Postings ({pendingJobs.length})</h4>
                        {pendingJobs.length > 0 ? (
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                                {pendingJobs.map(job => (
                                    <div key={job._id} className="p-3 border rounded-lg flex items-center justify-between">
                                        <div>
                                            <p className="font-semibold">{job.title} at {job.company}</p>
                                            <p className="text-xs text-gray-600">By: {job.postedBy.name}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50" onClick={() => approveJob(job._id)}>Approve</Button>
                                            <Button size="sm" variant="destructive" onClick={() => setJobToReject(job)}>Reject</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : <p className="text-center text-gray-600 py-4">No jobs are currently pending approval.</p>}
                    </div>
                </CardContent>
            </Card>
        </>
    )
};

const PlatformSettingsPanel: React.FC = () => {
    const { platformSettings, updatePlatformSettings } = useAuth();

    const handleToggle = (setting: keyof typeof platformSettings) => {
        updatePlatformSettings({ [setting]: !platformSettings[setting] });
    };

    return (
        <Card>
            <CardHeader><CardTitle>Platform Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                        <h4 className="font-medium">Enable New User Registrations</h4>
                        <p className="text-xs text-gray-600">Allow new users to sign up.</p>
                    </div>
                    <button onClick={() => handleToggle('isRegistrationEnabled')} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${platformSettings.isRegistrationEnabled ? 'bg-primary-600' : 'bg-gray-200'}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${platformSettings.isRegistrationEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
                 <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                        <h4 className="font-medium">Require Event Approval</h4>
                        <p className="text-xs text-gray-600">Events must be approved by an admin.</p>
                    </div>
                    <button onClick={() => handleToggle('requireEventApproval')} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${platformSettings.requireEventApproval ? 'bg-primary-600' : 'bg-gray-200'}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${platformSettings.requireEventApproval ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
                 <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                        <h4 className="font-medium">Require Job Approval</h4>
                        <p className="text-xs text-gray-600">Jobs must be approved by an admin.</p>
                    </div>
                    <button onClick={() => handleToggle('requireJobApproval')} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${platformSettings.requireJobApproval ? 'bg-primary-600' : 'bg-gray-200'}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${platformSettings.requireJobApproval ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
            </CardContent>
        </Card>
    );
};

const CommunicationPanel: React.FC = () => {
    const { sendAnnouncement } = useAuth();
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!subject || !message) {
            setStatus({ type: 'error', text: 'Subject and message are required.' });
            return;
        }
        sendAnnouncement(subject, message);
        setSubject('');
        setMessage('');
        setStatus({ type: 'success', text: 'Announcement sent to all users!' });
        setTimeout(() => setStatus(null), 3000);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Platform Communication</CardTitle>
                <CardDescription>Send a notification to all users on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" placeholder="Announcement Subject" value={subject} onChange={e => setSubject(e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm" />
                    <textarea placeholder="Your message..." value={message} onChange={e => setMessage(e.target.value)} rows={4} className="w-full border-gray-300 rounded-md shadow-sm"></textarea>
                    {status && <p className={`text-sm ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{status.text}</p>}
                    <Button type="submit" className="w-full"><Icon name="Send" className="h-4 w-4 mr-2"/>Send Announcement</Button>
                </form>
            </CardContent>
        </Card>
    );
};

const AuditLogPanel: React.FC = () => {
    const { auditLogs } = useAuth();
    return (
        <Card>
            <CardHeader>
                <CardTitle>Admin Audit Log</CardTitle>
                <CardDescription>A log of all administrative actions taken on the platform.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="max-h-96 overflow-y-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Admin</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead>Target</TableHead>
                                <TableHead>Timestamp</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {auditLogs.map((log, index) => (
                                <TableRow key={log.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                    <TableCell>{log.adminName}</TableCell>
                                    <TableCell>{log.action}</TableCell>
                                    <TableCell>{log.targetInfo}</TableCell>
                                    <TableCell>{new Date(log.timestamp).toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
};


const DashboardPanel: React.FC = () => {
    const { users, events, mentorships } = useAuth();
    const [rechartsLoaded, setRechartsLoaded] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            if (window.Recharts && window.Recharts.PieChart) {
                setRechartsLoaded(true);
                clearInterval(interval);
            }
        }, 100);
        return () => clearInterval(interval);
    }, []);

    const userStats = useMemo(() => {
        const counts: { [key in UserRole]: number } = { Student: 0, Alumni: 0, Faculty: 0, Admin: 0 };
        users.forEach(u => counts[u.role]++);
        return counts;
    }, [users]);

    const userRoleData = Object.entries(userStats).map(([name, value]) => ({ name, value }));
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard delay={100} title="Total Users" value={users.length} icon="Users" description={`${userStats.Student} Students, ${userStats.Alumni} Alumni`} />
                <StatCard delay={200} title="Active Events" value={events.filter(e => e.status === 'upcoming').length} icon="Calendar" description={`${events.filter(e => e.status === 'pending').length} pending`} />
                <StatCard delay={300} title="Total Donations" value="₹2.4M" icon="HandCoins" description="Mock Data" />
                <StatCard delay={400} title="Active Mentorships" value={mentorships.filter(m => m.status === 'active').length} icon="BookUser" description="Ongoing sessions" />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Platform Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                    {rechartsLoaded ? (
                        <div style={{ width: '100%', height: 250 }}>
                            <window.Recharts.ResponsiveContainer>
                                <window.Recharts.PieChart>
                                    <window.Recharts.Pie data={userRoleData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                                        {userRoleData.map((entry, index) => <window.Recharts.Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                    </window.Recharts.Pie>
                                    <window.Recharts.Tooltip />
                                    <window.Recharts.Legend />
                                </window.Recharts.PieChart>
                            </window.Recharts.ResponsiveContainer>
                        </div>
                    ) : <p>Loading chart...</p>}
                </CardContent>
            </Card>
        </div>
    );
};

const AdminDashboard: React.FC<{ setActivePage: (page: Page) => void }> = ({ setActivePage }) => {
    const [activeTab, setActiveTab] = useState('Dashboard');
    
    const tabs = ['Dashboard', 'User Management', 'Content Moderation', 'Communication', 'Settings', 'Audit Log'];

    const renderContent = () => {
        switch (activeTab) {
            case 'Dashboard': return <DashboardPanel />;
            case 'User Management': return <UserManagementPanel />;
            case 'Content Moderation': return <ContentModerationPanel />;
            case 'Communication': return <CommunicationPanel />;
            case 'Settings': return <PlatformSettingsPanel />;
            case 'Audit Log': return <AuditLogPanel />;
            default: return null;
        }
    }

    return (
        <div className="space-y-6">
            <div className="opacity-0 animate-fadeInUp">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="mt-1 text-gray-600">Platform overview and management tools.</p>
            </div>
            
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-6 overflow-x-auto">
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>
            
            <div className="opacity-0 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
                {renderContent()}
            </div>
        </div>
    );
};

export default AdminDashboard;
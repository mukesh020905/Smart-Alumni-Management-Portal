import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole, ProposedProject } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import Button from '../components/ui/Button';
import ConfirmationModal from '../components/ConfirmationModal';

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

// --- MOCK DATA FOR CHARTS ---
const monthlyData = [
    { name: 'Jan', donations: 4000 }, { name: 'Feb', donations: 3000 }, { name: 'Mar', donations: 20000 },
    { name: 'Apr', donations: 27800 }, { name: 'May', donations: 18900 }, { name: 'Jun', donations: 23900 },
];
const distributionData = [
    { name: 'Campus Development', value: 400 }, { name: 'Scholarships', value: 300 },
    { name: 'Research', value: 300 }, { name: 'Athletics', value: 200 },
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const inputStyle = "block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:text-sm";


// --- ADMIN VIEW ---
const AdminDonationsView: React.FC<{ rechartsLoaded: boolean }> = ({ rechartsLoaded }) => {
    const { proposedProjects, approveProject, rejectProject } = useAuth();
    const [projectToReject, setProjectToReject] = useState<ProposedProject | null>(null);

    const pendingProjects = useMemo(() => proposedProjects.filter(p => p.status === 'pending'), [proposedProjects]);

    if (!rechartsLoaded) {
        return <div className="text-center p-8">Loading Analytics...</div>;
    }
    const { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } = window.Recharts;
    
    return (
        <>
        <ConfirmationModal 
            isOpen={!!projectToReject}
            onClose={() => setProjectToReject(null)}
            onConfirm={() => { if(projectToReject) rejectProject(projectToReject.id); setProjectToReject(null); }}
            title="Reject Project Proposal"
            message={<p>Are you sure you want to reject the project <strong>"{projectToReject?.title}"</strong>? The proposer will be notified.</p>}
            confirmButtonVariant="destructive"
            confirmButtonText="Reject Proposal"
        />
        <div className="space-y-6">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '100ms'}}><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Total Raised (Year)</CardTitle><Icon name="DollarSign" className="h-4 w-4 text-gray-500" /></CardHeader><CardContent><div className="text-2xl font-bold">₹2.4M</div><p className="text-xs text-gray-600">+23% from last year</p></CardContent></Card>
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '200ms'}}><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Active Donors</CardTitle><Icon name="Users" className="h-4 w-4 text-gray-500" /></CardHeader><CardContent><div className="text-2xl font-bold">1,847</div><p className="text-xs text-gray-600">+12% from last month</p></CardContent></Card>
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '300ms'}}><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Pending Projects</CardTitle><Icon name="Clock" className="h-4 w-4 text-gray-500" /></CardHeader><CardContent><div className="text-2xl font-bold">{pendingProjects.length}</div><p className="text-xs text-gray-600">awaiting approval</p></CardContent></Card>
                <Card className="opacity-0 animate-fadeInUp" style={{animationDelay: '400ms'}}><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-sm font-medium">Avg. Donation</CardTitle><Icon name="Wallet" className="h-4 w-4 text-gray-500" /></CardHeader><CardContent><div className="text-2xl font-bold">₹1,299</div><p className="text-xs text-gray-600">All time average</p></CardContent></Card>
            </div>

            <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms'}}>
                <CardHeader>
                    <CardTitle>Project Proposal Approval</CardTitle>
                    <CardDescription>Review and approve community-submitted funding projects.</CardDescription>
                </CardHeader>
                <CardContent>
                    {pendingProjects.length > 0 ? (
                        <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                            {pendingProjects.map(project => (
                                <div key={project.id} className="p-3 border rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                    <div>
                                        <p className="font-semibold">{project.title} <span className="text-xs font-normal text-gray-600">({project.category})</span></p>
                                        <p className="text-xs text-gray-600">Goal: ₹{parseInt(project.fundingGoal).toLocaleString()} | Proposed by: {project.proposedBy.name}</p>
                                    </div>
                                    <div className="flex gap-2 self-end sm:self-center">
                                        <Button size="sm" variant="outline" className="text-green-600 border-green-600 hover:bg-green-50" onClick={() => approveProject(project.id)}>Approve</Button>
                                        <Button size="sm" variant="destructive" onClick={() => setProjectToReject(project)}>Reject</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : <p className="text-center text-gray-600 py-4">No projects are currently pending approval.</p>}
                </CardContent>
            </Card>

            {rechartsLoaded && (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    <Card className="lg:col-span-3 opacity-0 animate-fadeInUp" style={{ animationDelay: '600ms'}}><CardHeader><CardTitle>Monthly Donation Trends</CardTitle></CardHeader><CardContent className="pl-2"><div style={{ width: '100%', height: 300 }}><ResponsiveContainer><BarChart data={monthlyData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="donations" fill="#3b82f6" /></BarChart></ResponsiveContainer></div></CardContent></Card>
                    <Card className="lg:col-span-2 opacity-0 animate-fadeInUp" style={{ animationDelay: '700ms'}}><CardHeader><CardTitle>Donation Distribution</CardTitle></CardHeader><CardContent><div style={{ width: '100%', height: 300 }}><ResponsiveContainer><PieChart><Pie data={distributionData} cx="50%" cy="50%" labelLine={false} outerRadius={100} fill="#8884d8" dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} >{distributionData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></CardContent></Card>
                </div>
            )}
        </div>
        </>
    );
};

// --- USER (Alumni, Student, Faculty) VIEW ---
const UserDonationsView: React.FC = () => {
    const { user, proposedProjects, proposeProject, updateMyProposal, deleteMyProposal } = useAuth();
    const [donationHistory, setDonationHistory] = useState([
        { id: '1', amount: 50, purpose: 'Scholarship Fund', date: '2024-01-20', status: 'Completed' },
        { id: '2', amount: 25, purpose: 'Campus Development', date: '2023-11-15', status: 'Completed' },
    ]);
    const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
    const [customAmount, setCustomAmount] = useState('');
    const [purpose, setPurpose] = useState('Student Scholarships');
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const donationFormRef = useRef<HTMLDivElement>(null);

    // Project proposal form state
    const [projectTitle, setProjectTitle] = useState('');
    const [fundingGoal, setFundingGoal] = useState('');
    const [projectDescription, setProjectDescription] = useState('');
    const [projectCategory, setProjectCategory] = useState('Education');
    const [projectImageUrl, setProjectImageUrl] = useState('');
    const [isSubmittingProject, setIsSubmittingProject] = useState(false);
    const [projectStatusMessage, setProjectStatusMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
    const [projectToDelete, setProjectToDelete] = useState<ProposedProject | null>(null);

    const approvedProjects = useMemo(() => (proposedProjects || []).filter(p => p.status === 'approved'), [proposedProjects]);
    const myProposals = useMemo(() => (proposedProjects || []).filter(p => p.proposedBy._id === user?._id), [proposedProjects, user]);

    const handleAmountClick = (amount: number) => { setSelectedAmount(amount); setCustomAmount(''); };
    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => { setCustomAmount(e.target.value.replace(/[^0-9]/g, '')); setSelectedAmount(null); }
    
    const handleDonate = () => {
        const amountToDonate = selectedAmount || parseFloat(customAmount);
        if (!amountToDonate || amountToDonate <= 0) {
            setStatusMessage({ type: 'error', text: 'Please select or enter a valid amount.' });
            return;
        }

        if (!window.Razorpay) {
            setStatusMessage({ type: 'error', text: 'Razorpay SDK could not be loaded. Please check your connection.' });
            return;
        }
        
        setStatusMessage(null);
        setIsProcessing(true);

        const options = {
            key: 'rzp_test_ILgsfZCZoFIKMb', // Use Razorpay's public test key
            amount: amountToDonate * 100,
            currency: "INR",
            name: "AlumniConnect",
            description: `Donation for: ${purpose}`,
            image: "https://d2v3d9enq12ncn.cloudfront.net/logo_v1.png", // A generic logo
            handler: (response: any) => {
                const newDonation = { 
                    id: response.razorpay_payment_id, 
                    amount: amountToDonate, 
                    purpose, 
                    date: new Date().toISOString().split('T')[0], 
                    status: 'Completed' 
                };
                setDonationHistory(prev => [newDonation, ...prev]);
                setStatusMessage({ type: 'success', text: 'Thank you for your generous donation!' });
                setSelectedAmount(null); 
                setCustomAmount(''); 
                setPurpose('Student Scholarships');
                setTimeout(() => setStatusMessage(null), 5000);
                setIsProcessing(false);
            },
            prefill: {
                name: user?.name || '',
                email: user?.email || '',
            },
            theme: {
                color: "#2563eb"
            },
            modal: {
                ondismiss: () => {
                    setIsProcessing(false);
                }
            }
        };
        
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (response: any) => {
            console.error(response);
            setStatusMessage({ type: 'error', text: `Payment failed: ${response.error.description}` });
            setIsProcessing(false);
        });
        rzp.open();
    };
    
    const handleFundProject = (project: ProposedProject) => { setPurpose(`Funding: ${project.title}`); donationFormRef.current?.scrollIntoView({ behavior: 'smooth' }); };
    
    const resetProjectForm = () => { setProjectTitle(''); setFundingGoal(''); setProjectDescription(''); setProjectCategory('Education'); setProjectImageUrl(''); setEditingProjectId(null); };

    const handleProjectSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!projectTitle || !fundingGoal || !projectDescription) {
            setProjectStatusMessage({ type: 'error', text: 'Please fill in all required fields.' });
            return;
        }
        setProjectStatusMessage(null);
        setIsSubmittingProject(true);
        const projectData = { title: projectTitle, fundingGoal, description: projectDescription, category: projectCategory, imageUrl: projectImageUrl };
        setTimeout(() => {
            if (editingProjectId) {
                updateMyProposal(editingProjectId, projectData);
                setProjectStatusMessage({ type: 'success', text: 'Project updated successfully!' });
            } else {
                proposeProject(projectData as any);
                setProjectStatusMessage({ type: 'success', text: 'Project proposed! It will be reviewed by an admin.' });
            }
            setIsSubmittingProject(false); resetProjectForm();
            setTimeout(() => setProjectStatusMessage(null), 5000);
        }, 1000);
    };

    const handleEditProject = (project: ProposedProject) => {
        setEditingProjectId(project.id);
        setProjectTitle(project.title);
        setFundingGoal(project.fundingGoal);
        setProjectDescription(project.description);
        setProjectCategory(project.category);
        setProjectImageUrl(project.imageUrl);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getStatusChip = (status: 'pending' | 'approved' | 'rejected') => {
        const styles = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
        };
        return <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${styles[status]}`}>{status}</span>;
    };

    return (
        <>
        <ConfirmationModal
            isOpen={!!projectToDelete}
            onClose={() => setProjectToDelete(null)}
            onConfirm={() => { if(projectToDelete) deleteMyProposal(projectToDelete.id); setProjectToDelete(null); }}
            title="Delete Project Proposal"
            message={<p>Are you sure you want to delete your proposal for <strong>"{projectToDelete?.title}"</strong>?</p>}
            confirmButtonVariant="destructive"
            confirmButtonText="Delete"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <Card ref={donationFormRef} className="opacity-0 animate-fadeInUp" style={{ animationDelay: '100ms'}}><CardHeader><CardTitle>Make a Donation</CardTitle><CardDescription>Your contribution shapes future generations.</CardDescription></CardHeader><CardContent><div className="space-y-4"><div><h3 className="font-medium text-gray-700 mb-2 text-sm">Choose Amount</h3><div className="grid grid-cols-3 gap-2">{[250, 500, 1000, 2500, 5000, 10000].map(amount => (<button key={amount} onClick={() => handleAmountClick(amount)} className={`border rounded-md py-2 text-center text-sm transition-colors ${selectedAmount === amount ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 hover:bg-blue-50 hover:border-blue-500'}`}>₹{amount}</button>))}</div></div><div><label htmlFor="custom-amount" className="font-medium text-gray-700 text-sm">Or Enter a Custom Amount</label><div className="relative mt-1"><div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"><span className="text-gray-500 sm:text-sm">₹</span></div><input type="text" id="custom-amount" placeholder="750" value={customAmount} onChange={handleCustomAmountChange} className={`${inputStyle} pl-7 pr-4`}/></div></div><div><label htmlFor="purpose" className="font-medium text-gray-700 text-sm">Select a Purpose</label><select id="purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} className={`${inputStyle} mt-1 w-full`}><option>Student Scholarships</option><option>Campus Development</option><option>Research & Innovation</option><option>Athletics Program</option><option>General Education Fund</option></select></div><div className="border-t pt-4 space-y-3">{statusMessage && (<div className={`p-3 rounded-md text-sm text-center ${statusMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{statusMessage.text}</div>)}<Button className="w-full text-lg py-3" onClick={handleDonate} disabled={isProcessing}>{isProcessing ? (<><Icon name="LoaderCircle" className="h-5 w-5 mr-2 animate-spin" />Processing...</>) : (<><Icon name="Heart" className="h-5 w-5 mr-2" />Proceed to Payment</>)}</Button></div></div></CardContent></Card>
                
                <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '400ms'}}><CardHeader><CardTitle>{editingProjectId ? 'Edit Project Proposal' : 'Propose a New Project'}</CardTitle><CardDescription>{editingProjectId ? 'Update the details for your project.' : 'Have an idea that needs funding? Share it.'}</CardDescription></CardHeader><CardContent><form onSubmit={handleProjectSubmit} className="space-y-4"><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label htmlFor="project-title" className="block text-sm font-medium text-gray-700">Project Title</label><input type="text" id="project-title" placeholder="e.g., Library Renovation" value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} className={inputStyle} required /></div><div><label htmlFor="funding-goal" className="block text-sm font-medium text-gray-700">Funding Goal (₹)</label><input type="text" id="funding-goal" placeholder="e.g., 500000" value={fundingGoal} onChange={(e) => setFundingGoal(e.target.value.replace(/[^0-9]/g, ''))} className={inputStyle} required /></div></div><div><label htmlFor="project-description" className="block text-sm font-medium text-gray-700">Description</label><textarea id="project-description" placeholder="Describe your project..." value={projectDescription} onChange={(e) => setProjectDescription(e.target.value)} rows={3} className={inputStyle} required></textarea></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label htmlFor="project-category" className="block text-sm font-medium text-gray-700">Category</label><select id="project-category" value={projectCategory} onChange={(e) => setProjectCategory(e.target.value)} className={`${inputStyle} mt-1 w-full`}><option>Education</option><option>Research</option><option>Sports</option><option>Campus Development</option><option>Other</option></select></div><div><label htmlFor="project-image-url" className="block text-sm font-medium text-gray-700">Image URL (Optional)</label><input type="url" id="project-image-url" placeholder="URL to a relevant image" value={projectImageUrl} onChange={e => setProjectImageUrl(e.target.value)} className={`${inputStyle} mt-1`} /></div></div><div className="border-t pt-4 space-y-3">{projectStatusMessage && (<div className={`p-3 rounded-md text-sm text-center ${projectStatusMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{projectStatusMessage.text}</div>)}<div className="flex items-center gap-2"><Button type="submit" className="w-full" disabled={isSubmittingProject}>{isSubmittingProject ? (<><Icon name="LoaderCircle" className="h-5 w-5 mr-2 animate-spin" />{editingProjectId ? 'Updating...' : 'Submitting...'}</>) : (<><Icon name={editingProjectId ? 'CheckCircle' : 'PlusCircle'} className="h-5 w-5 mr-2" />{editingProjectId ? 'Update Project' : 'Propose Project'}</>)}</Button>{editingProjectId && <Button type="button" variant="outline" onClick={resetProjectForm}>Cancel Edit</Button>}</div></div></form></CardContent></Card>
                
                <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '500ms'}}><CardHeader><CardTitle>My Proposals</CardTitle><CardDescription>Track the status of your submitted projects.</CardDescription></CardHeader><CardContent>{myProposals.length > 0 ? (<div className="space-y-4 max-h-96 overflow-y-auto pr-2">{myProposals.map(p => (<div key={p.id} className="p-3 border rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"><div><p className="font-semibold">{p.title} {getStatusChip(p.status)}</p><p className="text-xs text-gray-600">Goal: ₹{parseInt(p.fundingGoal).toLocaleString()}</p></div>{p.status === 'pending' && (<div className="flex gap-2 self-end sm:self-center"><Button size="sm" variant="outline" onClick={() => handleEditProject(p)}><Icon name="Pencil" className="h-4 w-4 mr-2" />Edit</Button><Button size="sm" variant="destructive" onClick={() => setProjectToDelete(p)}><Icon name="Trash2" className="h-4 w-4 mr-2" />Delete</Button></div>)}</div>))}</div>) : (<p className="text-center text-gray-600 py-4">You have not proposed any projects yet.</p>)}</CardContent></Card>
            </div>
            <div className="space-y-6">
                 <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '200ms'}}><CardHeader><CardTitle>Why Donate?</CardTitle></CardHeader><CardContent className="space-y-4"><div className="flex items-start space-x-3"><Icon name="GraduationCap" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Empower Students</h4><p className="text-sm text-gray-700">Fund scholarships for deserving juniors.</p></div></div><div className="flex items-start space-x-3"><Icon name="FlaskConical" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Fuel Innovation</h4><p className="text-sm text-gray-700">Support cutting-edge research projects.</p></div></div><div className="flex items-start space-x-3"><Icon name="Building2" className="h-5 w-5 text-blue-500 mt-1" /><div><h4 className="font-semibold">Enhance Campus</h4><p className="text-sm text-gray-700">Contribute to new facilities and resources.</p></div></div></CardContent></Card>
                
                <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '300ms'}}><CardHeader><CardTitle>Approved Community Projects</CardTitle><CardDescription>Support initiatives from students and faculty.</CardDescription></CardHeader><CardContent>{approvedProjects.length > 0 ? (<div className="space-y-4">{approvedProjects.map(project => (<div key={project.id} className="p-4 border rounded-lg"><span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">{project.category}</span><h4 className="font-semibold text-lg mt-1">{project.title}</h4><p className="text-sm text-gray-700 mt-1">{project.description}</p><p className="font-semibold mt-2 text-gray-800">Goal: ₹{parseInt(project.fundingGoal).toLocaleString()}</p><Button size="sm" className="mt-2 w-full" onClick={() => handleFundProject(project)}><Icon name="Heart" className="h-4 w-4 mr-2" />Fund this Project</Button></div>))}</div>) : (<p className="text-center text-gray-600 py-4">No community projects are approved for funding yet.</p>)}</CardContent></Card>
                
                <Card className="opacity-0 animate-fadeInUp" style={{ animationDelay: '400ms'}}><CardHeader><CardTitle>Your Donation History</CardTitle></CardHeader><CardContent>{donationHistory.length > 0 ? (<ul className="space-y-3">{donationHistory.map(d => (<li key={d.id} className="flex justify-between items-center"><div><p className="font-medium">₹{d.amount}</p><p className="text-xs text-gray-600">{d.purpose}</p></div><p className="text-xs text-gray-600">{d.date}</p></li>))}</ul>) : (<p className="text-sm text-gray-600 text-center py-4">You have not made any donations yet.</p>)}</CardContent></Card>
            </div>
        </div>
        </>
    );
};

// --- MAIN COMPONENT ---
const Donations: React.FC = () => {
    const { user } = useAuth();
    const [rechartsLoaded, setRechartsLoaded] = useState(false);

    console.log("Donations component rendered");

    useEffect(() => {
        if (user?.role === UserRole.Admin) {
            const interval = setInterval(() => {
                if (window.Recharts && window.Recharts.BarChart) {
                    setRechartsLoaded(true);
                    clearInterval(interval);
                }
            }, 100);
            return () => clearInterval(interval);
        }
    }, [user]);

    const renderContent = () => {
        switch (user?.role) {
            case UserRole.Admin:
                return <AdminDonationsView rechartsLoaded={rechartsLoaded} />;
            case UserRole.Alumni:
            case UserRole.Student:
            case UserRole.Faculty:
            default:
                return <UserDonationsView />;
        }
    };

    return (
        <div className="space-y-6">
            <div className="opacity-0 animate-fadeInUp">
                <h1 className="text-3xl font-bold text-gray-900">Alumni Donations</h1>
                <p className="mt-1 text-gray-700">
                    {user?.role === UserRole.Admin 
                        ? "Monitor and manage all donation activities." 
                        : "Support your alma mater and make a lasting impact."}
                </p>
            </div>
            {renderContent()}
        </div>
    );
};

export default Donations;
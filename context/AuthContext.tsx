import React, { createContext, useState, useContext, useEffect, ReactNode, useCallback } from 'react';
import { User, UserRole, UserProfile, Notification, NotificationType, Event, Job, Resource, Mentorship, AIRecommendations, ResearchOpportunity, UserStatus, PlatformSettings, ProposedProject, AuditLog } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

// --- API Client ---
const API_URL = '/api'; // Using relative path for proxying

const getAuthToken = () => localStorage.getItem('authToken');
const setAuthToken = (token: string) => localStorage.setItem('authToken', token);
const removeAuthToken = () => localStorage.removeItem('authToken');

const apiClient = {
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data.data;
  },
  async post<T>(endpoint: string, body: any): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  },
  async patch<T>(endpoint: string, body: any): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: JSON.stringify(body)
    });
     const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data.data;
  },
  async patchWithFile<T>(endpoint: string, body: { [key: string]: any }): Promise<T> {
    const formData = new FormData();
    
    Object.keys(body).forEach(key => {
      if (key === 'profilePicture' && body[key] instanceof File) {
        formData.append(key, body[key]);
      } else if (typeof body[key] === 'object' && body[key] !== null) {
        formData.append(key, JSON.stringify(body[key]));
      } else {
        formData.append(key, body[key]);
      }
    });

    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`
      },
      body: formData
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data.data;
  },
  async delete(endpoint: string): Promise<void> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${getAuthToken()}` }
    });
    if (!response.ok && response.status !== 204) {
      const data = await response.json();
      throw new Error(data.message || 'Request failed');
    }
  }
};


interface AuthContextType {
  user: User | null;
  users: User[];
  login: (email: string, password_raw: string, navigate: (path: string) => void) => Promise<void>;
  signup: (name: string, email: string, password_raw: string, role: UserRole, navigate: (path: string) => void) => Promise<void>;
  logout: () => void;
  loading: boolean;
  updateUserProfile: (profile: UserProfile, profilePictureFile?: File) => Promise<void>;
  toggleMentorStatus: () => void;
  notifications: Notification[];
  fetchNotifications: () => Promise<void>;
  markNotificationAsRead: (notificationId: string) => Promise<void>;
  markAllNotificationsAsRead: () => Promise<void>;
  deleteNotification: (notificationId: string) => Promise<void>;
  createNotification: (notificationData: { userId: string; type: NotificationType; message: string; relatedData?: { eventId?: string; } }) => Promise<void>;
  handleMentoringResponse: (request: Notification, accepted: boolean) => Promise<void>;
  events: Event[];
  fetchEvents: () => Promise<void>;
  createEvent: (eventData: Partial<Event>) => Promise<void>;
  updateEvent: (eventId: string, eventData: Partial<Event>) => Promise<void>;
  deleteEvent: (eventId: string) => Promise<void>;
  registerForEvent: (eventId: string) => Promise<void>;
  unregisterFromEvent: (eventId: string) => Promise<void>;
  addEventFeedback: (eventId: string, feedbackData: { rating: number; comment: string }) => Promise<void>;
  jobs: Job[];
  createJob: (jobData: Partial<Job>) => Promise<void>;
  updateJob: (jobId: string, jobData: Partial<Job>) => Promise<void>;
  deleteJob: (jobId: string) => Promise<void>;
  resources: Resource[];
  createResource: (resourceData: Partial<Resource>) => Promise<void>;
  updateResource: (resourceId: string, resourceData: Partial<Resource>) => Promise<void>;
  deleteResource: (resourceId: string) => Promise<void>;
  researchOpportunities: ResearchOpportunity[];
  createResearchOpportunity: (oppData: Partial<ResearchOpportunity>) => Promise<void>;
  updateResearchOpportunity: (oppId: string, oppData: Partial<ResearchOpportunity>) => Promise<void>;
  deleteResearchOpportunity: (oppId: string) => Promise<void>;
  mentorships: Mentorship[];
  endMentorship: (mentorshipId: string) => Promise<void>;
  sendMessage: (mentorshipId: string, text: string) => Promise<void>;
  aiRecommendations: AIRecommendations | null;
  isGeneratingRecommendations: boolean;
  generateCareerRecommendations: () => Promise<void>;
  platformSettings: PlatformSettings | null;
  updatePlatformSettings: (settings: Partial<PlatformSettings>) => Promise<void>;
  proposedProjects: ProposedProject[];
  proposeProject: (projectData: Omit<ProposedProject, 'id' | 'status' | 'proposedBy'>) => Promise<void>;
  updateMyProposal: (projectId: string, projectData: Partial<ProposedProject>) => Promise<void>;
  deleteMyProposal: (projectId: string) => Promise<void>;
  approveProject: (projectId: string) => Promise<void>;
  rejectProject: (projectId: string) => Promise<void>;
  auditLogs: AuditLog[];
  activateUser: (userId: string) => Promise<void>;
  deactivateUser: (userId: string) => Promise<void>;
  deleteUser: (userId: string) => Promise<void>;
  sendAnnouncement: (subject: string, message: string) => Promise<void>;
  updateUserByAdmin: (userId: string, data: { name: string; email: string; role: UserRole; status: UserStatus; }) => Promise<void>;
  approveEvent: (eventId: string) => Promise<void>;
  rejectEvent: (eventId: string) => Promise<void>;
  approveJob: (jobId: string) => Promise<void>;
  rejectJob: (jobId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [resources, setResources] = useState<Resource[]>([]);
    const [mentorships, setMentorships] = useState<Mentorship[]>([]);
    const [researchOpportunities, setResearchOpportunities] = useState<ResearchOpportunity[]>([]);
    const [proposedProjects, setProposedProjects] = useState<ProposedProject[]>([]);
    const [platformSettings, setPlatformSettings] = useState<PlatformSettings | null>(null);
    const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
    const [aiRecommendations, setAiRecommendations] = useState<AIRecommendations | null>(null);
    const [isGeneratingRecommendations, setIsGeneratingRecommendations] = useState<boolean>(false);
    const [loading, setLoading] = useState(true);

    const fetchAllData = useCallback(async () => {
        if (!getAuthToken()) return;
        try {
            const [
                usersData, eventsData, jobsData, resourcesData, mentorshipsData, 
                researchData, projectsData, notificationsData
            ] = await Promise.all([
                apiClient.get<{ users: User[] }>('/users'),
                apiClient.get<{ events: Event[] }>('/events'),
                apiClient.get<{ jobs: Job[] }>('/jobs'),
                apiClient.get<{ resources: Resource[] }>('/resources'),
                apiClient.get<{ mentorships: Mentorship[] }>('/mentorships'),
                apiClient.get<{ opportunities: ResearchOpportunity[] }>('/research'),
                apiClient.get<{ projects: ProposedProject[] }>('/proposed-projects'),
                apiClient.get<{ notifications: Notification[] }>('/notifications'),
            ]);

            setUsers(usersData.users);
            setEvents(eventsData.events);
            setJobs(jobsData.jobs);
            setResources(resourcesData.resources);
            setMentorships(mentorshipsData.mentorships);
            setResearchOpportunities(researchData.opportunities);
            setProposedProjects(projectsData.projects);
            setNotifications(notificationsData.notifications);

            // Admin specific data
            if (user?.role === UserRole.Admin) {
                const [settingsData, logsData] = await Promise.all([
                    apiClient.get<{ settings: PlatformSettings }>('/admin/settings'),
                    apiClient.get<{ logs: AuditLog[] }>('/admin/audit-log'),
                ]);
                setPlatformSettings(settingsData.settings);
                setAuditLogs(logsData.logs);
            }
        } catch (error) {
            console.error("Failed to fetch all data:", error);
            // Handle token expiration or network error
            logout();
        }
    }, [user?.role]);

    const checkUserSession = useCallback(async () => {
        const token = getAuthToken();
        console.log("checkUserSession: Token found?", !!token);
        if (token) {
            try {
                const { user: sessionUser } = await apiClient.get<{ user: User }>('/auth/me');
                setUser(sessionUser);
                console.log("checkUserSession: User set:", sessionUser.email);
            } catch (error) {
                console.error("checkUserSession: Session check failed:", error);
                removeAuthToken();
                setUser(null); // Ensure user is null on session check failure
            }
        }
        setLoading(false);
        console.log("checkUserSession: Loading set to false.");
    }, []);

    useEffect(() => {
        checkUserSession();
    }, [checkUserSession]);
    
    useEffect(() => {
        if(user) {
            fetchAllData();
        }
    }, [user, fetchAllData]);

    const login = async (email: string, password_raw: string, navigate: (path: string) => void) => {
        const { token, data } = await apiClient.post<{ token: string; data: { user: User } }>('/auth/login', { email, password: password_raw });
        setAuthToken(token);
        setUser(data.user);
        if (data.user.role === UserRole.Admin) {
            navigate('/admin');
        } else {
            navigate('/');
        }
    };

    const signup = async (name: string, email: string, password_raw: string, role: UserRole, navigate: (path: string) => void) => {
        const { token, data } = await apiClient.post<{ token: string; data: { user: User } }>('/auth/signup', { name, email, password: password_raw, role });
        setAuthToken(token);
        setUser(data.user);
        navigate('/');
    };

    const logout = () => {
        removeAuthToken();
        setUser(null);
        // Clear all state
        setUsers([]);
        setEvents([]);
        setNotifications([]);
        setJobs([]);
        setResources([]);
        setMentorships([]);
        setResearchOpportunities([]);
        setProposedProjects([]);
        setPlatformSettings(null);
        setAuditLogs([]);
        setAiRecommendations(null);
        window.location.href = '/';
    };

    const updateUserProfile = async (profile: UserProfile, profilePictureFile?: File) => {
        const body: any = { profile: JSON.stringify(profile) };
        if (profilePictureFile) {
            body.profilePicture = profilePictureFile;
        }
        
        const { user: updatedUser } = await apiClient.patchWithFile<{ user: User }>('/users/profile', body);
        setUser(updatedUser);
        setUsers(prev => prev.map(u => u._id === updatedUser._id ? updatedUser : u));
    };
    
    // Most functions below would follow this pattern:
    // 1. Make API call.
    // 2. On success, call the relevant fetch function to refresh the data state.
    
    const createEvent = async (eventData: Partial<Event>) => {
        console.log("Event data being sent:", eventData);
        await apiClient.post('/events', eventData);
        await fetchEvents();
    };
    const updateEvent = async (eventId: string, eventData: Partial<Event>) => {
        await apiClient.patch(`/events/${eventId}`, eventData);
        await fetchEvents();
    };
    const deleteEvent = async (eventId: string) => {
        await apiClient.delete(`/events/${eventId}`);
        await fetchEvents();
    };
    const registerForEvent = async (eventId: string) => {
        await apiClient.post(`/events/${eventId}/rsvp`, {});
        await fetchEvents();
    };
    const unregisterFromEvent = async (eventId: string) => {
        await apiClient.post(`/events/${eventId}/unregister`, {});
        await fetchEvents();
    };
    const addEventFeedback = async (eventId: string, feedbackData: { rating: number; comment: string }) => {
        await apiClient.post(`/events/${eventId}/feedback`, feedbackData);
        await fetchEvents();
    };

    // Generic fetchers to be called by actions
    const fetchUsers = useCallback(async () => setUsers((await apiClient.get<{ users: User[] }>('/users')).users), []);
    const fetchEvents = useCallback(async () => {
        const fetchedEvents = (await apiClient.get<{ events: Event[] }>('/events')).events;
        console.log("Fetched events:", fetchedEvents);
        setEvents(fetchedEvents);
    }, []);
    const fetchJobs = useCallback(async () => setJobs((await apiClient.get<{ jobs: Job[] }>('/jobs')).jobs), []);
    const fetchResources = useCallback(async () => setResources((await apiClient.get<{ resources: Resource[] }>('/resources')).resources), []);
    const fetchResearch = useCallback(async () => setResearchOpportunities((await apiClient.get<{ opportunities: ResearchOpportunity[] }>('/research')).opportunities), []);
    const fetchMentorships = useCallback(async () => setMentorships((await apiClient.get<{ mentorships: Mentorship[] }>('/mentorships')).mentorships), []);
    const fetchProjects = useCallback(async () => setProposedProjects((await apiClient.get<{ projects: ProposedProject[] }>('/donations/projects')).projects), []);
    const fetchNotifications = useCallback(async () => setNotifications((await apiClient.get<{ notifications: Notification[] }>('/notifications')).notifications), []);
    const fetchSettings = useCallback(async () => setPlatformSettings((await apiClient.get<{ settings: PlatformSettings }>('/admin/settings')).settings), []);
    const fetchAuditLogs = useCallback(async () => setAuditLogs((await apiClient.get<{ logs: AuditLog[] }>('/admin/audit-log')).logs), []);

    // Other actions...
    const createJob = async (jobData: Partial<Job>) => { await apiClient.post('/jobs', jobData); await fetchJobs(); };
    const updateJob = async (jobId: string, jobData: Partial<Job>) => { await apiClient.patch(`/jobs/${jobId}`, jobData); await fetchJobs(); };
    const deleteJob = async (jobId: string) => { await apiClient.delete(`/jobs/${jobId}`); await fetchJobs(); };
    
    const createResource = async (resData: Partial<Resource>) => { await apiClient.post('/resources', resData); await fetchResources(); };
    const updateResource = async (resId: string, resData: Partial<Resource>) => { await apiClient.patch(`/resources/${resId}`, resData); await fetchResources(); };
    const deleteResource = async (resId: string) => { await apiClient.delete(`/resources/${resId}`); await fetchResources(); };

    const createResearchOpportunity = async (oppData: Partial<ResearchOpportunity>) => { await apiClient.post('/research', oppData); await fetchResearch(); };
    const updateResearchOpportunity = async (oppId: string, oppData: Partial<ResearchOpportunity>) => { await apiClient.patch(`/research/${oppId}`, oppData); await fetchResearch(); };
    const deleteResearchOpportunity = async (oppId: string) => { await apiClient.delete(`/research/${oppId}`); await fetchResearch(); };

    const markNotificationAsRead = async (id: string) => { await apiClient.patch(`/notifications/${id}/read`, {}); await fetchNotifications(); };
    const deleteNotification = async (id: string) => { await apiClient.delete(`/notifications/${id}`); await fetchNotifications(); };
    const markAllNotificationsAsRead = async () => { await apiClient.post('/notifications/read-all', {}); await fetchNotifications(); };
    const createNotification = async (notificationData: { userId: string; type: NotificationType; message: string; relatedData?: { eventId?: string; } }) => {
        await apiClient.post('/notifications', notificationData);
        await fetchNotifications();
    };
    const handleMentoringResponse = async (req: Notification, accepted: boolean) => { await apiClient.post(`/mentorships/respond`, { requestId: req._id, accepted }); await Promise.all([fetchNotifications(), fetchMentorships()]); };
    const endMentorship = async (id: string) => { await apiClient.post(`/mentorships/${id}/end`, {}); await fetchMentorships(); };
    const sendMessage = async (id: string, text: string) => { await apiClient.post(`/mentorships/${id}/message`, { text }); await fetchMentorships(); };

    const proposeProject = async (data: any) => { await apiClient.post('/donations/projects', data); await fetchProjects(); };
    const updateMyProposal = async (id: string, data: any) => { await apiClient.patch(`/donations/projects/${id}`, data); await fetchProjects(); };
    const deleteMyProposal = async (id: string) => { await apiClient.delete(`/donations/projects/${id}`); await fetchProjects(); };
    
    // Admin functions
    const approveProject = async (id: string) => { await apiClient.post(`/admin/approve/project/${id}`, {}); await fetchProjects(); };
    const rejectProject = async (id: string) => { await apiClient.post(`/admin/reject/project/${id}`, {}); await fetchProjects(); };
    const updatePlatformSettings = async (settings: Partial<PlatformSettings>) => { await apiClient.patch('/admin/settings', settings); await fetchSettings(); };
    const activateUser = async (id: string) => { await apiClient.post(`/admin/users/${id}/activate`, {}); await fetchUsers(); };
    const deactivateUser = async (id: string) => { await apiClient.post(`/admin/users/${id}/deactivate`, {}); await fetchUsers(); };
    const deleteUser = async (id: string) => { await apiClient.delete(`/admin/users/${id}`); await fetchUsers(); };
    const sendAnnouncement = async (subject: string, message: string) => { await apiClient.post('/admin/announcement', { subject, message }); };
    const updateUserByAdmin = async (id: string, data: any) => { await apiClient.patch(`/admin/users/${id}`, data); await fetchUsers(); };
    const approveEvent = async (id: string) => { await apiClient.post(`/admin/approve/event/${id}`, {}); await fetchEvents(); };
    const rejectEvent = async (id: string) => { await apiClient.post(`/admin/reject/event/${id}`, {}); await fetchEvents(); };
    const approveJob = async (id: string) => { await apiClient.post(`/admin/approve/job/${id}`, {}); await fetchJobs(); };
    const rejectJob = async (id: string) => { await apiClient.post(`/admin/reject/job/${id}`, {}); await fetchJobs(); };
    const toggleMentorStatus = async () => { await apiClient.post('/users/toggle-mentor', {}); await checkUserSession(); };

    // AI Recommendations - This remains a client-side call as per guidelines
    const generateCareerRecommendations = useCallback(async () => {
    if (!user || user.role !== UserRole.Student || aiRecommendations || isGeneratingRecommendations) {
        return;
    }
    setIsGeneratingRecommendations(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const studentProfile = user.profile;
        if (!studentProfile) {
            console.error("Student profile not found.");
            return;
        }
        const availableJobs = jobs.filter(j => j.status === 'approved');
        const availableMentors = users.filter(u => u.profile?.isMentor && u._id !== user._id);
        const availableResearchOpps = researchOpportunities;
        const simplifiedJobs = availableJobs.map(j => ({ id: j._id, title: j.title, description: j.description.substring(0, 150), requirements: j.requirements, }));
        const simplifiedMentors = availableMentors.map(m => ({ id: m._id, headline: m.profile?.headline, skills: m.profile?.skills, }));
        const simplifiedResearch = availableResearchOpps.map(r => ({ id: r._id, title: r.title, field: r.fieldOfStudy, description: r.description.substring(0, 150), requirements: r.requirements, }));
        const prompt = `
            You are an expert AI career advisor for a platform called AlumniConnect. Your task is to provide personalized career recommendations for a student based on their profile and the opportunities available on the platform.

            **Student Profile:**
            - Headline: ${studentProfile.headline}
            - Skills: ${(studentProfile.skills || []).join(', ')}
            - Education: ${(studentProfile.education || []).map(e => `${e.degree} at ${e.institution}`).join(', ')}
            - Experience: ${(studentProfile.experience || []).map(e => `${e.role} at ${e.company}`).join(', ')}

            **Available Jobs (JSON):** ${JSON.stringify(simplifiedJobs)}
            **Available Mentors (JSON):** ${JSON.stringify(simplifiedMentors)}
            **Available Research Opportunities (JSON):** ${JSON.stringify(simplifiedResearch)}

            Based on all the provided information, please generate a JSON object with the following structure.
            - "suggestedRole": A specific job role that would be a great next step for this student.
            - "skillToLearn": A single, impactful skill the student should learn to advance towards their suggested role.
            - "recommendedJobIds": An array of up to 3 job IDs from the "Available Jobs" list that are the best match for the student.
            - "recommendedMentorIds": An array of up to 2 mentor IDs from the "Available Mentors" list whose expertise aligns with the student's goals.
            - "recommendedResearchIds": An array of up to 2 research opportunity IDs from the "Available Research Opportunities" list that match the student's academic background.
        `;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash", contents: prompt,
            config: { responseMimeType: "application/json", responseSchema: { type: Type.OBJECT, properties: { suggestedRole: { type: Type.STRING }, skillToLearn: { type: Type.STRING }, recommendedJobIds: { type: Type.ARRAY, items: { type: Type.STRING } }, recommendedMentorIds: { type: Type.ARRAY, items: { type: Type.STRING } }, recommendedResearchIds: { type: Type.ARRAY, items: { type: Type.STRING } } }, required: ["suggestedRole", "skillToLearn", "recommendedJobIds", "recommendedMentorIds", "recommendedResearchIds"] } }
        });
        setAiRecommendations(JSON.parse(response.text.trim()));
    } catch (error) { console.error("Error generating AI recommendations:", error); } finally { setIsGeneratingRecommendations(false); }
  }, [user, users, jobs, researchOpportunities, aiRecommendations, isGeneratingRecommendations]);


  return (
    <AuthContext.Provider value={{
      user, users, login, signup, logout, loading, updateUserProfile, toggleMentorStatus,
      notifications, fetchNotifications, createNotification, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification, handleMentoringResponse,
      events, fetchEvents, createEvent, updateEvent, deleteEvent, registerForEvent, unregisterFromEvent, addEventFeedback,
      jobs, createJob, updateJob, deleteJob, resources, createResource, updateResource, deleteResource,
      researchOpportunities, createResearchOpportunity, updateResearchOpportunity, deleteResearchOpportunity,
      mentorships, endMentorship, sendMessage, aiRecommendations, isGeneratingRecommendations, generateCareerRecommendations,
      platformSettings: platformSettings!, updatePlatformSettings,
      proposedProjects, proposeProject, updateMyProposal, deleteMyProposal, approveProject, rejectProject,
      auditLogs, activateUser, deactivateUser, deleteUser, sendAnnouncement, updateUserByAdmin,
      approveEvent, rejectEvent, approveJob, rejectJob
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
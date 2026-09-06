export enum Page {
  Dashboard = 'Dashboard',
  Profile = 'Profile',
  Networking = 'Networking',
  Events = 'Events',
  Mentoring = 'Mentoring',
  Donations = 'Donations',
  Career = 'Career',
  Notifications = 'Notifications',
}

export enum UserRole {
  Alumni = 'Alumni',
  Student = 'Student',
  Faculty = 'Faculty',
  Admin = 'Admin',
}

export enum UserStatus {
  Active = 'Active',
  Deactivated = 'Deactivated',
}

export enum NotificationType {
  MENTORING_REQUEST = 'MENTORING_REQUEST',
  MENTORING_ACCEPTED = 'MENTORING_ACCEPTED',
  MENTORING_REJECTED = 'MENTORING_REJECTED',
  EVENT_RSVP = 'EVENT_RSVP',
  CONNECTION_REQUEST = 'CONNECTION_REQUEST',
  JOB_POSTING = 'JOB_POSTING',
  RESOURCE_POSTING = 'RESOURCE_POSTING',
  RESEARCH_OPPORTUNITY_POSTING = 'RESEARCH_OPPORTUNITY_POSTING',
  GENERIC_INFO = 'GENERIC_INFO',
  MENTORSHIP_ENDED = 'MENTORSHIP_ENDED',
  EVENT_PENDING_APPROVAL = 'EVENT_PENDING_APPROVAL',
  JOB_PENDING_APPROVAL = 'JOB_PENDING_APPROVAL',
  PROJECT_PROPOSAL_APPROVED = 'PROJECT_PROPOSAL_APPROVED',
  PROJECT_PROPOSAL_REJECTED = 'PROJECT_PROPOSAL_REJECTED',
}

export interface Notification {
  _id: string; // From MongoDB
  id: string; // Compatibility
  userId: string; 
  fromUser: {
    _id: string;
    name: string;
    profilePhotoUrl?: string;
  };
  fromUserName: string;
  fromUserImage: string | null;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
  relatedData?: {
    eventId?: string;
    mentorshipId?: string;
  }
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link: string;
}

export interface Certification {
  id:string;
  name: string;
  issuingOrganization: string;
  date: string;
}

export enum JobType {
    FullTime = 'Full-time',
    PartTime = 'Part-time',
    Internship = 'Internship',
    Contract = 'Contract',
    Volunteer = 'Volunteer',
}

export interface Job {
    _id: string;
    id: string;
    title: string;
    company: string;
    location: string;
    type: JobType;
    description: string;
    requirements?: string[];
    postedDate: string;
    postedBy: {
        _id: string;
        name: string;
    };
    status: 'pending' | 'approved' | 'rejected';
}

export interface ResearchOpportunity {
    _id: string;
    id: string;
    title: string;
    fieldOfStudy: string;
    description: string;
    facultySupervisor: {
        _id: string;
        name: string;
    };
    requirements: string[];
    applicationDeadline: string;
    postedDate: string;
}


export interface Resource {
    _id: string;
    id: string;
    title: string;
    description: string;
    link?: string;
    tags: string[];
    postedDate: string;
    postedBy: {
        _id: string;
        name: string;
    };
}

export interface UserProfile {
  name: string;
  headline: string;
  email: string;
  profilePicture: string | null;
  socialLinks: SocialLinks;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: Certification[];
  skills: string[];
  otherInfo: string;
  isMentor?: boolean;
  // Faculty specific fields
  department?: string;
  designation?: string;
  currentProjects?: string[];
}


export interface User {
  _id: string; // From MongoDB
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  profile?: UserProfile;
  profilePhotoUrl?: string;
}

export interface Session {
  id: string;
  title: string;
  purpose: string;
  date: string;
}

export interface Donation {
  id: string;
  amount: number;
  purpose: string;
  date: string;
}

export interface Speaker {
    id: string;
    name: string;
    title: string;
    imageUrl?: string;
}

export interface AgendaItem {
    id: string;
    time: string;
    topic: string;
    description?: string;
}

export interface EventFeedback {
    id: string;
    userId: string;
    userName: string;
    userImage?: string;
    rating: number; // 1-5
    comment: string;
    createdAt: string;
}


export interface Event {
  _id: string;
  id: string;
  title: string;
  description: string;
  eventType: string; // Webinar, Workshop, Reunion, Conference
  purpose: string;
  date: string;
  location: string;
  attendees: number; // Mapped from participants.length
  capacity: number; // Mapped from maxParticipants
  tags: string[]; // Mapped from eventType, purpose
  image: string;
  status: 'upcoming' | 'past' | 'cancelled' | 'pending';
  createdBy: {
    _id: string;
    name: string;
    profilePhotoUrl?: string;
  };
  participants: string[]; // Array of user IDs
  audience: ('Alumni' | 'Faculty' | 'Student' | 'All')[];
  speakers: Speaker[];
  agenda: AgendaItem[];
  feedback: EventFeedback[];
}

export enum MentorshipStatus {
    Active = 'active',
    Completed = 'completed',
}

export interface Message {
    id: string;
    senderId: string;
    text: string;
    timestamp: string;
}

export interface Mentorship {
    _id: string;
    id: string;
    mentorId: string;
    menteeId: string;
    status: MentorshipStatus;
    startDate: string;
    endDate?: string;
    messages: Message[];
}

export interface ProposedProject {
    id: string;
    title: string;
    fundingGoal: string;
    description: string;
    category: string;
    imageUrl: string;
    status: 'pending' | 'approved' | 'rejected';
    proposedBy: {
        _id: string;
        name: string;
    };
    imageFile?: any | null;
}

export interface AIRecommendations {
    suggestedRole: string;
    skillToLearn: string;
    recommendedJobIds: string[];
    recommendedMentorIds: string[];
    recommendedResearchIds: string[];
}

export interface PlatformSettings {
    isRegistrationEnabled: boolean;
    requireEventApproval: boolean;
    requireJobApproval: boolean;
    isMaintenanceMode: boolean; // Not used yet, but good to have
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string; // e.g., "User Deactivated", "Event Approved"
  targetInfo: string; // e.g., "User: John Doe (user-123)"
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
  isError?: boolean;
}


declare global {
  interface Window {
    Recharts: any;
    lucide: any;
    Razorpay: any;
  }
}

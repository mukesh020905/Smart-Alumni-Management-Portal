import React from 'react';
import { User } from '../types';
import Modal from './ui/Modal';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

interface ViewUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
}

const ViewUserModal: React.FC<ViewUserModalProps> = ({ isOpen, onClose, user }) => {
  if (!user || !user.profile) return null;

  const { profile } = user;

  const renderSection = (title: string, items: any[], renderItem: (item: any) => React.ReactNode) => (
    <div>
      <h4 className="font-semibold text-gray-800 mb-2">{title}</h4>
      {items && items.length > 0 ? (
        <div className="space-y-3">
          {items.map(item => renderItem(item))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">No information provided.</p>
      )}
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Viewing Profile: ${user.name}`}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b">
          <img src={profile.profilePicture || user.profilePhotoUrl} alt={profile.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-gray-100" />
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold">{profile.name}</h2>
            <p className="text-md text-blue-600">{profile.headline}</p>
            <p className="text-sm text-gray-600">{profile.email}</p>
            <div className="flex justify-center sm:justify-start space-x-4 mt-2">
              {profile.socialLinks?.linkedin && <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="Linkedin" className="h-5 w-5 text-gray-500 hover:text-blue-700" /></a>}
              {profile.socialLinks?.github && <a href={profile.socialLinks.github} target="_blank" rel="noopener noreferrer"><Icon name="Github" className="h-5 w-5 text-gray-500 hover:text-gray-900" /></a>}
              {profile.socialLinks?.portfolio && <a href={profile.socialLinks.portfolio} target="_blank" rel="noopener noreferrer"><Icon name="Globe" className="h-5 w-5 text-gray-500 hover:text-green-600" /></a>}
            </div>
          </div>
        </div>

        {renderSection('Skills', profile.skills, (skill: string) => (
          <span key={skill} className="inline-block bg-blue-100 text-blue-800 text-xs font-medium mr-2 mb-2 px-2.5 py-1 rounded-full">{skill}</span>
        ))}

        {renderSection('Experience', profile.experience, (exp) => (
          <div key={exp.id} className="p-3 border rounded-md">
            <p className="font-semibold">{exp.role} at {exp.company}</p>
            <p className="text-xs text-gray-500">{exp.duration}</p>
            <p className="text-sm text-gray-700 mt-1">{exp.description}</p>
          </div>
        ))}

        {renderSection('Education', profile.education, (edu) => (
          <div key={edu.id} className="p-3 border rounded-md">
            <p className="font-semibold">{edu.degree}</p>
            <p className="text-sm text-gray-700">{edu.institution}</p>
            <p className="text-xs text-gray-500">{edu.duration}</p>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default ViewUserModal;
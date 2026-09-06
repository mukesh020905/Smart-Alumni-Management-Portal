import React, { useState, useEffect } from 'react';
import { User, UserRole, UserStatus } from '../types';
import Button from './ui/Button';
import Modal from './ui/Modal';
import { useAuth } from '../context/AuthContext';

interface EditUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onSave: (userId: string, data: { name: string; email: string; role: UserRole; status: UserStatus; }) => void;
}

const inputStyle = "mt-1 block w-full rounded-md border border-gray-300 bg-white shadow-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:text-sm px-3 py-2 text-gray-900";

const EditUserModal: React.FC<EditUserModalProps> = ({ isOpen, onClose, user, onSave }) => {
  const { user: adminUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.Student);
  const [status, setStatus] = useState<UserStatus>(UserStatus.Active);
  
  useEffect(() => {
    if (user) {
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
        setStatus(user.status);
    }
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
        onSave(user._id, { name, email, role, status });
    }
  };

  const isEditingSelf = adminUser?._id === user?._id;

  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Edit User: ${user.name}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" name="name" id="name" value={name} onChange={e => setName(e.target.value)} className={inputStyle} required/>
        </div>
        <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className={inputStyle} required/>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
                <select name="role" id="role" value={role} onChange={e => setRole(e.target.value as UserRole)} className={inputStyle} disabled={isEditingSelf}>
                    {Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                {isEditingSelf && <p className="text-xs text-gray-500 mt-1">You cannot change your own role.</p>}
            </div>
            <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
                <select name="status" id="status" value={status} onChange={e => setStatus(e.target.value as UserStatus)} className={inputStyle} disabled={isEditingSelf}>
                     {Object.values(UserStatus).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {isEditingSelf && <p className="text-xs text-gray-500 mt-1">You cannot change your own status.</p>}
            </div>
        </div>
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditUserModal;